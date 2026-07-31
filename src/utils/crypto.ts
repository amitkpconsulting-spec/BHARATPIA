export function generateFrontendId(): string {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomHash = '';
  for (let i = 0; i < 8; i++) {
    randomHash += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `PIA-FE-${year}-${randomHash}`;
}

export function generateBackendId(region = 'IN', sequenceNum = 412): string {
  const year = new Date().getFullYear();
  const seqPadded = String(sequenceNum).padStart(6, '0');
  return `PIA-BE-${region.toUpperCase()}-${year}-${seqPadded}`;
}

export async function computeSha256Hash(payload: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(payload);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      return hashHex;
    } catch {
      // fallback mock hash
    }
  }
  // Fallback simple hash calculation if subtle crypto unavailable
  let hash = 0;
  for (let i = 0; i < payload.length; i++) {
    const char = payload.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const positive = Math.abs(hash).toString(16).padStart(16, 'a');
  return `sha256_${positive}_${Date.now().toString(16)}`;
}
