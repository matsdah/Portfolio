/**
 * Reduce rgba pixels to pure black and white in place, spreading three quarters of the
 * rounding error to nearby pixels (Atkinson dithering). The default tones suit screenshots;
 * `photo` keeps the shading of skin and sharpens fine details like hair and eyes.
 */
export function dither({ data, width, height }, { photo = false } = {}) {
  const count = width * height;
  const grey = new Float32Array(count);
  const histogram = new Uint32Array(256);

  for (let i = 0; i < count; i++) {
    const p = i * 4;
    const luminance = data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114;
    // In screenshots, count saturated colors as brighter, so they don't sink into black
    grey[i] = photo
      ? luminance
      : (luminance + Math.max(data[p], data[p + 1], data[p + 2])) / 2;
    histogram[grey[i] | 0]++;
  }

  // Stretch the contrast so the darkest 2% become pure black and the lightest pure white
  const cut = count * 0.02;
  const highCut = photo ? count * 0.005 : cut;
  let low = 0;
  let high = 255;
  for (let sum = histogram[0]; sum < cut; sum += histogram[low]) low++;
  for (let sum = histogram[255]; sum < highCut; sum += histogram[high]) high--;
  const range = Math.max(high - low, 1);
  let mean = 0;

  for (let i = 0; i < count; i++) {
    grey[i] = Math.min(Math.max((grey[i] - low) / range, 0), 1);
    mean += grey[i] / count;
  }

  // Deepen the midtones of photos, and lift those of dark screenshots while keeping
  // their near blacks solid
  const isDark = !photo && mean < 0.3;
  for (let i = 0; i < count; i++) {
    if (photo) grey[i] **= 1.45;
    else if (isDark) grey[i] = Math.max(grey[i] - 0.05, 0) ** 0.65;
    grey[i] *= 255;
  }

  if (photo) sharpen(grey, width, height, 1.5);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const value = grey[i] < 128 ? 0 : 255;
      const error = (grey[i] - value) / 8;

      if (x + 1 < width) grey[i + 1] += error;
      if (x + 2 < width) grey[i + 2] += error;
      if (y + 1 < height) {
        if (x > 0) grey[i + width - 1] += error;
        grey[i + width] += error;
        if (x + 1 < width) grey[i + width + 1] += error;
      }
      if (y + 2 < height) grey[i + width * 2] += error;

      data.fill(value, i * 4, i * 4 + 3);
      data[i * 4 + 3] = 255;
    }
  }
}

/**
 * Exaggerate the difference between each pixel and the average of its neighbors
 */
function sharpen(grey, width, height, amount) {
  const source = grey.slice();

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;
      let neighbors = 0;

      for (let ny = Math.max(y - 1, 0); ny <= Math.min(y + 1, height - 1); ny++) {
        for (let nx = Math.max(x - 1, 0); nx <= Math.min(x + 1, width - 1); nx++) {
          sum += source[ny * width + nx];
          neighbors++;
        }
      }

      const i = y * width + x;
      const value = source[i] + (source[i] - sum / neighbors) * amount;
      grey[i] = Math.min(Math.max(value, 0), 255);
    }
  }
}
