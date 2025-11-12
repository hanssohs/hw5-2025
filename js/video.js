var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	
	// Initialize video element
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	
	// Initialize volume display
	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
	console.log("Volume initialized to: " + video.volume * 100 + "%");
});

// Play Button
document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
});

// Pause Button
document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause();
});

// Slow Down Button
document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate *= 0.90;
	console.log("Speed is " + video.playbackRate);
});

// Speed Up Button
document.querySelector("#faster").addEventListener("click", function() {
	video.playbackRate /= 0.90;
	console.log("Speed is " + video.playbackRate);
});

// Skip Ahead Button
document.querySelector("#skip").addEventListener("click", function() {
	if (video.currentTime + 10 < video.duration) {
		video.currentTime += 10;
	} else {
		video.currentTime = 0;
	}
	console.log("Current time is " + video.currentTime);
});

// Mute Button
document.querySelector("#mute").addEventListener("click", function() {
	if (video.muted) {
		video.muted = false;
		this.innerHTML = "Mute";
	} else {
		video.muted = true;
		this.innerHTML = "Unmute";
	}
});

// Volume Slider
document.querySelector("#slider").addEventListener("change", function() {
	video.volume = this.value / 100;
	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
});

// Old School Style Button
document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

// Original Style Button
document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});