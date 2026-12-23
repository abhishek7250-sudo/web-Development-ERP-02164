const form = document.getElementById("regForm");
const msg = document.getElementById("msg");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  msg.textContent = "Thank you, " + form.elements["name"].value + ". Your details passed validation (demo only, nothing is saved).";
});
form.addEventListener("reset", function () { msg.textContent = ""; });
