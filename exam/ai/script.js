// AI-generated JavaScript: classroom example for final project form
const form = document.getElementById("fanForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById("name").value.trim();
    const driver = document.getElementById("driver").selectedOptions[0].text;
    const team = document.getElementById("team").selectedOptions[0].text;
    document.getElementById("result").textContent =
        "Thanks, " + name + "! Your choices are " + driver + " and " + team + ".";
});
