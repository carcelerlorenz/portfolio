// "Alon" portrait reveal: the second photo spreads out like a wave from where it was
// triggered. Behind the wavefront the image ripples like water, and the front itself
// catches a thin gold/white highlight. Plain WebGL (no library). Returns null when
// WebGL is unavailable so the caller can fall back to a CSS crossfade.

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5); // top-left origin, like the <img>
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
uniform sampler2D uA;      // first photo
uniform sampler2D uB;      // second photo
uniform vec4 uFitA;        // object-fit: cover mapping (scale.xy, offset.xy)
uniform vec4 uFitB;
uniform float uT;          // 0 = first photo, 1 = second photo (eased)
uniform vec2 uOrigin;      // where the wave starts, in 0..1 box coordinates
uniform float uAspect;     // box width / height
uniform float uReach;      // distance from origin to the farthest corner
uniform vec3 uEdge;        // highlight colour
varying vec2 vUv;

void main() {
  vec2 d = (vUv - uOrigin) * vec2(uAspect, 1.0);
  float dist = length(d);
  float ang = atan(d.y, d.x);

  // wavefront radius, with a soft irregular edge so it isn't a perfect circle
  float front = uT * (uReach + 0.18);
  front += 0.018 * sin(ang * 5.0 + uT * 9.0) + 0.01 * sin(ang * 11.0 - uT * 7.0);
  float x = dist - front;                       // < 0 inside the wave

  float live = step(0.001, uT) * step(uT, 0.999);

  // water ripples trailing just behind the front, fading out
  float ripple = sin(x * 70.0) * exp(-abs(x) * 11.0) * live;
  vec2 dir = dist > 0.0001 ? (d / dist) / vec2(uAspect, 1.0) : vec2(0.0);
  vec2 uv = vUv + dir * ripple * 0.012;

  vec3 a = texture2D(uA, uv * uFitA.xy + uFitA.zw).rgb;
  vec3 b = texture2D(uB, uv * uFitB.xy + uFitB.zw).rgb;

  float k = smoothstep(-0.012, 0.012, x);       // 1 = outside (still first photo)
  vec3 col = mix(b, a, k);

  // light on the ripple crests + a thin glowing line on the front
  col *= 1.0 + ripple * 0.08;
  float rim = exp(-pow(x / 0.01, 2.0)) * live;
  float glow = exp(-pow(x / 0.035, 2.0)) * live;
  col = mix(col, uEdge, rim * 0.6);
  col += uEdge * glow * 0.1 + vec3(1.0) * rim * 0.18;
  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

const hexToRgb = (hex) => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255];
};

// object-fit: cover + object-position for an image drawn into a w×h box
function coverFit(img, w, h, posX, posY) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
  return [w / dw, h / dh, ((dw - w) * posX) / dw, ((dh - h) * posY) / dh];
}

export function mountPortraitRipple(canvas, imgA, imgB, { duration = 1400, glow = "#f2b705", posA = [0.5, 0.25], posB = [0.5, 0.2] } = {}) {
  let gl;
  try {
    gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false });
  } catch { return null; }
  if (!gl) return null;

  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  } catch { return null; }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const texture = (img, unit) => {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    return tex;
  };
  const texA = texture(imgA, 0);
  const texB = texture(imgB, 1);

  const u = (name) => gl.getUniformLocation(prog, name);
  gl.uniform1i(u("uA"), 0);
  gl.uniform1i(u("uB"), 1);
  gl.uniform3fv(u("uEdge"), hexToRgb(glow));
  const uT = u("uT"), uFitA = u("uFitA"), uFitB = u("uFitB");
  const uOrigin = u("uOrigin"), uAspect = u("uAspect"), uReach = u("uReach");

  let t = 0, target = 0, raf = 0, last = 0;
  let origin = [0.5, 1];
  let aspect = 1;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setOrigin = ([ox, oy]) => {
    origin = [Math.min(1, Math.max(0, ox)), Math.min(1, Math.max(0, oy))];
    // farthest corner from the origin, in the same aspect-corrected units as the shader
    const reach = Math.max(
      ...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy]) => Math.hypot((cx - origin[0]) * aspect, cy - origin[1]))
    );
    gl.uniform2fv(uOrigin, origin);
    gl.uniform1f(uReach, reach);
  };

  const draw = () => {
    gl.uniform1f(uT, t * t * (3 - 2 * t)); // ease in-out
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    aspect = w / h;
    gl.uniform1f(uAspect, aspect);
    gl.uniform4fv(uFitA, coverFit(imgA, w, h, ...posA));
    gl.uniform4fv(uFitB, coverFit(imgB, w, h, ...posB));
    setOrigin(origin);
    draw();
  };

  const tick = (now) => {
    const dt = Math.min(now - last, 50);
    last = now;
    const step = dt / duration;
    t = target > t ? Math.min(target, t + step) : Math.max(target, t - step);
    draw();
    raf = t !== target ? requestAnimationFrame(tick) : 0;
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  return {
    // second: show the 2nd photo? from: [x, y] in 0..1 box coordinates (optional)
    show(second, from) {
      if (from) setOrigin(from);
      target = second ? 1 : 0;
      if (reduce) { t = target; draw(); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.deleteTexture(texA);
      gl.deleteTexture(texB);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
