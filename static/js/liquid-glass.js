(() => {
  const iconNames = [
    'home', 'globe', 'university', 'book', 'dashboard', 'user', 'calendar',
    'document', 'application', 'bell', 'bookmark', 'chat', 'shield', 'sparkle', 'logout',
  ];
  const makeIcon = (name, className = 'ui-icon') => {
    if (!iconNames.includes(name)) name = 'sparkle';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#icon-${name}`);
    svg.append(use);
    return svg;
  };
  const iconFor = (value) => {
    const text = (value || '').toLowerCase();
    if (/country|destination/.test(text)) return 'globe';
    if (/universit|institution/.test(text)) return 'university';
    if (/course|study|academic|match/.test(text)) return 'book';
    if (/application|admission/.test(text)) return 'application';
    if (/appointment|availability|calendar/.test(text)) return 'calendar';
    if (/document|transcript|certificate|passport/.test(text)) return 'document';
    if (/notification|alert/.test(text)) return 'bell';
    if (/shortlist|saved/.test(text)) return 'bookmark';
    if (/note|counsel|guidance/.test(text)) return 'chat';
    if (/profile|student|account|welcome|register|login/.test(text)) return 'user';
    if (/dashboard|workspace|statistic|overview/.test(text)) return 'dashboard';
    if (/home|journey/.test(text)) return 'home';
    return 'sparkle';
  };

  document.querySelectorAll('main h1, main h2, main h3').forEach((heading) => {
    if (heading.querySelector('.ui-icon, .page-title-icon')) return;
    const name = iconFor(heading.textContent);
    heading.prepend(makeIcon(name, `ui-icon ${heading.tagName === 'H1' ? 'page-title-icon' : 'heading-icon'}`));
  });
  document.querySelectorAll('.action-card').forEach((card) => {
    card.prepend(makeIcon(iconFor(`${card.textContent} ${card.getAttribute('href')}`), 'ui-icon action-icon'));
  });

  const button = document.querySelector('.menu-toggle');
  const panel = document.querySelector('.nav-panel');
  if (!button || !panel) return;
  const close = () => { button.setAttribute('aria-expanded', 'false'); panel.classList.remove('is-open'); };
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
  });
  panel.addEventListener('click', (event) => { if (event.target.closest('a, button')) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 900) close(); });
})();
