(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var submitBtn = document.getElementById("contact-submit");
  var successBox = document.getElementById("form-success");
  var errorBox = document.getElementById("form-error");
  var successText = document.getElementById("form-success-text");
  var errorText = document.getElementById("form-error-text");
  var defaultSubmitLabel = submitBtn ? submitBtn.textContent : "Send message";

  function showSuccess() {
    form.hidden = true;
    errorBox.hidden = true;
    if (successText) {
      successText.textContent = form.dataset.successMessage || successText.textContent;
    }
    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function showError(message) {
    errorBox.hidden = false;
    if (errorText && message) {
      errorText.textContent = message;
    }
    errorBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.hidden = true;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then(function (res) {
        if (res.ok) {
          showSuccess();
          return;
        }
        return res.json().then(function (data) {
          var msg = form.dataset.errorMessage || "Something went wrong.";
          if (data && data.error) {
            msg = data.error;
          }
          showError(msg);
        });
      })
      .catch(function () {
        showError(form.dataset.errorMessage || "Something went wrong. Please call us instead.");
      })
      .finally(function () {
        if (submitBtn && !form.hidden) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultSubmitLabel;
        }
      });
  });
})();
