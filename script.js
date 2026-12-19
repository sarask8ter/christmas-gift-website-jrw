// Keep all gift details here. Replace the text, image paths, and links as gifts are finalized.
const gifts = [
  {
    name: "Freddy",
    image: "images/freddy.png",
    message: "Because I know you're a gamer ♡",
    description: "$40 Steam gift card",
    link: "",
    redemption: "Gift card code: adding code when I have it."
  },
  {
    name: "Quagsire",
    image: "images/quagsire.png",
    message: "Vanicream is expensive so i hope this helps Wawawawaaa♡",
    description: "$20 Amazon Gift Card ",
    link: "",
    redemption: "Adding gift details/redemption soon"
  },
  {
    name: "Pinball",
    image: "images/pinball-machine.png",
    message: "A meal on me for work ♡",
    description: "$15 Subway",
    link: "",
    redemption: "Adding gift details/redemption soon"
  },
  {
    name: "Pingu",
    image: "images/penguin.png",
    revealType: "photo",
    revealImage: "images/fav_pic.png",
    message: "My favorite pic ♡",
    description: "",
    link: "",
    redemption: ""
  }
];

const landing = document.querySelector("#landing");
const collection = document.querySelector("#collection");
const presentButton = document.querySelector("#open-present");
const giftGrid = document.querySelector("#gift-grid");
const giftDialog = document.querySelector("#gift-dialog");
const backgroundMusic = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const musicIcon = document.querySelector("#music-icon");

// Keep the music gentle by default. The same audio element stays alive across both screens.
backgroundMusic.volume = 0.25;

function updateMusicButton() {
  const isPlaying = !backgroundMusic.paused && !backgroundMusic.muted;
  musicIcon.textContent = isPlaying ? "♫" : "♪";
  musicToggle.classList.toggle("is-playing", isPlaying);

  const buttonLabel = backgroundMusic.paused
    ? "Play music"
    : backgroundMusic.muted
      ? "Unmute music"
      : "Mute music";
  musicToggle.setAttribute("aria-label", buttonLabel);
  musicToggle.title = buttonLabel;
}

function removeFirstInteractionListeners() {
  document.removeEventListener("pointerdown", startMusicAfterInteraction);
  document.removeEventListener("keydown", startMusicAfterInteraction);
}

function startMusic() {
  // Browsers may reject this until the visitor has interacted with the page.
  backgroundMusic.play().catch(() => {
    updateMusicButton();
  });
}

function startMusicAfterInteraction(event) {
  // The music button handles its own click so it does not immediately toggle the music back off.
  if (event.target instanceof Element && event.target.closest("#music-toggle")) return;
  startMusic();
  removeFirstInteractionListeners();
}

backgroundMusic.addEventListener("play", () => {
  updateMusicButton();
  removeFirstInteractionListeners();
});
backgroundMusic.addEventListener("pause", updateMusicButton);
backgroundMusic.addEventListener("volumechange", updateMusicButton);
musicToggle.addEventListener("click", () => {
  if (backgroundMusic.paused) {
    backgroundMusic.muted = false;
    startMusic();
  } else {
    backgroundMusic.muted = !backgroundMusic.muted;
  }
  updateMusicButton();
});

// Try autoplay once. If the browser blocks it, start on the first page interaction instead.
document.addEventListener("pointerdown", startMusicAfterInteraction);
document.addEventListener("keydown", startMusicAfterInteraction);
startMusic();
updateMusicButton();

// Build the four clickable gift cards from the list above.
gifts.forEach((gift, index) => {
  const card = document.createElement("button");
  card.className = "gift-card";
  card.type = "button";
  card.dataset.giftIndex = index;
  card.style.animationDelay = `${index * 140}ms`;
  card.setAttribute("aria-label", `Open the ${gift.name} gift`);

  const image = document.createElement("img");
  image.src = gift.image;
  image.alt = "";
  const name = document.createElement("span");
  name.textContent = `${gift.name} ♡`;
  card.append(image, name);
  card.addEventListener("click", () => showGift(gift));
  giftGrid.append(card);
});

