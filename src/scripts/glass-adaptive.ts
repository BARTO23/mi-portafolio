// Battery-saver and prefers-contrast handling for the glass material, ported
// from the (unmaintained, Astro-4/5-only) npm package astro-liquid-glass —
// not installed as a dependency, just these two pieces re-implemented against
// our own tokens. See glass.css ":root.battery-saver" / ":root.high-contrast".

// ---------- prefers-contrast: more ----------
const contrastQuery = matchMedia('(prefers-contrast: more)');

function applyContrast(matches: boolean) {
  document.documentElement.classList.toggle('high-contrast', matches);
}

applyContrast(contrastQuery.matches);
contrastQuery.addEventListener('change', (e) => applyContrast(e.matches));

// ---------- battery saver ----------
// Battery Status API: Chromium-only, deprecated in the spec, and undefined
// in most other engines — fully feature-detected and wrapped so it's a
// silent no-op everywhere else.
interface BatteryManager extends EventTarget {
  level: number;
  charging: boolean;
}

function applyBatterySaver(active: boolean) {
  document.documentElement.classList.toggle('battery-saver', active);
}

async function watchBattery() {
  if (!('getBattery' in navigator)) return;

  try {
    const battery: BatteryManager = await (navigator as unknown as {
      getBattery: () => Promise<BatteryManager>;
    }).getBattery();

    const update = () => applyBatterySaver(battery.level < 0.2 && !battery.charging);
    update();
    battery.addEventListener('levelchange', update);
    battery.addEventListener('chargingchange', update);
  } catch {
    // Battery API unavailable or blocked — leave battery-saver off.
  }
}

watchBattery();
