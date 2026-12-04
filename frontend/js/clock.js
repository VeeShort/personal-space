class Clock {
  static currentTime;

  static #tickDelay = 1000;
  static #interval;
  static #startTime;
  static #serverTime;
  static #outputEl;

  static get localTimeString() {
    return this.currentTime?.toLocaleTimeString();
  }

  static start({ timestamp, outputElSelector }) {
    this.#outputEl = document.querySelector(outputElSelector);
    this.#serverTime = timestamp;
    this.#startTime = performance.now();

    if (this.#interval) {
      clearInterval(this.#interval);
    }

    this.#interval = setInterval(() => {
      this.makeTick.call(this);
    }, this.#tickDelay);
  }

  static stop() {} // TODO: TBD

  static makeTick() {
    const elapsed = performance.now() - this.#startTime;

    this.currentTime = new Date(this.#serverTime + elapsed);
    this.#outputEl.textContent = this.localTimeString;
  }
}
