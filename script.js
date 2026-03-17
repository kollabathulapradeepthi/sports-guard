const videoUpload = document.getElementById("videoUpload");
const videoPreview = document.getElementById("videoPreview");
const loading = document.getElementById("loading");
const resultBox = document.getElementById("result");
const resultText = document.getElementById("resultText");
const confidence = document.getElementById("confidence");

// Preview video
videoUpload.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        videoPreview.src = url;
    }
});

// Fake AI analysis (for demo)
function analyzeVideo() {
    if (!videoUpload.files.length) {
        alert("Please upload a video first!");
        return;
    }

    loading.classList.remove("hidden");
    resultBox.classList.add("hidden");

    // Simulate AI processing delay
    setTimeout(() => {
        loading.classList.add("hidden");

        // Random result (replace with real ML API later)
        const isFake = Math.random() > 0.5;

        const score = (Math.random() * 100).toFixed(2);

        resultBox.classList.remove("hidden");

        if (isFake) {
            resultText.innerHTML = "⚠️ FAKE VIDEO DETECTED";
            resultBox.style.background = "#ff4d4d";
        } else {
            resultText.innerHTML = "✅ REAL VIDEO";
            resultBox.style.background = "#4CAF50";
        }

        confidence.innerHTML = "Confidence Score: " + score + "%";

    }, 3000);
}