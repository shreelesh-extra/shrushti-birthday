const startBtn = document.getElementById('startBtn');
const wishBtn = document.getElementById('wishBtn');
const wishResult = document.getElementById('wishResult');
const envelopeBtn = document.getElementById('envelopeBtn');
const letterCard = document.getElementById('letterCard');
const toast = document.getElementById('toastLove');

startBtn.addEventListener('click', () => {
  document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
  hearts(12);
});

wishBtn.addEventListener('click', () => {
  wishResult.textContent = 'May your wish find its way to you. ✨';
  hearts(18);
});

envelopeBtn.addEventListener('click', () => {
  const opening = letterCard.hidden;
  letterCard.hidden = !opening;
  envelopeBtn.setAttribute('aria-expanded', String(opening));
  envelopeBtn.querySelector('.envelope-label').textContent = opening ? 'A letter for you' : 'For Shrushti';
  if (opening) {
    letterCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast.textContent = 'A little love, just for you 💗';
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2600);
    hearts(20);
  }
});

function hearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'float-heart';
    heart.textContent = Math.random() > .5 ? '♥' : '♡';
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDelay = `${Math.random() * .8}s`;
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 4500);
  }
}