// Keep the click from starting a second copy of the opening animation.
let isOpening = false;

// Shake, open, fade out the delivery screen, then fade in the collection.
presentButton.addEventListener("click", () => {
  if (isOpening) return;
  isOpening = true;
  presentButton.classList.add("is-shaking");

  // Let the small shake finish before the box opens.
  window.setTimeout(() => {
    presentButton.classList.remove("is-shaking");
    presentButton.classList.add("is-opening");
    makeSparkles();

    // Start fading away as the lid opens.
    window.setTimeout(() => {
      landing.classList.add("is-leaving");

      // Hide the first screen completely before revealing the second one.
      window.setTimeout(() => {
        landing.hidden = true;
        landing.classList.remove("is-leaving");
        collection.hidden = false;
        collection.classList.add("is-entering");
        document.querySelector("#collection-title").focus();

        // Remove the temporary class after its entrance animation finishes.
        window.setTimeout(() => collection.classList.remove("is-entering"), 600);
      }, 450);
    }, 300);
  }, 320);
});

function showGift(gift) {
  const isPhotoReveal = gift.revealType === "photo";
  const image = document.querySelector("#gift-image");
  const eyebrow = document.querySelector("#gift-eyebrow");
  const title = document.querySelector("#gift-title");
  const message = document.querySelector("#gift-message");
  const description = document.querySelector("#gift-description");
  const redemption = document.querySelector("#gift-redemption");

  image.src = gift.revealImage || gift.image;
  image.alt = isPhotoReveal ? gift.message : gift.name;
  image.classList.toggle("is-photo", isPhotoReveal);
  eyebrow.hidden = isPhotoReveal;
  title.textContent = gift.name;
  title.hidden = isPhotoReveal;
  message.textContent = gift.message;
  message.classList.toggle("photo-caption", isPhotoReveal);
  description.textContent = gift.description;
  description.hidden = !gift.description;
  redemption.textContent = gift.redemption;
  redemption.hidden = !gift.redemption;

  const link = document.querySelector("#gift-link");
  if (gift.link && !isPhotoReveal) {
    link.href = gift.link;
    link.textContent = "Open your gift ↗";
    link.hidden = false;
  } else {
    link.hidden = true;
    link.removeAttribute("href");
  }
  giftDialog.showModal();
}

document.querySelector("#close-dialog").addEventListener("click", () => giftDialog.close());
document.querySelector("#close-dialog-bottom").addEventListener("click", () => giftDialog.close());

// The dialog's built-in Escape key support provides another simple way to close it.
giftDialog.addEventListener("click", (event) => {
  if (event.target === giftDialog) giftDialog.close();
});

// A small star burst adds a little feedback without needing a sound file.
function makeSparkles() {
  const symbols = ["✦", "✧", "＊", "♡"];
  for (let index = 0; index < 14; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "opening-sparkle";
    sparkle.textContent = symbols[index % symbols.length];
    sparkle.style.left = `${45 + Math.random() * 10}vw`;
    sparkle.style.top = `${42 + Math.random() * 12}vh`;
    sparkle.style.setProperty("--dx", `${(Math.random() - 0.5) * 300}px`);
    sparkle.style.setProperty("--dy", `${(Math.random() - 0.7) * 250}px`);
    document.body.append(sparkle);
    window.setTimeout(() => sparkle.remove(), 850);
  }
}

// On desktop, a few tiny stars follow pointer movement. Ignore touchscreens to keep things light.
let lastSparkleTime = 0;
document.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || Date.now() - lastSparkleTime < 90) return;
  lastSparkleTime = Date.now();
  const sparkle = document.createElement("span");
  sparkle.className = "opening-sparkle";
  sparkle.textContent = "✧";
  sparkle.style.left = `${event.clientX}px`;
  sparkle.style.top = `${event.clientY}px`;
  sparkle.style.setProperty("--dx", `${(Math.random() - 0.5) * 24}px`);
  sparkle.style.setProperty("--dy", `${-10 - Math.random() * 24}px`);
  document.body.append(sparkle);
  window.setTimeout(() => sparkle.remove(), 850);
});
