function navigate(page) {
  parent.postMessage({
    type: 'iframe-navigation',
    page,
  });
}
