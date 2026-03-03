const ratingLstCon = document.querySelector(".rating-numbers");
const ratingLstEl = document.querySelectorAll(".rating-number");
const submitBtn = document.querySelector(".btn");
const appCardCon = document.querySelector(".app");
const thankCardCon = document.querySelector(".thank-state");
const rateSpanEl = document.querySelector(".rate");
const maxRateSpanEl = document.querySelector(".max-rate");

let maxRate = 5;
let rateValue;

ratingLstCon.addEventListener("click", function (event) {
  if (event.target.className != "rating-number") return null;

  rateValue = +event.target.textContent;
  ratingLstEl.forEach((element) => element.classList.remove("active"));
  event.target.classList.add("active");
});

submitBtn.addEventListener("click", () => {
  if (rateValue === undefined) return null;
  appCardCon.classList.add("hidden");
  thankCardCon.classList.remove("hidden");

  rateSpanEl.textContent = rateValue;
  maxRateSpanEl.textContent = maxRate;
});
