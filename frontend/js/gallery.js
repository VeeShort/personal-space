(() => {
  const img = document.querySelector('#photo img');
  const photoLink = document.querySelector('#photo a');
  const imgList = document.querySelector('.photo-previews');
  const previewTemplate = document.getElementById('photo-preview-template');
  const nextPhotoBtn = document.getElementById('photo-prev-btn');
  const prevPhotoBtn = document.getElementById('photo-next-btn');
  const counterEl = document.getElementById('photo-counter');

  const btnAnimTimeMs = 100;

  let activeIdx = 0;
  let photos = [];

  void fetchPhotos();

  async function fetchPhotos() {
    photos = await HttpClient.get({ url: '/photos' });

    if (!photos) {
      showError();
      return;
    }

    generatePreviews();
    update();
  }

  function renderPhoto() {
    const url = photos[activeIdx].full.url

    img.src = url;
    photoLink.href = url;
    photoLink.target = '_blank';
  }

  function generatePreviews() {
    imgList.replaceChildren();

    photos.forEach(photo => {
      const item = previewTemplate.content.cloneNode(true);

      item.querySelector('img').src = photo.thumb.url;

      imgList.appendChild(item);
    });
  }

  function showError() {
    // TBD
  }

  function cycleBackward() {
    if (activeIdx === photos.length - 1) {
      activeIdx = 0;
    } else {
      activeIdx++;
    }

    update();
  }

  function cycleForward() {
    if (activeIdx === 0) {
      activeIdx = photos.length - 1;
    } else {
      activeIdx--;
    }

    update();
  }

  function highlightPreview() {
    const previews = Array.from(imgList.children);

    previews.forEach((p, idx) => {
      if (idx !== activeIdx) {
        p.classList.remove('active');
      } else {
        p.classList.add('active');
      }
    });
  }

  function setCounter() {
    counterEl.textContent = `${activeIdx + 1}/${photos.length}`;
  }

  function update() {
    highlightPreview();
    renderPhoto();
    setCounter();
  }

  function triggerButtonAnimation(btnEl) {
    btnEl.classList.add('poke');

    setTimeout(() => {
      void btnEl.offsetWidth;
      btnEl.classList.remove('poke');
    }, btnAnimTimeMs);
  }

  nextPhotoBtn.addEventListener('click', (event) => {
    triggerButtonAnimation(event.target);
    cycleForward();
  });
  prevPhotoBtn.addEventListener('click', (event) => {
    triggerButtonAnimation(event.target);
    cycleBackward();
  });
})();
