// ==========================================
// ANIMATION DES CARTES DE L'EQUIPE
// ==========================================

const teamCards = document.querySelectorAll(".team-card");

teamCards.forEach(card => {

    card.addEventListener("click", function(e) {

        // Ne pas déclencher l'animation lorsqu'on clique sur un lien
        if (e.target.closest("a")) {
            return;
        }

        teamCards.forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.classList.remove("selected");
            }
        });

        card.classList.toggle("selected");

    });

});


// ==========================================
// FOUN DLT - PAGE A PROPOS
// Traduction Français / Arabe
// Compatible avec base.js
// ==========================================

const aproposTranslations = {

    // ======================================
    // FRANCAIS
    // ======================================

    fr: {

        // HERO
        heroBadge: "🔎 Découvrez notre univers",

        heroTitle: 'Derrière chaque objet perdu,<br><span>il y a une histoire.</span>',

        heroDescription: "Foundlt est né d'une idée simple : transformer la solidarité étudiante en une solution pratique, accessible et humaine.",


        // NOTRE HISTOIRE
        storyLabel: "COMMENT TOUT A COMMENCÉ ?",

        storyTitle: "Notre petite histoire 📖",

        storyHeading: "Une idée née d'un problème quotidien",

        storyParagraphs: [
            "Tout a commencé par une situation que beaucoup d'étudiants connaissent bien...",

            "Chaque jour, dans les groupes WhatsApp universitaires, des centaines de messages étaient publiés pour signaler des objets perdus ou retrouvés : téléphones, clés, cartes universitaires, sacs, documents et bien d'autres.",

            "Mais avec le nombre croissant de messages, les annonces se mélangeaient rapidement aux autres discussions. Certaines informations disparaissaient parmi des dizaines de nouveaux messages et les étudiants avaient parfois du mal à retrouver leurs affaires."
        ],

        storyQuestion: 'Nous nous sommes alors posé une question : <strong>Pourquoi ne pas réunir toutes ces annonces dans un seul espace organisé et dédié aux étudiants ?</strong>',

        storyEnding: 'C\'est ainsi qu\'est née l\'idée de <strong>Foundlt</strong> ! Un projet imaginé par trois étudiantes de la Faculté des Sciences Semlalia, avec une ambition commune : faciliter la recherche des objets perdus et encourager l\'entraide au sein de notre communauté universitaire.',

        storyQuote: "« Un petit geste de solidarité peut faire une grande différence. »",


        // OBJECTIFS
        missionLabel: "CE QUI NOUS MOTIVE",

        missionTitle: "Nos objectifs 🎯",

        missionSubtitle: "Bien plus qu'un simple site, une initiative pour les étudiants.",

        missionCards: [
            {
                title: "Solidarité",
                description: "Encourager les étudiants à s'entraider et à rendre les objets retrouvés à leurs propriétaires."
            },
            {
                title: "Communauté étudiante",
                description: "Créer un espace commun où les étudiants peuvent partager leurs annonces et communiquer facilement."
            },
            {
                title: "Recherche facilitée",
                description: "Regrouper les annonces dans un espace organisé pour retrouver plus facilement les objets perdus."
            },
            {
                title: "Entraide durable",
                description: "Développer une culture de responsabilité, de confiance et de partage dans notre faculté."
            }
        ],


        // EQUIPE
        teamLabel: "LES VISAGES DERRIÈRE FOUN DLT",

        teamTitle: "Les trois créatrices de Foundlt 👩‍💻",

        teamSubtitle: "Trois étudiantes, trois contributions et une seule ambition : rendre notre communauté universitaire plus solidaire.",

        cofounder: "Co-fondatrice",

        academicTitle: "Parcours académique",

        bac: "🎓 <strong>Baccalauréat :</strong> Sciences Mathématiques (2025)",

        bacAssia: "🎓 <strong>Baccalauréat :</strong> Sciences Physiques (2025)",

        formation: "📚 <strong>Formation actuelle :</strong> 2ème année – Filière SINF",

        achievements: "Ses réalisations",

        teamDescriptions: [
            "Responsable de plusieurs espaces de communication et de gestion des objets retrouvés.",

            "Responsable de l'accueil, de l'accompagnement et de la gestion des annonces d'objets perdus.",

            "Responsable de l'espace de connexion, de présentation et de déclaration des objets."
        ],

        teamPages: [
            ["Contact", "Objets trouvés", "Profil"],

            ["Accueil", "Comment ça marche", "Objets perdus"],

            ["Connexion", "À propos", "Déclaration"]
        ],

        teamNote: "♡ Trois étudiantes, une seule équipe et un projet commun !",


        // FAQ
        faqLabel: "VOUS AVEZ DES QUESTIONS ?",

        faqTitle: "Questions fréquentes ❓",

        faqSubtitle: "Voici quelques réponses pour mieux comprendre le fonctionnement de Foundlt.",

        faqQuestions: [
            "1. Qu'est-ce que Foundlt ?",

            "2. À qui s'adresse cette plateforme ?",

            "3. Comment signaler un objet perdu ?",

            "4. Comment déclarer un objet trouvé ?",

            "5. Quels types d'objets peut-on déclarer ?",

            "6. Est-il nécessaire d'avoir un compte ?",

            "7. Puis-je ajouter une photo de l'objet ?",

            "8. Comment contacter une personne qui a retrouvé mon objet ?",

            "9. Foundlt est-il gratuit ?",

            "10. Comment puis-je contribuer à Foundlt ?"
        ],

        faqAnswers: [
            "Foundlt est une plateforme universitaire qui permet aux étudiants de signaler des objets perdus ou retrouvés et de faciliter leur mise en relation avec leurs propriétaires.",

            "Foundlt s'adresse principalement aux étudiants de la Faculté des Sciences Semlalia de Marrakech.",

            "Rendez-vous dans la rubrique Déclarer un objet, choisissez l'option objet perdu et remplissez les informations demandées.",

            "Accédez au formulaire de déclaration, sélectionnez objet trouvé et ajoutez une description ainsi que le lieu où vous avez trouvé l'objet.",

            "Vous pouvez déclarer différents objets : téléphones, clés, sacs, cartes universitaires, livres, documents et fournitures scolaires.",

            "La création d'un compte universitaire permet d'accéder aux fonctionnalités réservées aux utilisateurs et de faciliter les échanges.",

            "Oui, ajouter une photo permet de mieux identifier l'objet et facilite sa reconnaissance.",

            "Consultez les informations disponibles dans l'annonce et utilisez les moyens de contact proposés par la plateforme.",

            "Oui, l'objectif de Foundlt est de proposer un espace d'entraide accessible aux étudiants.",

            "Vous pouvez contribuer en publiant vos annonces, en partageant la plateforme avec vos camarades et surtout en aidant les autres étudiants."
        ],


        // MESSAGE FINAL
        finalTitle: "Ensemble, retrouvons ce qui compte !",

        finalDescription: "Un objet retrouvé, un sourire retrouvé. Rejoignez notre communauté et participez à cette belle initiative.",

        finalButton: "Déclarer un objet →"

    },


    // ======================================
    // ARABE
    // ======================================

    ar: {

        // HERO
        heroBadge: "🔎 اكتشفوا عالمنا",

        heroTitle: 'وراء كل غرض مفقود،<br><span>هناك حكاية.</span>',

        heroDescription: "وُلد مشروع Foundlt من فكرة بسيطة: تحويل روح التضامن الطلابي إلى حل عملي ومتاح وإنساني.",


        // NOTRE HISTOIRE
        storyLabel: "كيف بدأت الحكاية؟",

        storyTitle: "حكايتنا الصغيرة 📖",

        storyHeading: "فكرة وُلدت من مشكلة يومية",

        storyParagraphs: [
            "بدأت الحكاية من موقف يعرفه جيداً العديد من الطلبة...",

            "ففي كل يوم، كانت تُنشر مئات الرسائل في مجموعات واتساب الجامعية للإبلاغ عن أغراض مفقودة أو تم العثور عليها، مثل الهواتف والمفاتيح والبطاقات الجامعية والحقائب والوثائق وغيرها.",

            "لكن مع تزايد عدد الرسائل، أصبحت الإعلانات تختلط بسرعة بباقي المحادثات. واختفت بعض المعلومات وسط عشرات الرسائل الجديدة، مما جعل العثور على الأغراض أمراً صعباً في بعض الأحيان."
        ],

        storyQuestion: 'وهنا طرحنا على أنفسنا سؤالاً: <strong>لماذا لا نجمع كل هذه الإعلانات في فضاء واحد منظم ومخصص للطلبة؟</strong>',

        storyEnding: 'وهكذا وُلدت فكرة <strong>Foundlt</strong>! مشروع أطلقته ثلاث طالبات من كلية العلوم السملالية، تجمعهن غاية واحدة: تسهيل البحث عن الأغراض المفقودة وتشجيع روح التعاون والتضامن داخل مجتمعنا الجامعي.',

        storyQuote: "«قد تصنع مبادرة صغيرة من التضامن فرقاً كبيراً.»",


        // OBJECTIFS
        missionLabel: "ما الذي يحفزنا؟",

        missionTitle: "أهدافنا 🎯",

        missionSubtitle: "ليس مجرد موقع إلكتروني، بل مبادرة من أجل الطلبة.",

        missionCards: [
            {
                title: "التضامن",
                description: "تشجيع الطلبة على مساعدة بعضهم البعض وإعادة الأغراض التي تم العثور عليها إلى أصحابها."
            },
            {
                title: "المجتمع الطلابي",
                description: "إنشاء فضاء مشترك يتيح للطلبة نشر إعلاناتهم والتواصل بسهولة."
            },
            {
                title: "تسهيل البحث",
                description: "جمع الإعلانات في فضاء منظم لتسهيل العثور على الأغراض المفقودة."
            },
            {
                title: "تعاون مستمر",
                description: "ترسيخ ثقافة المسؤولية والثقة والتشارك داخل كليتنا."
            }
        ],


        // EQUIPE
        teamLabel: "الوجوه التي تقف وراء Foundlt",

        teamTitle: "الطالبات الثلاث المؤسِّسات لـ Foundlt 👩‍💻",

        teamSubtitle: "ثلاث طالبات، ثلاث مساهمات وطموح واحد: جعل مجتمعنا الجامعي أكثر تضامناً.",

        cofounder: "شريكة في التأسيس",

        academicTitle: "المسار الدراسي",

        bac: "🎓 <strong>شهادة البكالوريا:</strong> العلوم الرياضية (2025)",

        bacAssia: "🎓 <strong>شهادة البكالوريا:</strong> العلوم الفيزيائية (2025)",

        formation: "📚 <strong>التكوين الحالي:</strong> السنة الثانية – شعبة SINF",

        achievements: "إنجازاتها",

        teamDescriptions: [
            "مسؤولة عن عدد من فضاءات التواصل وتدبير إعلانات الأغراض التي تم العثور عليها.",

            "مسؤولة عن الاستقبال والمواكبة وتدبير إعلانات الأغراض المفقودة.",

            "مسؤولة عن فضاء تسجيل الدخول والتعريف بالمشروع والتصريح بالأغراض."
        ],

        teamPages: [
            ["التواصل", "الأغراض التي تم العثور عليها", "الملف الشخصي"],

            ["الرئيسية", "كيف يعمل الموقع؟", "الأغراض المفقودة"],

            ["تسجيل الدخول", "حول المشروع", "التصريح بغرض"]
        ],

        teamNote: "♡ ثلاث طالبات، فريق واحد ومشروع مشترك!",


        // FAQ
        faqLabel: "هل لديكم أسئلة؟",

        faqTitle: "الأسئلة الشائعة ❓",

        faqSubtitle: "إليكم بعض الأجوبة لفهم طريقة عمل منصة Foundlt بشكل أفضل.",

        faqQuestions: [
            "1. ما هي منصة Foundlt؟",

            "2. من يمكنه الاستفادة من هذه المنصة؟",

            "3. كيف يمكنني الإبلاغ عن غرض مفقود؟",

            "4. كيف يمكنني التصريح بغرض تم العثور عليه؟",

            "5. ما أنواع الأغراض التي يمكن التصريح بها؟",

            "6. هل إنشاء حساب أمر ضروري؟",

            "7. هل يمكنني إضافة صورة للغرض؟",

            "8. كيف أتواصل مع شخص عثر على غرضي؟",

            "9. هل استعمال Foundlt مجاني؟",

            "10. كيف يمكنني المساهمة في مشروع Foundlt؟"
        ],

        faqAnswers: [
            "Foundlt منصة جامعية تتيح للطلبة الإبلاغ عن الأغراض المفقودة أو التي تم العثور عليها، وتسهل التواصل بينهم وبين أصحاب تلك الأغراض.",

            "تستهدف منصة Foundlt بشكل أساسي طلبة كلية العلوم السملالية بمراكش.",

            "توجه إلى قسم التصريح بغرض، واختر خيار غرض مفقود، ثم املأ المعلومات المطلوبة.",

            "انتقل إلى استمارة التصريح، واختر غرض تم العثور عليه، ثم أضف وصفاً للغرض والمكان الذي عثرت عليه فيه.",

            "يمكنك التصريح بمختلف أنواع الأغراض، مثل الهواتف والمفاتيح والحقائب والبطاقات الجامعية والكتب والوثائق والأدوات الدراسية.",

            "يتيح إنشاء حساب جامعي الاستفادة من الخدمات المخصصة للمستخدمين ويسهل عملية التواصل.",

            "نعم، تساعد إضافة صورة على التعرف على الغرض وتسهيل تحديد هويته.",

            "اطلع على المعلومات المتوفرة في الإعلان، واستعمل وسائل التواصل التي توفرها المنصة.",

            "نعم، تهدف Foundlt إلى توفير فضاء للتعاون والمساعدة يكون متاحاً للطلبة.",

            "يمكنك المساهمة من خلال نشر إعلاناتك ومشاركة المنصة مع زملائك، والأهم من ذلك مساعدة الطلبة الآخرين."
        ],


        // MESSAGE FINAL
        finalTitle: "معاً، لنستعد ما له قيمة!",

        finalDescription: "غرض يعود إلى صاحبه، وابتسامة تعود إلى وجهه. انضموا إلى مجتمعنا وشاركوا في هذه المبادرة الجميلة.",

        finalButton: "التصريح بغرض ←"

    }

};


