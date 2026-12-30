/**
 * Reduce rgba pixels to pure black and white in place, spreading three quarters of the
 * rounding error to nearby pixels (Atkinson dithering)
 */
export function dither({ data, width, height }) {
  const count = width * height;
  const grey = new Float32Array(count);
  const histogram = new Uint32Array(256);

  for (let i = 0; i < count; i++) {
    const p = i * 4;
    const luminance = data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114;
    // Count saturated colors as brighter than they are, so they don't sink into black
    grey[i] = (luminance + Math.max(data[p], data[p + 1], data[p + 2])) / 2;
    histogram[grey[i] | 0]++;
  }

  // Stretch the contrast so the darkest and lightest 2% become pure black and white
  const cut = count * 0.02;
  let low = 0;
  let high = 255;
  for (let sum = histogram[0]; sum < cut; sum += histogram[low]) low++;
  for (let sum = histogram[255]; sum < cut; sum += histogram[high]) high--;
  const range = Math.max(high - low, 1);
  let mean = 0;

  for (let i = 0; i < count; i++) {
    grey[i] = Math.min(Math.max((grey[i] - low) / range, 0), 1);
    mean += grey[i] / count;
  }

  // Lift the midtones of dark images, but keep their near blacks solid
  const isDark = mean < 0.3;
  for (let i = 0; i < count; i++) {
    grey[i] = (isDark ? Math.max(grey[i] - 0.05, 0) ** 0.65 : grey[i]) * 255;
  }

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
