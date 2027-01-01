import { useEffect, useRef } from "react";

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uScroll;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}
float fbm(vec2 p){
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}
float dither(vec2 p){
  return fract(52.9829189 * fract(dot(floor(p), vec2(0.06711056, 0.00583715))));
}
float field(vec2 p){
  float t = uTime * 0.05;
  vec2 q = p + 0.28 * vec2(fbm(p * 1.1 + vec2(t, -t)), fbm(p * 1.1 - vec2(t, t)));
  vec2 m = uMouse * 2.0 - 1.0;
  m.y = -m.y;
  float f = 0.42 / (0.7 + length(q - m) * 2.4)
          + 0.28 / (0.85 + length(q - vec2(sin(t * 0.7) * 0.6, cos(t * 0.5) * 0.4)) * 2.1)
          + 0.22 / (0.95 + length(q + vec2(cos(t * 0.6) * 0.55, sin(t * 0.8) * 0.45)) * 2.2);
  f += 0.08 * fbm(p * 0.8 + t);
  return f;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
  float f = field(uv);
  float edge = smoothstep(0.15, 1.25, length(uv));
  f = f * (0.22 + 0.9 * edge) + uScroll * 0.08;
  f = clamp(f, 0.0, 1.0);
  float q = clamp(floor(f * 6.0 + (dither(gl_FragCoord.xy) - 0.5) * 0.85) / 6.0, 0.0, 0.7);
  vec3 paper = vec3(0.910, 0.902, 0.875);
  vec3 mid = vec3(0.62, 0.60, 0.55);
  vec3 ink = vec3(0.24, 0.23, 0.21);
  vec3 col = q < 0.5 ? mix(paper, mid, q * 2.0) : mix(mid, ink, (q - 0.5) * 2.0);
  fragColor = vec4(col, 1.0);
}
`;

export function FieldCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "aPos");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);

    const uTime = gl.getUniformLocation(program, "uTime");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uMouse = gl.getUniformLocation(program, "uMouse");
    const uScroll = gl.getUniformLocation(program, "uScroll");

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let scroll = 0;
    const onPointer = (event: PointerEvent) => {
      mouse.tx = event.clientX / Math.max(1, window.innerWidth);
      mouse.ty = event.clientY / Math.max(1, window.innerHeight);
    };
    const onScroll = () => {
      const span = document.documentElement.scrollHeight - window.innerHeight;
      scroll = span > 0 ? window.scrollY / span : 0;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let start = performance.now();
    const resize = () => {
      const scale = window.innerWidth < 800 ? 0.45 : 0.62;
      const width = Math.max(2, Math.floor(window.innerWidth * scale));
      const height = Math.max(2, Math.floor(window.innerHeight * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      if (!document.hidden) {
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        gl.uniform1f(uTime, (now - start) / 1000);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.uniform1f(uScroll, scroll);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return <canvas ref={ref} className="field-canvas" aria-hidden="true" />;
}
