const music = document.getElementById("weddingMusic");

const musicButton = document.getElementById("musicButton");

let isPlaying = false;

musicButton.addEventListener("click", function () {
  if (isPlaying) {
    music.pause();

    musicButton.innerHTML = "♫";

    isPlaying = false;
  } else {
    music
      .play()
      .then(() => {
        musicButton.innerHTML = "Ⅱ";

        isPlaying = true;
      })
      .catch((error) => {
        console.log("Musik gagal diputar:", error);
      });
  }
});
