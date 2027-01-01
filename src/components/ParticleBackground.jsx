import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);
  const [use2DFallback, setUse2DFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Pre-check WebGL support without triggering Three.js console errors
    if (!use2DFallback) {
      let testGl = null;
      try {
        testGl = canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
                 canvas.getContext('webgl', { powerPreference: 'low-power' });
      } catch (e) {
        testGl = null;
      }
      if (!testGl) {
        setUse2DFallback(true);
        return;
      }
    }

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    // Lightweight 2D Canvas starfield when WebGL is unavailable/disabled
    if (use2DFallback) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const resize2D = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize2D();

      const colors = ['#ffffff', '#cbdcff', '#93c5fd', '#fef3c7', '#e9d5ff'];
      const stars2D = Array.from({ length: 180 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.4,
        speed: Math.random() * 0.18 + 0.04,
        alpha: Math.random() * 0.65 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      const render2D = () => {
        animationFrameId.current = requestAnimationFrame(render2D);
        if (document.hidden) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < stars2D.length; i++) {
          const s = stars2D[i];
          s.y -= s.speed;
          if (s.y < 0) {
            s.y = canvas.height;
            s.x = Math.random() * canvas.width;
          }
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x + mouseX * s.r * 6, s.y + mouseY * s.r * 6, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      window.addEventListener('resize', resize2D);
      document.addEventListener('mousemove', onMouseMove, { passive: true });
      render2D();

      return () => {
        if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        window.removeEventListener('resize', resize2D);
        document.removeEventListener('mousemove', onMouseMove);
      };
    }

    // Three.js WebGL universe (optimized particle count & pixel ratio)
    let scene, camera, renderer;
    let starGeometry, starMaterial, stars;
    let dustGeometry, dustMaterial, dust;

    const createCircleTexture = (innerColor, outerColor) => {
      const size = 32;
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

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 8;

      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'low-power' });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(0x000000, 0);

      const starTexture = createCircleTexture('rgba(255,255,255,1)', 'rgba(180,215,255,0.45)');
      const dustTexture = createCircleTexture('rgba(120,170,255,0.3)', 'rgba(90,60,200,0.06)');

      starGeometry = new THREE.BufferGeometry();
      const starCount = 900;
      const starPositions = new Float32Array(starCount * 3);
      const starColors = new Float32Array(starCount * 3);

      const palette = [
        new THREE.Color(0xffffff),
        new THREE.Color(0xcbdcff),
        new THREE.Color(0x93c5fd),
        new THREE.Color(0xfef3c7),
        new THREE.Color(0xe9d5ff),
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
        size: 0.14,
        map: starTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      stars = new THREE.Points(starGeometry, starMaterial);
      scene.add(stars);

      dustGeometry = new THREE.BufferGeometry();
      const dustCount = 120;
      const dustPositions = new Float32Array(dustCount * 3);
      const dustColors = new Float32Array(dustCount * 3);

      const nebulaPalette = [
        new THREE.Color(0x2563eb),
        new THREE.Color(0x7c3aed),
        new THREE.Color(0x0ea5e9),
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
        size: 0.95,
        map: dustTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      dust = new THREE.Points(dustGeometry, dustMaterial);
      scene.add(dust);
    } catch (error) {
      setUse2DFallback(true);
      return;
    }

    const onWindowResize = () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    };

    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);
      if (document.hidden) return;

      if (stars) {
        stars.rotation.y += 0.00035;
        stars.rotation.x += 0.00015;
      }
      if (dust) {
        dust.rotation.y -= 0.0002;
        dust.rotation.z += 0.0001;
      }

      if (camera && scene) {
        camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.015;
        camera.position.y += (mouseY * 1.4 - camera.position.y) * 0.015;
        camera.lookAt(scene.position);
      }

      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onWindowResize);
    animate();

    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener('resize', onWindowResize);
      document.removeEventListener('mousemove', onMouseMove);
      if (renderer) renderer.dispose();
      if (starGeometry) starGeometry.dispose();
      if (starMaterial) starMaterial.dispose();
      if (dustGeometry) dustGeometry.dispose();
      if (dustMaterial) dustMaterial.dispose();
    };
  }, [use2DFallback]);

  return (
    <canvas
      id="particle-canvas"
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

export default ParticleBackground;
