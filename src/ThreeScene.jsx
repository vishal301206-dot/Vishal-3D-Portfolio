
import { useRef, useEffect } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("WebGL unavailable:", error);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const group = new THREE.Group();
    scene.add(group);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const orangeLight = new THREE.PointLight(0xff782b, 35);
    orangeLight.position.set(3, 3, 4);
    scene.add(orangeLight);

    const whiteLight = new THREE.PointLight(0xffffff, 18);
    whiteLight.position.set(-3, 1, 4);
    scene.add(whiteLight);

    // Soft halo behind the portrait
    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(1.95, 96),
      new THREE.MeshBasicMaterial({
        color: 0xff792f,
        transparent: true,
        opacity: 0.055,
        side: THREE.DoubleSide,
      })
    );
    halo.position.z = -0.8;
    group.add(halo);

    // Vertical orbital rings
    const rings = [];

    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(
          1.95 + i * 0.16,
          i === 1 ? 0.014 : 0.008,
          8,
          160
        ),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xff8738 : 0xb8a18e,
          transparent: true,
          opacity: i === 1 ? 0.85 : 0.48,
        })
      );

      ring.rotation.set(
        0.2 + i * 0.38,
        0.3 + i * 0.27,
        i * 0.55
      );

      group.add(ring);
      rings.push(ring);
    }

    // Small glowing orbit points
    const orbitDots = [];

    for (let i = 0; i < 8; i++) {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 12, 12),
        new THREE.MeshBasicMaterial({
          color: i % 2 ? 0xffa45f : 0xffffff,
        })
      );

      group.add(dot);
      orbitDots.push(dot);
    }

    // Circular exhibition platform
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.9, 0.13, 96),
      new THREE.MeshStandardMaterial({
        color: 0x252525,
        metalness: 0.8,
        roughness: 0.32,
      })
    );

    platform.position.set(0, -2.15, 0);
    group.add(platform);

    // Platform orange edge
    const platformRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.77, 0.025, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0xff8738 })
    );

    platformRing.rotation.x = Math.PI / 2;
    platformRing.position.set(0, -2.075, 0);
    group.add(platformRing);

    // Inner platform glow
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.008, 8, 120),
      new THREE.MeshBasicMaterial({
        color: 0xffa05b,
        transparent: true,
        opacity: 0.4,
      })
    );

    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.set(0, -2.065, 0);
    group.add(innerRing);

    // Floating ambient particles
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const particleSpeeds = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;

      particleSpeeds.push(0.15 + Math.random() * 0.35);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xffa15b,
      size: 0.018,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(
      particleGeometry,
      particleMaterial
    );

    scene.add(particles);

    // Subtle floor grid
    const grid = new THREE.GridHelper(14, 28, 0x70442a, 0x292421);
    grid.position.y = -2.27;
    grid.material.transparent = true;
    grid.material.opacity = 0.2;
    scene.add(grid);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.22;
      mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.18;
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove);

    resize();

    const clock = new THREE.Clock();

    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Smooth 3D movement
      group.rotation.y += (mouseX - group.rotation.y) * 0.025;
      group.rotation.x += (-mouseY - group.rotation.x) * 0.025;

      // Floating movement
      group.position.y = Math.sin(time * 0.7) * 0.045;

      // Ring animation
      rings.forEach((ring, index) => {
        ring.rotation.z += 0.0015 * (index % 2 === 0 ? 1 : -1);
        ring.rotation.y += 0.001 * (index + 1);
      });

      // Orbiting glowing dots
      orbitDots.forEach((dot, index) => {
        const angle = time * 0.45 + (index / orbitDots.length) * Math.PI * 2;
        const radius = 2.05 + (index % 3) * 0.14;

        dot.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle * 1.15) * 1.55,
          Math.sin(angle) * 0.65
        );
      });

      particles.rotation.y = time * 0.012;

      const particlePositions =
        particleGeometry.attributes.position.array;

      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3 + 1] +=
          particleSpeeds[i] * 0.0008;

        if (particlePositions[i * 3 + 1] > 3.2) {
          particlePositions[i * 3 + 1] = -3.2;
        }
      }

      particleGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);

      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="three-canvas" />;
}