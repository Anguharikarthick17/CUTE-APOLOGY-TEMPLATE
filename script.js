// Project: Apology Card
// Author: saklincodes

const screenConfig = {
  'screen-1': {
    screen: document.getElementById('screen-1'),
    decor: document.getElementById('decor-screen-1'),
    bodyMode: null,
  },
  'screen-sad': {
    screen: document.getElementById('screen-sad'),
    decor: document.getElementById('decor-screen-sad'),
    bodyMode: 'screen-sad-mode',
  },
  'screen-super-sad': {
    screen: document.getElementById('screen-super-sad'),
    decor: document.getElementById('decor-screen-super-sad'),
    bodyMode: 'screen-super-sad-mode',
  },
  'screen-confirm': {
    screen: document.getElementById('screen-confirm'),
    decor: document.getElementById('decor-screen-2'),
    bodyMode: 'screen-2-mode',
  },
  'screen-3': {
    screen: document.getElementById('screen-3'),
    decor: document.getElementById('decor-screen-3'),
    bodyMode: 'screen-3-mode',
  },
};

const btnBack = document.getElementById('btn-back');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const btnSadMad = document.getElementById('btn-sad-mad');
const btnSadForgive = document.getElementById('btn-sad-forgive');
const btnSuperForgive = document.getElementById('btn-super-forgive');
const btnConfirm = document.getElementById('btn-confirm');

const forgiveSlider = document.getElementById('forgive-slider');
const percentValue = document.getElementById('percent-value');
const confirmFeedback = document.getElementById('confirm-feedback');
const loveRainContainer = document.getElementById('love-rain');

const navigationHistory = ['screen-1'];

/**
 * Renders the given screen key and updates decorations, theme class, and Back button visibility.
 * @param {keyof typeof screenConfig} targetKey
 */
function renderScreen(targetKey) {
  Object.values(screenConfig).forEach(({ screen, decor, bodyMode }) => {
    if (screen) {
      screen.classList.remove('active');
      screen.classList.add('hidden');
    }
    if (decor) {
      decor.classList.add('hidden');
    }
    if (bodyMode) {
      document.body.classList.remove(bodyMode);
    }
  });

  const target = screenConfig[targetKey];
  if (!target || !target.screen) return;

  if (target.bodyMode) {
    document.body.classList.add(target.bodyMode);
  }
  if (target.decor) {
    target.decor.classList.remove('hidden');
  }
  target.screen.classList.remove('hidden');
  target.screen.classList.add('active');

  if (btnBack) {
    if (navigationHistory.length > 1) {
      btnBack.classList.remove('hidden');
    } else {
      btnBack.classList.add('hidden');
    }
  }
}

/**
 * Resets the forgiveness confirmation slider, displayed percentage, and feedback message to 0%.
 */
function resetConfirmationState() {
  if (forgiveSlider) {
    forgiveSlider.value = '0';
  }
  if (percentValue) {
    percentValue.textContent = '0';
  }
  if (confirmFeedback) {
    confirmFeedback.textContent = '';
    confirmFeedback.classList.add('hidden');
  }
}

/**
 * Navigates forward to a screen and pushes it onto the history stack.
 * @param {keyof typeof screenConfig} targetKey
 */
function navigateTo(targetKey) {
  if (targetKey === 'screen-confirm') {
    resetConfirmationState();
  }
  navigationHistory.push(targetKey);
  renderScreen(targetKey);
}

/**
 * Returns to the previous screen, resetting confirmation percentage when exiting screen-confirm.
 */
function goBack() {
  if (navigationHistory.length <= 1) return;
  const currentKey = navigationHistory.pop();
  if (currentKey === 'screen-confirm') {
    resetConfirmationState();
  }
  const previousKey = navigationHistory[navigationHistory.length - 1];
  renderScreen(previousKey);
}

/**
 * Spawns a gentle shower of flowers, stars, and sparkles on the final Thank You screen.
 */
function triggerGentleCelebration() {
  if (!loveRainContainer) return;
  const symbols = ['🌸', '🌼', '✨', '⭐', '🌷'];
  for (let i = 0; i < 24; i++) {
    setTimeout(() => {
      const drop = document.createElement('span');
      drop.className = 'love-drop';
      drop.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      const x = Math.random() * 90 + 5;
      const dur = (2.6 + Math.random() * 2.0).toFixed(2);
      const delay = (Math.random() * 0.6).toFixed(2);
      const rot = (Math.random() * 30 - 15).toFixed(1);
      const sz = (1.0 + Math.random() * 0.45).toFixed(2) + 'rem';

      drop.style.setProperty('--x', `${x}%`);
      drop.style.setProperty('--dur', `${dur}s`);
      drop.style.setProperty('--delay', `${delay}s`);
      drop.style.setProperty('--rot', `${rot}deg`);
      drop.style.setProperty('--sz', sz);

      loveRainContainer.appendChild(drop);

      setTimeout(() => {
        drop.remove();
      }, (parseFloat(dur) + parseFloat(delay) + 0.4) * 1000);
    }, i * 65);
  }
}

// Global Back Button
btnBack.addEventListener('click', goBack);

// Page 1 Buttons
btnYes.addEventListener('click', () => {
  navigateTo('screen-sad');
});

btnNo.addEventListener('click', () => {
  navigateTo('screen-confirm');
});

// Apology Page Buttons
btnSadMad.addEventListener('click', () => {
  navigateTo('screen-super-sad');
});

btnSadForgive.addEventListener('click', () => {
  navigateTo('screen-confirm');
});

// Promise Page Button
btnSuperForgive.addEventListener('click', () => {
  navigateTo('screen-confirm');
});

// Percentage Slider Interaction (desktop & mobile)
function updateSliderDisplay() {
  percentValue.textContent = forgiveSlider.value;
  if (Number(forgiveSlider.value) === 100) {
    confirmFeedback.classList.add('hidden');
  }
}

forgiveSlider.addEventListener('input', updateSliderDisplay);
forgiveSlider.addEventListener('change', updateSliderDisplay);

/**
 * Returns a playful, emoji-free Tanglish message for any selected percentage below 100%.
 * @param {number} value
 * @returns {string}
 */
function getBelowHundredMessage(value) {
  if (value === 99) {
    return '99% Akka! Innum 1% mattum!';
  }
  if (value >= 90) {
    return `${value}% aagiduchu Akka! Just konjam more!`;
  }
  if (value >= 80) {
    return `${value}% vandhuruchu Akka! Innum konjam dhaan!`;
  }
  if (value >= 70) {
    return `${value}% aagiduchu Akka! Innum konjam increase pannunga!`;
  }
  if (value >= 50) {
    return `${value}% dhaan Akka? Innum konjam increase pannunga!`;
  }
  if (value >= 1) {
    return `${value}% dhaan Akka! Konjam periya manasu panni increase pannunga!`;
  }
  return '0% ah Akka? Konjam slider-ah munnadi move pannunga!';
}

// Forgiveness Confirmation Button
btnConfirm.addEventListener('click', () => {
  const value = Number(forgiveSlider.value);
  if (value === 100) {
    confirmFeedback.classList.add('hidden');
    navigateTo('screen-3');
    triggerGentleCelebration();
  } else {
    confirmFeedback.textContent = getBelowHundredMessage(value);
    confirmFeedback.classList.remove('hidden');
  }
});
