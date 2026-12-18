import { useEffect, useRef, useState } from 'react'
import { useMotion } from './lib/motion.ts'
import { FRAGMENT, VERTEX } from './lib/silk-shader.ts'

function start(canvas: HTMLCanvasElement, cover: boolean) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.bindAttribLocation(program, 0, 'p')
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0)
  const at = (name: string) => gl.getUniformLocation(program, name)
  const [size, time, touch, coverAt] = ['size', 'time', 'touch', 'cover'].map(at)
  gl.uniform1f(coverAt, cover ? 1 : 0)

  return (seconds: number, x: number, y: number, force: number) => {
    const scale = Math.min(devicePixelRatio, 1.5)
    const w = Math.round(canvas.clientWidth * scale)
    const h = Math.round(canvas.clientHeight * scale)
    if (!w || !h) return
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
    }
    gl.uniform2f(size, w, h)
    gl.uniform1f(time, seconds)
    gl.uniform3f(touch, x, y, force)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

/** Ikat silk on the GPU. It ripples under the pointer and rests when it is off screen. */
export function Silk({ cover = false, className }: { cover?: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const moving = useMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const draw = start(canvas, cover)
    if (!draw) {
      setFailed(true)
      return
    }
    let frame = 0
    let visible = false
    let force = 0
    let x = 0
    let y = 0

    const tick = (now: number) => {
      force *= 0.965
      draw(now / 1000 + 20, x, y, force)
      frame = visible && moving ? requestAnimationFrame(tick) : 0
    }
    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      x = (event.clientX - box.left) / box.height
      y = 1 - (event.clientY - box.top) / box.height
      force = Math.min(1, force + 0.09)
    }
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) frame = requestAnimationFrame(tick)
    })
    const resized = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(tick)
    })
    seen.observe(canvas)
    resized.observe(canvas)
    if (moving) addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      resized.disconnect()
      removeEventListener('pointermove', onMove)
    }
  }, [cover, moving])

  if (failed) return <div aria-hidden="true" className={`silk-still ${cover ? '' : 'silk-still-ribbon'} ${className ?? ''}`} />
  return <canvas ref={ref} aria-hidden="true" className={className} />
}
