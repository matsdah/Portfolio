/**
 * Turn rows of text into an svg path, merging neighbouring pixels into runs.
 * `#` is ink, anything else is empty.
 */
export function bitmapToPath(rows) {
  let path = '';

  rows.forEach((row, y) => {
    for (const { index, 0: run } of row.matchAll(/#+/g)) {
      path += `M${index} ${y}h${run.length}v1h-${run.length}z`;
    }
  });

  return path;
}
