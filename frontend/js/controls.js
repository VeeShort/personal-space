const muteAudioBtn = document.getElementById('controls-mute-toggle');

function toggleAudioMute() {
  parent.postMessage({
    type: 'mute-audio',
  });

  if (muteAudioBtn.classList.contains('off')) {
    muteAudioBtn.classList.remove('off');
    muteAudioBtn.classList.add('on');
  } else {
    muteAudioBtn.classList.remove('on');
    muteAudioBtn.classList.add('off');
  }
}
