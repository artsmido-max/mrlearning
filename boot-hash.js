(function () {
  var h = location.hash;
  if (!h || h === "#/welcome") return;
  var e = document.getElementById("ld-static");
  if (e) e.parentNode.removeChild(e);
})();
