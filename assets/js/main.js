// Filter existing article links. All articles are rendered by Jekyll, not JavaScript.
const search = document.querySelector('#search');
const filters = document.querySelectorAll('.filter');
const articles = document.querySelectorAll('.article-row');
const empty = document.querySelector('#no-results');
let category = 'Alle';
function renderArchive() {
  const term = search?.value.trim().toLocaleLowerCase('de-CH') || '';
  let shown = 0;
  articles.forEach(article => {
    const matchesCategory = category === 'Alle' || category === article.dataset.category;
    const matchesTerm = article.textContent.toLocaleLowerCase('de-CH').includes(term);
    article.hidden = !(matchesCategory && matchesTerm);
    if (!article.hidden) shown++;
  });
  if (empty) empty.hidden = shown > 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  category = button.dataset.category;
  filters.forEach(filter => {
    filter.classList.toggle('active', filter === button);
    filter.setAttribute('aria-pressed', String(filter === button));
  });
  renderArchive();
}));
search?.addEventListener('input', renderArchive);
function updateNavigation() {
  if (!document.querySelector('#home')) return;
  const active = location.hash === '#archiv' ? 'nav-archive' :
    location.hash === '#ueber' ? 'nav-about' : 'nav-home';
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.toggle('active', link.id === active);
    if (link.id === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
document.querySelector('#copy')?.addEventListener('click', async event => {
  try {
    await navigator.clipboard.writeText(location.href);
    event.target.textContent = 'Link kopiert!';
  } catch {
    event.target.textContent = 'Link aus der Adresszeile kopieren';
  }
});
