/* Connexion.js — inscription / connexion (démo, comptes dans localStorage « foundletsUsers »).
   Session et profil : gérés par base.js (Base.login). */

const $ = id => document.getElementById(id);

const read = (k, d) => {
    try {
        const v = JSON.parse(localStorage.getItem(k));
        return v == null ? d : v;
    } catch {
        return d;
    }
};

const getUsers = () => {
    const u = read("foundletsUsers", []);
    return Array.isArray(u) ? u : [];
};

const validEmail = e => /^[a-zA-Z0-9._%+-]+@uca\.ac\.ma$/i.test(e);

const PAGES_OK = ["declarer.html", "objet_perdues_trouves.html", "Profil.html"];

const nextPage = () => {
    const n = new URLSearchParams(location.search).get("next");
    return PAGES_OK.includes(n) ? n : "Profil.html";
};


/* ---------- sections + messages ---------- */

const sections = {
    welcome: $("welcomeSection"),
    login: $("loginSection"),
    register: $("registerSection")
};

function showSection(name) {
    Object.entries(sections).forEach(([k, el]) => {
        if (el) el.hidden = k !== name;
    });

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
    ["goToLogin", "login"],
    ["goToRegister", "register"],
    ["showRegister", "register"],
    ["showLogin", "login"],
    ["backToWelcome", "welcome"],
    ["backToWelcomeRegister", "welcome"]
].forEach(([id, target]) => {
    $(id)?.addEventListener("click", e => {
        e.preventDefault();
        showSection(target);
    });
});


function openFromHash() {
    const h = location.hash.slice(1).toLowerCase();

    if (h === "register" || h === "login") {
        showSection(h);
    }
}

openFromHash();

addEventListener("hashchange", openFromHash);


/* ---------- œil du mot de passe ---------- */

document.querySelectorAll(".toggle-password").forEach(btn => {

    btn.addEventListener("click", () => {

        const input = $(btn.dataset.target);
        const icon = btn.querySelector("i");

        if (!input) return;

        const show = input.type === "password";

        input.type = show ? "text" : "password";

        icon?.classList.toggle("fa-eye", !show);
        icon?.classList.toggle("fa-eye-slash", show);

    });

});


/* ---------- inscription ---------- */

$("registerForm")?.addEventListener("submit", e => {

    e.preventDefault();

    const fullName = $("fullName").value.trim();
    const age = $("age").value;
    const studyLevel = $("studyLevel").value;

    const email = $("registerEmail").value.trim().toLowerCase();

    const password = $("registerPassword").value;
    const confirm = $("confirmPassword").value;


    const error =

        !fullName || !age || !studyLevel || !email || !password || !confirm
            ? "Veuillez remplir tous les champs."

        : !validEmail(email)
            ? "Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma)."

        : !(Number(age) > 0)
            ? "Veuillez saisir un âge valide."

        : password.length < 6
            ? "Le mot de passe doit contenir au moins 6 caractères."

        : password !== confirm
            ? "Les deux mots de passe ne correspondent pas."

        : "";


    if (error) return showMessage(error, "error");


    const users = getUsers();

    if (users.some(u => u.email.toLowerCase() === email)) {
        return showMessage("Cette adresse e-mail possède déjà un compte.", "error");
    }


    try {

        users.push({
            fullName,
            age,
            studyLevel,
            email,
            password
        });

        localStorage.setItem("foundletsUsers", JSON.stringify(users));

    } catch {

        return showMessage("Impossible de créer le compte. Veuillez réessayer.", "error");

    }


    e.target.reset();

    showMessage("Votre compte a été créé avec succès. Connectez-vous maintenant.");

    setTimeout(() => {

        showSection("login");

        $("loginEmail").value = email;

        showMessage("Compte créé. Connectez-vous maintenant.");

    }, 1800);

});


/* ---------- connexion ---------- */

