let bgColorInputE1 = document.getElementById("bgColorInput");
let fontColorInputE1 = document.getElementById("fontColorInput");
let fontSizeInputE1 = document.getElementById("fontSizeInput");
let fontWeightInputE1 = document.getElementById("fontWeightInput");
let paddingInputE1 = document.getElementById("paddingInput");
let borderRadiusInputE1 = document.getElementById("borderRadiusInput");
let customButtonE1 = document.getElementById("customButton")

function onApplyProperties() {
    let bgColorInputValue = bgColorInputE1.value;
    let fontColorInputValue = fontColorInputE1.value;
    let fontSizeInputValue = fontSizeInputE1.value;
    let fontWeightInputValue = fontWeightInputE1.value;
    let paddingInputValue = paddingInputE1.value;
    let borderRadiusInputValue = borderRadiusInputE1.value;

    customButtonE1.style.backgroundColor = bgColorInputValue;
    customButtonE1.style.color = fontColorInputValue;
    customButtonE1.style.fontSize = fontSizeInputValue;
    customButtonE1.style.fontWeight = fontWeightInputValue;
    customButtonE1.style.padding = paddingInputValue;
    customButtonE1.style.borderRadius = borderRadiusInputValue;
}