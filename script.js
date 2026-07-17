const mediaItems = [
  { type: "image", src: "assets/AEEFA.jpeg" },
  { type: "image", src: "assets/AJZB.jpeg" },
  { type: "image", src: "assets/CUTIE BEAYTY.jpeg" },
  { type: "image", src: "assets/FEA.jpeg" },
  { type: "image", src: "assets/KJ.jpeg" },
  { type: "image", src: "assets/NOEM.jpeg" },
  { type: "image", src: "assets/SF.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.09.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.11.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.16.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.17.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.18.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.19.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.1944.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.199.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.20.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.20654.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.20E.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.20FSDF.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.20Z.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.23.jpeg" },
  { type: "video", src: "assets/WhatsApp Video 2026-07-17 at 23.10.23.mp4" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.24.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.24E.jpeg" },
  { type: "image", src: "assets/WhatsApp Image 2026-07-17 at 23.10.25.jpeg" },
  { type: "image", src: "assets/ZAEFEDSC.jpeg" },
  { type: "image", src: "assets/ZAEFZEF.jpeg" },
  { type: "image", src: "assets/ZEAZDC.jpeg" },
  { type: "image", src: "assets/ZFEZFR.jpeg" },
];

const photo = document.querySelector("#photo");
const video = document.querySelector("#video");
const counter = document.querySelector("#counter");
const mediaFrame = document.querySelector("#mediaFrame");
const nextButton = document.querySelector("#nextButton");
const restartButton = document.querySelector("#restartButton");
const musicButton = document.querySelector("#musicButton");
const musicButtonText = document.querySelector("#musicButtonText");
const musicPlayer = document.querySelector("#musicPlayer");
const heartTransition = document.querySelector("#heartTransition");
const finalMessage = document.querySelector("#finalMessage");

let currentIndex = 0;
let animationTimer;

function renderMedia() {
  const item = mediaItems[currentIndex];
  const visibleElement = item.type === "video" ? video : photo;
  const hiddenElement = item.type === "video" ? photo : video;

  hiddenElement.classList.remove("is-visible");
  video.pause();

  if (item.type === "video") {
    video.src = item.src;
    video.load();
  } else {
    photo.src = item.src;
  }

  visibleElement.classList.add("is-visible");
  counter.textContent = `Herinnering ${currentIndex + 1} van ${mediaItems.length}`;
  nextButton.querySelector("span").textContent =
    currentIndex === mediaItems.length - 1 ? "Naar het liefdesbericht" : "Volgende herinnering";
}

function showFinalMessage() {
  document.body.classList.add("is-finished");
  finalMessage.hidden = false;
}

function restartSlideshow() {
  currentIndex = 0;
  document.body.classList.remove("is-finished");
  finalMessage.hidden = true;
  renderMedia();
}

function goNext() {
  heartTransition.classList.remove("is-active");
  void heartTransition.offsetWidth;
  heartTransition.classList.add("is-active");

  window.clearTimeout(animationTimer);
  animationTimer = window.setTimeout(() => {
    heartTransition.classList.remove("is-active");
  }, 650);

  if (currentIndex >= mediaItems.length - 1) {
    showFinalMessage();
    return;
  }

  currentIndex += 1;
  renderMedia();
}

function toggleMusic() {
  if (musicPlayer.paused) {
    musicPlayer
      .play()
      .then(() => {
        musicButtonText.textContent = "Muziek uit";
      })
      .catch(() => {
        musicButtonText.textContent = "Klik nog eens";
      });
  } else {
    musicPlayer.pause();
    musicButtonText.textContent = "Muziek";
  }
}

nextButton.addEventListener("click", goNext);
restartButton.addEventListener("click", restartSlideshow);
musicButton.addEventListener("click", toggleMusic);
photo.addEventListener("click", goNext);
mediaFrame.addEventListener("click", (event) => {
  if (event.target === photo || event.target === video) return;
  goNext();
});

renderMedia();
