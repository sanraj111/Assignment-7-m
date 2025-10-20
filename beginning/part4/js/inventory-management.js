'use strict';
// CS648 Assignment 7 — Part 4

(function () {
  const inventory = [
    [4824, "Shirt", 10, 15.99],
    [6343, "Jeans", 22, 39.99],
    [3223, "Socks", 36, 9.99],
    [2233, "Hat", 12, 14.99],
    [9382, "Jacket", 5, 49.99]
  ];

  const bySku = (a, b) => a[0] - b[0];

  function view() {
    console.clear();
    console.log("PRODUCT INVENTORY");
    console.log("------------------");
    inventory.slice().sort(bySku).forEach(([sku, name, qty, price]) => {
      console.log(`${sku} ${name} (${qty}) $${price.toFixed(2)}`);
    });
  }

  function update() {
    const sku = Number(prompt("Enter a sku number:", ""));
    if (!Number.isInteger(sku)) { alert("Please enter a valid integer sku."); return; }
    const idx = inventory.findIndex(p => p[0] === sku);
    if (idx === -1) { alert("SKU not found."); return; }
    const q = Number(prompt(`Enter new stock quantity for ${inventory[idx][1]} (current ${inventory[idx][2]}):`, ""));
    if (!Number.isFinite(q) || q < 0) { alert("Enter a non-negative number."); return; }
    inventory[idx][2] = q;
    alert("Quantity updated.");
    view();
  }

  window.showMenu = function () {
    view();
    let cmd;
    do {
      cmd = (prompt("Enter a command (view, update, exit):", "") || "").trim().toLowerCase();
      if (cmd === "view") view();
      else if (cmd === "update") update();
      else if (cmd && cmd !== "exit") alert("Unknown command. Try view, update, or exit.");
    } while (cmd !== "exit");
  };
})();
