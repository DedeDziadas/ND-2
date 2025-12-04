// Apšvietimas
const lamp = document.getElementById("lamp");
const lightBtn = document.getElementById("lightBtn");
const brightness = document.getElementById("brightness");
let lightOn = false;

lightBtn.onclick = () => {
    lightOn = !lightOn;
    lightBtn.textContent = lightOn ? "Išjungti" : "Įjungti";
    updateLamp();
};

brightness.oninput = updateLamp;

function updateLamp() {
    if (!lightOn) {
        lamp.style.background = "#333";
        return;
    }
    let b = brightness.value;
    lamp.style.background = `rgba(255, 255, 100, ${b/100})`;
}

// Šildymas
const heating = document.getElementById("heating");
const heatBtn = document.getElementById("heatBtn");
const tempSlider = document.getElementById("tempSet");
const tempText = document.getElementById("setTemp");
let heatOn = false;

heatBtn.onclick = () => {
    heatOn = !heatOn;
    heatBtn.textContent = heatOn ? "Išjungti" : "Įjungti";

    updateHeating();
};

tempSlider.oninput = () => {
    tempText.textContent = tempSlider.value;
    updateHeating();
};

function updateHeating() {
    if (!heatOn) {
        heating.style.background = "#333";
        return;
    }

    let t = tempSlider.value;
    
    heating.style.background = `rgba(255, 80, 0, ${t / 30})`;
}

// Muzika
const musicBtn = document.getElementById("musicBtn");
const musicState = document.getElementById("musicState");
const volumeSlider = document.getElementById("volume");

let musicOn = false;

musicBtn.onclick = () => {
    musicOn = !musicOn;
    musicBtn.textContent = musicOn ? "Išjungti" : "Įjungti";
    musicState.textContent = musicOn ? "Groja " : "Išjungta";

    if (musicOn) {
        document.body.classList.add("music-on");
    } else {
        document.body.classList.remove("music-on");
    }
};


// Durys
const doorText = document.getElementById("doorState");
const doorBtn = document.getElementById("doorBtn");
let doorLocked = true;

doorBtn.onclick = () => {
    doorLocked = !doorLocked;
    doorText.textContent = doorLocked ? "Užrakintos" : "Atrakintos";
    doorBtn.textContent = doorLocked ? "Atrakinti" : "Užrakinti";
};



const sliders = document.querySelectorAll("input[type='range']");

sliders.forEach(slider => {
  function updateSlider() {
    const min = slider.min ? slider.min : 0;
    const max = slider.max ? slider.max : 100;
    const value = slider.value;

    const percent = ((value - min) / (max - min)) * 100;

    slider.style.background = 
      `linear-gradient(90deg, #ff0000 ${percent}%, #444 ${percent}%)`;
  }

  updateSlider(); 
  slider.addEventListener("input", updateSlider);
});


sliders.forEach(slider => {
  slider.addEventListener("input", () => {
    console.log(slider.value);
  });
});