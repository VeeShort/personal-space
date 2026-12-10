const iframe = document.querySelector('iframe[name="content"]');
const pages = {
  home: 'home.html',
  about: 'about.html',
  guestbook: 'guestbook.html',
  buttons: 'buttons.html',
  // movies: 'movies.html',
  devlog: 'devlog.html',
  gallery: 'gallery.html',
  credits: 'credits.html',
  piRoom: 'pi-room.html',
};

window.addEventListener('message', (e) => {
  switch (e.data.type) {
    case 'iframe-navigation':
      loadPage(e.data.page);
      break;
    default:
      return;
  }
});

function loadPage(page) {
  if (!pages[page]) {
    return;
  }

  const url = new URL(window.location.href);

  url.searchParams.set('page', page);
  window.history.pushState({ page }, '', url);

  setIframePageUrl(page);
}

function loadPageFromUrl() {
  const url = new URL(window.location.href);
  const page = url.searchParams.get('page') || 'home';

  setIframePageUrl(page);
}

function setIframePageUrl(page) {
  iframe.src = './pages/' + (pages[page] || pages.home);
  setNavButtonStyles(page);
}

function setNavButtonStyles(page) {
  const navButtons = document.querySelectorAll('#nav-menu .nav-button');
  const pressedButton = document.querySelector(`.nav-button[data-target="${page}"]`);

  navButtons.forEach(button => {
    button.classList.remove('active');
  });

  pressedButton.classList.add('active');
}

window.addEventListener('popstate', loadPageFromUrl);

loadPageFromUrl();
