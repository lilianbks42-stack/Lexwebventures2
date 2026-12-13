
// LEX Web Ventures: mobile menu, service pre-select,
// and Google Sheets inquiry submission.

(function () {
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("menu");

  // Mobile navigation
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });

    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Pre-select service when a service enquiry link is clicked
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var service = document.getElementById("service");

      if (service) {
        service.value = link.dataset.service;
      }
    });
  });

  // Inquiry form submission
  var form = document.getElementById("form");

  if (!form) return;

  var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw0b34JemJ-QycyyFzviU6sAXZsjt2Svko_hosVsFdLpsew2U1zzwyT5rAXLlgmDUxcQg/exec";

  var submitButton = form.querySelector('button[type="submit"]');
  var statusMessage = document.getElementById("form-status");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    var phone = form.elements["phone"].value.trim();

    // Basic phone number validation
    var normalizedPhone = phone.replace(/[\s().-]/g, "");

    if (!/^\+?[0-9]{7,15}$/.test(normalizedPhone)) {
      form.elements["phone"].setCustomValidity(
        "Please enter a valid phone number with your country code."
      );
      form.elements["phone"].reportValidity();
      form.elements["phone"].setCustomValidity("");
      return;
    }

    var formData = {
      name: form.elements["name"].value.trim(),
      email: form.elements["email"].value.trim(),
      phone: phone,
      business: form.elements["business"].value.trim(),
      service: form.elements["service"].value,
      message: form.elements["message"].value.trim(),
      website: form.elements["website"].value.trim()
    };

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    statusMessage.textContent = "Sending your inquiry...";
    statusMessage.setAttribute("role", "status");

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(formData)
      });

      form.reset();

      statusMessage.textContent =
        "Thank you! Your inquiry has been submitted. " +
        "We'll be in touch soon.";

    } catch (error) {
      console.error("Inquiry submission error:", error);

      statusMessage.textContent =
        "We couldn't send your inquiry. Please email " +
        "lexwebventures@gmail.com instead.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Submit Enquiry";
    }
  });
})();
