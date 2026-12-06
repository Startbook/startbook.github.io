// Phones have no hover, so a tap flips a "Trusted by" logo to its programme and back.
document.querySelectorAll(".logo-flip").forEach(function (logo) {
  logo.addEventListener("click", function () {
    if (window.matchMedia("(hover: none)").matches) logo.classList.toggle("is-flipped");
  });
});
