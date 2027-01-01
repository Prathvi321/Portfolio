import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !webglSupported) return;

    let scene, camera, renderer;
    let starGeometry, starMaterial, stars;
    let dustGeometry, dustMaterial, dust;
    let mouseX = 0, mouseY = 0;

    const createCircleTexture = (innerColor, outerColor) => {
      const size = 64;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.35, outerColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      return new THREE.CanvasTexture(c);
    };

    const init = () => {
      try {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 8;

        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);

        const starTexture = createCircleTexture('rgba(255,255,255,1)', 'rgba(180,215,255,0.45)');
        const dustTexture = createCircleTexture('rgba(120,170,255,0.35)', 'rgba(90,60,200,0.08)');

        // Layer 1: Deep Universe Starfield (multi-colored stars)
        starGeometry = new THREE.BufferGeometry();
        const starCount = 2400;
        const starPositions = new Float32Array(starCount * 3);
        const starColors = new Float32Array(starCount * 3);

        const palette = [
          new THREE.Color(0xffffff), // pure white
          new THREE.Color(0xcbdcff), // cool blue-white
          new THREE.Color(0x93c5fd), // soft blue
          new THREE.Color(0xfef3c7), // warm star gold
          new THREE.Color(0xe9d5ff), // faint violet
        ];

        for (let i = 0; i < starCount; i++) {
          const i3 = i * 3;
          starPositions[i3] = (Math.random() - 0.5) * 45;
          starPositions[i3 + 1] = (Math.random() - 0.5) * 45;
          starPositions[i3 + 2] = (Math.random() - 0.5) * 45;

          const color = palette[Math.floor(Math.random() * palette.length)];
          const brightness = 0.55 + Math.random() * 0.45;
          starColors[i3] = color.r * brightness;
          starColors[i3 + 1] = color.g * brightness;
          starColors[i3 + 2] = color.b * brightness;
        }

        starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
        starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

        starMaterial = new THREE.PointsMaterial({
          size: 0.12,
          map: starTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);

        // Layer 2: Cosmic Nebula / Galaxy Dust
        dustGeometry = new THREE.BufferGeometry();
        const dustCount = 350;
        const dustPositions = new Float32Array(dustCount * 3);
        const dustColors = new Float32Array(dustCount * 3);

        const nebulaPalette = [
          new THREE.Color(0x2563eb), // deep cosmic blue
          new THREE.Color(0x7c3aed), // nebula violet
          new THREE.Color(0x0ea5e9), // cyan glow
        ];

        for (let i = 0; i < dustCount; i++) {
          const i3 = i * 3;
          dustPositions[i3] = (Math.random() - 0.5) * 35;
          dustPositions[i3 + 1] = (Math.random() - 0.5) * 35;
          dustPositions[i3 + 2] = (Math.random() - 0.5) * 30 - 5;

          const color = nebulaPalette[Math.floor(Math.random() * nebulaPalette.length)];
          dustColors[i3] = color.r;
          dustColors[i3 + 1] = color.g;
          dustColors[i3 + 2] = color.b;
        }

        dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
        dustGeometry.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));

        dustMaterial = new THREE.PointsMaterial({
          size: 0.9,
          map: dustTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.25,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        dust = new THREE.Points(dustGeometry, dustMaterial);
        scene.add(dust);

        document.addEventListener('mousemove', onDocumentMouseMove, false);
        window.addEventListener('resize', onWindowResize, false);
        return true;
      } catch (error) {
        setWebglSupported(false);
        return false;
      }
    };

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const onWindowResize = () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    };

    const animate = () => {
      if (!webglSupported) return;
      animationFrameId.current = requestAnimationFrame(animate);

      if (stars) {
        stars.rotation.y += 0.00035;
        stars.rotation.x += 0.00015;
      }
      if (dust) {
        dust.rotation.y -= 0.0002;
        dust.rotation.z += 0.0001;
      }

      if (camera && scene) {
        camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.015;
        camera.position.y += (mouseY * 1.5 - camera.position.y) * 0.015;
        camera.lookAt(scene.position);
      }

      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    };

    if (init()) {
      animate();
    }

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('resize', onWindowResize);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      if (renderer) renderer.dispose();
      if (starGeometry) starGeometry.dispose();
      if (starMaterial) starMaterial.dispose();
      if (dustGeometry) dustGeometry.dispose();
      if (dustMaterial) dustMaterial.dispose();
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, #0f172a 0%, #030408 60%, #000000 100%)',
        }}
      />
    );
  }

  return (
    <canvas
      id="particle-canvas"
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

export default ParticleBackground;
