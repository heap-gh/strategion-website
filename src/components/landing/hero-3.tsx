"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { ArrowUpRight, Palette, Plus, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const MAX_COLORS = 8;

const DEFAULT_COLORS = ["#ff0a78", "#ff52a0", "#c20057"];

function hexToVec3(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return [r, g, b];
}

export function Hero3() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const [colors, setColors] = useState<string[]>(DEFAULT_COLORS);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const updateShaderColors = useCallback((newColors: string[]) => {
    const mat = materialRef.current;
    if (!mat) return;

    const colorArray: number[] = [];
    for (let i = 0; i < MAX_COLORS; i++) {
      if (i < newColors.length) {
        const [r, g, b] = hexToVec3(newColors[i]);
        colorArray.push(r, g, b);
      } else {
        colorArray.push(0, 0, 0);
      }
    }
    mat.uniforms.uColors.value = colorArray;
    mat.uniforms.uColorCount.value = newColors.length;
  }, []);

  useEffect(() => {
    updateShaderColors(colors);
  }, [colors, updateShaderColors]);

  useEffect(() => {
    if (!canvasRef.current || !sectionRef.current) return;

    const container = sectionRef.current;
    const initWidth = container.clientWidth;
    const initHeight = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      initWidth / initHeight,
      0.1,
      100,
    );
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(initWidth, initHeight);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));

    const fov = camera.fov * (Math.PI / 180);
    const height = camera.position.z * Math.tan(fov / 2) * 2;
    const width = height * camera.aspect;

    const vertexShader = `
      varying vec2 vUv;

      void main() {
        vec4 modelPosition = modelMatrix * vec4(position, 1.0);
        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectedPosition = projectionMatrix * viewPosition;
        gl_Position = projectedPosition;
        vUv = uv;
      }
    `;

    const fragmentShader = `
      varying vec2 vUv;
      uniform vec2 uViewportRes;
      uniform float uTime;
      uniform vec3 uColors[${MAX_COLORS}];
      uniform int uColorCount;

      vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

      float snoise(vec3 v){
        const vec2  C = vec2(1.0/6.0, 1.0/3.0);
        const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);

        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);

        vec3 x1 = x0 - i1 + 1.0 * C.xxx;
        vec3 x2 = x0 - i2 + 2.0 * C.xxx;
        vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

        i = mod(i, 289.0);
        vec4 p = permute(permute(permute(
          i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

        float n_ = 1.0/7.0;
        vec3  ns = n_ * D.wyz - D.xzx;

        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);

        vec4 x = x_ * ns.x + ns.yyyy;
        vec4 y = y_ * ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);

        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);

        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));

        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

        vec3 p0 = vec3(a0.xy,h.x);
        vec3 p1 = vec3(a0.zw,h.y);
        vec3 p2 = vec3(a1.xy,h.z);
        vec3 p3 = vec3(a1.zw,h.w);

        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x;
        p1 *= norm.y;
        p2 *= norm.z;
        p3 *= norm.w;

        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      vec2 coverUvs(vec2 imageRes, vec2 containerRes, vec2 vUv) {
        float imageAspectX = imageRes.x/imageRes.y;
        float imageAspectY = imageRes.y/imageRes.x;

        float containerAspectX = containerRes.x/containerRes.y;
        float containerAspectY = containerRes.y/containerRes.x;

        vec2 ratio = vec2(
          min(containerAspectX / imageAspectX, 1.0),
          min(containerAspectY / imageAspectY, 1.0)
        );

        vec2 newUvs = vec2(
          vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
          vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
        );

        return newUvs;
      }

      vec3 getBlendedColor(float t) {
        if (uColorCount <= 1) return uColors[0];
        float scaledT = clamp(t, 0.0, 1.0) * float(uColorCount - 1);
        int idx = int(floor(scaledT));
        float f = fract(scaledT);
        if (idx >= uColorCount - 1) {
          return uColors[uColorCount - 1];
        }
        return mix(uColors[idx], uColors[idx + 1], f);
      }

      void main() {
        vec2 squareUvs = coverUvs(vec2(1.0), uViewportRes, vUv);

        float noise1 = snoise(vec3(squareUvs * 2.0, uTime * 0.1));
        float noise2 = snoise(vec3(squareUvs * 3.0, uTime * 0.08));
        float noise3 = snoise(vec3(squareUvs * 1.5, uTime * 0.12));

        float combinedNoise = noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2;
        float waves = sin(combinedNoise * 8.0 + uTime * 0.5) * 0.5 + 0.5;

        vec3 finalColor = getBlendedColor(waves);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const initialColorArray: number[] = [];
    for (let i = 0; i < MAX_COLORS; i++) {
      if (i < DEFAULT_COLORS.length) {
        const [r, g, b] = hexToVec3(DEFAULT_COLORS[i]);
        initialColorArray.push(r, g, b);
      } else {
        initialColorArray.push(0, 0, 0);
      }
    }

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uViewportRes: {
          value: new THREE.Vector2(window.innerWidth, window.innerHeight),
        },
        uColors: { value: initialColorArray },
        uColorCount: { value: DEFAULT_COLORS.length },
      },
    });
    materialRef.current = material;

    const geometry = new THREE.PlaneGeometry(1, 1);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(width, height, 1);
    scene.add(mesh);

    const clock = new THREE.Clock();

    let animationId: number;
    const animate = () => {
      const time = clock.getElapsedTime();
      material.uniforms.uTime.value = time;
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));

      const fov = camera.fov * (Math.PI / 180);
      const height = camera.position.z * Math.tan(fov / 2) * 2;
      const width = height * camera.aspect;

      mesh.scale.set(width, height, 1);
      material.uniforms.uViewportRes.value.set(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      materialRef.current = null;
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  const addColor = () => {
    if (colors.length >= MAX_COLORS) return;
    setColors([...colors, "#ffffff"]);
  };

  const removeColor = (index: number) => {
    if (colors.length <= 1) return;
    setColors(colors.filter((_, i) => i !== index));
  };

  const updateColor = (index: number, value: string) => {
    const next = [...colors];
    next[index] = value;
    setColors(next);
  };

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen overflow-hidden bg-white">
      {/* WebGL Canvas Background - Fullscreen */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
        style={{ position: "absolute", top: 0, left: 0 }}
      />

      {/* Content Overlay with Frame */}
      <div className="bg-[rgba(0,0,0,0.3)] z-10 relative flex flex-col p-[4vmax] h-dvh overflow-hidden">
        <div className="flex-1 relative w-full overflow-hidden">
          {/* Decorative Corners - Top */}
          <div
            className="hidden md:block absolute bottom-0 right-0 h-12 w-12"
            style={{
              background:
                "radial-gradient(circle at top left, transparent 48px, white 48px)",
              transform: "translateZ(0)",
            }}
          >
          </div>
          <div
            className="absolute top-0 left-0 h-12 w-12"
            style={{
              background:
                "radial-gradient(circle at bottom right, transparent 48px, white 48px)",
              transform: "translateZ(0)",
            }}
          >
          </div>
          <div
            className="absolute top-0 right-0 h-12 w-12"
            style={{
              background:
                "radial-gradient(circle at bottom left, transparent 48px, white 48px)",
              transform: "translateZ(0)",
            }}
          >
          </div>
        </div>

        {/* Decorative Corner - Mobile Only */}
        <div
          className="block md:hidden absolute bottom-[4vmax] left-[4vmax] h-12 w-12"
          style={{
            background:
              "radial-gradient(circle at top right, transparent 48px, white 48px)",
            transform: "translateZ(0)",
          }}
        >
        </div>

        {/* Bottom Section - Title and Links */}
        <div className="flex flex-col items-start md:flex-row">
          {/* Title */}
          <h1 className="pb-[4vmax] pl-[4vmax] pr-[4vmax] text-white relative text-[5vmax] leading-tight">
            Wir machen
            <br />
            Unternehmen smart.
            {/* Title Decorative Corners */}
            <div
              className="hidden md:block absolute bottom-0 right-0 h-12 w-12"
              style={{
                background:
                  "radial-gradient(circle at top left, transparent 48px, white 48px)",
                transform: "translateZ(0)",
              }}
            >
            </div>
            <div
              className="hidden md:block absolute bottom-0 left-0 h-12 w-12"
              style={{
                background:
                  "radial-gradient(circle at top right, transparent 48px, white 48px)",
                transform: "translateZ(0)",
              }}
            >
            </div>
          </h1>

          {/* Links Section */}
          <div className="bg-white flex-1 h-full rounded-tl-[3vmax] relative font-light text-[max(1rem,1.4vmax)] flex items-end justify-end pt-[4vmax] self-end pl-[4vmax]">
            <ul className="flex flex-col gap-[max(0.7rem,0.8vmax)] opacity-50 hover:opacity-100 transition-opacity duration-300 items-end">
              <motion.li
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.4 }}
              >
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-[max(0.6rem,0.8vmax)] pb-[max(0.1rem,0.2vmax)] relative text-neutral-900"
                >
                  <span className="relative">
                    Excellence
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 group-hover:w-full transition-all duration-300 origin-left" />
                  </span>
                  <ArrowUpRight className="w-[max(1rem,1.4vmax)] h-[max(1rem,1.4vmax)]" />
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
              >
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-[max(0.6rem,0.8vmax)] pb-[max(0.1rem,0.2vmax)] relative text-neutral-900"
                >
                  <span className="relative">
                    Consulting
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 group-hover:w-full transition-all duration-300 origin-left" />
                  </span>
                  <ArrowUpRight className="w-[max(1rem,1.4vmax)] h-[max(1rem,1.4vmax)]" />
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.6 }}
              >
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-[max(0.6rem,0.8vmax)] pb-[max(0.1rem,0.2vmax)] relative text-neutral-900"
                >
                  <span className="relative">
                    Kontakt
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 group-hover:w-full transition-all duration-300 origin-left" />
                  </span>
                  <ArrowUpRight className="w-[max(1rem,1.4vmax)] h-[max(1rem,1.4vmax)]" />
                </a>
              </motion.li>
            </ul>

            {/* Links Section Decorative Corners */}
            <div
              className="block md:hidden absolute bottom-0 left-0 h-12 w-12"
              style={{
                background:
                  "radial-gradient(circle at top left, transparent 48px, white 48px)",
                transform: "translateX(-100%) translateZ(0)",
              }}
            >
            </div>
            <div
              className="block md:hidden absolute top-0 right-0 h-12 w-12"
              style={{
                background:
                  "radial-gradient(circle at top left, transparent 48px, white 48px)",
                transform: "translateY(-100%) translateZ(0)",
              }}
            >
            </div>
          </div>
        </div>

        {/* White Border Frame */}
        <div className="absolute top-0 left-0 inset-0 pointer-events-none">
          <div className="h-[4vmax] bg-white absolute bottom-0 left-0 w-full" />
          <div className="h-[4vmax] bg-white absolute top-0 left-0 w-full" />
          <div className="w-[4vmax] bg-white absolute bottom-0 left-0 h-full" />
          <div className="w-[4vmax] bg-white absolute bottom-0 right-0 h-full" />
        </div>
      </div>

      {/* Color Editor Toggle */}
      <button
        onClick={() => setIsEditorOpen(!isEditorOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg border border-neutral-200 hover:scale-105 transition-transform cursor-pointer"
        aria-label="Farb-Editor öffnen"
      >
        <Palette className="h-5 w-5 text-neutral-700" />
      </button>

      {/* Color Editor Panel */}
      <AnimatePresence>
        {isEditorOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-20 right-6 z-50 w-72 rounded-2xl bg-white shadow-2xl border border-neutral-200 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100">
              <h3 className="text-sm font-semibold text-neutral-900">
                Banner-Farben
              </h3>
              <button
                onClick={() => setIsEditorOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4 text-neutral-500" />
              </button>
            </div>

            {/* Color List */}
            <div className="px-4 py-3 space-y-2 max-h-64 overflow-y-auto">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  {/* Color Picker */}
                  <label className="relative flex-shrink-0 cursor-pointer">
                    <span
                      className="block h-9 w-9 rounded-lg border border-neutral-200 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => updateColor(index, e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                  </label>

                  {/* Hex Input */}
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (/^#[0-9a-fA-F]{0,6}$/.test(v)) {
                        updateColor(index, v);
                      }
                    }}
                    onBlur={(e) => {
                      if (!/^#[0-9a-fA-F]{6}$/.test(e.target.value)) {
                        updateColor(index, color);
                      }
                    }}
                    className="flex-1 min-w-0 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-mono text-neutral-700 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                  />

                  {/* Delete Button */}
                  <button
                    onClick={() => removeColor(index)}
                    disabled={colors.length <= 1}
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg hover:bg-red-50 text-neutral-400 hover:text-red-500 transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-neutral-400 cursor-pointer disabled:cursor-not-allowed"
                    aria-label="Farbe entfernen"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Button */}
            <div className="px-4 pb-3">
              <button
                onClick={addColor}
                disabled={colors.length >= MAX_COLORS}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-neutral-300 py-2 text-sm text-neutral-500 hover:border-neutral-400 hover:text-neutral-700 hover:bg-neutral-50 transition-colors disabled:opacity-30 disabled:hover:border-neutral-300 disabled:hover:text-neutral-500 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4" />
                <span>Farbe hinzufügen</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
