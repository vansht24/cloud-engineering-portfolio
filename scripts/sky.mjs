import sharp from 'sharp'
const width = 400,
  height = 120
for (const dark of [false, true]) {
  let seed = 79
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const pixels = Buffer.alloc(width * height * 3)
  const palette = (
    dark
      ? '0b1233 14205c 203a8e 3750ab 495dda 7795ff e4f6ff 1f3577 15275b 0b183f 070d25'
      : '99baff aecbff c3d9ff d6e6ff e5eeff f0f7ff ffffff 84aafa 4679e5 244abc 0d2264'
  )
    .split(' ')
    .map((c) => Buffer.from(c, 'hex'))
  function dot(x, y, c) {
    if (x >= 0 && x < width && y >= 0 && y < height)
      palette[c].copy(pixels, 3 * (Math.floor(x) + Math.floor(y) * width))
  }
  function rect(x, y, w, h, c) {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) dot(x + i, y + j, c)
  }
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      let tone = y / 17
      dot(x, y, Math.min(5, Math.floor(tone + ((x % 2) + 2 * (y % 2)) * 0.25)))
      if (Math.hypot(x - 272, y - 47) < 24) dot(x, y, 6)
    }
  for (let i = 0; i < 50; i++) {
    let x = rand() * 400,
      y = rand() * 50
    dot(x, y, 6)
    if (i % 9 === 0) {
      rect(x - 2, y, 5, 1, 6)
      rect(x, y - 2, 1, 5, 6)
    }
  }
  for (const [x, y, w] of [
    [38, 37, 57],
    [121, 51, 40],
    [217, 30, 26],
    [329, 46, 46],
    [391, 24, 38],
    [255, 60, 30],
  ]) {
    for (let i = 0; i < 12; i++) {
      let d = rand() * w - w / 2,
        h = (1 - (Math.abs(d) * 2) / w) * rand() * w * 0.32
      rect(x + d, y - h, 12, h + 1, dark ? 2 : 6)
    }
    rect(x - w * 0.7, y + 2, w * 1.6, 1, dark ? 2 : 6)
  }
  function ridge(points, c, trees) {
    for (let x = 0; x < width; x++) {
      const i = points.findIndex(([a]) => a > x),
        [a, b] = points[i - 1],
        [u, v] = points[i]
      let h = Math.round(b + ((x - a) * (v - b)) / (u - a) + 1.4 * Math.sin(x * 0.39) + rand() * 2)
      rect(x, h, 1, 120 - h, c)
      if (!trees && v > b) rect(x, h, 1, rand() * 6, c === 7 ? 5 : c - 1)
      if (trees && rand() < 0.4) {
        let size = Math.floor(rand() * (c === 10 ? 18 : 9)) + 3
        for (let k = 0; k < size; k++) {
          let w = Math.floor(k * 0.18 * (0.5 + rand()))
          rect(x - w, h - size + k, 2 * w + 1, 1, c)
        }
      }
    }
  }
  ridge(
    [
      [0, 58],
      [36, 72],
      [86, 39],
      [122, 68],
      [146, 54],
      [175, 72],
      [190, 65],
      [214, 79],
      [258, 53],
      [285, 71],
      [338, 38],
      [400, 72],
    ],
    7,
    false,
  )
  ridge(
    [
      [0, 53],
      [60, 80],
      [105, 62],
      [167, 89],
      [222, 64],
      [255, 85],
      [313, 63],
      [340, 75],
      [400, 49],
    ],
    8,
    false,
  )
  ridge(
    [
      [0, 72],
      [93, 91],
      [140, 80],
      [213, 103],
      [272, 89],
      [332, 78],
      [400, 72],
    ],
    9,
    true,
  )
  ridge(
    [
      [0, 82],
      [68, 94],
      [156, 103],
      [214, 120],
      [264, 108],
      [330, 88],
      [360, 91],
      [400, 79],
    ],
    10,
    true,
  )
  for (let j = 0; j < 64; j++) {
    let r = Math.floor(j / 9)
    for (let x of [-r, r, Math.round(r * Math.sin(j * 0.34))]) dot(333 + x, 27 + j, 10)
  }
  rect(333, 16, 1, 21, 10)
  rect(332, 15, 3, 3, 6)
  for (let j of [37, 50, 65]) {
    let w = Math.floor(j / 7)
    rect(333 - w, j, w * 2 + 1, 1, 10)
  }
  for (let x = 0; x < 67; x++) for (let y of [49, 54]) dot(333 + x, y + Math.sin(x * 0.04) * 8, 10)
  for (const x of [155, 167, 176, 183]) {
    let y = 22 + rand() * 13
    rect(x, y, 2, 1, 9)
    rect(x + 2, y + 1, 2, 1, 9)
    rect(x + 4, y, 2, 1, 9)
  }
  await sharp(pixels, { raw: { width, height, channels: 3 } })
    .png({ palette: true })
    .toFile('public/' + (dark ? 'night' : 'day') + '.png')
}
