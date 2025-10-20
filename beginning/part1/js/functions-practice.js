'use strict';

// STEP 1
function halfNumber(n) {
    const num = Number(n);
    const result = num / 2;
    window.console.log(`Half of ${num} is ${result}.`);
    return result;
}

// STEP 2
function squareNumber(n) {
    const num = Number(n);
    const result = num * num;
    window.console.log(`The result of squaring the number ${num} is ${result}.`);
    return result;
}

// STEP 3
function percentOf(m, n) {
    const a = Number(m), b = Number(n);
    if (!isFinite(a) || !isFinite(b) || b === 0) {
        window.console.log("Cannot compute percent: invalid input or division by zero.");
        return NaN;
    }
    const pct = (a * 100) / b;
    // Match example but avoid long decimals
    const shown = Math.round(pct * 1000) / 1000; // up to 3 decimals
    window.console.log(`${a} is ${shown}% of ${b}.`);
    return pct;
}

// STEP 4
function findModulus(m, n) {
    const a = Number(m), b = Number(n);
    if (!isFinite(a) || !isFinite(b)) {
        window.console.log("Cannot compute modulus: invalid input.");
        return NaN;
    }
    const result = b % a; // matches example text in the assignment
    window.console.log(`${result} is the modulus of ${a} and ${b}.`);
    return result;
}

// STEP 5 
function sum() {
    let total = 0;
    for (let i = 0; i < arguments.length; i++) {
        const raw = arguments[i];
        if (typeof raw === "string" && raw.trim().length === 0) continue; // skip empties
        const val = Number(raw);
        if (!Number.isNaN(val) && isFinite(val)) total += val;
    }
    return total;
}

// ---- Optional prompt-driven runner (kept from user's structure) ----
(function runMenu(){
    try {
        var m, n;
        var option = window.prompt('Choose operation: \\n1.Halve Number\\n2.Square Number\\n3.Percent Of\\n4.Find Modulus\\n5.Sum of Numbers\\n');
        if (option == null) return;

        if (option == "1") {
            n = window.prompt('Half Number\\nEnter the number: ');
            halfNumber(n);
        } else if (option == "2") {
            n = window.prompt('Square Number\\nEnter the number: ');
            squareNumber(n);
        } else if (option == "3") {
            m = window.prompt('Percent Of\\nEnter first number: ');
            n = window.prompt('Percent Of\\nEnter second number: ');
            percentOf(m, n);
        } else if (option == "4") {
            m = window.prompt('Find Modulus\\nEnter first number: ');
            n = window.prompt('Find Modulus\\nEnter second number: ');
            findModulus(m, n);
        } else if (option == "5") {
            const data = window.prompt('Sum Numbers\\nEnter the numbers (separated by commas):', '');
            if (data == null) return;
            const parts = data.split(',').map(s => s.trim());
            const total = sum.apply(null, parts);
            window.console.log(`The sum of [${parts.filter(p=>p.length>0).join(', ')}] is ${total}.`);
            // Optional alert for visibility
            try { window.alert(`Sum = ${total}`); } catch(_) {}
        } else {
            window.alert('Please enter a correct operation.');
        }
    } catch(_e) {
        // Silent no-op if prompts are unavailable
    }
})();

// ---- Example console calls (commented so menu can be used) ----
// halfNumber(5);            // "Half of 5 is 2.5."
// squareNumber(3);          // "The result of squaring the number 3 is 9."
// percentOf(2, 4);          // "2 is 50% of 4."
// findModulus(4, 10);       // "2 is the modulus of 4 and 10."
