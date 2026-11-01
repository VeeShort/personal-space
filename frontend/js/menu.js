const imgActiveCls = 'menu-img-active';

(function () {
  const audioErr = new Audio('../assets/audio/error.wav');

  const linkToImgMap = new Map();

  const linkCube = document.getElementById('menu-link-cube');
  const linkCone = document.getElementById('menu-link-cone');
  const linkTemple = document.getElementById('menu-link-temple');
  const linkSphere = document.getElementById('menu-link-sphere');

  const imgIdle = document.getElementById('menu-img-idle');

  const imgCube = document.getElementById('menu-img-cube');
  const imgCone = document.getElementById('menu-img-cone');
  const imgTemple = document.getElementById('menu-img-temple');
  const imgSphere = document.getElementById('menu-img-sphere');

  linkToImgMap.set(linkCube, imgCube);
  linkToImgMap.set(linkCone, imgCone);
  linkToImgMap.set(linkTemple, imgTemple);
  linkToImgMap.set(linkSphere, imgSphere);

  [linkCube, linkCone, linkTemple, linkSphere].forEach(link => {
    link.addEventListener('mouseover', () => {
      toggleActiveImg(link);
    });
    link.addEventListener('mouseleave', () => {
      removeActiveClassFromImage();
      imgIdle.classList.add(imgActiveCls);
    });

    if ('locked' in link.dataset) {
      link.addEventListener('click', (event) => {
        event.preventDefault();

        playAudio(audioErr);
      });
    }
  });

  function toggleActiveImg(linkEl) {
    removeActiveClassFromImage();

    linkToImgMap.get(linkEl).classList.add(imgActiveCls);
  }
})();

function removeActiveClassFromImage() {
  const imgActive = document.querySelector(`.${imgActiveCls}`);

  imgActive.classList.remove(imgActiveCls);
}

function playAudio(sound) {
  sound.pause();
  sound.currentTime = 0;
  sound.play().catch();
}
