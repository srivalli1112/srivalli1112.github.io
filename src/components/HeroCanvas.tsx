import { useEffect, useRef } from 'react'
import { Camera, LinearFilter, Mesh, PlaneGeometry, SRGBColorSpace, Scene, ShaderMaterial, Texture, TextureLoader, Vector2, WebGLRenderer } from 'three'
import { getMode, modeBg, onModeChange } from '../lib/mode'
import { prefersReducedMotion } from '../lib/theme'

// One print behind the whole site. Switching art modes dissolves to the next print
// along a soft, hand-printed edge. A gentle scroll drift keeps the long page alive.

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`
const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uA; uniform sampler2D uB;
  uniform vec2 uSizeA; uniform vec2 uSizeB; uniform vec2 uRes;
  uniform float uProgress; uniform float uScroll;

  float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
  float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.0; a*=0.5; } return v; }

  // object-fit: cover, with room to drift as you scroll
  vec2 cover(vec2 uv, vec2 img){
    float rs = uRes.x/uRes.y, ri = img.x/img.y;
    vec2 scale = rs > ri ? vec2(1.0, ri/rs) : vec2(rs/ri, 1.0);
    scale /= 1.08;
    vec2 c = (uv - 0.5)*scale + 0.5;
    c.y += (uScroll - 0.5) * (1.0 - scale.y) * 0.9;
    return c;
  }
  void main(){
    vec4 a = texture2D(uA, cover(vUv, uSizeA));
    vec4 b = texture2D(uB, cover(vUv, uSizeB));
    float n = fbm(vUv*vec2(uRes.x/uRes.y, 1.0)*1.6);
    float p = uProgress*uProgress*(3.0 - 2.0*uProgress);
    float edge = smoothstep(p*1.6 - 0.45, p*1.6, n + vUv.y*0.15);
    vec4 col = mix(b, a, edge);
    gl_FragColor = vec4(col.rgb*0.94, 1.0);
  }
`

export default function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    const reduced = prefersReducedMotion()
    let renderer: WebGLRenderer
    try { renderer = new WebGLRenderer({ antialias: false, powerPreference: 'low-power' }) } catch {
      host.style.background = `var(--ground) url(${modeBg(getMode())}) center / cover`
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.opacity = '0'
    renderer.domElement.style.transition = 'opacity .8s ease'
    host.appendChild(renderer.domElement)

    const scene = new Scene(), camera = new Camera()
    const u = {
      uA: { value: null as Texture | null }, uB: { value: null as Texture | null },
      uSizeA: { value: new Vector2(1, 1) }, uSizeB: { value: new Vector2(1, 1) },
      uRes: { value: new Vector2(1, 1) }, uProgress: { value: 0 }, uScroll: { value: 0 },
    }
    const mat = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms: u })
    const mesh = new Mesh(new PlaneGeometry(2, 2), mat)
    scene.add(mesh)

    const loader = new TextureLoader()
    const cache = new Map<string, Promise<Texture>>()
    const load = (url: string) => {
      if (!cache.has(url)) cache.set(url, new Promise<Texture>((res, rej) => loader.load(url, (t) => {
        t.colorSpace = SRGBColorSpace; t.minFilter = LinearFilter; t.generateMipmaps = false; res(t)
      }, undefined, rej)))
      return cache.get(url)!
    }
    const size = (t: Texture) => { const i = t.image as HTMLImageElement; return [i.width, i.height] as const }

    let raf = 0, disposed = false, animating = false
    const draw = () => renderer.render(scene, camera)
    const resize = () => { renderer.setSize(host.clientWidth, host.clientHeight, false); u.uRes.value.set(host.clientWidth, host.clientHeight); draw() }
    const ro = new ResizeObserver(resize); ro.observe(host)

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      u.uScroll.value = Math.min(1, window.scrollY / max)
      if (!animating) draw()
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // first print
    load(modeBg(getMode())).then((t) => {
      if (disposed) return
      u.uA.value = t; u.uB.value = t
      u.uSizeA.value.set(...size(t)); u.uSizeB.value.set(...size(t))
      resize(); onScroll(); renderer.domElement.style.opacity = '1'
    }).catch(() => {})

    // switching modes: dissolve A → B
    const offMode = onModeChange((m) => {
      load(modeBg(m)).then((t) => {
        if (disposed || !u.uA.value) return
        u.uB.value = t; u.uSizeB.value.set(...size(t))
        if (reduced) { u.uA.value = t; u.uSizeA.value.copy(u.uSizeB.value); u.uProgress.value = 0; draw(); return }
        cancelAnimationFrame(raf); animating = true
        const start = performance.now(), DUR = 1600
        const step = (now: number) => {
          u.uProgress.value = Math.min((now - start) / DUR, 1); draw()
          if (u.uProgress.value < 1) raf = requestAnimationFrame(step)
          else { u.uA.value = t; u.uSizeA.value.copy(u.uSizeB.value); u.uProgress.value = 0; animating = false; draw() }
        }
        raf = requestAnimationFrame(step)
      }).catch(() => {})
    })

    return () => {
      disposed = true; cancelAnimationFrame(raf); ro.disconnect(); offMode()
      window.removeEventListener('scroll', onScroll)
      cache.forEach((p) => p.then((t) => t.dispose()).catch(() => {}))
      mesh.geometry.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  return <div ref={ref} className="page-print" aria-hidden="true" />
}
