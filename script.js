// Selecting the video element from the DOM
const videoPlayer = document.getElementById('bg-video');

// Array storing the file names of our killer trailers
// Use the double .mp4 extension to match the actual file names on the disk
const killerVideos = [
"ghostface.mp4.mp4",
"chucky.mp4.mp4",
"alien.mp4.mp4"
];

// Counter to keep track of which video is currently playing
let currentVideoIndex = 0;

/**
* Event Listener: Runs automatically when the current video finishes.
* This handles the transition logic to make the site feel like a game menu.
*/
videoPlayer.onended = function() {
// Increment the index to pick the next video in the array
currentVideoIndex++;

// Logic Gate: If we exceed the number of videos, reset back to the first one (looping)
if (currentVideoIndex >= killerVideos.length) {
currentVideoIndex = 0;
}

// Update the video source and trigger playback for a seamless transition
videoPlayer.src = killerVideos[currentVideoIndex];
videoPlayer.play();
};

