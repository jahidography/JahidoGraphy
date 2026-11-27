import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ShutterFallback } from './ShutterFallback'

type ShutterCanvas3DProps = {
  mode?: 'hero' | 'lens'
  perspectiveIndex?: number
  className?: string
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

/**
 * Sculptural 3D Camera-Shutter & Optical Lens Assembly
 * Uses JahidoGraphy's blue palette (#0B1728, #174A8B, #58B8F5, #8ECDF5).
 * Reacts smoothly to pointer movement, scroll progress, and perspective shifts.
 */
export const ShutterCanvas3D: React.FC<ShutterCanvas3DProps> = ({
  mode = 'hero',
  perspectiveIndex = 0,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLAvailable())
  const perspectiveRef = useRef(perspectiveIndex)

  useEffect(() => {
    perspectiveRef.current = perspectiveIndex
  }, [perspectiveIndex])

  useEffect(() => {
    const container = containerRef.current
    if (!container || !webglReady) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglReady(false)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.shadowMap.enabled = !isMobile
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    )
    camera.position.set(0, 0, mode === 'hero' ? 6.4 : 5.8)

    // Lighting tailored to reveal metallic navy & sky-blue bevels
    const ambientLight = new THREE.AmbientLight(0x8ecdf5, 0.75)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xf5f7fa, 2.2)
    keyLight.position.set(4, 5, 6)
    keyLight.castShadow = !isMobile
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x58b8f5, 2.4)
    rimLight.position.set(-5, -3, 3)
    scene.add(rimLight)

    const backLight = new THREE.PointLight(0x8ecdf5, 1.8, 18)
    backLight.position.set(0, 2.5, -4)
    scene.add(backLight)

    // Root assembly
    const assembly = new THREE.Group()
    scene.add(assembly)

    // Materials
    const navyAnodized = new THREE.MeshStandardMaterial({
      color: 0x0b1728,
      metalness: 0.78,
      roughness: 0.28,
    })

    const deepBlueBarrel = new THREE.MeshStandardMaterial({
      color: 0x174a8b,
      metalness: 0.65,
      roughness: 0.24,
    })

    const electricRim = new THREE.MeshStandardMaterial({
      color: 0x58b8f5,
      metalness: 0.5,
      roughness: 0.18,
      emissive: 0x174a8b,
      emissiveIntensity: 0.35,
    })

    const softBlueBlade = new THREE.MeshStandardMaterial({
      color: 0x8ecdf5,
      metalness: 0.72,
      roughness: 0.22,
    })

    const glassCoreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x58b8f5,
      metalness: 0.08,
      roughness: 0.06,
      transmission: 0.72,
      thickness: 0.8,
      ior: 1.52,
      transparent: true,
      opacity: 0.9,
    })

    // Outer tactile housing ring
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.14, 24, 72),
      navyAnodized
    )
    outerRing.castShadow = true
    outerRing.receiveShadow = true
    assembly.add(outerRing)

    // Precision inner barrel
    const innerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(1.58, 1.58, 0.36, 64, 1, true),
      deepBlueBarrel
    )
    innerBarrel.rotation.x = Math.PI / 2
    assembly.add(innerBarrel)

    // Electric sky-blue focus ring
    const focusRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.032, 16, 72),
      electricRim
    )
    focusRing.position.z = 0.2
    assembly.add(focusRing)

    // Knurled focus ticks around perimeter
    const ticksGroup = new THREE.Group()
    const tickCount = 36
    const tickGeo = new THREE.BoxGeometry(0.025, 0.11, 0.08)
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2
      const tick = new THREE.Mesh(tickGeo, i % 3 === 0 ? softBlueBlade : deepBlueBarrel)
      tick.position.set(Math.cos(angle) * 1.88, Math.sin(angle) * 1.88, 0)
      tick.rotation.z = angle + Math.PI / 2
      ticksGroup.add(tick)
    }
    assembly.add(ticksGroup)

    // 8 Articulated Aperture Blades
    const bladesGroup = new THREE.Group()
    const bladeCount = 8
    const bladeShape = new THREE.Shape()
    bladeShape.moveTo(0, 0)
    bladeShape.lineTo(1.15, 0.12)
    bladeShape.lineTo(0.95, 0.62)
    bladeShape.lineTo(-0.1, 0.38)
    bladeShape.closePath()

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    })

    const blades: THREE.Mesh[] = []
    for (let i = 0; i < bladeCount; i++) {
      const blade = new THREE.Mesh(
        bladeGeo,
        i % 2 === 0 ? deepBlueBarrel : softBlueBlade
      )
      const angle = (i / bladeCount) * Math.PI * 2
      const pivot = new THREE.Group()
      pivot.rotation.z = angle
      blade.position.set(0.55, -0.1, (i % 2) * 0.018 - 0.02)
      blade.rotation.z = 0.42
      pivot.add(blade)
      bladesGroup.add(pivot)
      blades.push(blade)
    }
    assembly.add(bladesGroup)

    // Central Optical Glass Lens
    const glassLens = new THREE.Mesh(
      new THREE.SphereGeometry(0.76, 48, 32),
      glassCoreMaterial
    )
    glassLens.scale.set(1, 1, 0.32)
    glassLens.position.z = -0.05
    assembly.add(glassLens)

    // Subtle floating outer orbital ring
    const orbitalRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.22, 0.012, 12, 84),
      softBlueBlade
    )
    orbitalRing.rotation.x = 0.35
    orbitalRing.rotation.y = -0.25
    assembly.add(orbitalRing)

    // Pointer & scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    let scrollFactor = 0

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1)
      pointer.targetX = Math.max(-1, Math.min(1, nx))
      pointer.targetY = Math.max(-1, Math.min(1, ny))
    }

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let animId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Smooth pointer damping
      pointer.x += (pointer.targetX - pointer.x) * 0.06
      pointer.y += (pointer.targetY - pointer.y) * 0.06

      const pIdx = perspectiveRef.current
      const perspectiveAngle = mode === 'lens' ? pIdx * 0.55 : 0

      if (!prefersReducedMotion) {
        assembly.rotation.y = pointer.x * 0.38 + perspectiveAngle + Math.sin(t * 0.35) * 0.08
        assembly.rotation.x = -pointer.y * 0.28 + scrollFactor * 0.25 + Math.cos(t * 0.28) * 0.05
        assembly.position.y = Math.sin(t * 0.7) * 0.06 - scrollFactor * 0.18

        // Subtle shutter blade breathing
        const aperturePulse = 0.42 + Math.sin(t * 0.9) * 0.06 + (mode === 'lens' ? pIdx * 0.08 : 0)
        blades.forEach((b) => {
          b.rotation.z = aperturePulse
        })

        orbitalRing.rotation.z = t * 0.12
        ticksGroup.rotation.z = -scrollFactor * 0.4
      } else {
        assembly.rotation.y = perspectiveAngle
      }

      // Dynamic key light follow
      keyLight.position.x = 4 + pointer.x * 2.5
      keyLight.position.y = 5 + pointer.y * 2.5

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [mode, webglReady])

  return (
    <div ref={containerRef} className={`relative h-full w-full ${className}`}>
      {!webglReady && <ShutterFallback mode={mode} perspectiveIndex={perspectiveIndex} />}
    </div>
  )
}
