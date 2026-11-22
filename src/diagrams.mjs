// Original line-art schematics. Every stroke uses pathLength=1 so CSS can draw it in.
const r = (x, y, w, h, c = '') => `<rect class="dl ${c}" pathLength="1" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const l = (d, c = '') => `<path class="dl ${c}" pathLength="1" d="${d}"/>`;
const flow = (d) => `<path class="flow" pathLength="1" d="${d}"/>`;
const led = (x, y, i = 0) => `<circle class="dled" style="--i:${i}" cx="${x}" cy="${y}" r="3"/>`;
const fill = (x, y, w, h, i = 0) => `<rect class="dfill" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const svg = (inner) => `<svg class="dia" viewBox="0 0 480 360" fill="none" aria-hidden="true" focusable="false">${inner}</svg>`;
const range = (n) => Array.from({ length: n }, (_, i) => i);

const hardware = () => svg(range(5).map((i) => {
  const y = 34 + i * 60;
  return r(60, y, 360, 48) + range(8).map((b) => r(76 + b * 26, y + 10, 20, 28, 'thin')).join('')
    + l(`M300 ${y + 16}h72M300 ${y + 24}h72M300 ${y + 32}h72`, 'thin') + led(396, y + 24, i);
}).join(''));

const cloud = () => {
  const nodes = [[240, 180], [92, 84], [388, 84], [72, 270], [408, 270], [240, 44], [240, 322]];
  return svg(nodes.slice(1).map(([x, y]) => l(`M240 180L${x} ${y}`, 'thin') + flow(`M240 180L${x} ${y}`)).join('')
    + nodes.slice(1).map(([x, y], i) => r(x - 26, y - 16, 52, 32) + led(x + 14, y, i)).join('')
    + r(186, 140, 108, 80) + l('M202 162h76M202 180h76M202 198h44', 'thin') + led(268, 198, 3));
};

const colocation = () => svg(range(3).map((c) => {
  const x = 52 + c * 132;
  return r(x, 30, 112, 300) + l(`M${x + 12} 30v300M${x + 100} 30v300`, 'thin')
    + range(12).map((u) => ((u + c * 2) % 5 === 4 ? '' : fill(x + 18, 42 + u * 23, 76, 15, u + c))).join('');
}).join('') + l('M30 330h420'));

const layers = () => svg(range(4).map((i) => {
  const y = 62 + i * 66;
  return l(`M240 ${y - 40}L420 ${y + 16}L240 ${y + 72}L60 ${y + 16}Z`) + l(`M150 ${y - 12}L330 ${y + 44}M330 ${y - 12}L150 ${y + 44}`, 'thin');
}).join('') + flow('M240 22V322'));

const software = () => svg(
  l('M126 86L52 180l74 94') + l('M354 86l74 94-74 94') + l('M272 62l-64 236')
  + range(5).map((i) => fill(150 + (i % 2) * 18, 120 + i * 26, 60 + ((i * 37) % 70), 8, i)).join('')
);

const storage = () => svg(range(4).map((c) => {
  const x = 44 + c * 102;
  return r(x, 40, 86, 240) + range(6).map((d) => r(x + 10, 52 + d * 37, 66, 28, 'thin') + led(x + 66, 66 + d * 37, c + d)).join('')
    + flow(`M${x + 43} 280V330H240`);
}).join('') + l('M60 330h360'));

const recovery = () => svg(
  r(32, 70, 150, 220) + r(298, 70, 150, 220)
  + range(5).map((i) => r(48, 88 + i * 38, 118, 26, 'thin') + led(150, 101 + i * 38, i) + r(314, 88 + i * 38, 118, 26, 'thin') + led(416, 101 + i * 38, i + 2)).join('')
  + l('M182 150h116M182 210h116', 'thin') + flow('M182 150h116') + flow('M298 210H182')
);

const gpu = () => svg(
  r(120, 60, 240, 240) + r(170, 110, 140, 140)
  + range(6).flatMap((i) => [l(`M${145 + i * 38} 60V24`, 'thin'), l(`M${145 + i * 38} 300v36`, 'thin'), l(`M120 ${85 + i * 38}H84`, 'thin'), l(`M360 ${85 + i * 38}h36`, 'thin')]).join('')
  + range(4).flatMap((a) => range(4).map((b) => fill(184 + a * 29, 124 + b * 29, 22, 22, a + b))).join('')
);

export const diagrams = { hardware, cloud, colocation, layers, software, storage, recovery, gpu };
