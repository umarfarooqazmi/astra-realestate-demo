// Generates clean architectural floor plan SVGs for the demo → public/images/floorplans/*.svg
// Each plan is a list of rooms [x, y, w, h, label, dims, fill?] on a 10px grid (1 unit ≈ 1 ft).
import fs from 'fs';

const C = { ink: '#1C2321', teal: '#1F3A36', stone: '#EDE8E0', paper: '#F6F3EE', brass: '#B08D57', mute: '#5E6662', wet: '#E3E8E4', deck: '#EAE0D0', green: '#DCE3D2' };
const S = 10;

function plan({ title, sub, rooms, doors = [], windows = [], w = 64, h = 44, extras = '' }) {
  const W = w * S + 120, H = h * S + 150;
  const ox = 60, oy = 90;
  const r = rooms.map(([x, y, rw, rh, label, dims, fill]) => {
    const cx = ox + (x + rw / 2) * S, cy = oy + (y + rh / 2) * S;
    return `<rect x="${ox + x * S}" y="${oy + y * S}" width="${rw * S}" height="${rh * S}" fill="${fill || C.paper}" stroke="${C.ink}" stroke-width="3"/>
<text x="${cx}" y="${cy - 3}" text-anchor="middle" font-family="Georgia, serif" font-size="${rw < 9 ? 11 : 14}" fill="${C.ink}">${label}</text>
${dims ? `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="${C.mute}" letter-spacing=".5">${dims}</text>` : ''}`;
  });
  const d = doors.map(([x, y, s, rot]) => `<g transform="translate(${ox + x * S} ${oy + y * S}) rotate(${rot})"><line x1="0" y1="0" x2="${s * S}" y2="0" stroke="${C.paper}" stroke-width="5"/><path d="M0 0 L0 ${-s * S} A ${s * S} ${s * S} 0 0 1 ${s * S} 0" fill="none" stroke="${C.brass}" stroke-width="1.2"/></g>`);
  const wn = windows.map(([x, y, len, vert]) => vert
    ? `<rect x="${ox + x * S - 3}" y="${oy + y * S}" width="6" height="${len * S}" fill="${C.stone}" stroke="${C.teal}" stroke-width="1.2"/>`
    : `<rect x="${ox + x * S}" y="${oy + y * S - 3}" width="${len * S}" height="6" fill="${C.stone}" stroke="${C.teal}" stroke-width="1.2"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${title} floor plan">
<rect width="${W}" height="${H}" fill="${C.stone}"/>
<text x="60" y="44" font-family="Georgia, serif" font-size="24" fill="${C.ink}">${title}</text>
<text x="60" y="66" font-family="Arial, sans-serif" font-size="11" letter-spacing="2" fill="${C.teal}">${sub.toUpperCase()}</text>
<g transform="translate(${W - 70} 52)"><circle r="18" fill="none" stroke="${C.ink}" stroke-width="1"/><path d="M0 -14 L6 8 L0 3 L-6 8 Z" fill="${C.teal}"/><text y="-22" text-anchor="middle" font-family="Arial" font-size="10" fill="${C.ink}">N</text></g>
${r.join('\n')}
${extras}
${d.join('\n')}
${wn.join('\n')}
<text x="60" y="${H - 22}" font-family="Arial, sans-serif" font-size="10" fill="${C.mute}">Indicative layout for demo purposes — not to scale. Dimensions in feet.</text>
</svg>`;
}

const plans = {
  '1bhk': plan({ title: '1 BHK', sub: 'Carpet ≈ 430 sq ft', w: 40, h: 32,
    rooms: [[0, 0, 22, 16, 'Living / Dining', "11'0 × 15'6"], [22, 0, 18, 14, 'Bedroom', "10'6 × 11'0"], [22, 14, 8, 8, 'Bath', '', C.wet], [0, 16, 12, 10, 'Kitchen', "7'6 × 9'0", C.wet], [12, 16, 10, 10, 'Foyer', ''], [30, 14, 10, 8, 'Utility', '', C.wet], [0, 26, 22, 6, 'Balcony', "4'0 deep", C.deck]],
    doors: [[14, 26, 3, 0], [24, 14, 3, -90], [24, 22, 2.5, 0]], windows: [[3, 0, 12], [26, 0, 10], [40, 3, 8, true]] }),
  '2bhk': plan({ title: '2 BHK', sub: 'Carpet ≈ 712 sq ft', w: 56, h: 38,
    rooms: [[0, 0, 24, 20, 'Living / Dining', "12'0 × 19'6"], [24, 0, 16, 14, 'Master Bedroom', "11'0 × 13'6"], [40, 0, 16, 14, 'Bedroom 2', "10'0 × 11'6"], [24, 14, 8, 8, 'Bath', '', C.wet], [48, 14, 8, 8, 'Bath', '', C.wet], [32, 14, 16, 8, 'Passage', ''], [0, 20, 14, 12, 'Kitchen', "8'0 × 10'0", C.wet], [14, 20, 10, 12, 'Foyer', ''], [24, 22, 32, 10, 'Dress / Utility', '', C.wet], [0, 32, 40, 6, 'Balcony', "6'0 deep", C.deck]],
    doors: [[16, 32, 3, 0], [26, 14, 3, -90], [42, 14, 3, -90], [34, 22, 2.5, 0]], windows: [[3, 0, 16], [27, 0, 10], [43, 0, 10], [56, 2, 9, true]] }),
  '2bhk-large': plan({ title: '2 BHK Large', sub: 'Carpet ≈ 804 sq ft', w: 60, h: 40,
    rooms: [[0, 0, 26, 22, 'Living / Dining', "13'0 × 21'0"], [26, 0, 18, 16, 'Master Bedroom', "12'0 × 14'0"], [44, 0, 16, 16, 'Bedroom 2', "11'0 × 12'0"], [26, 16, 9, 8, 'Bath', '', C.wet], [51, 16, 9, 8, 'Bath', '', C.wet], [35, 16, 16, 8, 'Passage', ''], [0, 22, 15, 12, 'Kitchen', "9'0 × 10'6", C.wet], [15, 22, 11, 12, 'Foyer', ''], [26, 24, 34, 10, 'Study / Utility', ''], [0, 34, 44, 6, 'Deck', "9'0 wide", C.deck]],
    doors: [[17, 34, 3, 0], [28, 16, 3, -90], [46, 16, 3, -90]], windows: [[3, 0, 18], [29, 0, 12], [47, 0, 10], [60, 3, 10, true]] }),
  '3bhk': plan({ title: '3 BHK', sub: 'Carpet ≈ 1,046 sq ft', w: 66, h: 44,
    rooms: [[0, 0, 26, 22, 'Living / Dining', "13'0 × 22'0"], [26, 0, 20, 16, 'Master Bedroom', "12'6 × 14'0"], [46, 0, 20, 14, 'Bedroom 2', "11'0 × 12'0"], [46, 14, 20, 14, 'Bedroom 3', "10'6 × 11'6"], [26, 16, 10, 8, 'Bath', '', C.wet], [36, 16, 10, 8, 'Bath', '', C.wet], [0, 22, 15, 14, 'Kitchen', "9'0 × 11'0", C.wet], [15, 22, 11, 14, 'Foyer', ''], [26, 24, 20, 12, 'Passage / Store', ''], [46, 28, 20, 8, 'Bath', '', C.wet], [0, 36, 46, 8, 'Balcony', "7'0 deep", C.deck]],
    doors: [[17, 36, 3, 0], [28, 16, 3, -90], [48, 14, 3, -90], [48, 28, 3, -90]], windows: [[3, 0, 18], [29, 0, 14], [49, 0, 14], [66, 16, 10, true]] }),
  '4bhk': plan({ title: '4 BHK Sky Residence', sub: 'Carpet ≈ 2,360 sq ft', w: 80, h: 52,
    rooms: [[0, 0, 34, 24, 'Living', "16'0 × 23'0"], [34, 0, 22, 18, 'Master Suite', "15'0 × 17'0"], [56, 0, 24, 16, 'Bedroom 2', "12'0 × 14'0"], [56, 16, 24, 14, 'Bedroom 3', "12'0 × 12'6"], [34, 18, 12, 10, 'Bath', '', C.wet], [46, 18, 10, 10, 'Dress', ''], [0, 24, 20, 16, 'Dining', "13'0 × 14'0"], [20, 24, 14, 16, 'Kitchen', "10'0 × 14'0", C.wet], [34, 28, 22, 12, 'Family Lounge', "14'0 × 11'0"], [56, 30, 24, 14, 'Bedroom 4', "12'0 × 12'0"], [0, 40, 56, 12, 'Sea-facing Deck', "10'0 deep", C.deck], [56, 44, 24, 8, 'Utility / Staff', '', C.wet]],
    doors: [[22, 40, 3, 0], [36, 18, 3, -90], [58, 16, 3, -90], [58, 30, 3, -90]], windows: [[4, 0, 26], [37, 0, 16], [59, 0, 18], [80, 18, 10, true], [80, 32, 10, true]] }),
  'villa-ground': plan({ title: 'Villa — Ground Floor', sub: 'Carpet ≈ 1,320 sq ft + courtyard', w: 70, h: 50,
    rooms: [[0, 0, 28, 22, 'Living', "16'0 × 21'0"], [28, 0, 18, 22, 'Courtyard', 'open to sky', C.green], [46, 0, 24, 16, 'Guest Bedroom', "13'0 × 15'0"], [46, 16, 12, 6, 'Bath', '', C.wet], [58, 16, 12, 6, 'Study', ''], [0, 22, 22, 14, 'Dining', "13'0 × 13'0"], [22, 22, 20, 14, 'Kitchen', "12'0 × 13'0", C.wet], [42, 22, 28, 14, 'Stair & Lift', ''], [0, 36, 46, 14, 'Garden Deck & Plunge Pool', 'optional', C.deck], [46, 36, 24, 14, 'Car Porch', '2 cars']],
    doors: [[4, 22, 3, -90], [48, 16, 3, -90], [26, 36, 3, 0]], windows: [[4, 0, 20], [49, 0, 16], [70, 2, 12, true]] }),
  'villa-first': plan({ title: 'Villa — First Floor', sub: 'Carpet ≈ 1,180 sq ft', w: 70, h: 44,
    rooms: [[0, 0, 26, 20, 'Master Suite', "16'0 × 19'0"], [26, 0, 18, 20, 'Courtyard void', '', C.green], [44, 0, 26, 18, 'Bedroom 3', "13'0 × 16'0"], [0, 20, 14, 10, 'Bath', '', C.wet], [14, 20, 12, 10, 'Dress', ''], [26, 20, 18, 12, 'Family Lounge', "12'0 × 11'0"], [44, 18, 26, 14, 'Bedroom 4', "13'0 × 13'0"], [0, 30, 26, 14, 'Terrace', '', C.deck], [26, 32, 18, 12, 'Stair & Lift', ''], [44, 32, 26, 12, 'Bath ×2', '', C.wet]],
    doors: [[4, 20, 3, -90], [46, 18, 3, -90]], windows: [[4, 0, 18], [48, 0, 18], [70, 20, 10, true]] }),
  office: plan({ title: 'Typical Office Floor', sub: '420 – 6,800 sq ft (combinable)', w: 80, h: 44,
    rooms: [[0, 0, 20, 18, 'Unit 01', '840 sq ft'], [20, 0, 20, 18, 'Unit 02', '840 sq ft'], [40, 0, 20, 18, 'Unit 03', '840 sq ft'], [60, 0, 20, 18, 'Unit 04', '1,020 sq ft'], [0, 18, 80, 8, 'Common Corridor', ''], [0, 26, 26, 18, 'Unit 05', '1,180 sq ft'], [26, 26, 14, 18, 'Core', 'lifts & stairs', C.wet], [40, 26, 10, 18, 'Washrooms', '', C.wet], [50, 26, 30, 18, 'Unit 06', '1,260 sq ft']],
    doors: [[8, 18, 3, 0], [28, 18, 3, 0], [48, 18, 3, 0], [68, 18, 3, 0], [10, 26, 3, -90], [62, 26, 3, -90]], windows: [[2, 0, 76], [2, 44, 22], [52, 44, 26]] }),
  shop: plan({ title: 'High-Street Retail Unit', sub: '380 – 1,200 sq ft', w: 44, h: 36,
    rooms: [[0, 0, 44, 6, 'Shopfront / Arcade', 'double height', C.deck], [0, 6, 30, 24, 'Retail Floor', "28'0 × 23'0"], [30, 6, 14, 12, 'Back Office', "13'0 × 11'0"], [30, 18, 14, 6, 'Toilet', '', C.wet], [30, 24, 14, 6, 'Store', ''], [0, 30, 44, 6, 'Service Corridor', '']],
    doors: [[12, 6, 6, 0], [32, 18, 3, -90]], windows: [[2, 6, 8], [20, 6, 8]] }),
  plots: plan({ title: 'Plot Layout (extract)', sub: 'Plots 1,500 – 4,000 sq ft', w: 84, h: 52,
    rooms: [
      ...[0, 14, 28, 42, 56, 70].map((x, i) => [x, 0, 14, 16, `Plot ${101 + i}`, i % 2 ? '1,800 sq ft' : '2,240 sq ft', C.green]),
      [0, 16, 84, 6, '12 m internal road', '', C.wet],
      [0, 22, 30, 14, 'Central Green', 'landscaped', C.green], [30, 22, 18, 14, 'Club & Site Office', ''], [48, 22, 36, 14, 'Plots 201–203', '2,600 – 4,000 sq ft', C.green],
      [0, 36, 84, 6, '9 m internal road', '', C.wet],
      ...[0, 14, 28, 42, 56, 70].map((x, i) => [x, 42, 14, 10, `Plot ${301 + i}`, '1,500 sq ft', C.green]),
    ] }),
};

fs.mkdirSync('public/images/floorplans', { recursive: true });
for (const [name, svg] of Object.entries(plans)) fs.writeFileSync(`public/images/floorplans/${name}.svg`, svg);
console.log('floor plans', Object.keys(plans).length);
