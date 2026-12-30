import { useRef, useEffect } from "react";
import * as THREE from "three";

export default function ThreeScene() {
const canvasRef = useRef(null);

useEffect(() => {
const canvas = canvasRef.current;
if (!canvas) return;

let renderer;
let frameId;
let portraitPoints;
let portraitGeometry;
let portraitMaterial;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(0, 0, 8);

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

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setClearColor(0x000000, 0);

const sceneGroup = new THREE.Group();
scene.add(sceneGroup);

// Lighting
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const orangeLight = new THREE.PointLight(0xff8733, 30);
orangeLight.position.set(3, 3, 5);
scene.add(orangeLight);

const whiteLight = new THREE.PointLight(0xffffff, 15);
whiteLight.position.set(-3, 1, 4);
scene.add(whiteLight);

// Circular exhibition platform
const platform = new THREE.Mesh(
  new THREE.CylinderGeometry(2.15, 2.3, 0.18, 96),
  new THREE.MeshStandardMaterial({
    color: 0x242424,
    metalness: 0.85,
    roughness: 0.3,
  })
);

platform.position.y = -2.05;
sceneGroup.add(platform);

const platformRing = new THREE.Mesh(
  new THREE.TorusGeometry(2.17, 0.025, 8, 120),
  new THREE.MeshBasicMaterial({ color: 0xff923d })
);

platformRing.rotation.x = Math.PI / 2;
platformRing.position.y = -1.94;
sceneGroup.add(platformRing);

// Rotating portrait rings
const rings = [];

for (let i = 0; i < 3; i++) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.9 + i * 0.22, 0.009, 8, 140),
    new THREE.MeshBasicMaterial({
      color: i === 1 ? 0xff963f : 0x777777,
      transparent: true,
      opacity: 0.7,
    })
  );

  ring.rotation.x = Math.PI / 2 + i * 0.45;
  ring.rotation.y = i * 0.5;
  sceneGroup.add(ring);
  rings.push(ring);
}

// Particle portrait generated from vishal.jpg
const loadPortrait = () => {
  const image = new Image();
  image.src = "/vishal.jpg";

  image.onload = () => {
    const sampleWidth = 100;
    const sampleHeight = Math.round(
      sampleWidth * (image.height / image.width)
    );

    const offscreen = document.createElement("canvas");
    offscreen.width = sampleWidth;
    offscreen.height = sampleHeight;

    const context = offscreen.getContext("2d", {
      willReadFrequently: true,
    });

    if (!context) return;

    context.drawImage(image, 0, 0, sampleWidth, sampleHeight);

    const pixels = context.getImageData(
      0,
      0,
      sampleWidth,
      sampleHeight
    ).data;

    const positions = [];
    const colors = [];

    for (let y = 0; y < sampleHeight; y += 1) {
      for (let x = 0; x < sampleWidth; x += 1) {
        const index = (y * sampleWidth + x) * 4;

        const r = pixels[index];
        const g = pixels[index + 1];
        const b = pixels[index + 2];
        const alpha = pixels[index + 3];

        if (alpha < 100) continue;

        const brightness = (r + g + b) / 3;

        if (brightness < 18) continue;

        const px = (x / sampleWidth - 0.5) * 3.2;
        const py = (0.5 - y / sampleHeight) * 4.1;
        const pz = (brightness / 255) * 0.16 +
          (Math.random() - 0.5) * 0.08;

        positions.push(px, py, pz);

        const shade = 0.45 + (brightness / 255) * 0.55;
        colors.push(
          shade,
          shade * 0.82,
          shade * 0.65
        );
      }
    }

    portraitGeometry = new THREE.BufferGeometry();

    portraitGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    portraitGeometry.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(colors, 3)
    );

    portraitMaterial = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true,
    });

    portraitPoints = new THREE.Points(
      portraitGeometry,
      portraitMaterial
    );

    portraitPoints.position.y = 0.05;
    sceneGroup.add(portraitPoints);
  };

  image.onerror = () => {
    console.error("Could not load /vishal.jpg");
  };
};

loadPortrait();

// Ambient floating particles
const particleCount = 500;
const particlePositions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 9;
  particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
}

const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
  color: 0xffa15b,
  size: 0.018,
  transparent: true,
  opacity: 0.65,
});

const ambientParticles = new THREE.Points(
  particleGeometry,
  particleMaterial
);

scene.add(ambientParticles);

// Floor grid
const grid = new THREE.GridHelper(18, 35, 0x66442d, 0x343434);
grid.position.y = -2.2;
grid.material.transparent = true;
grid.material.opacity = 0.35;
scene.add(grid);

let mouseX = 0;
let mouseY = 0;

const onPointerMove = (event) => {
  const rect = canvas.getBoundingClientRect();

  mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.3;
  mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.3;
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

canvas.addEventListener("pointermove", onPointerMove);
resize();

const clock = new THREE.Clock();

const animate = () => {
  frameId = requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  sceneGroup.rotation.y +=
    (mouseX - sceneGroup.rotation.y) * 0.025;

  sceneGroup.rotation.x +=
    (-mouseY - sceneGroup.rotation.x) * 0.025;

  rings.forEach((ring, index) => {
    ring.rotation.z = elapsed * (0.08 + index * 0.035);
  });

  if (portraitPoints) {
    portraitPoints.rotation.y = Math.sin(elapsed * 0.4) * 0.035;
  }

  ambientParticles.rotation.y = elapsed * 0.012;

  renderer.render(scene, camera);
};

animate();

return () => {
  cancelAnimationFrame(frameId);
  resizeObserver.disconnect();

  canvas.removeEventListener("pointermove", onPointerMove);

  portraitGeometry?.dispose();
  portraitMaterial?.dispose();

  platform.geometry.dispose();
  platform.material.dispose();

  platformRing.geometry.dispose();
  platformRing.material.dispose();

  rings.forEach((ring) => {
    ring.geometry.dispose();
    ring.material.dispose();
  });

  particleGeometry.dispose();
  particleMaterial.dispose();

  grid.geometry.dispose();
  grid.material.dispose();

  renderer.dispose();
};

}, []);

return <canvas ref={canvasRef} className="three-canvas" />;
}