$("loginForm")?.addEventListener("submit", e => {

    e.preventDefault();

    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;


    if (!email || !password) {
        return showMessage(
            "Veuillez saisir votre adresse e-mail et votre mot de passe.",
            "error"
        );
    }


    if (!validEmail(email)) {
        return showMessage(
            "Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma).",
            "error"
        );
    }


    const user = getUsers().find(
        u => u.email.toLowerCase() === email && u.password === password
    );


    if (!user) {
        return showMessage(
            "Adresse e-mail ou mot de passe incorrect.",
            "error"
        );
    }


    if (!window.Base?.login) {
        return showMessage(
            "Système de connexion indisponible (base.js non chargé).",
            "error"
        );
    }


    /* Base.login range le profil de l'ancien compte et charge celui de ce compte */

    Base.login({
        name: user.fullName,
        email: user.email
    });


    /* première connexion : on crée le profil ; sinon on le met à jour */

    const p = read("fl-profil", null);

    const profile = Object.assign(
        {
            av: "🔬",
            xp: 0,
            phone: "",
            pubs: [],
            since: Date.now()
        },
        p,
        {
            name: (p && p.name) || user.fullName,
            fullName: user.fullName,
            age: user.age,
            studyLevel: user.studyLevel,
            fac: (p && p.fac) || user.studyLevel,
            email: user.email,
            pw: user.password
        }
    );


    try {

        localStorage.setItem("fl-profil", JSON.stringify(profile));

    } catch {

        return showMessage("Impossible d'enregistrer votre profil.", "error");

    }


    showMessage("تم تسجيل الدخول بنجاح! مرحباً بك في Foundlets.");

    setTimeout(() => location.replace(nextPage()), 1200);

});


/* ---------- mot de passe oublié / Google ---------- */

$("forgotPassword")?.addEventListener("click", e => {

    e.preventDefault();

    showMessage(
        "Pour récupérer votre mot de passe, veuillez contacter l'administration.",
        "error"
    );

});


$("googleLogin")?.addEventListener("click", e => {

    e.preventDefault();

    showMessage(
        "La connexion avec Google sera disponible prochainement."
    );

});


/* ---------- déjà connecté ---------- */

if (window.Base?.user?.()) {
    location.replace(nextPage());
}


/* ==========================================
   TRADUCTION FRANÇAIS / ARABE - FOUNDLT
========================================== */

const authTranslations = {

    fr: {

        welcome: "Bienvenue sur Foundlt !",
        description: "Retrouvez vos objets perdus en toute simplicité.",

        login: "Se connecter",
        register: "Créer un compte",

        loginTitle: "Ravi de vous revoir !",
        loginDescription: "Connectez-vous à votre compte universitaire.",

        email: "Email universitaire",
        password: "Mot de passe",

        remember: "Se souvenir de moi",
        forgot: "Mot de passe oublié ?",

        or: "OU",
        google: "Continuer avec Google",

        noAccount: "Vous n'avez pas de compte ?",
        back: "Retour",

        registerTitle: "Bienvenue sur Foundlt !",
        registerDescription: "Créez votre compte universitaire.",

        fullName: "Nom complet",
        age: "Âge",
        studyLevel: "Niveau d'étude",

        chooseLevel: "Choisir votre niveau",
        other: "Autre",

        createPassword: "Créer un mot de passe",
        confirmPassword: "Confirmer votre mot de passe",
        confirmLabel: "Confirmer le mot de passe",

        alreadyAccount: "Vous avez déjà un compte ?",

        showPassword: "Afficher le mot de passe",
        hidePassword: "Masquer le mot de passe",

        emailPlaceholder: "exemple@uca.ac.ma",
        namePlaceholder: "Votre nom complet",
        agePlaceholder: "Votre âge",
        passwordPlaceholder: "Votre mot de passe",

        messages: {

            empty: "Veuillez remplir tous les champs.",

            invalidEmail:
                "Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma).",

            invalidAge:
                "Veuillez saisir un âge valide.",

            shortPassword:
                "Le mot de passe doit contenir au moins 6 caractères.",

            passwordMismatch:
                "Les deux mots de passe ne correspondent pas.",

            existingAccount:
                "Cette adresse e-mail possède déjà un compte.",

            accountError:
                "Impossible de créer le compte. Veuillez réessayer.",

            accountSuccess:
                "Votre compte a été créé avec succès. Connectez-vous maintenant.",

            loginEmpty:
                "Veuillez saisir votre adresse e-mail et votre mot de passe.",

            incorrectLogin:
                "Adresse e-mail ou mot de passe incorrect.",

            unavailable:
                "Système de connexion indisponible (base.js non chargé).",

            profileError:
                "Impossible d'enregistrer votre profil.",

            loginSuccess:
                "Connexion réussie ! Bienvenue sur Foundlt.",

            forgot:
                "Pour récupérer votre mot de passe, veuillez contacter l'administration.",

            google:
                "La connexion avec Google sera disponible prochainement."

        }

    },


    ar: {

        welcome: "مرحباً بكم في Foundlt!",
        description: "اعثروا على أغراضكم المفقودة بكل سهولة.",

        login: "تسجيل الدخول",
        register: "إنشاء حساب",

        loginTitle: "سعداء بعودتك!",
        loginDescription: "سجل الدخول إلى حسابك الجامعي.",

        email: "البريد الإلكتروني الجامعي",
        password: "كلمة المرور",

        remember: "تذكرني",
        forgot: "هل نسيت كلمة المرور؟",

        or: "أو",
        google: "المتابعة باستخدام Google",

        noAccount: "ليس لديك حساب؟",
        back: "رجوع",

        registerTitle: "مرحباً بكم في Foundlt!",
        registerDescription: "أنشئ حسابك الجامعي.",

        fullName: "الاسم الكامل",
        age: "العمر",
        studyLevel: "المستوى الدراسي",

        chooseLevel: "اختر مستواك الدراسي",
        other: "آخر",

        createPassword: "أنشئ كلمة المرور",
        confirmPassword: "أكد كلمة المرور",
        confirmLabel: "تأكيد كلمة المرور",

        alreadyAccount: "لديك حساب بالفعل؟",

        showPassword: "إظهار كلمة المرور",
        hidePassword: "إخفاء كلمة المرور",

        emailPlaceholder: "exemple@uca.ac.ma",
        namePlaceholder: "أدخل اسمك الكامل",
        agePlaceholder: "أدخل عمرك",
        passwordPlaceholder: "أدخل كلمة المرور",

        messages: {

            empty: "يرجى ملء جميع الخانات.",

            invalidEmail:
                "يرجى استعمال بريدك الإلكتروني الجامعي (@uca.ac.ma).",

            invalidAge:
                "يرجى إدخال عمر صحيح.",

            shortPassword:
                "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",

            passwordMismatch:
                "كلمتا المرور غير متطابقتين.",

            existingAccount:
                "هذا البريد الإلكتروني مسجل مسبقاً.",

            accountError:
                "تعذر إنشاء الحساب. يرجى المحاولة مرة أخرى.",

            accountSuccess:
                "تم إنشاء حسابك بنجاح. يمكنك تسجيل الدخول الآن.",

            loginEmpty:
                "يرجى إدخال بريدك الإلكتروني وكلمة المرور.",

            incorrectLogin:
                "البريد الإلكتروني أو كلمة المرور غير صحيحة.",

            unavailable:
                "نظام تسجيل الدخول غير متاح حالياً.",

            profileError:
                "تعذر حفظ ملفك الشخصي.",

            loginSuccess:
                "تم تسجيل الدخول بنجاح! مرحباً بك في Foundlt.",

            forgot:
                "لاستعادة كلمة المرور، يرجى التواصل مع الإدارة.",

            google:
                "سيكون تسجيل الدخول باستخدام Google متاحاً قريباً."

        }

    }

};


