const canvas = document.getElementById("imageCanvas");
const ctx = canvas.getContext("2d");

const upload = document.getElementById("imageUpload");
const colorBox = document.getElementById("colorBox");
const rgbValue = document.getElementById("rgbValue");
const healthStatus = document.getElementById("healthStatus");

let img = new Image();

upload.addEventListener("change", function (e) {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {

        img.onload = function () {

            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            analyzeLeaf();
        };

        img.src = event.target.result;
    };

    reader.readAsDataURL(file);
});

function analyzeLeaf() {

    const imageData = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    ).data;

    let totalR = 0;
    let totalG = 0;
    let totalB = 0;

    for (let i = 0; i < imageData.length; i += 4) {

        totalR += imageData[i];
        totalG += imageData[i + 1];
        totalB += imageData[i + 2];
    }

    const pixels = imageData.length / 4;

    const r = Math.round(totalR / pixels);
    const g = Math.round(totalG / pixels);
    const b = Math.round(totalB / pixels);

    colorBox.style.backgroundColor =
        `rgb(${r}, ${g}, ${b})`;

    rgbValue.innerHTML =
        `RGB: ${r}, ${g}, ${b}`;

    let status = "";
    let statusClass = "";

    if (g > r && g > b) {

        status =
            "🌿 HEALTHY LEAF - Green color dominates.";

        statusClass = "healthy";

    } else if (r > 150 && g > 150) {

        status =
            "⚠️ NUTRIENT DEFICIENCY - Yellowing detected.";

        statusClass = "stressed";

    } else if (r > g) {

        status =
            "🔴 POSSIBLE DISEASE OR DRY LEAF.";

        statusClass = "sick";

    } else {

        status =
            "⚠️ PLANT UNDER STRESS.";

        statusClass = "stressed";
    }

    healthStatus.className =
        "health-status " + statusClass;

    healthStatus.innerHTML = status;
}