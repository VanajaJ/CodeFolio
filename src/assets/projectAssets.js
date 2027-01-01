// Centralized Project Assets Module
export const HERO_DEFAULT_IMAGE = './hero-illustration.jpg';

/**
 * Reads a user-selected image File as a Data URL.
 * Resizes large images (max 1200px wide) so they fit safely in localStorage.
 */
export function readImageAsAsset(file, maxWidth = 1200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Invalid image data.'));
        }
      };
      img.onload = () => {
        if (img.width <= maxWidth) {
          resolve(reader.result);
          return;
        }
        const scale = maxWidth / img.width;
        const canvas = document.createElement('canvas');
        canvas.width = maxWidth;
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Removes the outer background from a portrait image using edge flood-fill
 * with smooth alpha feathering, returning a transparent PNG Data URL.
 */
export function removeImageBackground(imageSrc, tolerance = 30) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onerror = () => reject(new Error('Failed to load image for BG removal.'));
    img.onload = () => {
      const maxDim = 900;
      const scale = img.width > maxDim ? maxDim / img.width : 1;
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(imageSrc);
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      // Sample top-left & top-right corners to determine background color
      const getPixel = (x, y) => {
        const idx = (y * w + x) * 4;
        return [data[idx], data[idx + 1], data[idx + 2]];
      };

      const tl = getPixel(2, 2);
      const tr = getPixel(w - 3, 2);
      const bgR = Math.round((tl[0] + tr[0]) / 2);
      const bgG = Math.round((tl[1] + tr[1]) / 2);
      const bgB = Math.round((tl[2] + tr[2]) / 2);

      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const colorDist = (idx) => {
        const dr = data[idx] - bgR;
        const dg = data[idx + 1] - bgG;
        const db = data[idx + 2] - bgB;
        return Math.sqrt(dr * dr + dg * dg + db * db);
      };

      const pushIfBg = (x, y) => {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        const pos = y * w + x;
        if (visited[pos]) return;
        const idx = pos * 4;
        if (colorDist(idx) <= tolerance) {
          visited[pos] = 1;
          queue[tail++] = pos;
        }
      };

      // Seed flood-fill from top, left, and right edges only (never bottom, so torso/clothing is preserved)
      for (let x = 0; x < w; x++) {
        pushIfBg(x, 0);
      }
      const sideLimit = Math.floor(h * 0.85);
      for (let y = 0; y < sideLimit; y++) {
        pushIfBg(0, y);
        pushIfBg(w - 1, y);
      }

      while (head < tail) {
        const pos = queue[head++];
        const x = pos % w;
        const y = (pos - x) / w;
        const idx = pos * 4;
        const dist = colorDist(idx);

        // Smooth edge feathering near the tolerance threshold
        if (dist > tolerance * 0.65) {
          const ratio = (dist - tolerance * 0.65) / (tolerance * 0.35);
          data[idx + 3] = Math.round(data[idx + 3] * Math.min(1, ratio * 0.6));
        } else {
          data[idx + 3] = 0;
        }

        pushIfBg(x + 1, y);
        pushIfBg(x - 1, y);
        pushIfBg(x, y + 1);
        pushIfBg(x, y - 1);
      }

      ctx.putImageData(imgData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.src = imageSrc;
  });
}
