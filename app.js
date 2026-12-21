//Get information from Jvascript and add it into an array then send to console
const videoTitleEl = document.querySelector(".video-title")
const videoDescriptionEl = document.querySelector(".video-description")
const videoCreatorEl = document.querySelector(".video-creator")
const videoEl = document.querySelector(".video")
const formDataEl = document.querySelector("form")
const btnEl = document.querySelector(".submit-btn")
const lightModeEl = document.querySelector(".light-mode")
const darkmodeEl = document.querySelector(".dark-mode")

//Dark and Light mode.
darkmodeEl.addEventListener("click", function(){
  document.body.classList.add("dark");
});

lightModeEl.addEventListener("click", function(){
  document.body.classList.remove("dark");
});

//creat an empty array
let myVideos = [
  
];
  

//Listen to the Event
formDataEl.addEventListener("submit", function(event){
  event.preventDefault();
  
  let videoInformtion = {
    title:videoTitleEl.value,
    description: videoDescriptionEl.value,
    creator: videoCreatorEl.value,
    video: videoEl.value
  };
  
  myVideos.push(videoInformtion)
 console.log(myVideos)
  //myVideos.console.log(videoInformtion)push(videoInformtion);
})
 //console.log(myVideos)
