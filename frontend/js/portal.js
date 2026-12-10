(() => {
  const sidebarLtEl = document.querySelector('#nav-menu');
  const sidebarRtEl = document.querySelector('#sidepane');
  const iframeMain = document.querySelector('iframe[name="content"]')
  const portalWrapper = document.querySelector('.portal-wrapper');
  const iframePortal = document.querySelector('iframe[name="portal"]');

  const enterPortalBtns = document.querySelectorAll('[data-portal-enter]')
  const exitPortalBtn = document.querySelector('[data-portal-exit]');

  exitPortalBtn.classList.add('hidden'); // hide "Back" button by default

  function enterPortal(pageUrl) {
    iframePortal.src = pageUrl;

    [iframeMain, sidebarLtEl, sidebarRtEl].forEach(el => {
      el.classList.add('fadeout');
    });

    portalWrapper.classList.add('expanded');
    exitPortalBtn.classList.remove('hidden'); // show "Back" button on enter
  }

  function exitPortal() {
    [iframeMain, sidebarLtEl, sidebarRtEl].forEach(el => {
      el.classList.remove('fadeout');
    });

    portalWrapper.classList.remove('expanded');
    exitPortalBtn.classList.add('hidden'); // hide "Back" button on exit
  }

  enterPortalBtns.forEach(btn => btn.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const pageUrl = event.target.dataset.portalEnter;

    enterPortal(pageUrl);
  }));
  exitPortalBtn.addEventListener('click', () => exitPortal());
})();
