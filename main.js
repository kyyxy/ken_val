// Your images from public/images – shuffle on each "No" click
const HERO_IMAGES = [
  '/images/pic1.JPG',
  '/images/pic3.JPEG',
  '/images/pic4.JPG',
  '/images/pic6.JPG',
  '/images/pic7.JPG',
  '/images/pic8.JPG',
  '/images/pic9.JPG',
  '/images/pic10.JPG',
  '/images/pic11.JPG',
  '/images/pic13.jpeg',
  '/images/pic14.jpeg',
  '/images/pic15.jpeg',
  '/images/pic17.jpeg',
  '/images/pic18.jpeg',
  '/images/pic19.jpeg',
  '/images/pic20.jpeg',
  '/images/pic21.jpeg',
  '/images/pic22.jpeg',
  '/images/pic23.jpeg',
  '/images/pic24.jpeg',
  '/images/pic25.jpeg',
  '/images/pic26.jpeg',
  '/images/pic28.jpeg',
  '/images/pic29.jpeg',
  '/images/pic30.PNG',
  '/images/pic32.jpeg',
  '/images/pic33.jpeg',
  '/images/pic34.jpeg',
  '/images/pic35.jpeg',
];

const landing = document.getElementById('landing');
const formSection = document.getElementById('form-section');
const successSection = document.getElementById('success-section');
const heroImage = document.getElementById('hero-image');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const form = document.getElementById('preferences-form');
const formMessage = document.getElementById('form-message');
const successText = document.getElementById('success-text');
const rainContainer = document.getElementById('rain-container');
const heartBurstContainer = document.getElementById('heart-burst-container');
const questionSub = document.getElementById('question-sub');

let imageIndex = 0;
let noClickCount = 0;
let yesScale = 1;


const NO_MESSAGES = [
  '(please say yes)',
  'Are you really sure?',
  'Why??',
  'Come on...',
  'Really really?',
  'Think about it again?',
  'Pretty please?',
  'I\'ll wait...',
  'Still no?',
  'You\'re killing me here',
  'Okay but why though',
  'Say yes already 😭',
  'Yes is right there 👇🏻',
  'One more time?',
  'Pleeease?',
  'I\'m not giving up',
  'Yes? Yes? Yes?',
];

const HEART_SYMBOLS = ['♥', '❤', '💕'];
const BURST_COUNT = 50;
const RAIN_DROPS_PER_NO = 30;
const RAIN_TRICKLE_INTERVAL_MS = 350;
const RAIN_TRICKLE_DROPS = 20;

let rainIntervalId = null;

function setHeroImage(index) {
  const i = index % HERO_IMAGES.length;
  heroImage.src = HERO_IMAGES[i];
  heroImage.alt = 'Valentine';
}

function setHeroImageShuffle() {
  const i = Math.floor(Math.random() * HERO_IMAGES.length);
  heroImage.src = HERO_IMAGES[i];
  heroImage.alt = 'Valentine';
}

function moveNoButton() {
  const btn = btnNo;
  const rect = btn.getBoundingClientRect();
  const padding = 24;
  const minX = padding;
  const minY = padding;
  const maxX = Math.max(minX, window.innerWidth - rect.width - padding);
  const maxY = Math.max(minY, window.innerHeight - rect.height - padding);
  const x = minX + Math.random() * (maxX - minX);
  const y = minY + Math.random() * (maxY - minY);
  btn.style.position = 'fixed';
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
  btn.style.right = 'auto';
  btn.style.bottom = 'auto';
  btn.style.transform = 'none';
}

function showStep(stepId) {
  document.querySelectorAll('.step').forEach((el) => el.classList.remove('active'));
  const step = document.getElementById(stepId);
  if (step) step.classList.add('active');
}

