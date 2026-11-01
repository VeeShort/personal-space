const audioBg = new Audio('./assets/audio/bg.ogg');

function playBgMusic() {
  audioBg.play().catch();
}
