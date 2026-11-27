import os
import re
import smtplib
import time
from collections import defaultdict
from email.message import EmailMessage
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": os.getenv("ALLOWED_ORIGINS", "*").split(",")}})

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
RATE_LIMIT_WINDOW_SECONDS = 600
RATE_LIMIT_MAX_REQUESTS = 5
_request_log: dict[str, list[float]] = defaultdict(list)


def is_rate_limited(client_ip: str) -> bool:
    now = time.time()
    recent = [ts for ts in _request_log[client_ip] if now - ts < RATE_LIMIT_WINDOW_SECONDS]
    _request_log[client_ip] = recent
    if len(recent) >= RATE_LIMIT_MAX_REQUESTS:
        return True
    _request_log[client_ip].append(now)
    return False


def send_smtp_notification(payload: dict[str, str]) -> bool:
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")
    recipient = os.getenv("CONTACT_RECIPIENT")

    if not all([smtp_host, smtp_user, smtp_pass, recipient]):
        return False

    msg = EmailMessage()
    msg["Subject"] = f"[JahidoGraphy] {payload['projectType']} — {payload['name']}"
    msg["From"] = smtp_user
    msg["To"] = recipient
    msg["Reply-To"] = payload["email"]
    msg.set_content(
        f"Name: {payload['name']}\n"
        f"Email: {payload['email']}\n"
        f"Project Type: {payload['projectType']}\n"
        f"Budget: {payload['budget'] or 'Not specified'}\n\n"
        f"Message:\n{payload['message']}\n"
    )

    with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
        server.starttls()
        server.login(smtp_user, smtp_pass)
        server.send_message(msg)

    return True


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "jahidography-contact-api"})


@app.post("/api/contact")
def contact():
    client_ip = request.headers.get("X-Forwarded-For", request.remote_addr or "unknown").split(",")[0].strip()
    if is_rate_limited(client_ip):
        return jsonify({"error": "Too many requests. Please wait a few minutes and try again."}), 429

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON payload."}), 400

    # Honeypot check
    if str(data.get("website", "")).strip():
        return jsonify({"message": "Thank you! Your message has been received."}), 200

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    project_type = str(data.get("projectType", "General Inquiry")).strip()
    budget = str(data.get("budget", "")).strip()
    message = str(data.get("message", "")).strip()

    if len(name) < 2 or len(name) > 100:
        return jsonify({"error": "Please enter a valid name (2–100 characters)."}), 400
    if not EMAIL_REGEX.match(email) or len(email) > 150:
        return jsonify({"error": "Please enter a valid email address."}), 400
    if len(message) < 10 or len(message) > 3000:
        return jsonify({"error": "Please enter a message between 10 and 3000 characters."}), 400

    payload = {
        "name": name,
        "email": email,
        "projectType": project_type[:100],
        "budget": budget[:100],
        "message": message,
    }

    try:
        sent = send_smtp_notification(payload)
    except Exception:
        return jsonify({"error": "Unable to deliver email right now. Please try again later."}), 502

    if not sent:
        app.logger.info("Contact submission received (SMTP not configured): %s <%s>", name, email)

    return jsonify({"message": "Thank you for reaching out. Jahid will get back to you soon."}), 200


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=os.getenv("FLASK_DEBUG", "false").lower() == "true")
