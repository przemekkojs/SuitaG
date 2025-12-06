const titles = [
    "I: Precatio",
    "II: Saltatio", 
    "III: Reflexiones",
    "IV: Exsultatio"
];

const files = [
    "./resources/mp3/Precatio.mp3",
    "./resources/mp3/Saltatio.mp3",
    "./resources/mp3/Reflexiones.mp3",
    "./resources/mp3/Exsultatio.mp3"
]

const infoDiv = document.getElementById('info');
const prev = document.getElementById('prev');
const playPause = document.getElementById('playPause');
const next = document.getElementById('next');
const seekbar = document.getElementById('seekbar');
const currentTimeSpan = document.getElementById('currentTime');
const durationSpan = document.getElementById('duration');

let currentIndex = 0;
let playing = true;
let audio = new Audio(files[currentIndex]);

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

audio.onended = () => {
    nextPart();
    audio.play();
};

function loadCurrentAudio() {
    audio.src = files[currentIndex];
    audio.load();
}

function currentTitle() {
    return titles[currentIndex];
}

function updateInfo() {
    infoDiv.innerText = currentTitle();
}

function nextPart() {
    currentIndex++;

    if (currentIndex >= 4)
        currentIndex = 0;

    loadCurrentAudio();
    updateInfo();

    if (playing) audio.play();
}

function prevPart() {
    currentIndex--;

    if (currentIndex < 0)
        currentIndex = 3;

    loadCurrentAudio();
    updateInfo();

    if (playing) audio.play();
}

function playPausePart() {
    playing = !playing;

    if (playing) {
        audio.play();
        playPause.src = "./resources/img/pause.svg";
    } else {
        audio.pause();
        playPause.src = "./resources/img/play.svg";
    }
}

audio.onloadedmetadata = () => {
    seekbar.value = 0;
    durationSpan.innerText = formatTime(audio.duration);
};

audio.ontimeupdate = () => {
    seekbar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeSpan.innerText = formatTime(audio.currentTime);
};

seekbar.oninput = () => {
    audio.currentTime = (seekbar.value / 100) * audio.duration;
};

updateInfo();
playPausePart();