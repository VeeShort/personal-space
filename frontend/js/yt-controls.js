class YtController {
  static iframeId = 'yt-iframe';
  static player;

  static playerIframeEl;
  static tvStaticEl;

  static unMuteTimeout;
  static unMuteDelay = 5000;

  static videoIds = [
    'uRGljemfwUE', // the website is down
    'DVprerMi5Dg', // leave cyber stress behind
    '1yMozrDEqbg', // pickled pepsi
    'eyd51lvu3xw', // liquid slam
    'zW3j-VBEVT8', // berndsen
    'PlQPByKhhrg', // the chaos egine
    'cvvd-9azD1M', // green music video
  ];
  static videosShuffled = this.shuffle(this.videoIds);
  static lastPlayedIdx = 0;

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
      this.player.loadVideoById(this.getVideoId());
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

  static getVideoId() {
    const id = this.videosShuffled[this.lastPlayedIdx];

    this.lastPlayedIdx >= this.videosShuffled.length - 1
      ? this.lastPlayedIdx = 0
      : this.lastPlayedIdx++;

    return id;
  }

  static shuffle(array = []) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
  }
}

YtController.init();

document
  .getElementById('keyboard-btn')
  .addEventListener('click', () => YtController.toggleVideo());
