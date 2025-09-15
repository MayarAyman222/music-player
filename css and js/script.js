const songs = [
      {title: "Song 1", src: "songs/song1.mp4"},
      {title: "Song 2", src: "songs/song2.mp4"},
      {title: "Song 3", src: "songs/song4.mp4"}
    ];
     let songIndex = 0;
    const audio = document.getElementById("audio");
    const playBtn = document.getElementById("play");
    title=document.getElementById("title")
    function loadaudio(song){
      title.textContent = song.title
       audio.src = song.src
       audio.load(); 
    }
    window.load= loadaudio(songs[songIndex]);

    function playaudio(song)
    {   
        // audio.src=song.src
       // loadaudio(songs[0])
        audio.play();
        playBtn.textContent= "⏸️";  
    }
    function pauseadio(song){
       // audio.src=song.src
        //loadaudio(songs[0])
        audio.pause();
        playBtn.textContent= "▶️";    
    }
    function audioplaypause(song){
        if(audio.paused){
           playaudio()       
        }
        else{
            pauseadio()     
        }
    }
    let prev=document.getElementById("prev");
    prev.addEventListener("click",()=>{
        
     let prevsongIndex = (songIndex -1 + songs.length)%songs.length;
     songIndex=prevsongIndex;
     loadaudio(songs[prevsongIndex]);
     playaudio()
    })
    let next=document.getElementById("next");
    next.addEventListener("click",()=>{
        
     let nextsongIndex = (songIndex +1)%songs.length;
     songIndex=nextsongIndex;
     loadaudio(songs[nextsongIndex]);
     playaudio()
    })
     let volume=document.getElementById("volume");
     volume.addEventListener("input" , ()=>{
        audio.volume=volume.value;
     })
     let progress=document.getElementById("progress")
     progress.addEventListener("input", () => {
     audio.currentTime = progress.value;
});
    let duration=document.getElementById("duration");
     let current=document.getElementById("current");
     audio.addEventListener("timeupdate",()=>{
      progress.max=audio.duration;
    progress.value=audio.currentTime;
    duration.textContent= formatTime(audio.duration)

     current.textContent=formatTime(audio.currentTime)
  }) 
   function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  let minutes = Math.floor(sec / 60);
  let seconds = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

