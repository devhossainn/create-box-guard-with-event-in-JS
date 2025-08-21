const boxGuard = document.getElementById("box-guard");
boxGuard.addEventListener("focus", function () {
  console.log("Started Typing...");
});
boxGuard.addEventListener("blur", function () {
  console.log("Stopped Typing...");
});
