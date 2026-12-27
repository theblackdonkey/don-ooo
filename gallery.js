(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".frame"));
  var dialog = document.getElementById("lightbox");
  var img = document.getElementById("view-img");
  var avif = document.getElementById("view-avif");
  var count = document.getElementById("count");
  var ref = document.getElementById("lb-ref");
  var stage = document.getElementById("lb-stage");
  if (!buttons.length || !dialog || !img) return;

  var index = 0;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function refLabel(n) {
    return "REF. " + String(n).padStart(3, "0");
  }

  function show(i) {
    index = (i + buttons.length) % buttons.length;
    var button = buttons[index];
    avif.setAttribute("srcset", button.getAttribute("data-large-avif"));
    img.src = button.getAttribute("data-large-webp");
    img.width = Number(button.getAttribute("data-w"));
    img.height = Number(button.getAttribute("data-h"));
    img.alt = "photograph";
    count.textContent = pad(index + 1) + " / " + pad(buttons.length);
    ref.textContent = refLabel(index + 1);
    if (!dialog.open) dialog.showModal();
  }

  buttons.forEach(function (button, i) {
    button.addEventListener("click", function () { show(i); });
  });

  document.getElementById("prev").addEventListener("click", function () { show(index - 1); });
  document.getElementById("next").addEventListener("click", function () { show(index + 1); });
  document.getElementById("close").addEventListener("click", function () { dialog.close(); });
  document.getElementById("back").addEventListener("click", function () { dialog.close(); });

  stage.addEventListener("click", function (event) {
    if (event.target === img || event.target.closest("picture")) {
      var rect = stage.getBoundingClientRect();
      if (event.clientX < rect.left + rect.width / 2) show(index - 1);
      else show(index + 1);
      return;
    }
    if (event.target === stage) dialog.close();
  });

  dialog.addEventListener("close", function () {
    img.removeAttribute("src");
    avif.removeAttribute("srcset");
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    }
  });
})();