// ==========================================
// FONCTION DE TRADUCTION
// ==========================================

function translateApropos(lang) {

    const t = aproposTranslations[lang];

    if (!t) return;

    const isArabic = lang === "ar";


    // HERO
    document.querySelector(".about-badge").textContent = t.heroBadge;

    document.querySelector(".about-hero h1").innerHTML = t.heroTitle;

    document.querySelector(".about-hero > p").textContent = t.heroDescription;


    // NOTRE HISTOIRE
    document.querySelector(".our-story .section-heading span").textContent = t.storyLabel;

    document.querySelector(".our-story .section-heading h2").textContent = t.storyTitle;

    document.querySelector(".story-content h3").textContent = t.storyHeading;

    const storyParagraphs = document.querySelectorAll(".story-content > p");

    storyParagraphs[0].textContent = t.storyParagraphs[0];

    storyParagraphs[1].textContent = t.storyParagraphs[1];

    storyParagraphs[2].textContent = t.storyParagraphs[2];

    storyParagraphs[3].innerHTML = t.storyQuestion;

    storyParagraphs[4].innerHTML = t.storyEnding;

    document.querySelector(".story-quote").textContent = t.storyQuote;


    // OBJECTIFS
    document.querySelector(".our-mission .section-heading span").textContent = t.missionLabel;

    document.querySelector(".our-mission .section-heading h2").textContent = t.missionTitle;

    document.querySelector(".our-mission .section-heading p").textContent = t.missionSubtitle;

    document.querySelectorAll(".mission-card").forEach((card, index) => {

        card.querySelector("h3").textContent = t.missionCards[index].title;

        card.querySelector("p").textContent = t.missionCards[index].description;

    });


    // EQUIPE
    document.querySelector(".our-team .section-heading span").textContent = t.teamLabel;

    document.querySelector(".our-team .section-heading h2").textContent = t.teamTitle;

    document.querySelector(".our-team .section-heading p").textContent = t.teamSubtitle;


    document.querySelectorAll(".team-card").forEach((card, index) => {

        card.querySelector(".team-role").textContent = t.cofounder;

        card.querySelector(".team-education h4").textContent = t.academicTitle;

        const educationParagraphs = card.querySelectorAll(".team-education p");

        // Baccalauréat : Assia a les Sciences Physiques
        educationParagraphs[0].innerHTML =
            index === 2 ? t.bacAssia : t.bac;

        // Formation actuelle
        educationParagraphs[1].innerHTML = t.formation;

        // Description
        card.querySelector(".team-description").textContent =
            t.teamDescriptions[index];

        // Réalisations
        card.querySelector(".team-divider + h4").textContent =
            t.achievements;

        // Liens des pages
        card.querySelectorAll(".team-pages a").forEach((link, linkIndex) => {

            const icon = link.querySelector("span");

            link.innerHTML = "";

            if (icon) {
                link.appendChild(icon);
            }

            link.appendChild(
                document.createTextNode(" " + t.teamPages[index][linkIndex])
            );

        });

    });

    document.querySelector(".team-note").textContent = t.teamNote;


    // FAQ
    document.querySelector(".about-faq .section-heading span").textContent = t.faqLabel;

    document.querySelector(".about-faq .section-heading h2").textContent = t.faqTitle;

    document.querySelector(".about-faq .section-heading p").textContent = t.faqSubtitle;

    document.querySelectorAll(".faq-item").forEach((item, index) => {

        item.querySelector("summary").textContent = t.faqQuestions[index];

        item.querySelector("p").textContent = t.faqAnswers[index];

    });


    // MESSAGE FINAL
    document.querySelector(".about-final h2").textContent = t.finalTitle;

    document.querySelector(".about-final > p").textContent = t.finalDescription;

    document.querySelector(".about-final-btn").textContent = t.finalButton;


    // DIRECTION DU CONTENU
    document.querySelector(".about-main").dir = isArabic ? "rtl" : "ltr";

}


// ==========================================
// SYNCHRONISATION AVEC BASE.JS
// ==========================================

function getAproposLanguage() {

    const savedLanguage = localStorage.getItem("fl-lang");

    if (savedLanguage === "ar" || savedLanguage === "fr") {
        return savedLanguage;
    }

    return document.documentElement.lang === "ar" ? "ar" : "fr";

}


// Initialisation de la langue
translateApropos(getAproposLanguage());


// Écouter les changements de langue
window.addEventListener("base:lang", function(event) {

    translateApropos(event.detail);

});

document.addEventListener("base:lang", function(event) {

    translateApropos(event.detail);

});