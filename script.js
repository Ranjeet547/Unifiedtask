const songs = [
  { title: "Song 1", src: "songs/song1.mp3" },
  { title: "Song 2", src: "songs/song2.mp3" },
  { title: "Song 3", src: "songs/song3.mp3" }
];

let currentSong = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");

function loadSong(index) {
  audio.src = songs[index].src;
  title.textContent = songs[index].title;
}

function playPause() {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸"; // pause icon
  } else {
    audio.pause();
    playBtn.textContent = "▶"; // play icon
  }
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
  playBtn.textContent = "⏸";
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
  playBtn.textContent = "⏸";
}

// Update progress bar
audio.addEventListener("timeupdate", () => {
  progress.max = audio.duration;
  progress.value = audio.currentTime;
});

// Seek in song
progress.addEventListener("input", () => {
  audio.currentTime = progress.value;
});

// Auto play next when song ends
audio.addEventListener("ended", nextSong);

// Load first song
loadSong(currentSong);
