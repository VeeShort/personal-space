(() => {
  const draggable = document.getElementById('floppy-notch');
  const onomatopoeia = document.getElementById('floppy-onomatopoeia');
  const scoreEl = document.getElementById('floppy-score');
  const cooldownEl = document.getElementById('floppy-cooldown');
  const hiScoreEl = document.getElementById('floppy-hiscore');

  const onomatopoeiaList = [
    'Click!',
    'Chk!',
    'Tick!'
  ];
  let onomatopoeiaTimeout;
  let scoreResetTimeout = 3000;

  let gameOver = false;

  let score = 0;
  let highScore = localStorage.getItem('floppy-highscore') || 0;

  let startX = 0;
  let currentX = 0;
  let dragging = false;

  draggable.addEventListener('pointerdown', (event) => {
    dragging = true;
    startX = event.clientX - currentX;

    draggable.setPointerCapture(event.pointerId);
  });

  draggable.addEventListener('pointermove', (event) => {
    if (!dragging || gameOver) {
      return;
    }

    currentX = event.clientX - startX;

    if (currentX >= -52 && currentX <= 0) {
      draggable.style.transform = `translateX(${currentX}px)`;
    }
  });

  draggable.addEventListener('pointerup', (event) => {
    dragging = false;

    if (currentX <= -30) {
      onClick();
    }

    currentX = 0;
    draggable.style.transform = 'translateX(0px)';
  });

  function getRandomOnomatopoeia() {
    return onomatopoeiaList[Math.floor(Math.random() * onomatopoeiaList.length)];
  }

  function onClick() {
    onomatopoeia.textContent = getRandomOnomatopoeia();
    onomatopoeia.classList.add('show');

    hiScoreEl.classList.add('hidden');

    // increase score
    score++;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem('floppy-highscore', highScore);
    }

    // show score element
    if (score >= 10) {
      scoreEl.textContent = `x${score}`
      scoreEl.classList.remove('hidden');

      toggleScoreClasses();

      const cooldownTime = getCooldownTimeRelativeToScore();

      cooldownEl.classList.remove('hidden');
      cooldownEl.style.transition = '0s';
      cooldownEl.classList.remove('go-down');

      toggleElementClass(cooldownEl, 'default');

      cooldownEl.style.transition = `${cooldownTime}s ease-in`;

      toggleElementClass(cooldownEl, 'go-down');

      if (scoreResetTimeout) {
        clearTimeout(scoreResetTimeout);
      }

      scoreResetTimeout = setTimeout(() => {
        onGameOver();
      }, cooldownTime * 1000);
    }

    if (onomatopoeiaTimeout) {
      clearTimeout(onomatopoeiaTimeout);
    }

    onomatopoeiaTimeout = setTimeout(() => {
      onomatopoeia.classList.remove('show');
    }, 300);
  }

  function toggleScoreClasses() {
    scoreEl.classList.remove('tier-1', 'tier-2', 'tier-3', 'tier-3');
    scoreEl.classList.remove('bounce-sm', 'bounce-md', 'bounce-hd', 'bounce-ex');

    const getClassesByScore = () => {
      if (score >= 500) {
        return {
          tier: 'tier-4',
          animation: 'bounce-ex'
        };
      }

      if (score >= 100) {
        return {
          tier: 'tier-3',
          animation: 'bounce-hd',
        };
      }

      if (score >= 30) {
        return {
          tier: 'tier-2',
          animation: 'bounce-md'
        };
      }

      return {
        tier: 'tier-1',
        animation: 'bounce-sm'
      };
    };

    const { animation, tier } = getClassesByScore();

    scoreEl.classList.add(tier);

    toggleElementClass(scoreEl, animation);
  }

  function getCooldownTimeRelativeToScore() {
    if (score >= 500) {
      return 0.4;
    }

    if (score >= 100) {
      return 0.8;
    }

    if (score >= 60) {
      return 1;
    }

    if (score >= 50) {
      return 1.2;
    }

    if (score >= 30) {
      return 1.5;
    }

    if (score >= 20) {
      return 1.7;
    }

    if (score >= 10) {
      return 2;
    }
  }

  function toggleElementClass(element, animation) {
    element.classList.remove(animation);
    void element.offsetWidth;
    element.classList.add(animation);
  }

  function onGameOver() {
    score = 0;
    scoreEl.textContent = `Game Over`;
    hiScoreEl.textContent = 'HiScore: ' + localStorage.getItem('floppy-highscore');
    hiScoreEl.classList.remove('hidden');
    gameOver = true;

    setTimeout(() => {
      scoreEl.classList.add('hidden');
      gameOver = false;
    }, 3000);
  }
})();
