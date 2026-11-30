export const MOOD_VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

// Unified photo-palette + mood-texture shader:
// Modes:
// 0 = Nostalgic (classic domain-warped film FBM — mood-field.glsl)
// 1 = Romantic (luminous silk bloom & soft halation glow)
// 2 = Erotic (deep chiaroscuro molten velvet & sinuous heat fold)
// 3 = Sad (rain-streaked misty window glass & vertical watercolor wash)
// 4 = Tender (airy linen weave & soft sunlit caustics)
// 5 = Restless (kinetic fluted glass refraction & turbulent ridges)
// 6 = Hopeful (rising dawn light rays & atmospheric horizon bands)
// 7 = Wry (editorial risograph stipple & crisp topographic print contours)
export const MOOD_FRAGMENT_SHADER = `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_colorA;
uniform vec3 u_colorB;
uniform vec3 u_colorC;
uniform float u_scale;
uniform float u_grain;
uniform float u_seed;
uniform float u_prevMode;
uniform float u_nextMode;
uniform float u_modeMix;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = p * 2.03 + vec2(17.1, 9.3);
    amp *= 0.5;
  }
  return v;
}

vec3 renderTexture(float mode, vec2 uv, float aspect, float t, float g) {
  vec2 baseP = vec2(uv.x * aspect, uv.y) * u_scale + u_seed;

  // 0: Nostalgic — classic domain-warped film FBM (exact mood-field.glsl)
  if (mode < 0.5) {
    vec2 q = vec2(fbm(baseP + vec2(t, -t)), fbm(baseP + vec2(5.2, 1.3) - t));
    float f = fbm(baseP + 2.2 * q);
    vec3 col = mix(u_colorA, u_colorB, smoothstep(0.25, 0.75, f));
    col = mix(col, u_colorC, smoothstep(0.35, 0.85, q.x) * 0.75);
    return col + g * u_grain;
  }

  // 1: Romantic — luminous silk bloom & soft halation pools
  if (mode < 1.5) {
    vec2 p = vec2(uv.x * aspect, uv.y) * (u_scale * 0.62) + u_seed;
    vec2 q = vec2(fbm(p + vec2(t * 0.7, t * 0.35)), fbm(p + vec2(3.7, 2.1) - t * 0.5));
    float f = fbm(p + 1.5 * q);
    float bloom = exp(-length((uv - vec2(0.46 + sin(t * 0.6) * 0.08, 0.54 + cos(t * 0.5) * 0.07)) * vec2(aspect * 0.8, 1.0)) * 1.75);
    vec3 col = mix(u_colorC, u_colorA, smoothstep(0.18, 0.78, f));
    col = mix(col, u_colorB, smoothstep(0.32, 0.88, q.y) * 0.78);
    // Warm halation veil using lightened blend of A & B
    vec3 glow = mix(u_colorA, u_colorB, 0.55) * 1.18 + vec3(0.06);
    col = mix(col, glow, bloom * 0.34);
    return col + g * (u_grain * 0.65);
  }

  // 2: Erotic — deep chiaroscuro molten velvet & sinuous heat folds
  if (mode < 2.5) {
    vec2 p = vec2(uv.x * aspect, uv.y) * (u_scale * 0.9) + u_seed;
    float wave = sin(p.y * 2.6 + t * 1.2 + fbm(p) * 3.2) * 0.38;
    vec2 q = vec2(fbm(p + vec2(wave, -t * 0.8)), fbm(p + vec2(4.1, 1.9 + wave)));
    float f = fbm(p + 2.9 * q);
    // High-contrast velvety folds
    float ridge = smoothstep(0.28, 0.76, f);
    float sheen = pow(max(0.0, 1.0 - abs(f - 0.54) * 3.4), 2.2);
    vec3 col = mix(u_colorC * 0.78, u_colorA, ridge);
    col = mix(col, u_colorB, smoothstep(0.5, 0.92, q.x) * 0.58);
    col += u_colorA * sheen * 0.24;
    // Soft intimate darkroom vignette
    vec2 vc = uv * 2.0 - 1.0;
    col *= 1.0 - dot(vc, vc) * 0.16;
    return col + g * (u_grain * 0.9);
  }

  // 3: Sad — rain-streaked glass & vertical watercolor bleed
  if (mode < 3.5) {
    // Stretched vertical streaking
    vec2 p = vec2(uv.x * aspect * 2.2, uv.y * 0.42) * u_scale + u_seed;
    vec2 drift = vec2(0.0, t * 1.65);
    float streak1 = fbm(p + drift);
    float streak2 = fbm(vec2(uv.x * aspect * 5.2, uv.y * 0.75) * u_scale + u_seed + drift * 1.4);
    float mist = fbm(baseP * 0.7 + vec2(0.0, t * 0.5));
    vec3 col = mix(u_colorB, u_colorA, smoothstep(0.24, 0.78, mist));
    col = mix(col, u_colorC, smoothstep(0.32, 0.82, streak1) * 0.72);
    // Fine translucent rain-trail highlights along the glass
    float trail = smoothstep(0.62, 0.86, streak2) * 0.14;
    col = mix(col, mix(u_colorB, vec3(1.0), 0.28), trail);
    return col + g * (u_grain * 1.25);
  }

  // 4: Tender — woven fine linen & dappled sunlit caustics
  if (mode < 4.5) {
    vec2 p = vec2(uv.x * aspect, uv.y) * (u_scale * 0.75) + u_seed;
    vec2 q = vec2(fbm(p + vec2(t * 0.55, -t * 0.4)), fbm(p + vec2(2.8, 4.1)));
    float f = fbm(p + 1.4 * q);
    vec3 col = mix(u_colorA, u_colorB, smoothstep(0.22, 0.78, f));
    col = mix(col, u_colorC, smoothstep(0.45, 0.9, q.y) * 0.48);
    // Delicate optical caustic shimmer
    float caustic = pow(max(0.0, 1.0 - abs(f - 0.52) * 3.8), 2.5);
    col += mix(u_colorB, vec3(1.0), 0.45) * caustic * 0.18;
    // Fine woven linen thread texture (pixel-scale)
    float warpThread = sin(gl_FragCoord.x * 1.45) * 0.5 + 0.5;
    float weftThread = sin(gl_FragCoord.y * 1.45) * 0.5 + 0.5;
    float weave = (warpThread * 0.5 + weftThread * 0.5 - 0.5) * 0.045;
    return col + weave + g * (u_grain * 0.55);
  }

  // 5: Restless — fluted glass refraction & kinetic turbulent ridges
  if (mode < 5.5) {
    // Vertical fluted glass ribs refracting a turbulent warped field
    float fluteFreq = 32.0;
    float rib = fract(uv.x * fluteFreq);
    float refractOffset = (rib - 0.5) * 0.065;
    vec2 uvR = vec2(uv.x + refractOffset, uv.y);
    vec2 p = vec2(uvR.x * aspect, uvR.y) * (u_scale * 1.25) + u_seed;
    vec2 q = vec2(fbm(p + vec2(t * 2.2, -t * 1.6)), fbm(p + vec2(6.1, 2.4) - t * 1.9));
    float f = fbm(p + 2.8 * q);
    // Sharp turbulent ridge energy
    float sharp = abs(f - 0.5) * 2.0;
    vec3 col = mix(u_colorA, u_colorB, smoothstep(0.12, 0.72, sharp));
    col = mix(col, u_colorC, smoothstep(0.28, 0.78, q.x) * 0.76);
    // Subtle specular glass edge on each flute
    float fluteSpec = pow(max(0.0, 1.0 - abs(rib - 0.25) * 2.0), 3.0) * 0.09;
    float fluteShadow = smoothstep(0.75, 1.0, rib) * 0.07;
    col += fluteSpec - fluteShadow;
    return col + g * (u_grain * 1.65);
  }

  // 6: Hopeful — rising dawn atmospheric bands & diagonal light rays
  if (mode < 6.5) {
    vec2 p = vec2(uv.x * aspect * 0.75, uv.y * 1.35) * (u_scale * 0.82) + u_seed;
    vec2 q = vec2(fbm(p + vec2(t * 0.5, -t * 0.9)), fbm(p + vec2(4.4, 1.2) - vec2(0.0, t * 0.7)));
    float f = fbm(p + 1.6 * q);
    // Diagonal rising light shafts
    float diag = uv.x * aspect * 0.72 - uv.y * 0.55;
    float rays = smoothstep(0.32, 0.82, fbm(vec2(diag * 4.5 + u_seed, uv.y * 0.8 - t * 0.65)));
    // Soft upward luminance lift
    float lift = smoothstep(0.0, 1.0, uv.y) * 0.16;
    vec3 col = mix(u_colorC, u_colorA, smoothstep(0.15, 0.72, f + lift));
    col = mix(col, u_colorB, smoothstep(0.25, 0.85, uv.y * 0.55 + q.y * 0.6));
    col += mix(u_colorA, u_colorB, 0.5) * rays * 0.16;
    return col + g * (u_grain * 0.7);
  }

  // 7: Wry — editorial risograph stipple & crisp topographic print contours
  vec2 q = vec2(fbm(baseP + vec2(t * 0.8, -t * 0.6)), fbm(baseP + vec2(5.2, 1.3) - t * 0.6));
  float f = fbm(baseP + 2.0 * q);
  // Stepped print ink bands + crisp topographic contour lines
  float bands = floor(f * 5.0 + 0.5) / 5.0;
  float blendedF = mix(f, bands, 0.45);
  vec3 col = mix(u_colorA, u_colorB, smoothstep(0.22, 0.78, blendedF));
  col = mix(col, u_colorC, smoothstep(0.34, 0.82, q.x) * 0.72);
  // Crisp thin contour ink rings
  float contourDist = abs(fract(f * 6.0) - 0.5);
  float contour = 1.0 - smoothstep(0.02, 0.085, contourDist);
  col = mix(col, mix(u_colorC, vec3(1.0), 0.45), contour * 0.16);
  // Fine rotated 45-deg risograph halftone dot screen
  vec2 rotPos = vec2(
    gl_FragCoord.x * 0.7071 - gl_FragCoord.y * 0.7071,
    gl_FragCoord.x * 0.7071 + gl_FragCoord.y * 0.7071
  ) / 4.2;
  float dotDist = length(fract(rotPos) - 0.5);
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  float halftone = smoothstep(0.22, 0.44, dotDist + luma * 0.16);
  col = mix(col * 0.92, col * 1.04, halftone);
  return col + g * (u_grain * 1.35);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  float t = u_time;
  float g = hash(gl_FragCoord.xy + 3.7) - 0.5;

  vec3 col;
  if (u_modeMix >= 0.999 || abs(u_prevMode - u_nextMode) < 0.01) {
    col = renderTexture(u_nextMode, uv, aspect, t, g);
  } else {
    vec3 a = renderTexture(u_prevMode, uv, aspect, t, g);
    vec3 b = renderTexture(u_nextMode, uv, aspect, t, g);
    col = mix(a, b, u_modeMix);
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

export function hexToVec3(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const value = parseInt(clean, 16)
  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ]
}

export function createMoodProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader)
      return null
    }
    return shader
  }

  const vs = compile(gl.VERTEX_SHADER, MOOD_VERTEX_SHADER)
  const fs = compile(gl.FRAGMENT_SHADER, MOOD_FRAGMENT_SHADER)
  if (!vs || !fs) return null

  const program = gl.createProgram()
  if (!program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)

  gl.deleteShader(vs)
  gl.deleteShader(fs)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  return program
}

export interface MoodUniformLocations {
  resolution: WebGLUniformLocation | null
  time: WebGLUniformLocation | null
  colorA: WebGLUniformLocation | null
  colorB: WebGLUniformLocation | null
  colorC: WebGLUniformLocation | null
  scale: WebGLUniformLocation | null
  grain: WebGLUniformLocation | null
  seed: WebGLUniformLocation | null
  prevMode: WebGLUniformLocation | null
  nextMode: WebGLUniformLocation | null
  modeMix: WebGLUniformLocation | null
}

export interface MoodWebGLResources {
  program: WebGLProgram
  buffer: WebGLBuffer | null
  uniforms: MoodUniformLocations
}

export function initMoodWebGL(gl: WebGLRenderingContext): MoodWebGLResources | null {
  const program = createMoodProgram(gl)
  if (!program) return null

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  )

  const posLoc = gl.getAttribLocation(program, 'a_position')
  gl.enableVertexAttribArray(posLoc)
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

  return {
    program,
    buffer,
    uniforms: {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      colorA: gl.getUniformLocation(program, 'u_colorA'),
      colorB: gl.getUniformLocation(program, 'u_colorB'),
      colorC: gl.getUniformLocation(program, 'u_colorC'),
      scale: gl.getUniformLocation(program, 'u_scale'),
      grain: gl.getUniformLocation(program, 'u_grain'),
      seed: gl.getUniformLocation(program, 'u_seed'),
      prevMode: gl.getUniformLocation(program, 'u_prevMode'),
      nextMode: gl.getUniformLocation(program, 'u_nextMode'),
      modeMix: gl.getUniformLocation(program, 'u_modeMix'),
    },
  }
}

interface SwatchRenderer extends MoodWebGLResources {
  canvas: HTMLCanvasElement
  gl: WebGLRenderingContext
}

let sharedSwatchRenderer: SwatchRenderer | null = null
const swatchCache = new Map<string, string>()

function getSwatchRenderer(): SwatchRenderer | null {
  if (typeof document === 'undefined') return null
  if (sharedSwatchRenderer) return sharedSwatchRenderer

  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const gl = canvas.getContext('webgl', {
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: true,
  })
  if (!gl) return null

  const resources = initMoodWebGL(gl)
  if (!resources) return null

  sharedSwatchRenderer = { canvas, gl, ...resources }
  return sharedSwatchRenderer
}

export function renderMoodSwatchDataUrl(params: {
  colorA: string
  colorB: string
  colorC: string
  scale: number
  seed: number
  grain?: number
  textureMode?: number
}): string | null {
  const mode = params.textureMode ?? 0
  const key = `${params.colorA}|${params.colorB}|${params.colorC}|${params.scale}|${params.seed}|${params.grain ?? 0.06}|${mode}`
  const cached = swatchCache.get(key)
  if (cached) return cached

  const renderer = getSwatchRenderer()
  if (!renderer) return null

  const { gl, canvas, program, uniforms } = renderer
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.useProgram(program)
  gl.uniform2f(uniforms.resolution, canvas.width, canvas.height)
  gl.uniform1f(uniforms.time, 0)
  gl.uniform3fv(uniforms.colorA, hexToVec3(params.colorA))
  gl.uniform3fv(uniforms.colorB, hexToVec3(params.colorB))
  gl.uniform3fv(uniforms.colorC, hexToVec3(params.colorC))
  gl.uniform1f(uniforms.scale, params.scale)
  gl.uniform1f(uniforms.grain, params.grain ?? 0.06)
  gl.uniform1f(uniforms.seed, params.seed)
  gl.uniform1f(uniforms.prevMode, mode)
  gl.uniform1f(uniforms.nextMode, mode)
  gl.uniform1f(uniforms.modeMix, 1.0)
  gl.drawArrays(gl.TRIANGLES, 0, 6)

  const url = canvas.toDataURL('image/png')
  swatchCache.set(key, url)
  return url
}
