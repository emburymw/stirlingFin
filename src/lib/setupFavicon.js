const BRAND_BLUE = '#003153'

/**
 * Recolors green pixels in financeIcon.png and sets the tab favicon.
 */
export async function setupFavicon(imageUrl = '/financeIcon.png', color = BRAND_BLUE) {
  const img = new Image()
  img.src = imageUrl
  await img.decode()

  const size = 32
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0, size, size)

  const imageData = ctx.getImageData(0, 0, size, size)
  const { data } = imageData

  const tmp = document.createElement('canvas').getContext('2d')
  tmp.fillStyle = color
  tmp.fillRect(0, 0, 1, 1)
  const [nr, ng, nb] = tmp.getImageData(0, 0, 1, 1).data

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const isGreen = g > 100 && g > r * 1.4 && g > b * 1.4

    if (isGreen) {
      data[i] = nr
      data[i + 1] = ng
      data[i + 2] = nb
    }
  }

  ctx.putImageData(imageData, 0, 0)

  let link = document.querySelector("link[rel~='icon']")
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }
  link.type = 'image/png'
  link.href = canvas.toDataURL('image/png')
}
