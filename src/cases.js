// Case studies: each card in #work holds its full write-up in the page's HTML
// (so search engines and AI assistants can read it). This opens that write-up
// in the existing modal, and closes it on the close button, the backdrop or Esc.

const modal = document.getElementById('caseModal');
const panel = modal?.querySelector('.c-modal__panel');
const $ = (id) => document.getElementById(id);
let lastFocus = null;

function openCase(card) {
  if (!modal || !card) return;
  const i = card.id.replace('case-', '');
  $('caseModalNum').textContent = String(i).padStart(2, '0');
  $('caseModalCat').textContent = card.querySelector('.case__label')?.textContent || 'Case study';
  $('caseModalTitle').textContent = card.querySelector('.case__title')?.textContent || '';
  $('caseModalMeta').textContent = card.querySelector('.case__meta')?.textContent || '';
  $('caseModalImpact').textContent = `${card.querySelector('.case__metric')?.textContent || ''} · ${
    card.querySelector('.case__label')?.textContent || ''}`;
  $('caseModalSummary').textContent = card.querySelector('.case__sum')?.textContent || '';
  const detail = card.querySelector('.case__detail');
  $('caseModalBullets').innerHTML = detail?.querySelector('ul')?.innerHTML || '';
  $('caseModalTools').innerHTML = detail?.querySelector('.case__tools')?.innerHTML || '';

  lastFocus = document.activeElement;
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('is-open'));
  document.documentElement.classList.add('is-modal');
  modal.querySelector('.c-modal__close')?.focus();
  if (location.hash !== `#case-${i}`) history.replaceState(null, '', `#case-${i}`);
}

function closeCase() {
  if (!modal || modal.hidden) return;
  modal.classList.remove('is-open');
  document.documentElement.classList.remove('is-modal');
  setTimeout(() => { modal.hidden = true; }, 280);
  history.replaceState(null, '', location.pathname + location.search);
  lastFocus?.focus?.();
}

document.querySelectorAll('.case__open').forEach((btn) => {
  btn.addEventListener('click', () => openCase(btn.closest('.case')));
});
modal?.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeCase));
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCase();
  // keep keyboard focus inside the open dialog
  if (e.key === 'Tab' && modal && !modal.hidden && panel) {
    const f = [...panel.querySelectorAll('button, a[href]')];
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// a shared link like …/#case-2 opens that case study directly
const m = location.hash.match(/^#case-(\d)$/);
if (m) {
  const card = document.getElementById(`case-${m[1]}`);
  if (card) setTimeout(() => { card.scrollIntoView(); openCase(card); }, 600);
}
