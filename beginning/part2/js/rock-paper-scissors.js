'use strict';
// CS648 Assignment 7 — Part 2 (follow numeric -> string mapping)

(function () {
  function normalize(s) { return (s || "").toString().trim().toLowerCase(); }
  const valid = ["rock", "paper", "scissors"];

  window.playRPS = function () {
    let user = normalize(prompt("Choose rock, paper, or scissors:", ""));
    if (!valid.includes(user)) {
      alert("Invalid input. Please type rock, paper, or scissors.");
      return;
    }

    // Step: create computer numeric choice (0,1,2) then map to string.
    const num = Math.floor(Math.random() * 3); // 0,1,2
    let comp;
    if (num === 0) comp = "rock";
    else if (num === 1) comp = "paper";
    else comp = "scissors";

    // Decide winner
    const outcome = {
      rock:     { rock: "tie", paper: "lose", scissors: "win" },
      paper:    { rock: "win", paper: "tie",  scissors: "lose" },
      scissors: { rock: "lose", paper: "win", scissors: "tie" }
    }[user][comp];

    let msg = `You chose ${user}. Computer chose ${comp}. `;
    msg += outcome === "tie" ? "It's a tie." : (outcome === "win" ? "You win!" : "Computer wins.");
    alert(msg);
  };
})();
