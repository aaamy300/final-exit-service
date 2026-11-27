document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("msg-form");
  var result = document.getElementById("msg-result");
  var msgText = document.getElementById("msg-text");
  var copyBtn = document.getElementById("copy-btn");
  var copyStatus = document.getElementById("copy-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var nationality = document.getElementById("nationality").value;
    var region = document.getElementById("region").value;
    var caseValue = document.getElementById("case").value;
    if (!nationality || !region || !caseValue) return;

    var message =
      "السلام عليكم ورحمة الله،\n" +
      "أنا مقيم في المملكة العربية السعودية.\n" +
      "جنسيتي: " + nationality + ".\n" +
      "منطقة إقامتي: " + region + ".\n" +
      "أرغب في: " + caseValue + ".\n" +
      "أرجو إفادتي بما يلزم.";

    msgText.textContent = message;
    result.hidden = false;
    copyStatus.textContent = "";
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  copyBtn.addEventListener("click", function () {
    var text = msgText.textContent;
    function done() { copyStatus.textContent = "تم نسخ الرسالة."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  });

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(area);
  }
});
