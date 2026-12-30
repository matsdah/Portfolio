/**
 * Drawing on one-bit pictures: `{ width, height, ink }`, where `ink` holds a 1 for every
 * black pixel. Nothing in here touches the page, so it only deals in picture pixels.
 */

// 8x8 fill patterns, one byte per row
export const patterns = {
  black: [0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff],
  darkGrey: [0x77, 0xdd, 0x77, 0xdd, 0x77, 0xdd, 0x77, 0xdd],
  grey: [0xaa, 0x55, 0xaa, 0x55, 0xaa, 0x55, 0xaa, 0x55],
  lightGrey: [0x88, 0x22, 0x88, 0x22, 0x88, 0x22, 0x88, 0x22],
  dots: [0x80, 0x00, 0x08, 0x00, 0x80, 0x00, 0x08, 0x00],
  white: [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
  rows: [0xff, 0x00, 0x00, 0x00, 0xff, 0x00, 0x00, 0x00],
  columns: [0x88, 0x88, 0x88, 0x88, 0x88, 0x88, 0x88, 0x88],
  diagonal: [0x11, 0x22, 0x44, 0x88, 0x11, 0x22, 0x44, 0x88],
  grid: [0xff, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80],
  bricks: [0xff, 0x80, 0x80, 0x80, 0xff, 0x08, 0x08, 0x08],
  checks: [0xf0, 0xf0, 0xf0, 0xf0, 0x0f, 0x0f, 0x0f, 0x0f],
  scales: [0x80, 0x80, 0x41, 0x3e, 0x08, 0x08, 0x14, 0xe3],
  waves: [0x00, 0x18, 0x24, 0xc3, 0x00, 0x18, 0x24, 0xc3],
};

export const patternRows = pattern =>
  patterns[pattern].map(byte =>
    byte.toString(2).padStart(8, '0').replaceAll('1', '#').replaceAll('0', '.')
  );

export const createPicture = (width, height) => ({
  width,
  height,
  ink: new Uint8Array(width * height),
});

export const copyPicture = picture => ({ ...picture, ink: picture.ink.slice() });

/**
 * Copy one picture onto another, lining up their bottom right corners
 */
export function overlay(target, source) {
  const left = target.width - source.width;
  const top = target.height - source.height;

  for (let y = Math.max(0, -top); y < source.height; y++) {
    for (let x = Math.max(0, -left); x < source.width; x++) {
      target.ink[(y + top) * target.width + x + left] = source.ink[y * source.width + x];
    }
  }
}

function setPixel({ width, height, ink }, x, y, value) {
  x = Math.floor(x);
  y = Math.floor(y);
  if (x >= 0 && y >= 0 && x < width && y < height) ink[y * width + x] = value;
}

export function getPixel({ width, height, ink }, x, y) {
  if (x < 0 || y < 0 || x >= width || y >= height) return 0;
  return ink[y * width + x];
}

const patternAt = (pattern, x, y) => (patterns[pattern][y & 7] >> (7 - (x & 7))) & 1;

const setPattern = (picture, x, y, pattern) => {
  x = Math.floor(x);
  y = Math.floor(y);
  setPixel(picture, x, y, patternAt(pattern, x, y));
};

/**
 * Call back for every pixel on the line between two points
 */
export function eachPoint(from, to, callback) {
  const steps = Math.max(Math.abs(to.x - from.x), Math.abs(to.y - from.y), 1);

  for (let i = 0; i <= steps; i++) {
    callback(
      Math.round(from.x + ((to.x - from.x) * i) / steps),
      Math.round(from.y + ((to.y - from.y) * i) / steps)
    );
  }
}

/**
 * Call back for every pixel covered by a square nib
 */
function eachNibPixel(x, y, size, callback) {
  const start = Math.floor(size / 2);

  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      callback(x + column - start, y + row - start);
    }
  }
}

export function pencil(picture, from, to, value) {
  eachPoint(from, to, (x, y) => setPixel(picture, x, y, value));
}

export function brush(picture, from, to, { size, pattern }) {
  const radius = size + 1;

  eachPoint(from, to, (x, y) => {
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (dx * dx + dy * dy <= radius * radius + 1) {
          setPattern(picture, x + dx, y + dy, pattern);
        }
      }
    }
  });
}

export function erase(picture, from, to, { size }) {
  eachPoint(from, to, (x, y) => {
    eachNibPixel(x, y, size + 6, (nibX, nibY) => setPixel(picture, nibX, nibY, 0));
  });
}

