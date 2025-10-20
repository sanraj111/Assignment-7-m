'use strict';
// CS648 Assignment 7 — Part 5

// Step 2: find by ID and assign onclick
function attachOnClick() {
  const btn = document.getElementById("btn-onclick");
  btn.onclick = function () {
    alert("I have been clicked");
  };
}

// Step 3: addEventListener with named function
function handleClick() {
  alert("I have been clicked");
}
function attachNamedListener() {
  const btn = document.getElementById("btn-named");
  btn.addEventListener("click", handleClick);
}

// Step 4: inline callback in addEventListener
function attachInlineListener() {
  const btn = document.getElementById("btn-inline");
  btn.addEventListener("click", function () {
    alert("I have been clicked");
  });
}

// Step 5: allow script in head by waiting for DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
  attachOnClick();
  attachNamedListener();
  attachInlineListener();
});
