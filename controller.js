const buttons = document.querySelectorAll(".button");

const buttonMap = {
  up: "w",
  down: "s",
  left: "a",
  right: "d",
  "a-button": "w",
  "b-button": " "
}

let button = null;
let isPressed = false;

const inputHandler = () => {
  if (button && isPressed) {
    const kbEvent = new KeyboardEvent("keydown", {
      key: buttonMap[button]
    });
    document.querySelector("#mycanvas").dispatchEvent(kbEvent);
  } 
  if (!isPressed && button) {
    const kbEvent = new KeyboardEvent("keyup", {
      key: buttonMap[button]
    });
    document.querySelector("#mycanvas").dispatchEvent(kbEvent);
    button = null;
  }
  // console.log(button, isPressed);
}

const pressStart = event => {
  button = event.target.id;
  isPressed = true;
}

const pressEnd = event => {
  isPressed = false;
}

buttons.forEach(button => {
  // console.log(button);
  button.addEventListener("touchstart", pressStart);
  button.addEventListener("touchend", pressEnd);
});

setInterval(inputHandler, 1000/30);