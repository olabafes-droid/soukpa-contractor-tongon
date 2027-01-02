
// SOUKPA CONTRACTOR TONGON
// Supabase Administrator Login

const SUPABASE_URL = "https://bwslwmfczvjidwljrbhi.supabase.co";

const SUPABASE_KEY = "sb_publishable_n2MMer7oyHBQJQOheVACeg_TvdanCz1";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

document.addEventListener("DOMContentLoaded", () => {
  const adminAccessButton =
  document.getElementById("adminAccessBtn");

const authGate = document.getElementById("authGate");

if (adminAccessButton && authGate) {
  authGate.style.cssText =
    "position:fixed;inset:0;z-index:1000;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(10,30,20,.75)";

  const authCard = authGate.querySelector(".auth-card");

  if (authCard) {
    authCard.style.cssText =
      "width:min(420px,100%);background:white;padding:24px;border-radius:16px";
  }
  
// Restore and verify the saved administrator session
document.body.classList.add("locked");

(async () => {
  try {
    const { data: { session } } =
      await supabaseClient.auth.getSession();

    if (!session) {
      authGate.style.display = "flex";
      return;
    }

    const { data: profile, error } = await supabaseClient
      .from("profiles")
      .select("role, active")
      .eq("id", session.user.id)
      .single();

    if (error) throw error;

    if (profile.role !== "super_admin" ||
        profile.active !== true) {
      await supabaseClient.auth.signOut();
      authGate.style.display = "flex";
      return;
    }

    authGate.style.display = "none";
    document.body.classList.remove("locked");

  } catch (error) {
    await supabaseClient.auth.signOut();
    authGate.style.display = "flex";
    console.error("Session verification failed:", error);
  }
})();


  adminAccessButton.addEventListener("click", () => {
    authGate.style.display = "flex";
  });
}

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

      const { data: profile, error: profileError } =
  await supabaseClient
    .from("profiles")
    .select("role, active")
    .eq("id", data.user.id)
    .single();

if (profileError) throw profileError;

if (profile.role !== "super_admin" || profile.active !== true) {
  await supabaseClient.auth.signOut();
  throw new Error("Administrator access denied.");
}

authGate.style.display = "none";
document.body.classList.remove("locked");

alert("Administrator login successful!");
    } catch (error) {

      alert("Login failed: " + error.message);

      console.error(error);

    } finally {

      loginButton.disabled = false;
      loginButton.textContent = "Sign in";

    }

  });

});

// Mobile menu toggle
const mobileMenu = document.getElementById("mobileMenu");
const sidebar = document.querySelector(".sidebar");

if (mobileMenu && sidebar) {
  mobileMenu.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

// Display today's date
const todayDate = document.getElementById("todayDate");

if (todayDate) {
  todayDate.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

