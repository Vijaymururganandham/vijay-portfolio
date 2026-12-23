export async function initGallery() {
  const section = document.getElementById('gallery');
  if (!section) return null;

  const screenFx = section.querySelector('#galleryScreenFx');
  const panels = [
    [[161, 17], [440, 27], [459, 246], [151, 180]],
    [[495, 22], [872, 24], [876, 225], [492, 229]],
    [[919, 27], [1200, 22], [1245, 239], [936, 279]],
    [[53, 207], [293, 240], [278, 401], [29, 375]],
    [[306, 272], [488, 297], [486, 425], [296, 409]],
    [[500, 297], [670, 301], [678, 435], [498, 429]],
    [[712, 303], [908, 305], [912, 442], [710, 448]],
    [[916, 286], [1056, 285], [1070, 432], [919, 443]],
    [[1075, 222], [1304, 225], [1343, 399], [1086, 429]],
    [[74, 419], [324, 448], [321, 602], [67, 581]],
    [[339, 451], [570, 455], [568, 597], [334, 604]],
    [[817, 458], [1032, 456], [1035, 599], [812, 601]],
    [[1050, 434], [1292, 434], [1304, 603], [1044, 608]],
  ];

  const screenLines = panels.map((points, i) => {
    if (!screenFx) return;
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    const left = Math.min(...xs);
    const top = Math.min(...ys);
    const width = Math.max(...xs) - left;
    const height = Math.max(...ys) - top;
    const screen = document.createElement('span');
    screen.className = 'gallery__screen';
    screen.style.left = `${(left / 1365) * 100}%`;
    screen.style.top = `${(top / 768) * 100}%`;
    screen.style.width = `${(width / 1365) * 100}%`;
    screen.style.height = `${(height / 768) * 100}%`;
    screen.style.clipPath = `polygon(${points.map(([x, y]) =>
      `${(((x - left) / width) * 100).toFixed(2)}% ${(((y - top) / height) * 100).toFixed(2)}%`
    ).join(', ')})`;
    screen.style.setProperty('--screen-delay', `${-(i * 0.43).toFixed(2)}s`);
    const scanline = document.createElement('span');
    scanline.className = 'gallery__screen-scanline';
    screen.appendChild(scanline);
    screenFx.appendChild(screen);
    return scanline;
  });

  section.classList.add('is-whole-scene');
  section.querySelector('#galleryTitle')?.classList.add('sr-only');

  let scrollFrame = 0;
  let lastProgress = -1;
  const updateScreenPosition = () => {
    scrollFrame = 0;
    if (!screenFx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const progress = Math.min(1, Math.max(0,
      (viewportHeight - bounds.top) / (viewportHeight + bounds.height)));
    if (progress === lastProgress) return;
    lastProgress = progress;

    screenLines.forEach((line, i) => {
      if (!line) return;
      const stagger = (i % 4) * 0.035;
      const panelProgress = Math.min(1, Math.max(0, (progress - stagger) / (1 - stagger)));
      line.style.top = `${90 - panelProgress * 80}%`;
    });
  };
  const scheduleScreenPosition = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScreenPosition);
  };
  window.addEventListener('scroll', scheduleScreenPosition, { passive: true });
  window.addEventListener('resize', scheduleScreenPosition, { passive: true });

  const observer = new IntersectionObserver(([entry]) => {
    section.classList.toggle('is-screen-active', entry.isIntersecting);
    if (entry.isIntersecting) scheduleScreenPosition();
  }, { threshold: 0.1 });
  observer.observe(section);

  return { section };
}
