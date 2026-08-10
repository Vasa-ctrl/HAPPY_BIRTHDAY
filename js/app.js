const birthdayTexts = [
  "Barunko, dneska je tvůj den. Den, kdy se slaví člověk, který si zaslouží jen to nejhezčí.",
  "Přeju ti, ať je tvoje dvacítka plná smíchu, lásky, krásných zážitků a lidí, se kterými je ti dobře.",
  "Ať máš odvahu jít za tím, co chceš, a ať se ti splní i ta přání, která si zatím necháváš jen pro sebe.",
  "Ať tě život překvapuje hlavně krásně, ať máš kolem sebe radost, klid, štěstí a spoustu důvodů se usmívat.",
  "Děkuju, že jsi taková, jaká jsi. Originální, krásná, milá a prostě Barunka.",
  "Všechno nejlepší k 20. narozeninám! A teď si zasloužíš pořádnou dávku kytiček, srdíček a narozeninové magie."
];

const floatingSymbols = ["🌸", "🌷", "🌹", "🌺", "💐", "💕", "💖", "💗", "💘", "❤️"];
const confettiColors = ["#ff7eb3", "#ffe16d", "#7c5cff", "#ff8f5a", "#7dffcb", "#ffffff"];

const birthdayText = document.querySelector("#birthdayText");
const nextTextButton = document.querySelector("#nextTextButton");
const flowersButton = document.querySelector("#flowersButton");
const floatingContainer = document.querySelector("#floatingContainer");
const backgroundMusic = document.querySelector("#backgroundMusic");

let textIndex = 0;
let musicStarted = false;

function startMusic() {
  if (musicStarted || !backgroundMusic) {
    return;
  }

  backgroundMusic.volume = 0.35;

  backgroundMusic
    .play()
    .then(() => {
      musicStarted = true;
    })
    .catch(() => {
      musicStarted = false;
    });
}

function showNextText() {
  startMusic();

  birthdayText.classList.add("is-changing");

  window.setTimeout(() => {
    birthdayText.textContent = birthdayTexts[textIndex];
    birthdayText.classList.remove("is-changing");

    textIndex += 1;

    if (textIndex >= birthdayTexts.length) {
      textIndex = 0;
      nextTextButton.textContent = "Přečíst znovu";
      createConfetti();
    } else {
      nextTextButton.textContent = "Pokračovat v přání";
    }
  }, 250);
}

function createFloatingItem() {
  const item = document.createElement("span");
  item.className = "floating-item";
  item.textContent = floatingSymbols[Math.floor(Math.random() * floatingSymbols.length)];

  item.style.setProperty("--left", `${Math.random() * 100}%`);
  item.style.setProperty("--size", `${Math.random() * 28 + 24}px`);
  item.style.setProperty("--duration", `${Math.random() * 3 + 4}s`);

  floatingContainer.appendChild(item);

  item.addEventListener("animationend", () => {
    item.remove();
  });
}

function createFlowersAndHearts() {
  startMusic();

  for (let i = 0; i < 35; i += 1) {
    window.setTimeout(createFloatingItem, i * 80);
  }
}

function createConfetti() {
  for (let i = 0; i < 90; i += 1) {
    const dot = document.createElement("span");
    dot.className = "confetti-dot";

    dot.style.setProperty("--left", `${Math.random() * 100}%`);
    dot.style.setProperty("--size", `${Math.random() * 10 + 6}px`);
    dot.style.setProperty("--duration", `${Math.random() * 2 + 2.5}s`);
    dot.style.setProperty("--color", confettiColors[Math.floor(Math.random() * confettiColors.length)]);

    document.body.appendChild(dot);

    dot.addEventListener("animationend", () => {
      dot.remove();
    });
  }
}

nextTextButton.addEventListener("click", showNextText);
flowersButton.addEventListener("click", createFlowersAndHearts);

document.addEventListener("click", startMusic, { once: true });
