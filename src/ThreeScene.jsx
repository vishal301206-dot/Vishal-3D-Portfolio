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
      });
    } catch (error) {
      console.error("WebGL unavailable:", error);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );
    camera.position.z = 7;

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.TorusKnotGeometry(1.35, 0.38, 180, 24, 2, 3);
    const material = new THREE.MeshStandardMaterial({
      color: 0x9b63ff,
      metalness: 0.75,
      roughness: 0.22,
      wireframe: true,
    });

    const knot = new THREE.Mesh(geometry, material);
    group.add(knot);

    const innerGeometry = new THREE.IcosahedronGeometry(0.65, 2);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0xd9baff,
      metalness: 0.85,
      roughness: 0.15,
      wireframe: true,
    });

    const inner = new THREE.Mesh(innerGeometry, innerMaterial);
    group.add(inner);

    const rings = [];

    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.15 + i * 0.25, 0.008, 8, 160),
        new THREE.MeshBasicMaterial({
          color: 0x9d6bff,
          transparent: true,
          opacity: 0.5,
        })
      );

      ring.rotation.x = Math.PI / 2 + i * 0.35;
      ring.rotation.y = i * 0.7;
      group.add(ring);
      rings.push(ring);
    }

    const particleCount = 700;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xc39aff,
      size: 0.025,
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const purpleLight = new THREE.PointLight(0x9c55ff, 35);
    purpleLight.position.set(3, 3, 4);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(0x4433ff, 20);
    blueLight.position.set(-4, -2, 2);
    scene.add(blueLight);

    let mouseX = 0;
    let mouseY = 0;
    let frameId;

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.8;
      mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.8;
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    canvas.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      group.rotation.y += (mouseX * 0.7 - group.rotation.y) * 0.025;
      group.rotation.x += (mouseY * 0.7 - group.rotation.x) * 0.025;

      knot.rotation.x = elapsed * 0.12;
      knot.rotation.z = elapsed * 0.08;
      inner.rotation.x = -elapsed * 0.25;
      inner.rotation.y = elapsed * 0.3;

      rings.forEach((ring, index) => {
        ring.rotation.z = elapsed * (0.1 + index * 0.04);
      });

      particles.rotation.y = elapsed * 0.015;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);

      geometry.dispose();
      material.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();

      rings.forEach((ring) => {
        ring.geometry.dispose();
        ring.material.dispose();
      });

      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="three-canvas" />;
}