function burstHearts() {
  heartBurstContainer.innerHTML = '';
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  for (let i = 0; i < BURST_COUNT; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = HEART_SYMBOLS[i % HEART_SYMBOLS.length];
    const angle = (Math.PI * 2 * i) / BURST_COUNT + Math.random() * 0.5;
    const dist = 80 + Math.random() * 120;
    const tx = Math.cos(angle) * dist + (Math.random() - 0.5) * 80;
    const ty = Math.sin(angle) * dist + (Math.random() - 0.5) * 80;
    heart.style.setProperty('--tx', `${tx}px`);
    heart.style.setProperty('--ty', `${ty}px`);
    heart.style.left = `${centerX}px`;
    heart.style.top = `${centerY}px`;
    heart.style.animationDelay = `${Math.random() * 0.2}s`;
    heart.style.color = ['#e07a8a', '#f4c2c9', '#7bc67e', '#ffb6c1'][i % 4];
    heartBurstContainer.appendChild(heart);
  }
  stopRain();
  setTimeout(() => {
    heartBurstContainer.innerHTML = '';
    showStep('form-section');
  }, 1500);
}

function createRainDrop() {
  const drop = document.createElement('div');
  drop.className = 'rain-drop';
  drop.style.left = `${Math.random() * 100}%`;
  drop.style.animationDuration = `${0.6 + Math.random() * 1.2}s`;
  drop.style.animationDelay = `${Math.random() * 0.5}s`;
  rainContainer.appendChild(drop);
  drop.addEventListener('animationend', () => drop.remove());
}

function addRain() {
  const count = RAIN_DROPS_PER_NO + Math.floor(noClickCount * 2);
  for (let i = 0; i < count; i++) {
    createRainDrop();
  }
  if (!rainIntervalId) {
    rainIntervalId = setInterval(() => {
      for (let i = 0; i < RAIN_TRICKLE_DROPS; i++) createRainDrop();
    }, RAIN_TRICKLE_INTERVAL_MS);
  }
}

function stopRain() {
  if (rainIntervalId) {
    clearInterval(rainIntervalId);
    rainIntervalId = null;
  }
  rainContainer.innerHTML = '';
}

// Initial hero image
setHeroImage(0);

btnYes.addEventListener('click', () => {
  burstHearts();
});

function updateQuestionSub() {
  const index = Math.min(noClickCount, NO_MESSAGES.length - 1);
  questionSub.textContent = NO_MESSAGES[index];
}

btnNo.addEventListener('click', () => {
  noClickCount += 1;
  setHeroImageShuffle();
  moveNoButton();
  addRain();
  updateQuestionSub();

  // YES grows slightly (max 1.35x)
  yesScale = Math.min(yesScale + 0.05, 1.35);
  btnYes.style.setProperty('--yes-scale', yesScale);

  // Shake + bold
  btnYes.classList.remove('shake');
  void btnYes.offsetWidth;
  btnYes.classList.add('shake');
});

// Form submit
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formMessage.textContent = '';
  formMessage.className = 'form-message';

  const email = form.email.value.trim();
  const food = form.food.value;
  const place = form.place.value;
  const datetime = form.datetime.value;
  const specialRequest = form.special.value.trim();

  if (!email) {
    formMessage.textContent = 'Please enter your email.';
    formMessage.className = 'form-message error';
    return;
  }

  const btnConfirm = document.getElementById('btn-confirm');
  btnConfirm.disabled = true;
  btnConfirm.textContent = 'Sending...';

  try {
    const res = await fetch('/api/send-invitation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, food, place, dateTime: datetime, specialRequest }),
    });
    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { message: res.status === 404 ? "API not found. Run 'vercel dev' or deploy to Vercel." : text || 'Server error.' };
    }

    if (!res.ok) {
      throw new Error(data.message || data.error || `Error ${res.status}`);
    }

    successText.textContent = `Invitation sent! Check your email for the details.`;
    showStep('success-section');
  } catch (err) {
    const apiUnavailable = err.message === 'Failed to fetch' || (err.message && err.message.includes('Load failed'));
    const message = apiUnavailable
      ? "Email isn't available right now."
      : (err.message || 'Something went wrong. Try again or contact me.');
    formMessage.textContent = message;
    formMessage.className = 'form-message error';
  } finally {
    btnConfirm.disabled = false;
    btnConfirm.textContent = 'Send me the invite';
  }
});
