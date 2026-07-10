"strict mode";
const root = document.documentElement;
const number = document.getElementById("number-section");
const minusBtn = document.querySelector(".btn-red");
const addBtn = document.querySelector(".btn-green");
const green = getComputedStyle(root).getPropertyValue("--sage-green");
const red = getComputedStyle(root).getPropertyValue("--spicy-paprika");
const vanila = getComputedStyle(root).getPropertyValue("#ece4b7ff");
console.log(green);

function numberColor(obj) {
  if (Number(obj.textContent) > 0) {
    number.style.color = green;
    number.style.textShadow =
      "1px 1px 1px #75a161,2px 2px 1px #6b9359,3px 3px 1px #618451,4px 4px 1px #577649,5px 5px 1px #4d6941,6px 6px 8px rgba(0, 0, 0, 0.25)";
  } else if (Number(obj.textContent) === 0) {
    number.style.color = vanila;
    number.style.textShadow =
      "1px 1px 1px #d8d0a8,2px 2px 1px #c4bd98,3px 3px 1px #b0aa89,4px 4px 1px #9d987b,5px 5px 1px #8a866c,6px 6px 8px rgba(0, 0, 0, 0.25)";
  } else {
    number.style.color = red;
    number.style.textShadow =
      "1px 1px 1px #c15a31,2px 2px 1px #b0522e,3px 3px 1px #9f4b2b,4px 4px 1px #8e4427,5px 5px 1px #7d3d24,6px 6px 8px rgba(0, 0, 0, 0.25)";
  }
}
addBtn.addEventListener("click", (e) => {
  console.log(e);
  number.textContent = Number(number.textContent) + 1;
  console.log(number.textContent);
  numberColor(number);
});

minusBtn.addEventListener("click", (e) => {
  console.log(e);
  number.textContent = Number(number.textContent) - 1;
  console.log(number.textContent);
  numberColor(number);
});
