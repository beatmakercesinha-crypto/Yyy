// Browser-level forensic utility for calculating cryptographic hashes,
// extracting file container properties, generating ELA (Error Level Analysis) and forensic certificates.

export async function calculateFileSha256(file: File | Blob): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (err) {
    console.error('Error computing SHA-256:', err);
    return 'sha256_unavailable_' + Math.random().toString(36).substring(2, 12);
  }
}

export function generateProtocolNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  const checkDigit = (rand % 97).toString().padStart(2, '0');
  return `LAUDO-BR-${year}-${rand}-${checkDigit}`;
}

export function generateHexSample(bytes: Uint8Array, maxBytes = 64): string {
  const slice = bytes.slice(0, maxBytes);
  const lines: string[] = [];
  
  for (let i = 0; i < slice.length; i += 16) {
    const chunk = slice.slice(i, i + 16);
    const offset = i.toString(16).padStart(8, '0');
    const hexParts: string[] = [];
    let asciiPart = '';

    for (let j = 0; j < 16; j++) {
      if (j < chunk.length) {
        const b = chunk[j];
        hexParts.push(b.toString(16).padStart(2, '0'));
        asciiPart += (b >= 32 && b <= 126) ? String.fromCharCode(b) : '.';
      } else {
        hexParts.push('  ');
      }
    }

    const hex1 = hexParts.slice(0, 8).join(' ');
    const hex2 = hexParts.slice(8, 16).join(' ');
    lines.push(`${offset}: ${hex1}  ${hex2}  ${asciiPart}`);
  }

  return lines.join('\n');
}

export async function generateErrorLevelAnalysis(imageElement: HTMLImageElement): Promise<string> {
  return new Promise((resolve) => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve('');

      canvas.width = Math.min(imageElement.naturalWidth || 600, 800);
      canvas.height = Math.min(imageElement.naturalHeight || 600, 800);

      // Draw original
      ctx.drawImage(imageElement, 0, 0, canvas.width, canvas.height);
      const originalData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // Compress to JPEG 70%
      const compressedUrl = canvas.toDataURL('image/jpeg', 0.70);
      const compImg = new Image();
      compImg.onload = () => {
        const compCanvas = document.createElement('canvas');
        compCanvas.width = canvas.width;
        compCanvas.height = canvas.height;
        const compCtx = compCanvas.getContext('2d');
        if (!compCtx) return resolve('');

        compCtx.drawImage(compImg, 0, 0, canvas.width, canvas.height);
        const compData = compCtx.getImageData(0, 0, canvas.width, canvas.height);

        // Difference with amplification factor 16
        const diffData = compCtx.createImageData(canvas.width, canvas.height);
        const orig = originalData.data;
        const comp = compData.data;
        const diff = diffData.data;

        for (let i = 0; i < orig.length; i += 4) {
          const dr = Math.abs(orig[i] - comp[i]) * 18;
          const dg = Math.abs(orig[i + 1] - comp[i + 1]) * 18;
          const db = Math.abs(orig[i + 2] - comp[i + 2]) * 18;

          diff[i] = Math.min(255, dr);
          diff[i + 1] = Math.min(255, dg);
          diff[i + 2] = Math.min(255, db);
          diff[i + 3] = 255;
        }

        compCtx.putImageData(diffData, 0, 0);
        resolve(compCanvas.toDataURL('image/png'));
      };
      compImg.onerror = () => resolve('');
      compImg.src = compressedUrl;
    } catch (e) {
      console.warn('ELA processing error (CORS or canvas)', e);
      resolve('');
    }
  });
}
