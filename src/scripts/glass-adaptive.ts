// prefers-contrast: more → .high-contrast, see glass.css ":root.high-contrast"
// (solid panels, no blur, strong borders).

const contrastQuery = matchMedia('(prefers-contrast: more)');

function applyContrast(matches: boolean) {
  document.documentElement.classList.toggle('high-contrast', matches);
}

applyContrast(contrastQuery.matches);
contrastQuery.addEventListener('change', (e) => applyContrast(e.matches));
