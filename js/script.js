
// =================================
// 1. GET HTML ELEMENTS
// =================================

const openButton = document.getElementById("openSurprise");

const openingScreen = document.getElementById("openingScreen");

const surpriseScreen = document.getElementById("surpriseScreen");

const video = document.getElementById("bgVideo");

const videoOverlay = document.getElementById("videoOverlay");

const messageButton = document.getElementById("messageButton");

const extraMessage = document.getElementById("extraMessage");


// =================================
// 2. OPEN SURPRISE
// =================================

openButton.addEventListener("click", async function () {

    // Prevent multiple clicks
    openButton.disabled = true;

    try {

        // Start video and its original audio
        video.currentTime = 0;

        video.muted = false;

        await video.play();

        // Hide opening screen
        openingScreen.classList.add("hide");

        // Show video background
        video.classList.add("active");

        videoOverlay.classList.add("active");

        // Show greeting screen
        surpriseScreen.classList.add("show");

    } catch (error) {

        console.error("Video playback failed:", error);

        openButton.disabled = false;

        alert(
            "Video belum bisa diputar. Coba periksa file video kamu."
        );

    }

});


// =================================
// 3. EXTRA MESSAGE BUTTON
// =================================

messageButton.addEventListener("click", function () {

    extraMessage.classList.toggle("show");

    if (extraMessage.classList.contains("show")) {

        messageButton.textContent = "Hide message ↑";

    } else {

        messageButton.textContent = "Read a little more ↓";

    }

});


// =================================
// 4. VIDEO ERROR HANDLING
// =================================

video.addEventListener("error", function () {

    console.error(
        "Tidak dapat memuat video:",
        video.error
    );

});


// =================================
// 5. CONSOLE MESSAGE
// =================================

console.log(
    "🎉 New Year Surprise 2027 is ready!"
);