/* اللغة الحالية */

let currentAuthLang = document.documentElement.lang === "ar" ? "ar" : "fr";


/* تغيير النص مع الحفاظ على الأيقونات */

function setAuthText(element, text) {

    if (!element) return;

    const textNodes = [...element.childNodes].filter(
        node => node.nodeType === Node.TEXT_NODE
    );

    if (textNodes.length) {

        textNodes[0].textContent = text;

        textNodes.slice(1).forEach(node => node.remove());

    } else {

        element.appendChild(document.createTextNode(text));

    }

}


/* ---------- تطبيق الترجمة ---------- */

function translateAuthPage(lang) {

    if (!authTranslations[lang]) return;

    currentAuthLang = lang;

    const t = authTranslations[lang];


    /* Textes principaux */

    const translationsMap = {

        "h1": t.welcome,

        ".auth-description": t.description,

        "#loginSection h2": t.loginTitle,

        "#loginSection .auth-heading p": t.loginDescription,

        "#registerSection h2": t.registerTitle,

        "#registerSection .auth-heading p": t.registerDescription,

        "#goToLogin": t.login,

        "#goToRegister": t.register,

        "#showLogin": t.login,

        "#showRegister": t.register,

        "#googleLogin": t.google,

        "#googleRegister": t.google,

        "#backToWelcome": t.back,

        "#backToWelcomeRegister": t.back,

        "#forgotPassword": t.forgot,

        "#loginForm .submit-btn": t.login,

        "#registerForm .submit-btn": t.register

    };


    Object.entries(translationsMap).forEach(([selector, value]) => {

        const elements = document.querySelectorAll(selector);

        elements.forEach(element => setAuthText(element, value));

    });


    /* Labels */

    const labels = {

        "loginEmail": t.email,

        "loginPassword": t.password,

        "fullName": t.fullName,

        "age": t.age,

        "studyLevel": t.studyLevel,

        "registerEmail": t.email,

        "registerPassword": t.password,

        "confirmPassword": t.confirmLabel

    };


    Object.entries(labels).forEach(([id, value]) => {

        const element = document.querySelector(`label[for="${id}"]`);

        if (element) element.textContent = value;

    });


    /* Placeholders */

    const placeholders = {

        loginEmail: t.emailPlaceholder,

        registerEmail: t.emailPlaceholder,

        loginPassword: t.passwordPlaceholder,

        fullName: t.namePlaceholder,

        age: t.agePlaceholder,

        registerPassword: t.createPassword,

        confirmPassword: t.confirmPassword

    };


    Object.entries(placeholders).forEach(([id, value]) => {

        const element = $(id);

        if (element) element.placeholder = value;

    });


    /* Autres éléments */

    const remember = document.querySelector(".remember-label span");

    setAuthText(remember, t.remember);


    const divider = document.querySelector(".divider span");

    setAuthText(divider, t.or);


    /* Texte sous le formulaire de connexion */

    const switchText = document.querySelector("#loginSection .switch-text");

    if (switchText) {

        const textNode = [...switchText.childNodes].find(
            n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()
        );

        if (textNode) {
            textNode.textContent = "\n " + t.noAccount + " ";
        }

    }


    /* Texte sous le formulaire d'inscription */

    const registerSwitch = document.querySelector("#registerSection .switch-text");

    if (registerSwitch) {

        const textNode = [...registerSwitch.childNodes].find(
            n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()
        );

        if (textNode) {
            textNode.textContent = "\n " + t.alreadyAccount + " ";
        }

    }


    /* Niveau d'étude */

    const levelOption = document.querySelector("#studyLevel option[value='']");

    if (levelOption) {
        levelOption.textContent = t.chooseLevel;
    }


    const otherOption = document.querySelector("#studyLevel option[value='Autre']");

    if (otherOption) {
        otherOption.textContent = t.other;
    }


    /* Boutons afficher / masquer mot de passe */

    document.querySelectorAll(".toggle-password").forEach(btn => {

        const input = $(btn.dataset.target);

        if (!input) return;

        btn.setAttribute(
            "aria-label",
            input.type === "password" ? t.showPassword : t.hidePassword
        );

    });


    /* Navbar */

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        const navTranslations = {

            "nav-home": {
                fr: "Accueil",
                ar: "الرئيسية"
            },

            "nav-lost": {
                fr: "Objets perdus",
                ar: "الأغراض المفقودة"
            },

            "nav-found": {
                fr: "Objets trouvés",
                ar: "الأغراض الموجودة"
            },

            "nav-publish": {
                fr: "Déclarer",
                ar: "الإعلان"
            }

        };


        if (navTranslations[key]) {

            setAuthText(element, navTranslations[key][lang]);

        }

    });

}


