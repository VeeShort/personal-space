function navigate(page) {
  parent.postMessage({
    type: 'iframe-navigation',
    page,
  });

  parent.postMessage({
    type: 'stop-audio',
  });
}
