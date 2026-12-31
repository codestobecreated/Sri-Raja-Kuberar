// Downloads the SVG shapes of the icons listed below into src/components/ui/icons.json, so the site shows
// them without calling an icon service. To use a new icon: find its name on https://icon-sets.iconify.design,
// add it here, then run `npm run icons`.
import fs from 'node:fs';

const ICONS = {
  lucide: `alarm-clock ban bell book-open cake calendar chart-column check chevron-left chevron-right circle-check clapperboard clock
    download external-link feather file-pen flame flower-2 gem gift globe heart hourglass house leaf lightbulb lock-keyhole mail map
    map-pin medal menu message-circle moon music package party-popper pause phone play printer radio receipt repeat rotate-3d
    scroll-text search settings shopping-bag shopping-cart smartphone sparkles stethoscope sun sunrise sunset tag ticket trending-up
    triangle-alert truck umbrella user users users-round utensils video wallet zap`,
  mdi: 'facebook hands-pray heart instagram meditation moon-full moon-new om star temple-hindu whatsapp youtube',
  'game-icons': 'trident',
};

const out = {};
for (const [set, names] of Object.entries(ICONS)) {
  const list = names.split(/\s+/).filter(Boolean);
  const data = await (await fetch(`https://api.iconify.design/${set}.json?icons=${list.join(',')}`)).json();
  for (const name of list) {
    const icon = data.icons[name] || data.icons[data.aliases?.[name]?.parent];
    if (!icon) throw new Error(`Icon not found: ${set}:${name}`);
    out[`${set}:${name}`] = { size: icon.width || data.width || 16, body: icon.body };
  }
}
fs.writeFileSync(new URL('../src/components/ui/icons.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
console.log(`Saved ${Object.keys(out).length} icons`);
