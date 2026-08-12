// Pointer-follow specular highlight for .glass panels.
// Gated to fine-pointer devices with no reduced-motion preference — touch-only
// devices never register the listener (glass-design-system spec, "no pointer
// tracking on touch-only devices").
const canTrack =
  matchMedia('(pointer: fine)').matches &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (canTrack) {
  let queued = false;
  let lastX = 0;
  let lastY = 0;

  const apply = () => {
    queued = false;
    document.querySelectorAll<HTMLElement>('.glass').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (lastX >= r.left && lastX <= r.right && lastY >= r.top && lastY <= r.bottom) {
        el.style.setProperty('--mx', `${(((lastX - r.left) / r.width) * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(((lastY - r.top) / r.height) * 100).toFixed(1)}%`);
      }
    });
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!queued) {
        queued = true;
        requestAnimationFrame(apply);
      }
    },
    { passive: true },
  );
}
