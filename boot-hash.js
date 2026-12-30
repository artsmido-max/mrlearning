(function () {
  function drop() {
    var e = document.getElementById("ld-static");
    if (e && e.parentNode) e.parentNode.removeChild(e);
  }
  var h = location.hash;
  if (h && h !== "#/welcome") return drop();
  window.addEventListener("hashchange", function () {
    if (location.hash && location.hash !== "#/welcome") drop();
  });
})();
