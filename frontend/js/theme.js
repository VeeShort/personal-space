class ThemeController {
  static #mode = localStorage.getItem('theme') ?? 'light';
  static #bodyEl = document.querySelector('body');

  static {
    this.listenForChangeSignal();
  }

  static apply() {
    if (this.#mode === 'dark') {
      this.#bodyEl.classList.add('dark');
    } else {
      this.#bodyEl.classList.remove('dark');
    }
  }

  static toggle() {
    switch (this.#mode) {
      case 'dark':
        this.#mode = 'light';
        localStorage.setItem('theme', this.#mode);
        this.apply();
        break;
      default:
        this.#mode = 'dark';
        localStorage.setItem('theme', this.#mode);
        this.apply();
    }
  }

  static listenForChangeSignal() {
    window.addEventListener('storage', (event) => {
      if (event.key === 'theme') {
        this.#mode = event.newValue;
        this.apply();
      }
    });
  }
}

ThemeController.apply();

function toggleTheme() {
  ThemeController.toggle();
}
