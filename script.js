
// SOUKPA CONTRACTOR TONGON
// Supabase Administrator Login

const SUPABASE_URL = "https://bwslwmfczvjidwljrbhi.supabase.co";

const SUPABASE_KEY = "sb_publishable_n2MMer7oyHBQJQOheVACeg_TvdanCz1";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

document.addEventListener("DOMContentLoaded", () => {

  const loginButton = document.getElementById("loginbtn");

  const emailInput = document.querySelector(
    'input[type="email"]'
  );

  const passwordInput = document.querySelector(
    'input[type="password"]'
  );

  if (!loginButton || !emailInput || !passwordInput) {
    console.error("Login elements not found.");
    return;
  }

  loginButton.addEventListener("click", async (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";

    try {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email: email,
          password: password
        });

      if (error) throw error;

      alert("Login successful! Welcome to Soukpa Contractor Tongon.");

const authGate = document.getElementById("authGate");

if (authGate) {
  authGate.classList.add("hidden");
}

document.body.classList.remove("locked");

    } catch (error) {

      alert("Login failed: " + error.message);

      console.error(error);

    } finally {

      loginButton.disabled = false;
      loginButton.textContent = "Sign in";

    }

  });

});
