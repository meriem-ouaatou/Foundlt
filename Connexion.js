/* Connexion.js — inscription / connexion (démo, comptes dans localStorage « foundletsUsers »).
   Session et profil : gérés par base.js (Base.login). */

const $ = id => document.getElementById(id);
const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
const getUsers = () => { const u = read("foundletsUsers", []); return Array.isArray(u) ? u : []; };
const validEmail = e => /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/i.test(e);
const PAGES_OK = ["declarer.html", "objetperdues.html", "objettrouves.html", "Profil.html"];
const nextPage = () => { const n = new URLSearchParams(location.search).get("next"); return PAGES_OK.includes(n) ? n : "acceuil.html"; };

/* ---------- sections + messages ---------- */
const sections = { welcome: $("welcomeSection"), login: $("loginSection"), register: $("registerSection") };

function showSection(name) {
    Object.entries(sections).forEach(([k, el]) => el && (el.hidden = k !== name));
    if ($("messageBox")) $("messageBox").hidden = true;
}

function showMessage(text, type = "success") {
    const box = $("messageBox");
    if (!box) return alert(text);
    const ok = type === "success";
    box.textContent = text;
    box.hidden = false;
    Object.assign(box.style, {
        backgroundColor: ok ? "#d4edda" : "#f8d7da",
        color: ok ? "#155724" : "#721c24",
        border: "1px solid " + (ok ? "#c3e6cb" : "#f5c6cb")
    });
}

/* ---------- navigation entre sections ---------- */
[
    ["goToLogin", "login"], ["goToRegister", "register"],
    ["showRegister", "register"], ["showLogin", "login"],
    ["backToWelcome", "welcome"], ["backToWelcomeRegister", "welcome"]
].forEach(([id, target]) => $(id)?.addEventListener("click", e => { e.preventDefault(); showSection(target); }));

function openFromHash() {
    const h = location.hash.slice(1).toLowerCase();
    if (h === "register" || h === "login") showSection(h);
}
openFromHash();
addEventListener("hashchange", openFromHash);

/* ---------- œil du mot de passe ---------- */
document.querySelectorAll(".toggle-password").forEach(btn => btn.addEventListener("click", () => {
    const input = $(btn.dataset.target), icon = btn.querySelector("i");
    if (!input) return;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    icon?.classList.toggle("fa-eye", !show);
    icon?.classList.toggle("fa-eye-slash", show);
}));

/* ---------- inscription ---------- */
$("registerForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const fullName = $("fullName").value.trim(), age = $("age").value, studyLevel = $("studyLevel").value;
    const email = $("registerEmail").value.trim().toLowerCase();
    const password = $("registerPassword").value, confirm = $("confirmPassword").value;

    const error =
        !fullName || !age || !studyLevel || !email || !password || !confirm ? "Veuillez remplir tous les champs." :
        !validEmail(email) ? "Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma)." :
        !(Number(age) > 0) ? "Veuillez saisir un âge valide." :
        password.length < 6 ? "Le mot de passe doit contenir au moins 6 caractères." :
        password !== confirm ? "Les deux mots de passe ne correspondent pas." : "";
    if (error) return showMessage(error, "error");

    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email))
        return showMessage("Cette adresse e-mail possède déjà un compte.", "error");

    try {
        users.push({ fullName, age, studyLevel, email, password });
        localStorage.setItem("foundletsUsers", JSON.stringify(users));
    } catch {
        return showMessage("Impossible de créer le compte. Veuillez réessayer.", "error");
    }

    e.target.reset();
    showMessage("Votre compte a été créé avec succès. Connectez-vous maintenant.");
    setTimeout(() => { showSection("login"); $("loginEmail").value = email; showMessage("Compte créé. Connectez-vous maintenant."); }, 1800);
});

/* ---------- connexion ---------- */
$("loginForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const email = $("loginEmail").value.trim().toLowerCase(), password = $("loginPassword").value;

    if (!email || !password) return showMessage("Veuillez saisir votre adresse e-mail et votre mot de passe.", "error");
    if (!validEmail(email)) return showMessage("Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma).", "error");

    const user = getUsers().find(u => u.email.toLowerCase() === email && u.password === password);
    if (!user) return showMessage("Adresse e-mail ou mot de passe incorrect.", "error");
    if (!window.Base?.login) return showMessage("Système de connexion indisponible (base.js non chargé).", "error");

    /* Base.login range le profil de l'ancien compte et charge celui de ce compte (par email) */
    Base.login({ name: user.fullName, email: user.email });

    /* première connexion : on crée le profil ; sinon on le met simplement à jour */
    const p = read("fl-profil", null);
    const profile = Object.assign({ av: "🔬", xp: 0, phone: "", pubs: [], since: Date.now() }, p, {
        name: (p && p.name) || user.fullName,
        fullName: user.fullName, age: user.age, studyLevel: user.studyLevel,
        fac: (p && p.fac) || user.studyLevel, email: user.email, pw: user.password
    });
    try { localStorage.setItem("fl-profil", JSON.stringify(profile)); }
    catch { return showMessage("Impossible d'enregistrer votre profil.", "error"); }

    showMessage("تم تسجيل الدخول بنجاح! مرحباً بك في Foundlets.");
    setTimeout(() => location.replace(nextPage()), 1200);
});

/* ---------- mot de passe oublié / Google ---------- */
$("forgotPassword")?.addEventListener("click", e => {
    e.preventDefault();
    showMessage("Pour récupérer votre mot de passe, veuillez contacter l'administration.", "error");
});
$("googleLogin")?.addEventListener("click", e => {
    e.preventDefault();
    showMessage("La connexion avec Google sera disponible prochainement.");
});

/* ---------- déjà connecté : inutile de rester sur la page de connexion ---------- */
if (window.Base?.user?.()) location.replace(nextPage());