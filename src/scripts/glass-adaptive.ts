// prefers-contrast: more → .high-contrast, see glass.css ":root.high-contrast".
// (This used to also handle Battery Status API battery-saver mode to cut the
// cost of an expensive backdrop-filter chain — removed along with the glass
// material itself; flat bordered cards have no such cost to economize on.)

const contrastQuery = matchMedia('(prefers-contrast: more)');

function applyContrast(matches: boolean) {
  document.documentElement.classList.toggle('high-contrast', matches);
}

applyContrast(contrastQuery.matches);
contrastQuery.addEventListener('change', (e) => applyContrast(e.matches));
