/**
 * PROJECT FTTH ENTERPRISE DASHBOARD - LOGIN MODULE
 * Validates default credentials (admin / 12345), handles LocalStorage session.
 */

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const rememberCheckbox = document.getElementById("remember-me");
  const forgotBtn = document.getElementById("forgot-password-btn");

  // Load remembered username if present
  const rememberedUser = localStorage.getItem("ftth_remembered_username");
  if (rememberedUser && usernameInput) {
    usernameInput.value = rememberedUser;
    if (rememberCheckbox) rememberCheckbox.checked = true;
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      // Check default credentials
      if (username === "admin" && password === "12345") {
        if (rememberCheckbox && rememberCheckbox.checked) {
          localStorage.setItem("ftth_remembered_username", username);
        } else {
          localStorage.removeItem("ftth_remembered_username");
        }

        // Save Auth Token/User info
        const authData = {
          username: "admin",
          name: "Project Administrator",
          role: "Enterprise Lead",
          loginTime: new Date().toISOString()
        };

        localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(authData));
        showToast("Login Successful! Redirecting...", "success");

        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 800);
      } else {
        showToast("Invalid Username or Password! (Default: admin / 12345)", "danger");
      }
    });
  }

  if (forgotBtn) {
    forgotBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Default credentials: Username: admin, Password: 12345", "info");
    });
  }
});