export function spray(picture, { x, y }, { size, pattern }) {
  const radius = 8 + size * 2;

  for (let i = 0; i < 14 + size * 3; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.sqrt(Math.random()) * radius;
    setPattern(
      picture,
      x + Math.cos(angle) * distance,
      y + Math.sin(angle) * distance,
      pattern
    );
  }
}

export function line(picture, from, to, { size }) {
  eachPoint(from, to, (x, y) => {
    eachNibPixel(x, y, size, (nibX, nibY) => setPixel(picture, nibX, nibY, 1));
  });
}

/**
 * Rectangle or oval between two corners, with an optional pattern inside
 */
export function shape(picture, from, to, { size, pattern, oval, filled }) {
  const left = Math.min(from.x, to.x);
  const top = Math.min(from.y, to.y);
  const width = Math.abs(to.x - from.x) + 1;
  const height = Math.abs(to.y - from.y) + 1;

  const isInside = (x, y, inset) => {
    if (!oval) {
      return x >= inset && y >= inset && x < width - inset && y < height - inset;
    }

    const radiusX = width / 2 - inset;
    const radiusY = height / 2 - inset;
    if (radiusX <= 0 || radiusY <= 0) return false;
    const offsetX = (x + 0.5 - width / 2) / radiusX;
    const offsetY = (y + 0.5 - height / 2) / radiusY;
    return offsetX * offsetX + offsetY * offsetY <= 1;
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!isInside(x, y, 0)) continue;

      if (!isInside(x, y, size)) {
        setPixel(picture, left + x, top + y, 1);
      } else if (filled) {
        setPattern(picture, left + x, top + y, pattern);
      }
    }
  }
}

/**
 * Fill the area of touching pixels that share a color with the starting point
 */
export function fill(picture, { x, y }, { pattern }) {
  const { width, height, ink } = picture;
  if (x < 0 || y < 0 || x >= width || y >= height) return;

  const target = ink[y * width + x];
  const seen = new Uint8Array(ink.length);
  const queue = [y * width + x];
  seen[queue[0]] = 1;

  while (queue.length) {
    const index = queue.pop();
    const column = index % width;
    const row = (index - column) / width;

    const visit = next => {
      if (seen[next] || ink[next] !== target) return;
      seen[next] = 1;
      queue.push(next);
    };

    if (column > 0) visit(index - 1);
    if (column < width - 1) visit(index + 1);
    if (row > 0) visit(index - width);
    if (row < height - 1) visit(index + width);
  }

  for (let index = 0; index < seen.length; index++) {
    if (!seen[index]) continue;
    const column = index % width;
    ink[index] = patternAt(pattern, column, (index - column) / width);
  }
}

function leaf(picture, x, y, angle, length, halfWidth, dark) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const reach = Math.ceil(length) + 1;

  for (let dy = -reach; dy <= reach; dy++) {
    for (let dx = -reach; dx <= reach; dx++) {
      const along = (dx * cos + dy * sin) / length;
      if (along < 0 || along > 1) continue;

      const across = -dx * sin + dy * cos;
      const edge = halfWidth * Math.sin(Math.PI * along ** 0.75);
      if (Math.abs(across) > edge) continue;

      const outline = Math.abs(across) > edge - 1.2;
      const rib = Math.abs(across) < 0.55 && along < 0.85;
      const shaded = across > 0 && (x + dx + y + dy) & 1;
      const value = dark ? !rib || outline : outline || rib || shaded;
      setPixel(picture, x + dx, y + dy, value ? 1 : 0);
    }
  }
}

/**
 * Sprout a few leaves, matching the undergrowth in the opening picture
 */
export function plant(picture, { x, y }, { size }) {
  const length = 8 + size * 2;

  for (let i = 0; i < 4; i++) {
    leaf(
      picture,
      Math.round(x + (Math.random() - 0.5) * length),
      Math.round(y + (Math.random() - 0.5) * length * 0.6),
      -Math.PI / 2 + (Math.random() - 0.5) * 3.6,
      length * (0.7 + Math.random() * 0.5),
      length * (0.27 + Math.random() * 0.14),
      Math.random() < 0.3
    );
  }
}

const bayer = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6,
  38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17,
  57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
];

/**
 * Paint a picture onto a canvas of the same size. `progress` goes from 0 to 1 to dissolve
 * it in from a blank page.
 */
export function render(context, { width, height, ink }, progress = 1) {
  const image = context.createImageData(width, height);
  const pixels = new Uint32Array(image.data.buffer);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = y * width + x;
      const visible = progress >= 1 || bayer[(y & 7) * 8 + (x & 7)] < progress * 64;
      pixels[index] = ink[index] && visible ? 0xff000000 : 0xffffffff;
    }
  }

  context.putImageData(image, 0, 0);
}
