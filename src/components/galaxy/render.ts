import { makeGalaxy } from "./stars";

const vertex = `
  attribute vec3 position;
  attribute float diameter;
  attribute vec4 tint;
  uniform vec2 view;
  uniform vec2 rotation;
  uniform float pixelRatio;
  varying vec4 color;
  void main() {
    float c = cos(rotation.x), s = sin(rotation.x);
    vec3 p = vec3(position.x*c-position.z*s, position.y, position.x*s+position.z*c);
    float ct = cos(rotation.y), st = sin(rotation.y);
    vec3 tilted = vec3(p.x, p.y*ct+p.z*st, -p.y*st+p.z*ct);
    float lens = 2.8 / (3.1 - tilted.z*.5);
    vec2 screen = vec2(tilted.x*.961 - tilted.y*.276, tilted.x*.276 + tilted.y*.961);
    gl_Position = vec4(screen*lens*view, 0.0, 1.0);
    gl_PointSize = max(1.0, diameter*lens*pixelRatio);
    color = tint;
  }`;
const fragment = `
  precision mediump float;
  varying vec4 color;
  void main() {
    vec2 d = gl_PointCoord * 2.0 - 1.0;
    float r = dot(d,d);
    if (r > 1.0) discard;
    float glow = exp(-3.8*r) * (1.0-r);
    gl_FragColor = vec4(color.rgb, color.a*glow);
  }`;

export function createGalaxyRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, depth: false, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  const shaders: WebGLShader[] = [];
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (shader) {
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
  }
  gl.linkProgram(program);
  shaders.forEach(shader => gl.deleteShader(shader));
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const buffer = gl.createBuffer();
  if (!buffer) { gl.deleteProgram(program); return null; }
  const stars = makeGalaxy();
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, stars, gl.STATIC_DRAW);
  for (const [name, size, offset] of [["position", 3, 0], ["diameter", 1, 12], ["tint", 4, 16]] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset);
  }
  const view = gl.getUniformLocation(program, "view");
  const rotation = gl.getUniformLocation(program, "rotation");
  const pixelRatio = gl.getUniformLocation(program, "pixelRatio");
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
  gl.clearColor(0, 0, 0, 0);
  return {
    draw(angle: number, tilt: number) {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.round(width * ratio), h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(view, .94, .94 * w / h);
      gl.uniform2f(rotation, angle, tilt);
      gl.uniform1f(pixelRatio, ratio * width / 600);
      gl.drawArrays(gl.POINTS, 0, stars.length / 8);
    },
    dispose() { gl.deleteBuffer(buffer); gl.deleteProgram(program); },
  };
}