/* ---------- Traduction des messages dynamiques ---------- */

const originalShowMessage = showMessage;

showMessage = function(text, type = "success") {

    const t = authTranslations[currentAuthLang];

    const messageMap = {

        "Veuillez remplir tous les champs.": "empty",

        "Veuillez utiliser votre adresse e-mail universitaire (@uca.ac.ma).": "invalidEmail",

        "Veuillez saisir un âge valide.": "invalidAge",

        "Le mot de passe doit contenir au moins 6 caractères.": "shortPassword",

        "Les deux mots de passe ne correspondent pas.": "passwordMismatch",

        "Cette adresse e-mail possède déjà un compte.": "existingAccount",

        "Impossible de créer le compte. Veuillez réessayer.": "accountError",

        "Votre compte a été créé avec succès. Connectez-vous maintenant.": "accountSuccess",

        "Veuillez saisir votre adresse e-mail et votre mot de passe.": "loginEmpty",

        "Adresse e-mail ou mot de passe incorrect.": "incorrectLogin",

        "Système de connexion indisponible (base.js non chargé).": "unavailable",

        "Impossible d'enregistrer votre profil.": "profileError",

        "تم تسجيل الدخول بنجاح! مرحباً بك في Foundlets.": "loginSuccess",

        "Pour récupérer votre mot de passe, veuillez contacter l'administration.": "forgot",

        "La connexion avec Google sera disponible prochainement.": "google",

        "Compte créé. Connectez-vous maintenant.": "accountSuccess"

    };


    const key = messageMap[text];

    originalShowMessage(key ? t.messages[key] : text, type);

};


/* ---------- استقبال تغيير اللغة من base.js ---------- */

document.addEventListener("base:lang", function(e) {

    translateAuthPage(e.detail);

});


/* ---------- تطبيق اللغة المختارة عند فتح الصفحة ---------- */

translateAuthPage(currentAuthLang);