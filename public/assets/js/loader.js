$(document).ready(function () {
  var el = document.getElementById("lottieLoader");
  if (el) {
    el.innerHTML =
      '<div class="shridev-loader-box">' +
      '<img src="/assets/images/shridev-logo.png" alt="ShriDev Freelance" />' +
      '<div class="shridev-wordmark" style="font-size:24px;">' +
      '<span class="c-dark">Shri</span><span class="c-teal">Dev</span> <span class="c-dark">Freelance</span>' +
      "</div>" +
      '<div class="shridev-loader-lines"><span></span><span></span><span></span><span></span></div>' +
      "</div>";
  }

  function hideLoader() {
    setTimeout(function () {
      $("#pageLoader").fadeOut(500);
    }, 1600);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    $(window).on("load", hideLoader);
  }
});
