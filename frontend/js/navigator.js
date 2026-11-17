const navItems = [
  {
    label: 'Home',
    page: 'home',
  },
  {
    label: 'The Sphere of Knowledge',
    page: 'about'
  },
  {
    label: 'The Spire of Whispers',
    page: 'guestbook'
  },
  {
    label: 'Buttons',
    page: 'buttons',
  },
  {
    label: 'Devlog',
    page: 'devlog'
  }
];

function navigate(page) {
  parent.postMessage({
    type: 'iframe-navigation',
    page,
  });

  parent.postMessage({
    type: 'stop-audio',
  });
}

function generateNavMenu() {
  const container = document.getElementById('nav-menu');

  navItems.forEach(item => {
    const nav = document.createElement('div');

    nav.classList.add('nav-button');
    nav.textContent = item.label;
    nav.onclick = () => navigate(item.page);

    container.appendChild(nav);
  });
}

generateNavMenu();
