const contactForm = document.getElementById("contact-form");
    const requiredFields = {
      name: "Please enter your name.",
      email: "Please enter your email.",
      subject: "Please enter a topic.",
      message: "Please enter your message."
    };

    function setFieldError(fieldId, message) {
      const field = document.getElementById(fieldId);
      document.getElementById(fieldId + "-error").textContent = message;
      field.classList.toggle("invalid", Boolean(message));
    }

    Object.keys(requiredFields).forEach((fieldId) => {
      document.getElementById(fieldId).addEventListener("input", () => setFieldError(fieldId, ""));
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;

      Object.keys(requiredFields).forEach((fieldId) => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
          setFieldError(fieldId, requiredFields[fieldId]);
          isValid = false;
        } else {
          setFieldError(fieldId, "");
        }
      });

      const email = document.getElementById("email");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email.value.trim() && !emailPattern.test(email.value.trim())) {
        setFieldError("email", "Please enter a valid email address.");
        isValid = false;
      }

      if (isValid) {
        alert("ส่งข้อความเสร็จสิ้น");
        contactForm.reset();
      }
    });
document.getElementById("print-btn").addEventListener("click", () => window.print());
