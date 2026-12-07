(() => {
  const container = document.getElementById('photos');
  const template = document.getElementById('photo-template');

  void fetchPhotos();

  async function fetchPhotos() {
    const photos = await HttpClient.get({ url: '/photos' });

    if (!photos) {
      showError();
      return;
    }

    renderPhotos(photos);
  }

  function renderPhotos(photos) {
    container.replaceChildren();

    photos.forEach(photo => {
      const item = template.content.cloneNode(true);

      item.querySelector('img').src = photo.thumb.url;

      container.appendChild(item);
    });
  }

  function showError() {
    // TBD
  }
})();
