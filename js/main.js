document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".site-nav");
  var backToTop = document.querySelector(".back-to-top");
  var currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".site-nav a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  document.querySelectorAll("[data-current-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
        menuButton.focus();
      }
    });
  }

  if (backToTop) {
    var updateBackToTop = function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var revealItems = document.querySelectorAll(".year-card, .post-card, .skill-card, .journey-article, .contact-form");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealItems.forEach(function (item) {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }

  var form = document.querySelector("#contact-form");
  if (form) {
    var status = document.querySelector("#form-status");
    var fields = Array.from(form.querySelectorAll("input[required], textarea[required]"));

    fields.forEach(function (field) {
      field.addEventListener("input", function () {
        field.removeAttribute("aria-invalid");
        var error = document.querySelector("#" + field.id + "-error");
        if (error) error.textContent = "";
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;

      fields.forEach(function (field) {
        var error = document.querySelector("#" + field.id + "-error");
        var message = "";
        if (!field.value.trim()) {
          message = "Please enter your " + (field.id === "name" ? "name" : field.id) + ".";
        } else if (field.type === "email" && !field.validity.valid) {
          message = "Please enter a valid email address.";
        } else if (field.minLength > 0 && field.value.trim().length < field.minLength) {
          message = "Please enter at least " + field.minLength + " characters.";
        }

        if (message) {
          field.setAttribute("aria-invalid", "true");
          if (error) error.textContent = message;
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.removeAttribute("aria-invalid");
          if (error) error.textContent = "";
        }
      });

      if (firstInvalid) {
        status.textContent = "Please review the highlighted fields. This demo does not send messages.";
        status.className = "form-status is-error";
        firstInvalid.focus();
        return;
      }

      status.textContent = "Your entries passed validation. This is a front-end demo; no message was sent.";
      status.className = "form-status is-success";
    });
  }
});
