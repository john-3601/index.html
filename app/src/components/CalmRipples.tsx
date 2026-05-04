import { useEffect, useRef } from "react";

const vertexShaderSource = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision highp float;
uniform float time;
uniform vec2 resolution;
uniform vec2 rippleCenter;

float waterCaustic(vec2 p, float t) {
  float c = cos(t * 0.02);
  float s = sin(t * 0.02);
  vec2 p1 = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  float c2 = cos(-t * 0.03);
  float s2 = sin(-t * 0.03);
  vec2 p2 = vec2(p1.x * 1.5 * c2 - p1.y * 1.5 * s2, p1.x * 1.5 * s2 + p1.y * 1.5 * c2);
  float v1 = sin(p2.x + t * 0.1);
  float v2 = cos(p2.y * 0.8 - t * 0.08);
  return clamp(v1 * 0.5 + v2 * 0.5, 0.0, 1.0);
}

float ripple(vec2 p, vec2 center, float t, float aspect) {
  vec2 adjustedP = vec2(p.x, p.y * aspect);
  vec2 adjustedCenter = vec2(center.x, center.y * aspect);
  float d = length(adjustedP - adjustedCenter);
  float timeSinceClick = max(t - 0.0, 0.0);
  if (timeSinceClick > 3.0) return 0.0;
  float waveSpeed = 1.5;
  float waveFront = timeSinceClick * waveSpeed;
  float waveWidth = 0.3 + timeSinceClick * 0.15;
  float decay = 1.0 - timeSinceClick / 3.0;
  float distFromWave = abs(d - waveFront);
  float sharpness = 3.0 / (1.0 + timeSinceClick * 0.5);
  float rippleLine = exp(-distFromWave * distFromWave * sharpness);
  return rippleLine * decay * 0.5;
}

void main() {
  vec2 p = gl_FragCoord.xy - resolution * 0.5;
  float t = time * 0.1;
  float aspect = resolution.y / resolution.x;
  float caustic = waterCaustic(p, t);
  float disturbance = ripple(p, rippleCenter, time, aspect);
  float combined = caustic * 0.3 + disturbance;
  vec3 baseColor = vec3(0.06, 0.09, 0.16);
  vec3 blueTint = vec3(0.1, 0.2, 0.3);
  vec3 color = baseColor + blueTint * combined;
  float vignette = 1.0 - dot(p, p) * 0.00005;
  vignette = clamp(vignette, 0.3, 1.0);
  gl_FragColor = vec4(color * vignette, 1.0);
}
`;

export default function CalmRipples() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const timeRef = useRef(0);
  const rafRef = useRef(0);
  const rippleCenterRef = useRef(new Float32Array([0, 0]));
  const rippleTimeRef = useRef(0);
  const rippleActiveRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;
    glRef.current = gl;

    const compileShader = (type: number, source: string) => {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const timeUniform = gl.getUniformLocation(program, "time");
    const resolutionUniform = gl.getUniformLocation(program, "resolution");
    const rippleCenterUniform = gl.getUniformLocation(program, "rippleCenter");

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolutionUniform, canvas.width, canvas.height);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const render = () => {
      timeRef.current += 0.016;
      gl.uniform1f(timeUniform, timeRef.current);

      if (rippleActiveRef.current) {
        gl.uniform2f(rippleCenterUniform, rippleCenterRef.current[0], rippleCenterRef.current[1]);
      } else {
        gl.uniform2f(rippleCenterUniform, -9999, -9999);
      }

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafRef.current = requestAnimationFrame(render);
    };
    rafRef.current = requestAnimationFrame(render);

    const rippleDisturbance = (x: number, y: number) => {
      rippleCenterRef.current[0] = x;
      rippleCenterRef.current[1] = y;
      rippleTimeRef.current = timeRef.current;
      rippleActiveRef.current = true;
      setTimeout(() => {
        if (timeRef.current - rippleTimeRef.current >= 3.0) {
          rippleActiveRef.current = false;
        }
      }, 3200);
    };

    const onClick = (e: MouseEvent | TouchEvent) => {
      const evt = "touches" in e ? e.touches[0] : e;
      rippleDisturbance(evt.clientX, window.innerHeight - evt.clientY);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("touchstart", onClick, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("click", onClick);
      document.removeEventListener("touchstart", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
