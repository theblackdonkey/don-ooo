(function () {
  var openBtn = document.getElementById("menu-open");
  var closeBtn = document.getElementById("menu-close");
  var drawer = document.getElementById("drawer");
  var backdrop = document.getElementById("drawer-backdrop");
  if (!openBtn || !closeBtn || !drawer || !backdrop) return;

  var lastFocus = null;

  function setOpen(open) {
    drawer.hidden = !open;
    backdrop.hidden = !open;
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("menu-open", open);
    if (open) {
      lastFocus = document.activeElement;
      closeBtn.focus();
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus();
    }
  }

  openBtn.addEventListener("click", function () { setOpen(true); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  backdrop.addEventListener("click", function () { setOpen(false); });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !drawer.hidden) {
      event.preventDefault();
      setOpen(false);
    }
  });
})();
