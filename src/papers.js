// Five kinds of paperwork as textures, for the home page story.
import { CanvasTexture, SRGBColorSpace } from 'three'

const INK = '#2a2620'
const ACCENT = '#a23522'
const SOFT = '#d5cbb7'

// Five kinds of paperwork, drawn without words so they suit every language.
export const PAPERS = {
  email(c) {
    c.strokeStyle = INK
    c.lineWidth = 9
    c.lineJoin = 'round'
    c.strokeRect(44, 92, 168, 116)
    c.beginPath()
    c.moveTo(44, 92)
    c.lineTo(128, 162)
    c.lineTo(212, 92)
    c.stroke()
    c.fillStyle = SOFT
    c.fillRect(44, 242, 168, 14)
    c.fillRect(44, 270, 110, 14)
  },
  report(c) {
    c.fillStyle = INK
    c.fillRect(40, 48, 120, 22)
    c.fillStyle = SOFT
    for (let y = 100; y < 280; y += 28) c.fillRect(40, y, y % 3 ? 176 : 130, 13)
  },
  sheet(c) {
    c.fillStyle = INK
    c.fillRect(36, 48, 184, 36)
    c.fillStyle = SOFT
    c.fillRect(36, 84, 50, 192)
    c.strokeStyle = INK
    c.lineWidth = 4
    for (let y = 84; y <= 276; y += 32) { c.beginPath(); c.moveTo(36, y); c.lineTo(220, y); c.stroke() }
    for (const x of [36, 86, 153, 220]) { c.beginPath(); c.moveTo(x, 48); c.lineTo(x, 276); c.stroke() }
  },
  chart(c) {
    ;[70, 120, 95, 170].forEach((h, i) => {
      c.fillStyle = i === 3 ? ACCENT : INK
      c.fillRect(46 + i * 44, 250 - h, 30, h)
    })
    c.fillStyle = INK
    c.fillRect(36, 254, 184, 7)
  },
  checklist(c) {
    for (let y = 60; y < 270; y += 54) {
      c.strokeStyle = ACCENT
      c.lineWidth = 9
      c.beginPath()
      c.moveTo(40, y + 14)
      c.lineTo(52, y + 27)
      c.lineTo(74, y)
      c.stroke()
      c.fillStyle = SOFT
      c.fillRect(94, y + 6, 122, 15)
    }
  },
}

export function paperTexture(draw) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 320
  const c = canvas.getContext('2d')
  c.beginPath()
  c.roundRect(4, 4, 248, 312, 20)
  c.fillStyle = '#fffcf3'
  c.fill()
  c.strokeStyle = '#8f8470'
  c.lineWidth = 5
  c.stroke()
  draw(c)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
