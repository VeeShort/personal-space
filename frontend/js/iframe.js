const iframe = document.querySelector('iframe[name="content"]');
const pages = {
  home: 'home.html',
  about: 'about.html',
  guestbook: 'guestbook.html',
  // movies: 'movies.html',
  // devlog: 'devlog.html',
  // gallery: 'gallery.html'
};

window.addEventListener('message', (e) => {
  switch (e.data.type) {
    case 'iframe-navigation':
      navigate(e.data.page);
      break;
    default:
      return;
  }
});

function navigate(page) {
  if (!pages[page]) {
    return;
  }

  if (window.top.appState.isMenuBlocked) {
    console.log('menu is blocked!');
    page = 'home';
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
}

window.addEventListener('popstate', loadPageFromUrl);

loadPageFromUrl();
