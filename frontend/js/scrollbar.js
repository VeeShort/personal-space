const elClass = {
  track: 'custom-scrollbar-track',
  thumb: 'custom-scrollbar-thumb',
};

const container = document.querySelector('.scrollbar-viewport');

let track, thumb;

function addTrackEl() {
  track = document.createElement('div');

  track.classList.add(elClass.track);
  container.append(track);
}

function addThumbEl() {
  thumb = document.createElement('div');

  thumb.classList.add(elClass.thumb);
  track.append(thumb);
}

function updateScrollbar() {
  const trackHeight = track.clientHeight;
  const maxScroll = container.scrollHeight - container.clientHeight;

  const thumbHeight = Math.min(
    trackHeight,
    Math.max(24, trackHeight * container.clientHeight / container.scrollHeight)
  );

  thumb.style.height = `${thumbHeight}px`;

  const maxThumbTop = trackHeight - thumbHeight;

  thumb.style.top = `${
    maxScroll > 0
      ? container.scrollTop / maxScroll * maxThumbTop
      : 0
  }px`;

  track.hidden = maxScroll <= 0;
}

function addEventListeners() {
  // Synchronize when scrolling
  container.addEventListener('scroll', updateScrollbar);

  // Update when container or content changes size
  const observer = new ResizeObserver(updateScrollbar);

  observer.observe(container);
  observer.observe(container.firstElementChild);

  // Drag
  let startY = 0;
  let startScroll = 0;

  thumb.addEventListener('pointerdown', (e) => {
      startY = e.clientY;
      startScroll = container.scrollTop;

      thumb.setPointerCapture(e.pointerId);
      e.preventDefault();
  });

  thumb.addEventListener('pointermove', (e) => {
      if (!thumb.hasPointerCapture(e.pointerId)) return;

      const maxThumbTop = track.clientHeight - thumb.offsetHeight;
      const maxScroll = container.scrollHeight - container.clientHeight;

      if (maxThumbTop <= 0) return;

      const delta = e.clientY - startY;

      container.scrollTop = startScroll + delta / maxThumbTop * maxScroll;
  });

  track.addEventListener('pointerdown', (e) => {
    if (e.target === thumb) return;

    const rect = track.getBoundingClientRect();
    const maxThumbTop = track.clientHeight - thumb.offsetHeight;
    const maxScroll = container.scrollHeight - container.clientHeight;

    if (maxThumbTop <= 0) return;

    const targetTop = Math.max(
        0,
        Math.min(maxThumbTop, e.clientY - rect.top - thumb.offsetHeight / 2)
    );

    container.scrollTop = targetTop / maxThumbTop * maxScroll;
  });
}

(() => {
  addTrackEl();
  addThumbEl();
  addEventListeners();
  updateScrollbar();
})();
