import { info, error, success } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/Material.css";
import "@pnotify/core/dist/Angeler.css";

const keys = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
let currentKeyIndex = 0;

const keyElement = document.getElementById("key");

const getRandomIndex = () => Math.floor(Math.random() * keys.length);

const newGame = () => {
  currentKeyIndex = getRandomIndex();
  keyElement.textContent = keys[currentKeyIndex];
  info({
    text: "Нова гра розпочата, натисни правильну клавішу)",
    styling: "material",
  });
};

document.addEventListener("keydown", (event) => {
  const pressedKey = event.key.toUpperCase();
  const currentKey = keys[currentKeyIndex];

  if (pressedKey === currentKey) {
    success({
      text: `Відповідь:"${currentKey}" правильна!`,
      styling: "angeler",
      icons: "angeler",
    });
    currentKeyIndex = getRandomIndex();
    keyElement.textContent = keys[currentKeyIndex];
  } else {
    error({
      text: `Відповідь не вірна, очікувалась: "${currentKey}"`,
      styling: "angeler",
      icons: "angeler",
    });
  }
});

document.addEventListener("keypress", (event) => {
  event.preventDefault();
});

document.querySelector(".new-game").addEventListener("click", newGame);

newGame();
