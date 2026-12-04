class YtController {
  static iframeId = 'yt-iframe';
  static player;

  static playerIframeEl;
  static tvStaticEl;

  static unMuteTimeout;
  static unMuteDelay = 5000;

  static videoIds = [
    'uRGljemfwUE',
    'DVprerMi5Dg',
    '1yMozrDEqbg',
    'eyd51lvu3xw',
    'zW3j-VBEVT8',
    'PlQPByKhhrg',
    'JpprlLkFycI',
    'cvvd-9azD1M',
    'yL-4oSQwzJI',
  ];
  static lastIdPlayed;

  static init() {
    this.tvStaticEl = document.getElementById('tv-static');
    this.playerIframeEl = document.getElementById(this.iframeId);
    this.playerIframeEl.classList.add('hidden');

    window.onYouTubeIframeAPIReady = () => this.onApiReady();
  }

  static onApiReady() {
    this.player = new YT.Player(this.iframeId, {
      events: {
        onReady: (event) => this.onPlayerReady(event),
        onStateChange: (event) => this.onPlayerStateChange(event),
        onAutoplayBlocked: () => console.warn('[YtController] Autoplay blocked'),
      }
    });
  }

  static onPlayerReady(event) {
    this.player.pauseVideo();
    this.player.setVolume(70);
    this.player.mute();
    this.player.unloadModule('captions');
    this.player.unloadModule('cc');
  }

  static onPlayerStateChange(event) {
    switch (event.data) {
      case YT.PlayerState.ENDED:
        this.toggleVideo();
        break;
      // case YT.PlayerState.PLAYING:
      //   break;

      // case YT.PlayerState.PAUSED:
      //   break;

      // case YT.PlayerState.BUFFERING:
      //   break;
    }
  }

  static toggleVideo() {
    if (!this.player) {
      return;
    }

    this.tvStaticEl.classList.remove('hidden');
    this.playerIframeEl.classList.toggle('hidden');

    var isPlayerShown = !this.playerIframeEl.classList.contains('hidden');

    if (!isPlayerShown) {
      this.player.stopVideo();
      this.player.mute();
    } else {
      this.player.loadVideoById(this.getRandomVideoId());
    }

    if (this.unMuteTimeout) {
      clearTimeout(this.unMuteTimeout);
    }

    this.unMuteTimeout = setTimeout(() => {
      this.tvStaticEl.classList.add('hidden');

      isPlayerShown
        ? this.player.unMute()
        : this.player.mute();
    }, isPlayerShown ? this.unMuteDelay : 500);
  }

  static getRandomVideoId() {
    const id = this.videoIds[Math.floor(Math.random() * this.videoIds.length)];

    if (id === this.lastIdPlayed) {
      return this.getRandomVideoId();
    }

    this.lastIdPlayed = id;

    return this.lastIdPlayed;
  }
}

YtController.init();

document
  .getElementById('keyboard-btn')
  .addEventListener('click', () => YtController.toggleVideo());
