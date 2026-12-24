const navigation = document.querySelector('#chapter-nav');
const toggle = document.querySelector('#nav-toggle');
const languages = document.querySelector('.language-picker');
const lightbox = document.querySelector('#viewer');
const enlarged = lightbox.querySelector('img');
const repository = document.querySelector('#repository-link');
const repositoryStatus = document.querySelector('.repository-status');
const repositoryUrl = (window.VFX_GUIDE_REPOSITORY_URL || '').trim();

if (repositoryUrl) {
  repository.href = repositoryUrl;
  repository.target = '_blank';
  repository.rel = 'noopener noreferrer';
} else {
  repository.addEventListener('click', (event) => {
    event.preventDefault();
    repositoryStatus.textContent = repositoryStatus.textContent ? '' : repository.dataset.pending;
  });
  repository.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') repositoryStatus.textContent = '';
  });
}

toggle.addEventListener('click', () => {
  const open = navigation.toggleAttribute('data-open');
  toggle.setAttribute('aria-expanded', String(open));
  if (open) languages.open = false;
});

languages.addEventListener('toggle', () => {
  if (languages.open) {
    navigation.removeAttribute('data-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

function currentSection() {
  const header = window.matchMedia('(max-width: 900px)').matches
    ? document.querySelector('.sidebar').getBoundingClientRect().bottom : 0;
  return Array.from(document.querySelectorAll('main .sheet')).find((section) => {
    return section.getBoundingClientRect().bottom > header + 100;
  })?.id;
}

languages.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  if (link.hasAttribute('aria-current')) {
    event.preventDefault();
    languages.open = false;
    languages.querySelector('summary').focus();
    return;
  }
  const section = currentSection();
  const destination = new URL(link.href);
  if (section) destination.hash = section;
  const theme = typeof readerTheme === 'undefined' ? null : readerTheme.choice();
  if (theme) destination.searchParams.set('theme', theme);
  link.href = destination.href;
});

document.addEventListener('click', (event) => {
  if (!languages.contains(event.target)) languages.open = false;
  if (!repository.contains(event.target)) repositoryStatus.textContent = '';
});

languages.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && languages.open) {
    languages.open = false;
    languages.querySelector('summary').focus();
  }
});

function markLocation() {
  navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const link = Array.from(navigation.querySelectorAll('a'))
    .find((item) => item.hash === location.hash);
  if (link) {
    link.setAttribute('aria-current', 'location');
    const chapter = link.closest('details');
    if (chapter) chapter.open = true;
  }
}

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navigation.removeAttribute('data-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('hashchange', markLocation);
markLocation();

document.querySelector('main').addEventListener('click', (event) => {
  const link = event.target.closest('a.art');
  if (!link || !lightbox.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  enlarged.src = link.href;
  enlarged.alt = link.querySelector('img').alt;
  lightbox.showModal();
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

async function copyAgentContext(event) {
  const button = event.currentTarget;
  const field = document.querySelector('#agent-context');
  const status = document.querySelector('#agent-copy-status');

  try {
    await navigator.clipboard.writeText(field.value);
    field.hidden = true;
    status.textContent = button.dataset.success;
  } catch {
    field.hidden = false;
    field.focus();
    field.select();
    if (document.execCommand('copy')) {
      button.focus();
      field.hidden = true;
      status.textContent = button.dataset.success;
    } else {
      status.textContent = button.dataset.failure;
    }
  }
}

document.querySelector('#agent-copy')?.addEventListener('click', copyAgentContext);
