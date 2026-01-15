 let songList = document.querySelector(".libC").getElementsByTagName("ul")[0];
// let card = document.querySelectorAll(".card");
let playBtn = document.querySelector("#play");
let currentSong = new Audio();
let songs;
let songsP;
let currentIndex = 0;
let currentFolder

function secondsToMMSS(seconds) {
    const totalSeconds = Math.floor(seconds); // truncate fractional part
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const formattedSecs = secs < 10 ? '0' + secs : secs;
    const formattedMins = mins < 10 ? '0' + mins : mins;
    return `${formattedMins}:${formattedSecs}`;
}
async function getSongs(folder,jsonfolder) {
    currentFolder = folder;
    console.log("getting songs...");
    let a = await fetch(`http://127.0.0.1:5500/JavaScript/spotify%20clone/songs/${folder}/${jsonfolder}`)
    let data = await a.json();
    let songs = [];
    for (let index = 0; index < data.length; index++) {
        songs.push(`songs/${folder}/`+ data[index]);
    }
    // console.log(songs)
    return songs;
}
async function makeList(folder,jsonfolder) {
    currentFolder = folder;
    let a = await fetch(`http://127.0.0.1:5500/JavaScript/spotify%20clone/songs/${folder}/${jsonfolder}`)
    let data = await a.json();
    // console.log(data);
    let songsP = [];
    for (let index = 0; index < data.length; index++) {
        songsP.push(data[index]);
    }
    // console.log(songsP);
    return songsP;
}

async function displayAlbum(folder,jsonfolder) {
     let a = await fetch(`http://127.0.0.1:5500/JavaScript/spotify%20clone/songs/${folder}/${jsonfolder}`)
    let data = await a.json();
     console.log(data);
    
}

const playSong = (songPath, songName, index) => {
    currentIndex = index;
    currentSong.src = songPath;
    currentSong.play();
    playBtn.src = "pause.svg";
    document.querySelector(".songInfo").innerHTML = songName;
    document.querySelector(".timeDisplay").textContent = "00:00";

}
playBtn.addEventListener("click", () => {
    if (currentSong.paused) {
        currentSong.play();
        playBtn.src = "pause.svg"
    }
    else {
        currentSong.pause()
        playBtn.src = "play.svg"
    }
})
async function main() {
    songs = await getSongs("beeps","songs.json");
    currentSong.src = songs[0];
    songsP = await makeList("beeps","songs.json");
    await displayAlbum("beeps","songs.json");
    document.querySelector(".songInfo").innerHTML = songsP[0];
    songsP.forEach((song, index) => {
        let li = document.createElement("li");
        li.innerText = song;
        songList.appendChild(li);
        li.style.cursor = "pointer";
        li.addEventListener("click", () => {
            playSong(songs[index], songsP[index], index);
        })
    });

}


// listen for timeupdate
currentSong.addEventListener("timeupdate", () => {
    // console.log(currentSong.currentTime, currentSong.duration);
    document.querySelector(".timeDisplay").textContent = `${secondsToMMSS(currentSong.currentTime)}/${secondsToMMSS(currentSong.duration)}`;
    document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
})
//add event listener to seek bar
document.querySelector(".seekBar").addEventListener("click", (e) => {
    // console.log(e.target, e.offsetX)
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    currentSong.currentTime = ((currentSong.duration) * percent) / 100
})
//hamburger
document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0";
})
//close
document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-100%";
})
//event listener to previous and next
document.querySelector("#next").addEventListener("click", () => {
    currentIndex++;
    if (!songs || !songs.length) return;

    if (currentIndex >= songs.length) {
        currentIndex = 0;
    }
    playSong(songs[currentIndex], songsP[currentIndex], currentIndex);
})
document.querySelector("#prev").addEventListener("click", () => {
    if (!songs || !songs.length) return;
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = songs.length - 1; // loop back to last song
    }
    playSong(songs[currentIndex], songsP[currentIndex], currentIndex);
})
// 
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("input", (e) => {
    // console.log("setting volume to ", e.target.value, "%")
    currentSong.volume = e.target.value / 100;
})
//load the playlist based on the card selected

Array.from(document.querySelectorAll(".card")).forEach(e => {
    // console.log(e);
    e.addEventListener("click", async (item) => {
        console.log(e.dataset.folder); 
        const click = e.dataset.folder
        songs = await getSongs(click,"songs.json");
        songsP = await makeList(click,"songs.json");
        updateList(songs,songsP);
        
    })
})
async function updateList(songs,songsP) {
    songList.innerText="";
     songsP.forEach((song, index) => {
        let li = document.createElement("li");
        li.innerText = song;
        songList.appendChild(li);
        li.style.cursor = "pointer";
        li.addEventListener("click", () => {
            playSong(songs[index], songsP[index], index);
        })
    });
}
//mute
document.querySelector(".volume>img").addEventListener("click",(e)=>{
     if(e.target.src.includes("volume.svg")){
            e.target.src = e.target.src.replace("volume.svg", "mute.svg")
            currentSong.volume = 0;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
        }
        else{
            e.target.src = e.target.src.replace("mute.svg", "volume.svg")
            currentSong.volume = .10;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 10;
        }
})
main();




