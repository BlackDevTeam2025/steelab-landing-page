// Generates src/assets/world-dots.svg (dotted world map) from Natural Earth
// data (world-atlas, public domain) and prints pin positions as percentages.
// Run: node scripts/build-map.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)));
const land = feature(topo, topo.objects.land);

const W = 982, H = 459;            // same aspect as the design
const LON0 = -170, LON1 = 190;     // crop: Americas to Pacific
const LAT0 = 78, LAT1 = -56;       // drop Arctic & Antarctica
const x = (lon) => ((((lon - LON0) % 360) + 360) % 360) / (LON1 - LON0) * W;
const y = (lat) => (LAT0 - lat) / (LAT0 - LAT1) * H;

const STEP = 6.2, R = 1.55;
let dots = '';
for (let py = STEP / 2; py < H; py += STEP) {
  for (let px = STEP / 2; px < W; px += STEP) {
    const lon = LON0 + (px / W) * (LON1 - LON0);
    const lat = LAT0 - (py / H) * (LAT0 - LAT1);
    const L = lon > 180 ? lon - 360 : lon;
    if (geoContains(land, [L, lat])) dots += `M${+px.toFixed(1)} ${+py.toFixed(1)}h0`;
  }
}
writeFileSync(new URL('../src/assets/world-dots.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${dots}" stroke="#000" stroke-width="${R * 2}" stroke-linecap="round"/></svg>`);

const places = { VN: [106, 16.2], Hanoi: [105.85, 21.03], HCMC: [106.7, 10.8] };
for (const [k, [lon, lat]] of Object.entries(places))
  console.log(k, (x(lon) / W * 100).toFixed(2) + '%', (y(lat) / H * 100).toFixed(2) + '%');
