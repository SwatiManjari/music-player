const songs = [
    {
        title: "7 rings",
        artist: "Ariana Grande",
        file: "songs/7 rings.mp3",
        image: "images/7 rings.jpeg"
    },

    {
        title: "34+35",
        artist: "Ariana Grande",
        file: "songs/34+35.mp3",
        image: "images/34+35.jpeg"
    },

    {
        title: "All the Stars",
        artist: "Kendrick Lamar, SZA",
        file: "songs/All The Stars.mp3",
        image: "images/all the stars.jpeg"
    },

    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        file: "songs/Blinding Lights.mp3",
        image: "images/blinding lights.jpeg"
    },

    {
        title: "Dangerous Woman",
        artist: "Ariana Grande",
        file: "songs/Dangerous Woman.mp3",
        image: "images/dangerous woman.jpeg"
    },

    {
        title: "Die For You",
        artist: "The Weeknd",
        file: "songs/DIE FOR YOU.mp3",
        image: "images/die for you.jpeg"
    },

    {
        title: "Levitating",
        artist: "Dua Lipa",
        file: "songs/Levitating.mp3",
        image: "images/levitating.jpeg"
    },

    {
        title: "Love Me Like You Do",
        artist: "Ellie Goulding",
        file: "songs/Love Me Like You Do.mp3",
        image: "images/love me like you do.jpeg"
    },

    {
        title: "Paint the Town Red",
        artist: "Doja Cat",
        file: "songs/Paint The Town Red.mp3",
        image: "images/paint the town red.jpeg"
    },

    {
        title: "positions",
        artist: "Ariana Grande",
        file: "songs/positions.mp3",
        image: "images/positions.jpeg"
    },

    {
        title: "São Paulo",
        artist: "The Weeknd",
        file: "songs/Sao Paulo.mp3",
        image: "images/sao paulo.jpeg"
    },

    {
        title: "Save Your Tears",
        artist: "The Weeknd",
        file: "songs/Save Your Tears.mp3",
        image: "images/save your tears.jpeg"
    },

    {
        title: "Say So",
        artist: "Doja Cat",
        file: "songs/Say So.mp3",
        image: "images/say so.jpeg"
    },

    {
        title: "Say Yes to Heaven",
        artist: "Lana Del Rey",
        file: "songs/Say Yes To Heaven.mp3",
        image: "images/say yes to heaven.jpeg"
    },

    {
        title: "Starboy",
        artist: "The Weeknd",
        file: "songs/Starboy.mp3",
        image: "images/starboy.jpeg"
    },

    {
        title: "Training Season",
        artist: "Dua Lipa",
        file: "songs/Training Season.mp3",
        image: "images/training season.jpeg"
    },

    {
        title: "Timeless",
        artist: "The Weeknd",
        file: "songs/Timeless.mp3",
        image: "images/timeless.jpeg"
    },

    {
        title: "We Can't Be Friends",
        artist: "Ariana Grande",
        file: "songs/we can't be friends.mp3",
        image: "images/we can't be friends.jpeg"
    },

    {
        title: "White Mustang",
        artist: "Lana Del Rey",
        file: "songs/White Mustang.mp3",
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

const playlistButton = document.getElementById("playlistButton");

const backButton = document.getElementById("backButton");

const playerPage = document.getElementById("playerPage");

const playlistPage = document.getElementById("playlistPage");

const songCount = document.getElementById("songCount");

const shuffleButton = document.getElementById("shuffle");

const repeatButton = document.getElementById("repeat");




function loadSong() {

    const song = songs[currentSong];

    songTitle.textContent = song.title;

    artist.textContent = song.artist;

    albumArt.src = song.image;

    audio.src = song.file;

    currentTime.textContent = "0:00";

    duration.textContent = "0:00";

    progress.value = 0;

    showSongs();
}




function playSong() {

    audio.play();

    playButton.textContent = "⏸";
}


function pauseSong() {

    audio.pause();

    playButton.textContent = "▶";
}


playButton.addEventListener("click", function () {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});



function nextSong() {

    if (shuffleOn) {

        let randomSong =
            Math.floor(Math.random() * songs.length);

        currentSong = randomSong;

    } else {

        currentSong++;

        if (currentSong >= songs.length) {

            currentSong = 0;

        }

    }

    loadSong();

    playSong();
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

    playSong();

});



audio.addEventListener("ended", function () {

    if (repeatOn) {

        audio.currentTime = 0;

        playSong();

    } else {

        nextSong();

    }

});



audio.addEventListener("timeupdate", function () {

    if (audio.duration) {

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

        currentTime.textContent =
            formatTime(audio.currentTime);

        duration.textContent =
            formatTime(audio.duration);

    }

});


progress.addEventListener("input", function () {

    const time =
        (progress.value / 100) * audio.duration;

    audio.currentTime = time;

});


function formatTime(time) {

    let minutes = Math.floor(time / 60);

    let seconds = Math.floor(time % 60);

    if (seconds < 10) {

        seconds = "0" + seconds;

    }

    return minutes + ":" + seconds;

}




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

        const songElement =
            document.createElement("div");

        songElement.classList.add("song");


        if (index === currentSong) {

            songElement.classList.add("active");

        }


        songElement.innerHTML = `

            <img
                src="${song.image}"
                alt="Album Cover"
            >

            <div class="song-info">

                <h4>${song.title}</h4>

                <p>${song.artist}</p>

            </div>

            <span class="song-play">
                ▶
            </span>

        `;


        songElement.addEventListener("click", function () {

            currentSong = index;

            loadSong();

            playSong();

            playlistPage.classList.add("hidden");

            playerPage.classList.remove("hidden");

        });


        songList.appendChild(songElement);

    });

}


songCount.textContent =
    songs.length + " songs";

loadSong();