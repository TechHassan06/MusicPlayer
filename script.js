let progress = document.getElementById("progress");
let song = document.getElementById("song");
let playButton = document.querySelector(".control-btn.play i");

song.onloadedmetadata = function () {
  progress.max = song.duration;
  progress.value = song.currentTime;
};

function playPause() {
  if (song.paused) {
    song.play();
    playButton.classList.remove("fa-play");
    playButton.classList.add("fa-pause");
  } else {
    song.pause();
    playButton.classList.remove("fa-pause");
    playButton.classList.add("fa-play");
  }
}

setInterval(() => {
  progress.value = song.currentTime;
}, 500);

progress.onchange = function () {
  song.currentTime = progress.value;
};
