"use client";

import { useEffect, useRef } from "react";
import type { SpatialModalAction } from "@/content/spatialNodes";

export interface TunnelCardItem {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  image?: string;
  accent?: "red" | "gold" | "emerald";
  metricText?: string;
  action: SpatialModalAction;
}

interface WebGLTunnelGalleryProps {
  items: TunnelCardItem[];
  targetProgress: number;
  onProgressChange: (nextProgress: number) => void;
  onHoverItem?: (item: TunnelCardItem | null) => void;
  onSelectItem: (item: TunnelCardItem) => void;
}

const TWO_PI = Math.PI * 2;
const clamp = (v: number, min: number, max: number) =>
  v < min ? min : v > max ? max : v;

const seeded = (i: number, salt: number) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const mat4 = () => new Float32Array(16);

const perspective = (
  out: Float32Array,
  fovDeg: number,
  aspect: number,
  near: number,
  far: number
) => {
  const f = 1 / Math.tan((fovDeg * Math.PI) / 360);
  out[0] = f / aspect;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = 0;
  out[5] = f;
  out[6] = 0;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  out[10] = (far + near) / (near - far);
  out[11] = -1;
  out[12] = 0;
  out[13] = 0;
  out[14] = (2 * far * near) / (near - far);
  out[15] = 0;
  return out;
};

const multiply = (out: Float32Array, a: Float32Array, b: Float32Array) => {
  for (let c = 0; c < 4; c++) {
    const b0 = b[c * 4];
    const b1 = b[c * 4 + 1];
    const b2 = b[c * 4 + 2];
    const b3 = b[c * 4 + 3];
    out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
};

const VERT = `
  attribute vec2 aPos;
  attribute vec2 aUv;
  uniform mat4 uMVP;
  varying vec2 vUv;
  void main() {
    vUv = aUv;
    gl_Position = uMVP * vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform vec2 uRepeat;
  uniform vec2 uOffset;
  uniform float uOpacity;
  uniform float uRadius;
  uniform float uAspect;
  uniform float uHasMap;
  uniform float uHover;

  float roundedMask(vec2 uv, float r, float aspect) {
    vec2 p = vec2(uv.x * aspect, uv.y);
    vec2 halfSize = vec2(aspect, 1.0) * 0.5;
    vec2 c = p - halfSize;
    vec2 q = abs(c) - (halfSize - vec2(r));
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    return 1.0 - smoothstep(-0.005, 0.005, d);
  }

  float borderMask(vec2 uv, float r, float aspect, float thickness) {
    vec2 p = vec2(uv.x * aspect, uv.y);
    vec2 halfSize = vec2(aspect, 1.0) * 0.5;
    vec2 c = p - halfSize;
    vec2 q = abs(c) - (halfSize - vec2(r));
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    float outer = 1.0 - smoothstep(-0.004, 0.004, d);
    float inner = 1.0 - smoothstep(-0.004, 0.004, d + thickness);
    return clamp(outer - inner, 0.0, 1.0);
  }

  void main() {
    vec2 uv = vUv * uRepeat + uOffset;
    vec4 sampled = texture2D(uMap, uv);
    vec4 tex = mix(vec4(0.11, 0.11, 0.12, 1.0), sampled, uHasMap);
    float mask = roundedMask(vUv, uRadius, uAspect);
    float rim = borderMask(vUv, uRadius, uAspect, mix(0.006, 0.014, uHover));
    vec3 rimColor = mix(vec3(0.45, 0.45, 0.48), vec3(0.92, 0.24, 0.22), uHover);
    vec3 color = mix(tex.rgb * mix(0.95, 1.08, uHover), rimColor, rim * mix(0.22, 0.72, uHover));
    float a = tex.a * uOpacity * mask;
    if (a <= 0.001) discard;
    gl_FragColor = vec4(color, a);
  }
`;

/** Stark editorial monochrome + crimson card texture for non-photo tunnel items */
function renderAppleDataCardCanvas(item: TunnelCardItem): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const accentHex = item.accent === "emerald" ? "#e5e5e7" : "#e53935";

  // Matte obsidian editorial surface
  ctx.fillStyle = "#0a0a0b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Single razor-thin top rule
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, canvas.width, 4);

  // Quiet uppercase kicker
  ctx.fillStyle = accentHex;
  ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(item.badge.toUpperCase(), 64, 92);

  // Stark editorial metric or title
  if (item.metricText) {
    ctx.fillStyle = "#fafafa";
    ctx.font = "700 136px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.fillText(item.metricText, 60, 268);

    ctx.fillStyle = "#fafafa";
    ctx.font = "600 38px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.fillText(item.title, 64, 342);
  } else {
    ctx.fillStyle = "#fafafa";
    ctx.font = "700 64px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.fillText(item.title, 64, 240);
  }

  // Editorial subtitle
  ctx.fillStyle = "#9ca3af";
  ctx.font = "400 26px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
  const words = item.subtitle.split(" ");
  let line = "";
  let y = item.metricText ? 404 : 316;
  const maxWidth = 820;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), 64, y);
      line = words[n] + " ";
      y += 38;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), 64, y);

  // Minimal hairline footer rule
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(64, 528, 832, 1);

  return canvas;
}

