let source = "overworld";

function scale(value, factor) {
    if(value === "") return "";
    return Number(value) * factor;

}


function updateNether() {
    source = "overworld";
    
    let x = document.getElementById("x").value;
    let y = document.getElementById("y").value;
    let z = document.getElementById("z").value;
    
    document.getElementById("nx").value = scale(x, 1 / 8);
    document.getElementById("ny").value = y;
    document.getElementById("nz").value = scale(z, 1 / 8);

}
function updateOverworld() {
    source = "nether";
    let x = document.getElementById("nx").value;
    let y = document.getElementById("ny").value;
    let z = document.getElementById("nz").value;

    document.getElementById("x").value = scale(x, 8);
    document.getElementById("y").value = y;
    document.getElementById("z").value = scale(z, 8)
}
function convert() {
    if(source === "overworld") {
        updateNether();
    } else {
        updateOverworld();
    }
}
let music = new Audio("background music.wav");
let typing = new Audio("typing-sound.wav");

music.loop = true;
music.volume = 0.2;
typing.volume = 0.2;

document.addEventListener("pointerdown", function () {
    music.play().catch(() => {});
}, { once: true });

document.addEventListener("keydown", function () {
    if (music.paused) music.play().catch(() => {});
}, { once: true });

document.querySelectorAll("input").forEach(function (input) {
    input.addEventListener("input", function (){
 typing.currentTime =0;
  typing.play().catch(() => {});
     });
  });

  let calculateSounds=[
    new Audio("minecraft_enchant.mp3"),
    new Audio("enchanting_table.mp3"),
    new Audio("anvil use.mp3")
  ];
  let lastsound = -1;
  document.querySelector("button").addEventListener("click", function () {
    let index;
    do{
        index = Math.floor(Math.random() * 3)
    } while (index === lastsound);
    lastsound=index;
    let sound = calculateSounds[index];
    sound.currentTime = 0;
    sound.volume = 0.4;
    sound.play().catch(() => {});
  });
  function clearCoordinates() {
    clearSound.currentTime = 0;
    clearSound.play().catch(() => {});
    let ids = ["x","y", "z", "nx", "ny", "nz"];
    ids.forEach(function (id) {
        document.getElementById(id).value = "";

    });

    source = "overworld";
  }

  let clearSound = new Audio("minecraft-tool-break.mp3");
clearSound.volume = 0.4;
let tips = [
    "Y stays the same in both Dimensions.",
    "I miss technoblade :(",
    "Terrain and nearby portals can affect where your portal appears.",
    "pls give me free chatgpt.",
    "The music isn't copyrighted by the way..."

];
let tipIndex =0;
let letterTimer;

function showTip() {
    let text =tips[tipIndex];
    let element = document.getElementById("quick-text");
    let letter =0;

    element.textContent = "";
    clearInterval(letterTimer);

    letterTimer = setInterval(function() {
        element.textContent += text[letter];
        letter++;
        if (letter >= text.length) {
            clearInterval(letterTimer);
        }
    }, 35);

    tipIndex = (tipIndex +1) % tips.length;
}
showTip();
setInterval(showTip,9000);