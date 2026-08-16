// ==========================================
// AI DISASTER RESCUE DRONE
// FRONTEND + FLASK BACKEND
// ==========================================


// Backend URL
const BACKEND_URL = "http://127.0.0.1:5000";


// ==========================================
// IMAGE PREVIEW
// ==========================================

const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");

imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) {
        imagePreview.style.display = "none";
        return;
    }

    if (!file.type.startsWith("image/")) {

        alert("Please select an image file.");

        imageInput.value = "";
        imagePreview.style.display = "none";

        return;
    }

    const imageURL = URL.createObjectURL(file);

    imagePreview.src = imageURL;
    imagePreview.style.display = "inline-block";
});


// ==========================================
// GET DRONE DATA FROM FLASK
// ==========================================

async function loadDroneData() {

    try {

        const response = await fetch(
            `${BACKEND_URL}/api/drone`
        );

        if (!response.ok) {
            throw new Error("Backend response error");
        }

        const data = await response.json();

        console.log("Drone Data:", data);


        // Update dashboard

        document.getElementById("droneStatus").innerText =
            data.status;

        document.getElementById("battery").innerText =
            data.battery + "%";


        // Update drone information

        document.getElementById("infoStatus").innerText =
            data.status;

        document.getElementById("infoBattery").innerText =
            data.battery + "%";


    } catch (error) {

        console.error("Unable to connect to backend:", error);

        document.getElementById("droneStatus").innerText =
            "Backend Offline";

    }
}


// ==========================================
// GET DISASTER DATA FROM FLASK
// ==========================================

async function loadDisasterData() {

    try {

        const response = await fetch(
            `${BACKEND_URL}/api/disaster`
        );

        if (!response.ok) {
            throw new Error("Backend response error");
        }

        const data = await response.json();

        console.log("Disaster Data:", data);


        if (data.detected === true) {

            document.getElementById("disasterStatus").innerText =
                "Disaster Detected";

            document.getElementById("victims").innerText =
                data.victims;

        } else {

            document.getElementById("disasterStatus").innerText =
                "No Disaster Detected";

            document.getElementById("victims").innerText =
                "0";
        }


    } catch (error) {

        console.error(
            "Unable to get disaster data:",
            error
        );

    }
}


// ==========================================
// ANALYZE IMAGE
// ==========================================

function analyzeImage() {

    const result = document.getElementById("result");

    if (imageInput.files.length === 0) {

        result.innerHTML =
            "⚠️ Please select a disaster image first.";

        return;
    }


    result.innerHTML = `
        <strong>🤖 AI Analysis Started...</strong>
        <br>
        Connecting to disaster detection system...
    `;


    const button = document.querySelector(".upload-area button");

    button.disabled = true;
    button.innerText = "Analyzing...";


    // Temporary AI simulation

    setTimeout(async function () {

        try {

            const response = await fetch(
                `${BACKEND_URL}/api/disaster`
            );

            const data = await response.json();


            result.innerHTML = `
                <strong>🚨 Disaster Analysis Result</strong>
                <br>
                📍 Location: Mission Area
                <br>
                ⚠️ Severity: ${data.severity}
                <br>
                🌊 Disaster Type: ${data.type}
                <br>
                👥 Possible Victims: ${data.victims}
                <br>
                🚁 Drone Status: Online
            `;


            document.getElementById("disasterStatus").innerText =
                "Disaster Detected";

            document.getElementById("victims").innerText =
                data.victims;


        } catch (error) {

            result.innerHTML = `
                ❌ Unable to connect to the backend.
                <br>
                Please make sure Flask is running.
            `;

            console.error(error);

        }


        button.disabled = false;
        button.innerText = "Analyze Image";

    }, 1000);
}


// ==========================================
// START APPLICATION
// ==========================================

console.log("🚁 AI Disaster Rescue Drone Started!");

loadDroneData();

loadDisasterData();