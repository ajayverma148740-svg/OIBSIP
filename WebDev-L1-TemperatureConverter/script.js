
// Get HTML elements
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");
const errorMessage = document.getElementById("error");
const results = document.getElementById("results");

// Validate temperature
function validateTemperature() {

    const value = temperatureInput.value.trim();
    const unit = unitSelect.value;

    errorMessage.textContent = "";
    results.hidden = true;

    if (value === "") {
        errorMessage.textContent = "Please enter a temperature value.";
        return false;
    }

    const temperature = Number(value);

    if (!Number.isFinite(temperature)) {
        errorMessage.textContent = "Please enter a valid numeric value.";
        return false;
    }

    // Check absolute zero
    let isBelowAbsoluteZero = false;

    if (unit === "C" && temperature < -273.15) {
        isBelowAbsoluteZero = true;
    }

    if (unit === "F" && temperature < -459.67) {
        isBelowAbsoluteZero = true;
    }

    if (unit === "K" && temperature < 0) {
        isBelowAbsoluteZero = true;
    }

    if (isBelowAbsoluteZero) {
        errorMessage.textContent =
            "Temperature cannot be below absolute zero!";
        return false;
    }

    return true;
}

// Convert temperature
function convertTemperature() {

    if (!validateTemperature()) {
        return;
    }

    const value = Number(temperatureInput.value);
    const unit = unitSelect.value;

    let celsius;
    let fahrenheit;
    let kelvin;

    // Convert input into Celsius first
    if (unit === "C") {
        celsius = value;
    }

    else if (unit === "F") {
        celsius = (value - 32) * 5 / 9;
    }

    else if (unit === "K") {
        celsius = value - 273.15;
    }

    // Calculate all output units
    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;

    // Display results
    document.getElementById("celsius").textContent =
        celsius.toFixed(2);

    document.getElementById("fahrenheit").textContent =
        fahrenheit.toFixed(2);

    document.getElementById("kelvin").textContent =
        kelvin.toFixed(2);

    errorMessage.textContent = "";

    results.hidden = false;
}

// Button click event
convertBtn.addEventListener("click", convertTemperature);

// Real-time validation
temperatureInput.addEventListener("input", () => {
    if (temperatureInput.value.trim() === "") {
        errorMessage.textContent = "";
        results.hidden = true;
    } else {
        validateTemperature();
    }
});

// Validate again when unit changes
unitSelect.addEventListener("change", () => {
    if (temperatureInput.value.trim() !== "") {
        validateTemperature();
    }
});
// Backgound animation
function start(canvas) {
    const paint = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const TAU = Math.PI * 2;
    // A fixed scatter, so the picture is the same on every visit.
    const rnd = n => (Math.abs(Math.sin(n * 127.1 + 311.7)) * 43758.5453) % 1;
    const rgba = (rgb, alpha) => 'rgba(' + rgb + ',' + alpha + ')';
    const dot = (x, y, r, color) => {
      paint.fillStyle = color;
      paint.beginPath();
      paint.arc(x, y, r, 0, TAU);
      paint.fill();
    };
    const glow = (x, y, r, rgb, alpha) => {
      const g = paint.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(rgb, alpha));
      g.addColorStop(1, rgba(rgb, 0));
      dot(x, y, r, g);
    };
    const line = (x1, y1, x2, y2, color, width) => {
      paint.strokeStyle = color;
      paint.lineWidth = width;
      paint.beginPath();
      paint.moveTo(x1, y1);
      paint.lineTo(x2, y2);
      paint.stroke();
    };
  
    function draw(w, h, t) {
      const size = Math.min(w, h) * 0.62;
      glow(w / 2, h / 2, size, '83,58,253', 0.4);
      for (let i = 0; i < 700; i++) {
        const out = Math.pow(rnd(i), 0.7);
        const angle = (i % 3) * (TAU / 3) + out * 5 + (rnd(i + 900) - 0.5) * 0.7 + t * TAU;
        const x = w / 2 + Math.cos(angle) * out * size * 1.4;
        const y = h / 2 + Math.sin(angle) * out * size * 0.72;
        dot(x, y, 0.5 + rnd(i + 1800) * 1.3, rgba(out < 0.3 ? '255,255,255' : i % 4 ? '143,125,255' : '214,51,108', 1 - out * 0.65));
      }
      glow(w / 2, h / 2, size * 0.28, '255,255,255', 0.7);
    }
  
    let last = performance.now(), t = 0.15, frameId;
    function frame(now) {
      if (!still) t = (t + Math.min(now - last, 50) / 18000) % 1;
      last = now;
      const w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      paint.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint.globalCompositeOperation = 'source-over';
      paint.fillStyle = '#0f0f12';
      paint.fillRect(0, 0, w, h);
      draw(w, h, t);
      frameId = requestAnimationFrame(frame);
    }
    frameId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(frameId);
  }
  start(document.querySelector('.field'));