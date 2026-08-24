const songs = [
    {
        title: "7 rings",
        artist: "Ariana Grande",
        image: "images/7 rings.jpeg"
    },
    {
        title: "34+35",
        artist: "Ariana Grande",
        image: "images/34+35.jpeg"
    },
    {
        title: "All the Stars",
        artist: "Kendrick Lamar, SZA",
        image: "images/all the stars.jpeg"
    },
    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        image: "images/blinding lights.jpeg"
    },
    {
        title: "Dangerous Woman",
        artist: "Ariana Grande",
        image: "images/dangerous woman.jpeg"
    },
    {
        title: "Die For You",
        artist: "The Weeknd",
        image: "images/die for you.jpeg"
    },
    {
        title: "Levitating",
        artist: "Dua Lipa",
        image: "images/levitating.jpeg"
    },
    {
        title: "Love Me Like You Do",
        artist: "Ellie Goulding",
        image: "images/love me like you do.jpeg"
    },
    {
        title: "Paint the Town Red",
        artist: "Doja Cat",
        image: "images/paint the town red.jpeg"
    },
    {
        title: "positions",
        artist: "Ariana Grande",
        image: "images/positions.jpeg"
    },
    {
        title: "São Paulo",
        artist: "The Weeknd",
        image: "images/sao paulo.jpeg"
    },
    {
        title: "Save Your Tears",
        artist: "The Weeknd",
        image: "images/save you tears.jpeg"
    },
    {
        title: "Say So",
        artist: "Doja Cat",
        image: "images/say so.jpeg"
    },
    {
        title: "Say Yes to Heaven",
        artist: "Lana Del Rey",
        image: "images/say yes to heaven.jpeg"
    },
    {
        title: "Starboy",
        artist: "The Weeknd",
        image: "images/starboy.jpeg"
    },
    {
        title: "Training Season",
        artist: "Dua Lipa",
        image: "images/training season.jpeg"
    },
    {
        title: "Timeless",
        artist: "The Weeknd",
        image: "images/timeless.jpeg"
    },
    {
        title: "We Can't Be Friends",
        artist: "Ariana Grande",
        image: "images/we can't be friends.jpeg"
    },
    {
        title: "White Mustang",
        artist: "Lana Del Rey",
        image: "images/white mustang.jpeg"
    }
];


let currentSong = 0;
let shuffleOn = false;
let repeatOn = false;

const audio = document.getElementById("audio");

const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const songTitle = document.getElementById("songTitle");
const artist = document.getElementById("artist");
const albumArt = document.getElementById("albumArt");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const muteButton = document.getElementById("mute");

const songList = document.getElementById("songList");
const songCount = document.getElementById("songCount");

const playlistButton = document.getElementById("playlistButton");
const backButton = document.getElementById("backButton");

const playerPage = document.getElementById("playerPage");
const playlistPage = document.getElementById("playlistPage");

const shuffleButton = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");


function loadSong() {
    const song = songs[currentSong];

    songTitle.textContent = song.title;
    artist.textContent = song.artist;
    albumArt.src = song.image;

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
    progress.value = 0;

    showSongs();
}


function playSong() {
    playButton.textContent = "▶";
}


function pauseSong() {
    playButton.textContent = "▶";
}


playButton.addEventListener("click", function () {
    alert("Audio files are not included in this demo version.");
});


function nextSong() {
    if (shuffleOn) {
        currentSong = Math.floor(Math.random() * songs.length);
    } else {
        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }
    }

    loadSong();
}


nextButton.addEventListener("click", function () {
    nextSong();
});


previousButton.addEventListener("click", function () {
    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong();
});


progress.addEventListener("input", function () {
    progress.value = 0;
});


volume.addEventListener("input", function () {
    audio.volume = volume.value;
});


muteButton.addEventListener("click", function () {
    audio.muted = !audio.muted;

    if (audio.muted) {
        muteButton.textContent = "UNMUTE";
    } else {
        muteButton.textContent = "MUTE";
    }
});


shuffleButton.addEventListener("click", function () {
    shuffleOn = !shuffleOn;

    shuffleButton.classList.toggle("active");
});


repeatButton.addEventListener("click", function () {
    repeatOn = !repeatOn;

    repeatButton.classList.toggle("active");
});


playlistButton.addEventListener("click", function () {
    playerPage.classList.add("hidden");
    playlistPage.classList.remove("hidden");
});


backButton.addEventListener("click", function () {
    playlistPage.classList.add("hidden");
    playerPage.classList.remove("hidden");
});


function showSongs() {
    songList.innerHTML = "";

    songs.forEach(function (song, index) {

        const songElement = document.createElement("div");

        songElement.classList.add("song");

        if (index === currentSong) {
            songElement.classList.add("active");
        }

        songElement.innerHTML = `
            <img src="${song.image}" alt="Album Cover">

            <div class="song-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <span class="song-play">▶</span>
        `;

        songElement.addEventListener("click", function () {
            currentSong = index;

            loadSong();

            playlistPage.classList.add("hidden");
            playerPage.classList.remove("hidden");
        });

        songList.appendChild(songElement);
    });
}


songCount.textContent = songs.length + " songs";

loadSong();