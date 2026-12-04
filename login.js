
// CABSHIA - SUPABASE AUTHENTICATION

const SUPABASE_URL = "https://gllpjskthchlvrhaafuj.supabase.co";
const SUPABASE_KEY = "sb_publishable_eTc0tFn1jSmOIxy6aF6Qwg_-hBMqkXh";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Login elements
const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const createAccountButton = document.getElementById("createAccountButton");
const signInButton = document.getElementById("signInButton");

const SHADIA_EMAIL = "shaadiyacismaan260@gmail.com";

// Show / Hide password
toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide";
        toggleButton.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show";
        toggleButton.setAttribute("aria-label", "Show password");
    }
});

// Create Shadia's account in Supabase Auth
createAccountButton.addEventListener("click", async function () {
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = passwordInput.value;

    if (email !== SHADIA_EMAIL) {
        loginMessage.textContent = "Account creation is currently reserved for the invited friend.";
        return;
    }

    if (password.length < 6) {
        loginMessage.textContent = "Please choose a password with at least 6 characters.";
        return;
    }

    createAccountButton.disabled = true;
    loginMessage.textContent = "Creating your account...";

    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: window.location.origin + window.location.pathname
        }
    });

    createAccountButton.disabled = false;

    if (error) {
        loginMessage.textContent = error.message;
        return;
    }

    if (data.session) {
        await supabaseClient.auth.signOut();
    }

    loginMessage.textContent = "Account created. Check your email and confirm it. Access will be enabled after admin approval.";
});

// Real Supabase Login
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = passwordInput.value;

    loginMessage.textContent = "Signing in...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
    loginMessage.textContent = "Login failed. Check your email and password.";
    return;
}

    if (error) {
    loginMessage.textContent = "Login failed. Check your email and password.";
    return;
}

loginMessage.textContent = "Welcome to CABSHIA!";

if (email === SHADIA_EMAIL) {
    const welcomeSeen = localStorage.getItem("cabshia_welcome_seen_" + data.user.id);
    window.location.href = welcomeSeen === "yes" ? "dashboard.html" : "welcome.html";
} else {
    window.location.href = "dashboard.html";
}
    

    
});
