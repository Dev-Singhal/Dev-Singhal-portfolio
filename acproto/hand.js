// The illustrated hand: 21 points like the tracker's, wrist at 0,0, one unit = wrist to knuckles.
const F = [[-0.30, -0.92, -8, 1], [-0.08, -0.98, -1, 1.08], [0.13, -0.93, 6, 1], [0.32, -0.82, 16, 0.78]];
const OUT = { palm: [1, 1, 1, 1], point: [1, 0, 0, 0], two: [1, 1, 0, 0], tap: [1, 0, 0, 0], pinch: [0, 1, 1, 1], fist: [0, 0, 0, 0] };
export function hand(pose) {
  const p = [[0, 0], [-0.28, -0.2], [-0.48, -0.45]];
  if (pose === 'pinch') p.push([-0.62, -0.75], [-0.62, -1.02]);
  else if (pose === 'palm') p.push([-0.68, -0.66], [-0.86, -0.84]);
  else if (pose === 'point' || pose === 'two') p.push([-0.62, -0.72], [-0.70, -0.98]);
  else p.push([-0.44, -0.68], [-0.2, -0.76]);
  F.forEach(([x, y, deg, len], i) => {
    p.push([x, y]);
    if (pose === 'pinch' && i === 0) { p.push([-0.42, -1.2], [-0.54, -1.18], [-0.62, -1.05]); return; }
    if (OUT[pose][i]) { const a = deg * Math.PI / 180; for (const d of [0.36, 0.6, 0.8]) p.push([x + Math.sin(a) * d * len, y - Math.cos(a) * d * len]); }
    else p.push([x + 0.01, y - 0.24], [x + 0.04, y - 0.1], [x + 0.03, y + 0.1]);
  });
  return p;
}
export const BONES = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
export const ACTIVE = { palm: [], point: [8], two: [8, 12], tap: [4], pinch: [4, 8], fist: [] };
