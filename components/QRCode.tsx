type QRProps = {
  seed?: string;
};

export function QRCode({ seed = 'utoi-gps-2026' }: QRProps) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const rng = () => {
    h = (h * 1103515245 + 12345) | 0;
    return (h >>> 0) / 4294967296;
  };
  const N = 21;
  const cells: boolean[] = [];
  const inFinder = (xx: number, yy: number) =>
    (xx < 7 && yy < 7) || (xx >= N - 7 && yy < 7) || (xx < 7 && yy >= N - 7);

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      let on = rng() > 0.5;
      if (inFinder(x, y)) {
        const fx = x < 7 ? x : x >= N - 7 ? x - (N - 7) : 0;
        const fy = y < 7 ? y : y >= N - 7 ? y - (N - 7) : 0;
        const ring = fx === 0 || fx === 6 || fy === 0 || fy === 6;
        const inner = fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4;
        on = ring || inner;
      }
      cells.push(on);
    }
  }

  return (
    <div className="qr-grid" role="img" aria-label="QR code de réservation">
      {cells.map((on, i) => (
        <div key={i} style={{ background: on ? '#000' : '#fff' }} />
      ))}
    </div>
  );
}
