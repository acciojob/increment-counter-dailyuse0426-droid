//your JS code here. If required.
let count = 0;

function change() {
    const value = document.getElementById("counter");
    count++;
    value.textContent = count;
}