
// SOUKPA CONTRACTOR TONGON
// Administrator Login - Supabase

const SUPABASE_URL = "https://bwslwmfczvjidwljrbhi.supabase.co";

const SUPABASE_KEY = "sb_publishable_n2MMer7oyHBQJQOheVACeg_TvdanCz1";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

document.addEventListener("DOMContentLoaded", () => {

  const emailInput = document.querySelector(
    'input[type="email"]'
  );

  const passwordInput = document.querySelector(
    'input[type="password"]'
  );

  const loginForm = emailInput?.closest("form");

  const loginButton = loginForm?.querySelector(
    'button[type="submit"], input[type="submit"]'
  );

  if (!emailInput || !passwordInput) {
    console.error("Administrator login fields not found.");
    return;
  }

  const showMessage = (message) => {
    let output = document.getElementById("loginMessage");

    if (!output) {
      output = document.createElement("p");
      output.id = "loginMessage";
      passwordInput.insertAdjacentElement("afterend", output);
    }

    output.textContent = message;
  };

  const login = async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
      showMessage("Please enter your email and password.");
      return;
    }

    if (loginButton) loginButton.disabled = true;

    showMessage("Logging in...");

    try {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      showMessage("Login successful. Checking administrator access...");

      console.log("Supabase login successful:", data.user.id);

    } catch (error) {
      console.error("Login error:", error);
      showMessage("Login failed: " + error.message);
    } finally {
      if (loginButton) loginButton.disabled = false;
    }
  };

  if (loginForm) {
    loginForm.addEventListener("submit", login);
  } else {
    console.error("Login form not found.");
  }

});
