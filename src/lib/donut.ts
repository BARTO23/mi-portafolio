// Spinning ASCII torus. Pure: same (A, B) → same frame, so the server can
// pre-render a frame and the client can animate with the exact same code.
//
// Invariant: every frame is exactly `rows` lines of exactly `cols` chars, so
// the <pre> that shows it never changes size (no layout shift while spinning).

export const DONUT_COLS = 46;
export const DONUT_ROWS = 26;

const LUMA = '.,-~:;=!*#$@';
const R1 = 1; // tube radius
const R2 = 2; // distance from torus centre to tube centre
const K2 = 10; // viewer distance (larger = flatter perspective)
// Monospace cells are ~0.6em wide and 1em tall (line-height: 1); stretch x so
// the donut is round on screen instead of squashed.
const CELL_ASPECT = 1 / 0.6;
// Scale chosen so the worst case — a point at the torus' outer radius
// (R1 + R2) at its closest to the viewer (z = K2 - (R1 + R2)) — still lands
// inside the grid. No rotation can clip the donut.
const R_MAX = R1 + R2;
const K1 = ((DONUT_ROWS / 2 - 0.5) * (K2 - R_MAX)) / R_MAX;

export function donutFrame(A: number, B: number, cols = DONUT_COLS, rows = DONUT_ROWS): string {
  const size = cols * rows;
  const out = new Array<string>(size).fill(' ');
  const zbuf = new Float64Array(size);

  const cA = Math.cos(A), sA = Math.sin(A);
  const cB = Math.cos(B), sB = Math.sin(B);

  for (let theta = 0; theta < 2 * Math.PI; theta += 0.07) {
    const ct = Math.cos(theta), st = Math.sin(theta);
    for (let phi = 0; phi < 2 * Math.PI; phi += 0.02) {
      const cp = Math.cos(phi), sp = Math.sin(phi);

      const circleX = R2 + R1 * ct;
      const circleY = R1 * st;

      // rotate around X by A, then around Z by B
      const x = circleX * (cB * cp + sA * sB * sp) - circleY * cA * sB;
      const y = circleX * (sB * cp - sA * cB * sp) + circleY * cA * cB;
      const z = K2 + cA * circleX * sp + circleY * sA;
      const ooz = 1 / z;

      const xp = Math.floor(cols / 2 + K1 * CELL_ASPECT * ooz * x);
      const yp = Math.floor(rows / 2 - K1 * ooz * y);
      if (xp < 0 || xp >= cols || yp < 0 || yp >= rows) continue;

      // surface normal · light direction (0, 1, -1)
      const L =
        cp * ct * sB - cA * ct * sp - sA * st + cB * (cA * st - ct * sA * sp);
      if (L <= 0) continue;

      const i = xp + yp * cols;
      if (ooz > zbuf[i]) {
        zbuf[i] = ooz;
        out[i] = LUMA[Math.min(LUMA.length - 1, Math.floor(L * 8))];
      }
    }
  }

  let s = '';
  for (let r = 0; r < rows; r++) {
    s += out.slice(r * cols, (r + 1) * cols).join('');
    if (r < rows - 1) s += '\n';
  }
  return s;
}