/** Pure, gallery-grade cover-cropped photo card (clean like Framer Tunnel Gallery) */
function renderCleanPhotoCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const targetAspect = canvas.width / canvas.height;
  const imgAspect = img.naturalWidth / img.naturalHeight;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (imgAspect > targetAspect) {
    sw = img.naturalHeight * targetAspect;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / targetAspect;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

  // Very subtle dark bottom glaze so the tunnel feels cohesive
  const glaze = ctx.createLinearGradient(0, 380, 0, canvas.height);
  glaze.addColorStop(0, "rgba(0,0,0,0)");
  glaze.addColorStop(1, "rgba(0,0,0,0.38)");
  ctx.fillStyle = glaze;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  return canvas;
}

interface PlaneMesh {
  index: number;
  item: TunnelCardItem;
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  scaleX: number;
  scaleY: number;
  repeatX: number;
  repeatY: number;
  offsetX: number;
  offsetY: number;
  opacity: number;
  hoverAmount: number;
  hasMap: number;
  tex: WebGLTexture | null;
  ax: [number, number, number];
  ay: [number, number, number];
  az: [number, number, number];
  model: Float32Array;
  mvp: Float32Array;
}

export function WebGLTunnelGallery({
  items,
  targetProgress,
  onProgressChange,
  onHoverItem,
  onSelectItem,
}: WebGLTunnelGalleryProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(targetProgress);
  const callbacksRef = useRef({ onHoverItem, onSelectItem, onProgressChange });

  useEffect(() => {
    progressRef.current = targetProgress;
  }, [targetProgress]);

  useEffect(() => {
    callbacksRef.current = { onHoverItem, onSelectItem, onProgressChange };
  }, [onHoverItem, onSelectItem, onProgressChange]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || items.length === 0) return;

    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    mount.appendChild(canvas);

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      mount.removeChild(canvas);
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const aPos = gl.getAttribLocation(program, "aPos");
    const aUv = gl.getAttribLocation(program, "aUv");
    const uMVP = gl.getUniformLocation(program, "uMVP");
    const uMap = gl.getUniformLocation(program, "uMap");
    const uRepeat = gl.getUniformLocation(program, "uRepeat");
    const uOffset = gl.getUniformLocation(program, "uOffset");
    const uOpacity = gl.getUniformLocation(program, "uOpacity");
    const uRadius = gl.getUniformLocation(program, "uRadius");
    const uAspect = gl.getUniformLocation(program, "uAspect");
    const uHasMap = gl.getUniformLocation(program, "uHasMap");
    const uHover = gl.getUniformLocation(program, "uHover");

    const quad = new Float32Array([
      -0.5, -0.5, 0, 0,
      0.5, -0.5, 1, 0,
      -0.5, 0.5, 0, 1,
      0.5, 0.5, 1, 1,
    ]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8);

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(
      gl.SRC_ALPHA,
      gl.ONE_MINUS_SRC_ALPHA,
      gl.ONE,
      gl.ONE_MINUS_SRC_ALPHA
    );
    gl.clearColor(0, 0, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.uniform1i(uMap, 0);
    gl.activeTexture(gl.TEXTURE0);

    const blankTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, blankTex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([24, 24, 26, 255])
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const makeTextureFromSource = (source: TexImageSource) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        source
      );
      return tex;
    };

    // EXACT SPATIAL.PNG HOLLOW CIRCULAR TUNNEL GEOMETRY
    // Large inner radius (9.8) relative to shorter depthRange (46) guarantees a massive pure-black circle in the center.
    const objectWidth = 2.65;
    const objectHeight = 1.65;
    const planeAspect = objectWidth / objectHeight;
    const radius = 0.14;
    const normalisedRadius = clamp(
      radius / Math.min(objectWidth, objectHeight),
      0,
      0.5
    );
    const particleCount = 64;
    const ringInner = 9.8;
    const ringOuter = 17.6;
    const verticalSquash = 0.92;
    const depthRange = 46;
    const FOV = 60;
    const NEAR_CUT = 5.0;
    // Steep inward funnel tilt so cards visibly curve around the huge hollow center circle
    const funnelAmount = 0.88;
    const funnelRad = (1 - clamp(funnelAmount, 0, 1)) * Math.PI * 0.5;
    const ca = Math.cos(funnelRad);
    const sa = Math.sin(funnelRad);

    gl.uniform1f(uRadius, normalisedRadius);
    gl.uniform1f(uAspect, planeAspect);

    let disposed = false;
    const texByItemId = new Map<string, WebGLTexture>();
    const createdTextures: WebGLTexture[] = [];

    items.forEach((item) => {
      if (!item.image) {
        const c = renderAppleDataCardCanvas(item);
        const tex = makeTextureFromSource(c);
        if (tex) {
          texByItemId.set(item.id, tex);
          createdTextures.push(tex);
        }
      } else {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (disposed) return;
          const c = renderCleanPhotoCanvas(img);
          const tex = makeTextureFromSource(c);
          if (tex) {
            texByItemId.set(item.id, tex);
            createdTextures.push(tex);
            meshes.forEach((m) => {
              if (m.item.id === item.id) {
                m.tex = tex;
                m.hasMap = 1;
              }
            });
          }
        };
        img.src = item.image;
      }
    });

    // Build wide hollow circular ring matching spatial.png (evenly distributed by area outside ringInner)
    const meshes: PlaneMesh[] = [];

    for (let i = 0; i < particleCount; i++) {
      const item = items[i % items.length];
      const angle = seeded(i, 1) * TWO_PI;
      const rr = ringInner + Math.sqrt(seeded(i, 2)) * (ringOuter - ringInner);
      const baseX = Math.cos(angle) * rr;
      const baseY = Math.sin(angle) * rr * verticalSquash;
      const zPos = -depthRange * ((i + 0.5) / particleCount);
      const existingTex = texByItemId.get(item.id) ?? null;

      meshes.push({
        index: i,
        item,
        x: baseX,
        y: baseY,
        z: zPos,
        baseX,
        baseY,
        scaleX: 1,
        scaleY: 1,
        repeatX: 1,
        repeatY: 1,
        offsetX: 0,
        offsetY: 0,
        opacity: 0,
        hoverAmount: 0,
        hasMap: existingTex ? 1 : 0,
        tex: existingTex,
        ax: [1, 0, 0],
        ay: [0, 1, 0],
        az: [0, 0, 1],
        model: mat4(),
        mvp: mat4(),
      });
    }

    const order = meshes.slice();

    // Decoupled motion:
    // 1) ambientTravel runs continuously so the tunnel is ALWAYS gently moving even when idle
    // 2) storyProgress (0..1) ONLY moves on user scroll/drag/touch or chapter click
    const STORY_TRAVEL = 78;
    let ambientTravel = 0;
    let currentScroll = progressRef.current * STORY_TRAVEL;
    let prevTotalTravel = currentScroll;

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let hovered: PlaneMesh | null = null;
    let lastReportedHoverId: string | null = null;
    let dragging = false;
    let dragMoved = 0;
    let dragLastY = 0;
    let ndcX = 2;
    let ndcY = 2;
    let touchLast = 0;
    let touchMoved = 0;
    let touchStartTarget: EventTarget | null = null;
    let touchStartedOnMount = false;

    const advanceProgress = (deltaProgress: number) => {
      const next = clamp(progressRef.current + deltaProgress, 0, 1);
      if (next !== progressRef.current) {
        progressRef.current = next;
        callbacksRef.current.onProgressChange(next);
      }
    };

    /** Returns true if an open modal or scrollable overlay container should consume this vertical scroll instead of the 3D tunnel. */
    const shouldYieldScroll = (
      target: EventTarget | null,
      deltaY: number
    ): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      if (target.closest('[role="dialog"]')) return true;
      if (target.closest('[data-video-player="true"]')) return true;
      if (target.tagName === "IFRAME") return true;

      let el: HTMLElement | null = target;
      while (el && el !== document.body && el !== mount) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
          (overflowY === "auto" || overflowY === "scroll") &&
          el.scrollHeight > el.clientHeight + 2
        ) {
          if (
            deltaY > 0 &&
            el.scrollTop + el.clientHeight < el.scrollHeight - 2
          ) {
            return true;
          }
          if (deltaY < 0 && el.scrollTop > 2) {
            return true;
          }
        }
        el = el.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (shouldYieldScroll(e.target, e.deltaY)) return;
      e.preventDefault();
      advanceProgress(e.deltaY * 0.00028);
    };

    const updateNdcFromClient = (clientX: number, clientY: number) => {
      const rect = mount.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      pointerX = nx * 2 - 1;
      pointerY = -(ny * 2 - 1);
      ndcX = pointerX;
      ndcY = pointerY;
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      touchLast = t.clientY;
      touchMoved = 0;
      touchStartTarget = e.target;
      touchStartedOnMount =
        e.target === mount ||
        (e.target instanceof Node && mount.contains(e.target));
      if (touchStartedOnMount) {
        updateNdcFromClient(t.clientX, t.clientY);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const dy = touchLast - t.clientY;
      touchLast = t.clientY;
      if (shouldYieldScroll(touchStartTarget ?? e.target, dy)) return;
      e.preventDefault();
      touchMoved += Math.abs(dy);
      advanceProgress(dy * 0.0011);
    };

    const onTouchEnd = () => {
      if (touchStartedOnMount && touchMoved < 10 && hovered) {
        callbacksRef.current.onSelectItem(hovered.item);
      }
      touchStartTarget = null;
      touchStartedOnMount = false;
      ndcX = 2;
      ndcY = 2;
      pointerX = 0;
      pointerY = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      dragging = true;
      dragMoved = 0;
      dragLastY = e.clientY;
      mount.style.cursor = "grabbing";
      try {
        mount.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const endDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      mount.style.cursor = hovered ? "pointer" : "grab";
      try {
        mount.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      pointerX = nx * 2 - 1;
      pointerY = -(ny * 2 - 1);
      ndcX = pointerX;
      ndcY = pointerY;
      if (dragging) {
        const dy = dragLastY - e.clientY;
        dragMoved += Math.abs(dy);
        advanceProgress(dy * 0.00095);
        dragLastY = e.clientY;
      }
    };

    const onPointerLeave = () => {
      ndcX = 2;
      ndcY = 2;
      pointerX = 0;
      pointerY = 0;
    };

    const onClick = () => {
      if (dragMoved > 6) return;
      if (hovered) {
        callbacksRef.current.onSelectItem(hovered.item);
      }
    };

    mount.style.cursor = "grab";
    mount.style.touchAction = "none";
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    mount.addEventListener("pointerdown", onPointerDown);
    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerup", endDrag);
    mount.addEventListener("pointercancel", endDrag);
    mount.addEventListener("pointerleave", onPointerLeave);
    mount.addEventListener("click", onClick);

    let width = 1;
    let height = 1;
    let aspect = 1;

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      aspect = width / height;
      gl.viewport(0, 0, width, height);
    };

    resize();
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(mount);
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);

    const projection = mat4();
    const view = mat4();
    const viewProj = mat4();

    let rafId = 0;
    let lastTime = performance.now();
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(3, Math.max(0.2, (now - lastTime) / 16.667));
      lastTime = now;

      // Always glide smoothly forward even when the user is not scrolling
      if (!reduced) {
        ambientTravel += 0.032 * dt;
      }

      const targetScroll = progressRef.current * STORY_TRAVEL;
      currentScroll += (targetScroll - currentScroll) * 0.09 * dt;

      const totalTravel = currentScroll + ambientTravel;
      const delta = totalTravel - prevTotalTravel;
      prevTotalTravel = totalTravel;

      // Subtle, restrained Apple-style mouse parallax
      smoothX += (pointerX * 0.65 - smoothX) * 0.05 * dt;
      smoothY += (pointerY * 0.65 - smoothY) * 0.05 * dt;
      const groupX = -smoothX;
      const groupY = -smoothY;
      const camRotY = smoothX * 0.016;
      const camRotX = smoothY * 0.016;

      const a = Math.cos(camRotX);
      const b = Math.sin(camRotX);
      const c = Math.cos(camRotY);
      const d = Math.sin(camRotY);

      const r00 = c;
      const r01 = b * d;
      const r02 = -a * d;
      const r10 = 0;
      const r11 = a;
      const r12 = b;
      const r20 = d;
      const r21 = -b * c;
      const r22 = a * c;

      view[0] = r00;
      view[1] = r10;
      view[2] = r20;
      view[3] = 0;
      view[4] = r01;
      view[5] = r11;
      view[6] = r21;
      view[7] = 0;
      view[8] = r02;
      view[9] = r12;
      view[10] = r22;
      view[11] = 0;
      view[12] = 0;
      view[13] = 0;
      view[14] = 0;
      view[15] = 1;

      // Adapt FOV smoothly on portrait phones & narrow tablets so the full 360° spatial ring remains visible
      const effectiveFov =
        aspect < 1 ? clamp(FOV / Math.pow(aspect, 0.42), FOV, 94) : FOV;

      perspective(projection, effectiveFov, aspect, 0.1, depthRange + 60);
      multiply(viewProj, projection, view);

      for (let i = 0; i < meshes.length; i++) {
        const m = meshes[i];
        m.z += delta;
        if (m.z > NEAR_CUT) {
          m.z -= depthRange + NEAR_CUT;
        } else if (m.z < -depthRange) {
          m.z += depthRange + NEAR_CUT;
        }

        const z = m.z;
        m.x = m.baseX;
        m.y = m.baseY;

        // Funnel orientation: turn each plane inward along the circular cylinder wall
        const dx = -m.x;
        const dy = -m.y;
        const len = Math.hypot(dx, dy) || 1;
        let zx = (dx / len) * ca;
        let zy = (dy / len) * ca;
        let zz = sa;
        const zl = Math.hypot(zx, zy, zz) || 1;
        zx /= zl;
        zy /= zl;
        zz /= zl;

        if (zx === 0 && zz === 0) zx = 1e-4;
        let xx = zz;
        const xy = 0;
        let xz = -zx;
        const xl = Math.hypot(xx, xy, xz) || 1;
        xx /= xl;
        xz /= xl;

        const yx = zy * xz - zz * xy;
        const yy = zz * xx - zx * xz;
        const yz = zx * xy - zy * xx;

        m.ax[0] = xx;
        m.ax[1] = xy;
        m.ax[2] = xz;
        m.ay[0] = yx;
        m.ay[1] = yy;
        m.ay[2] = yz;
        m.az[0] = zx;
        m.az[1] = zy;
        m.az[2] = zz;

        const targetHover = hovered === m ? 1 : 0;
        m.hoverAmount += (targetHover - m.hoverAmount) * 0.14 * dt;
        const boost = 1 + m.hoverAmount * 0.06;

        const sx = objectWidth * m.scaleX * boost;
        const sy = objectHeight * m.scaleY * boost;

        const mm = m.model;
        mm[0] = xx * sx;
        mm[1] = xy * sx;
        mm[2] = xz * sx;
        mm[3] = 0;
        mm[4] = yx * sy;
        mm[5] = yy * sy;
        mm[6] = yz * sy;
        mm[7] = 0;
        mm[8] = zx;
        mm[9] = zy;
        mm[10] = zz;
        mm[11] = 0;
        mm[12] = m.x + groupX;
        mm[13] = m.y + groupY;
        mm[14] = z;
        mm[15] = 1;

        // Fade out cleanly into pure black before planes shrink into the middle
        const fadeIn = clamp((z + depthRange - 4) / 18, 0, 1);
        const fadeOut = clamp((NEAR_CUT - z) / 6.0, 0, 1);
        m.opacity = fadeIn * fadeOut;

        multiply(m.mvp, viewProj, mm);
      }

      // Exact oriented-plane WebGL raycasting
      let best: PlaneMesh | null = null;
      if (ndcX >= -1 && ndcX <= 1 && ndcY >= -1 && ndcY <= 1) {
        const tanHalf = Math.tan((effectiveFov * Math.PI) / 360);
        const cdx = ndcX * tanHalf * aspect;
        const cdy = ndcY * tanHalf;
        const cdz = -1;

        let rdx = r00 * cdx + r01 * cdy + r02 * cdz;
        let rdy = r10 * cdx + r11 * cdy + r12 * cdz;
        let rdz = r20 * cdx + r21 * cdy + r22 * cdz;
        const rl = Math.hypot(rdx, rdy, rdz) || 1;
        rdx /= rl;
        rdy /= rl;
        rdz /= rl;

        let bestT = Infinity;
        for (let i = 0; i < meshes.length; i++) {
          const m = meshes[i];
          if (m.opacity <= 0.08) continue;
          const nx = m.az[0];
          const ny = m.az[1];
          const nz = m.az[2];
          const denom = rdx * nx + rdy * ny + rdz * nz;
          if (Math.abs(denom) < 1e-6) continue;
          const px = m.x + groupX;
          const py = m.y + groupY;
          const pz = m.z;
          const t = (px * nx + py * ny + pz * nz) / denom;
          if (t <= 0 || t >= bestT) continue;

          const hx = rdx * t - px;
          const hy = rdy * t - py;
          const hz = rdz * t - pz;

          const u = hx * m.ax[0] + hy * m.ax[1] + hz * m.ax[2];
          const v = hx * m.ay[0] + hy * m.ay[1] + hz * m.ay[2];

          if (
            Math.abs(u) <= objectWidth * 0.5 &&
            Math.abs(v) <= objectHeight * 0.5
          ) {
            bestT = t;
            best = m;
          }
        }
      }

      hovered = best;
      if (!dragging) {
        mount.style.cursor = hovered ? "pointer" : "grab";
      }

      const nextHoverId = hovered ? hovered.item.id : null;
      if (nextHoverId !== lastReportedHoverId) {
        lastReportedHoverId = nextHoverId;
        callbacksRef.current.onHoverItem?.(hovered ? hovered.item : null);
      }

      order.sort((m1, m2) => m1.z - m2.z);

      gl.clear(gl.COLOR_BUFFER_BIT);
      for (let i = 0; i < order.length; i++) {
        const m = order[i];
        if (m.opacity <= 0.004) continue;
        gl.bindTexture(gl.TEXTURE_2D, m.tex || blankTex);
        gl.uniformMatrix4fv(uMVP, false, m.mvp);
        gl.uniform2f(uRepeat, m.repeatX, m.repeatY);
        gl.uniform2f(uOffset, m.offsetX, m.offsetY);
        gl.uniform1f(uOpacity, m.opacity);
        gl.uniform1f(uHasMap, m.hasMap);
        gl.uniform1f(uHover, m.hoverAmount);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      mount.removeEventListener("pointerdown", onPointerDown);
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerup", endDrag);
      mount.removeEventListener("pointercancel", endDrag);
      mount.removeEventListener("pointerleave", onPointerLeave);
      mount.removeEventListener("click", onClick);
      createdTextures.forEach((t) => gl.deleteTexture(t));
      if (blankTex) gl.deleteTexture(blankTex);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      if (canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }
    };
  }, [items]);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive circular 3D cybersecurity tunnel gallery"
      className="h-full w-full touch-none"
    />
  );
}
