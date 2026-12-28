/* NEXTSKILL.PH: the view from each cabin window.
   Four photographic skies in assets/sky, each month framed on a different part of one.
   They are scenery, not hints about the challenges. */
(function () {
  var views = {
    jan: ["dawn", 58], feb: ["dawn", 22], mar: ["day", 12], apr: ["day", 62], may: ["day", 88], jun: ["dawn", 84],
    jul: ["dusk", 40], aug: ["night", 20], sep: ["dawn", 40], oct: ["dusk", 74], nov: ["night", 72], dec: ["dusk", 14]
  };
  var months = {};
  Object.keys(views).forEach(function (k) { months[k] = '<i class="view v-' + views[k][0] + '" style="--at:' + views[k][1] + '%"></i>'; });
  window.NEXTSKILL_ART = { months: months };
})();
