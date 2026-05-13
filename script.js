const emojis = [
  "\u{1F34E}",
  "\u{1F697}",
  "\u{1F431}",
  "\u{1F319}",
  "\u{1F388}",
  "\u{26BD}",
  "\u{1F3B5}",
  "\u{1F31F}",
];

const board = document.getElementById("game-board");
const moveCountText = document.getElementById("move-count");
const timeCountText = document.getElementById("time-count");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moveCount = 0;
let matchedPairCount = 0;
let secondsPassed = 0;
let timerId = null;
let gameStarted = false;

function karistir(dizi) {
  const kopya = [...dizi];

  for (let i = kopya.length - 1; i > 0; i -= 1) {
    const rastgeleIndex = Math.floor(Math.random() * (i + 1));
    [kopya[i], kopya[rastgeleIndex]] = [kopya[rastgeleIndex], kopya[i]];
  }

  return kopya;
}

function sayaciBaslat() {
  if (timerId) {
    return;
  }

  timerId = setInterval(() => {
    secondsPassed += 1;
    timeCountText.textContent = `${secondsPassed} sn`;
  }, 1000);
}

function sayaciDurdur() {
  clearInterval(timerId);
  timerId = null;
}

function hamleGuncelle() {
  moveCountText.textContent = moveCount;
}

function secimiTemizle() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function oyunBittiMesaji() {
  sayaciDurdur();
  resultMessage.textContent =
    `Tebrikler! Oyunu ${moveCount} hamlede, ${secondsPassed} saniyede bitirdin.`;
}

function eslesmeKontrolEt() {
  const ilkDeger = firstCard.dataset.value;
  const ikinciDeger = secondCard.dataset.value;

  if (ilkDeger === ikinciDeger) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    firstCard.disabled = true;
    secondCard.disabled = true;
    matchedPairCount += 1;
    secimiTemizle();

    if (matchedPairCount === emojis.length) {
      oyunBittiMesaji();
    }

    return;
  }

  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    secimiTemizle();
  }, 1000);
}

function kartTiklandi(event) {
  const secilenKart = event.currentTarget;

  if (
    lockBoard ||
    secilenKart === firstCard ||
    secilenKart.classList.contains("flipped") ||
    secilenKart.classList.contains("matched")
  ) {
    return;
  }

  if (!gameStarted) {
    gameStarted = true;
    sayaciBaslat();
  }

  secilenKart.classList.add("flipped");

  if (!firstCard) {
    firstCard = secilenKart;
    return;
  }

  secondCard = secilenKart;
  moveCount += 1;
  hamleGuncelle();
  eslesmeKontrolEt();
}

function kartOlustur(deger) {
  const kart = document.createElement("button");
  kart.className = "memory-card";
  kart.type = "button";
  kart.dataset.value = deger;
  kart.setAttribute("aria-label", `${deger} degerli hafiza karti`);
  kart.innerHTML = `
    <span class="card-inner">
      <span class="card-face card-front">${deger}</span>
      <span class="card-face card-back">?</span>
    </span>
  `;

  kart.addEventListener("click", kartTiklandi);
  return kart;
}

function oyunTahtasiKur() {
  const karisikKartlar = karistir([...emojis, ...emojis]);
  board.innerHTML = "";

  karisikKartlar.forEach((deger) => {
    board.appendChild(kartOlustur(deger));
  });
}

function oyunuSifirla() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  moveCount = 0;
  matchedPairCount = 0;
  secondsPassed = 0;
  gameStarted = false;

  sayaciDurdur();
  hamleGuncelle();
  timeCountText.textContent = "0 sn";
  resultMessage.textContent = "";

  // Yeni oyunda kartlar tekrar karistirilir.
  oyunTahtasiKur();
}

restartButton.addEventListener("click", oyunuSifirla);
oyunuSifirla();
