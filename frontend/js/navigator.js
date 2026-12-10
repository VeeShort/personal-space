const navItems = [
  {
    label: 'Home',
    page: 'home',
  },
  {
    label: 'About',
    page: 'about'
  },
  {
    label: 'Guestbook',
    page: 'guestbook'
  },
  {
    label: 'Buttons',
    page: 'buttons',
  },
  {
    label: 'Devlog',
    page: 'devlog'
  },
  {
    label: 'Credits',
    page: 'credits'
  },
  {
    label: 'Gallery',
    page: 'gallery'
  },
  {
    label: 'PiRoom',
    page: 'pi-room',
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
