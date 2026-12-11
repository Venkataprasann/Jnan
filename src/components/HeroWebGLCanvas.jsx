import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroWebGLCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let scene;
    let camera;
    let animId = 0;
    const disposables = [];

    try {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x06132f, 0.042);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 120);
      camera.position.set(0, 1.8, 12.5);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Lighting
      const ambient = new THREE.AmbientLight(0x9ec5ff, 0.7);
      scene.add(ambient);

      const cyanLight = new THREE.PointLight(0x00cfff, 45, 35);
      cyanLight.position.set(4, 5, 6);
      scene.add(cyanLight);

      const purpleLight = new THREE.PointLight(0x7547e8, 42, 35);
      purpleLight.position.set(-6, -2, 5);
      scene.add(purpleLight);

      // 1. 3D Architectural Wireframe Terrain Grid
      const grid = new THREE.GridHelper(64, 44, 0x00cfff, 0x16367a);
      grid.position.y = -4.2;
      grid.material.opacity = 0.28;
      grid.material.transparent = true;
      scene.add(grid);
      disposables.push(grid.geometry, grid.material);

      // 2. Floating 3D Software Architecture Rig Group (offset toward right stage on wide screens)
      const rigGroup = new THREE.Group();
      scene.add(rigGroup);

      // Orbital Gyroscope Rings
      const ringGeo1 = new THREE.TorusGeometry(4.3, 0.025, 12, 96);
      const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00cfff, transparent: true, opacity: 0.25 });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.set(Math.PI * 0.36, 0.2, 0);
      rigGroup.add(ring1);
      disposables.push(ringGeo1, ringMat1);

      const ringGeo2 = new THREE.TorusGeometry(5.6, 0.02, 12, 96);
      const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x7547e8, transparent: true, opacity: 0.22 });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.set(-Math.PI * 0.28, -0.35, 0.4);
      rigGroup.add(ring2);
      disposables.push(ringGeo2, ringMat2);

      // Floating Modular Server Cubes + Wireframe Cores
      const moduleSpecs = [
        { pos: [-4.6, 2.2, -2.5], scale: 0.85, color: 0x00cfff, kind: 'box' },
        { pos: [4.8, 2.4, -3.2], scale: 0.95, color: 0x7547e8, kind: 'oct' },
        { pos: [-5.2, -1.6, -1.8], scale: 0.72, color: 0x08b99d, kind: 'oct' },
        { pos: [5.4, -1.5, -2.0], scale: 0.88, color: 0x00cfff, kind: 'box' },
        { pos: [0.2, 3.6, -5.5], scale: 1.05, color: 0x7547e8, kind: 'box' },
        { pos: [2.2, -2.6, -4.8], scale: 0.78, color: 0x08b99d, kind: 'oct' },
      ];

      const darkCoreMat = new THREE.MeshStandardMaterial({
        color: 0x08173d,
        metalness: 0.75,
        roughness: 0.22,
        transparent: true,
        opacity: 0.88,
      });
      disposables.push(darkCoreMat);

      const floatingNodes = moduleSpecs.map((spec, idx) => {
        const geo =
          spec.kind === 'box'
            ? new THREE.BoxGeometry(spec.scale, spec.scale, spec.scale)
            : new THREE.OctahedronGeometry(spec.scale * 0.72, 0);
        const mesh = new THREE.Mesh(geo, darkCoreMat);
        mesh.position.set(...spec.pos);

        const edgesGeo = new THREE.EdgesGeometry(geo);
        const edgesMat = new THREE.LineBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: 0.72,
        });
        const wire = new THREE.LineSegments(edgesGeo, edgesMat);
        mesh.add(wire);

        rigGroup.add(mesh);
        disposables.push(geo, edgesGeo, edgesMat);
        return { mesh, baseY: spec.pos[1], phase: idx * 1.1 };
      });

      // Connecting Data Streams (3D fiber lines)
      const linePoints = [
        new THREE.Vector3(-4.6, 2.2, -2.5),
        new THREE.Vector3(0.2, 3.6, -5.5),
        new THREE.Vector3(4.8, 2.4, -3.2),
        new THREE.Vector3(5.4, -1.5, -2.0),
        new THREE.Vector3(2.2, -2.6, -4.8),
        new THREE.Vector3(-5.2, -1.6, -1.8),
        new THREE.Vector3(-4.6, 2.2, -2.5),
      ];
      const streamGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
      const streamMat = new THREE.LineBasicMaterial({
        color: 0x00cfff,
        transparent: true,
        opacity: 0.2,
      });
      const streamLines = new THREE.Line(streamGeo, streamMat);
      rigGroup.add(streamLines);
      disposables.push(streamGeo, streamMat);

      // 3. 3D Starfield / Data Particle Cloud
      const count = 240;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const palette = [
        new THREE.Color(0x00cfff),
        new THREE.Color(0x7547e8),
        new THREE.Color(0x08b99d),
      ];

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 34;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const ptsGeo = new THREE.BufferGeometry();
      ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      ptsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const ptsMat = new THREE.PointsMaterial({
        size: 0.09,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
      });
      const points = new THREE.Points(ptsGeo, ptsMat);
      scene.add(points);
      disposables.push(ptsGeo, ptsMat);

      // Interactive pointer + scroll state
      let targetMx = 0;
      let targetMy = 0;
      let currMx = 0;
      let currMy = 0;

      const onPointerMove = (e) => {
        targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const onResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();

      const animate = () => {
        const t = clock.getElapsedTime();

        currMx += (targetMx - currMx) * 0.05;
        currMy += (targetMy - currMy) * 0.05;

        const scrollShift = Math.min(window.scrollY / 600, 1.5);
        camera.position.x = currMx * 1.15;
        camera.position.y = 1.6 - currMy * 0.7 - scrollShift * 0.8;
        camera.position.z = 12.5 - scrollShift * 1.4;
        camera.lookAt(0, 0.2, -2);

        // Gently shift focal rig slightly right on wide desktop
        const isDesktop = window.innerWidth > 1024;
        rigGroup.position.x += ((isDesktop ? 2.4 : 0) - rigGroup.position.x) * 0.06;

        if (!prefersReduced) {
          ring1.rotation.z = t * 0.14;
          ring2.rotation.z = -t * 0.1;
          points.rotation.y = t * 0.025;
          grid.position.z = (t * 0.7) % 1.45;

          floatingNodes.forEach(({ mesh, baseY, phase }) => {
            mesh.position.y = baseY + Math.sin(t * 0.9 + phase) * 0.28;
            mesh.rotation.x = t * 0.28 + phase;
            mesh.rotation.y = t * 0.36 + phase;
          });
        }

        renderer.render(scene, camera);

        if (!prefersReduced) {
          animId = requestAnimationFrame(animate);
        }
      };

      animate();

      return () => {
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        disposables.forEach((d) => d?.dispose?.());
        if (renderer?.domElement?.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return <div ref={containerRef} className="hero__webgl" aria-hidden="true" />;
}
