const sounds = {
  home: {
    preload: true,
    loop: true,
    layer: 0,
    audio: new Audio('https://files.catbox.moe/ax0glw.ogg'),
  },
  about: {
    preload: false,
    loop: true,
    layer: 0,
    audio: new Audio('https://files.catbox.moe/ydvl4m.mp3'),
  },
  guestbook: {
    preload: false,
    loop: true,
    layer: 0,
    audio: new Audio('https://files.catbox.moe/562t8k.mp3'),
  },
  error: {
    preload: true,
    loop: false,
    layer: 1,
    audio: new Audio('https://files.catbox.moe/x6uitr.wav'),
  }
};

(function() {
  getAllSounds().forEach(sound => {
    if (sound.preload) {
      sound.audio.preload = 'auto';
    }

    if (sound.loop) {
      sound.audio.loop = true;
    }
  });

  window.addEventListener('message', (e) => {
    switch (e.data.type) {
      case 'play-audio':
        playAudio(e.data.audio);
        break;
      case 'mute-audio':
        toggleMute();
        break;
      case 'stop-audio':
        stopAudioOnLayer(0);
        break;
      default:
        return;
    }
  });

})();

function getAllSounds() {
  return Object.values(sounds);
}

function toggleMute() {
  getAllSounds().forEach(sound => {
    sound.audio.muted = !sound.audio.muted;
  });
}

/** Stop all sounds on the same "layer" when playing an audio */
function stopAudioOnLayer(layer) {
  getAllSounds().forEach(sound => {
    if (layer === sound.layer) {
      sound.audio.pause();
    }
  });
}

function playAudio(audio) {
  if (!sounds[audio].audio) {
    return;
  }

  stopAudioOnLayer(sounds[audio].layer);

  const readyState = sounds[audio].audio.readyState;

  if (![HTMLMediaElement.HAVE_ENOUGH_DATA, HTMLMediaElement.HAVE_CURRENT_DATA].includes(readyState)) {
    return;
  }

  sounds[audio].audio.pause();
  sounds[audio].audio.currentTime = 0;
  sounds[audio].audio.play().catch();
}
