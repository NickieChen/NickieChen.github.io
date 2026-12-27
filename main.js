(function () {
  var path = location.pathname.split("/").pop() || "index.html";
  var isPost = location.pathname.indexOf("/posts/") !== -1;
  var links = document.querySelectorAll("nav.links a");
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href");
    if (href.split("/").pop() === path || (isPost && href.split("/").pop() === "writing.html")) {
      links[i].className = "active";
    }
  }
})();

(function () {
  var chips = document.querySelectorAll(".topic-chip");
  var topicInput = document.getElementById("topic");
  if (!chips.length || !topicInput) return;
  function syncActive() {
    for (var j = 0; j < chips.length; j++) {
      if (chips[j].getAttribute("data-value") === topicInput.value) chips[j].classList.add("active");
      else chips[j].classList.remove("active");
    }
  }
  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener("click", function () {
      topicInput.value = this.getAttribute("data-value");
      syncActive();
    });
  }
  topicInput.addEventListener("input", syncActive);
})();

(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var btn = form.querySelector('button[type="submit"]');
  // FormSubmit endpoint: replace the email with the activation email's hidden token if available.
  var endpoint = "https://formsubmit.co/ajax/jia_475260019@qq.com";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (btn) { btn.disabled = true; btn.textContent = "发送中…"; }
    if (status) status.textContent = "";

    var payload = {};
    var fd = new FormData(form);
    fd.forEach(function (v, k) { payload[k] = v; });

    // Honeypot: bots fill hidden fields; silently accept without sending any email.
    if (String(payload._honey || "") !== "") {
      location.href = "thanks.html";
      return;
    }

    payload._subject = "【网站留言】" + (payload.topic || "合作沟通") + " - " + (payload.name || "访客");
    payload._template = "table";

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && String(data.success) === "true") {
          location.href = "thanks.html";
          return;
        }
        throw new Error("submit failed");
      })
      .catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = "发送留言"; }
        if (status) status.textContent = "提交未成功，请直接发邮件至 jia_475260019@qq.com，或稍后重试。";
      });
  });
})();
