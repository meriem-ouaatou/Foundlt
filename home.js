
document.addEventListener('DOMContentLoaded', () => {

  // =========================
  // STATE : LOST ITEMS ONLY
  // =========================

  let ITEMS_DATA = [
    {
      id: 1,
      type: 'lost',
      title: 'iPhone 13 Pro - Bleu Alpin',
      category: 'electronics',
      location: 'Bibliothèque universitaire',
      date: '2026-10-12',
      image: 'https://images.unsplash.com/photo-1633113088484-91b60173693e?auto=format&fit=crop&q=80&w=800',
      description: 'Perdu près de la bibliothèque.',
      status: 'active',
      owner: 'lina'
    }
  ];

  let NOTIFICATIONS = [
    {
      id: 101,
      text: 'Bienvenue sur FoundIt.',
      read: false,
      time: 'Il y a 1j'
    }
  ];

  let wizardState = {
    step: 1,
    data: {
      category: '',
      title: '',
      location: '',
      date: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=800'
    }
  };


  // =========================
  // UI ELEMENTS
  // =========================

  const viewFeed = document.getElementById('view-feed');
  const viewDashboard = document.getElementById('view-dashboard');

  const navLinks = document.querySelectorAll(
    '.nav-link, .mobile-nav-link'
  );

  const mobileBurger = document.getElementById('mobile-burger');
  const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
  const closeMobileMenu = document.getElementById('close-mobile-menu');

  const profileTrigger = document.getElementById('profile-trigger');
  const profileMenu = document.getElementById('profile-menu');

  const notifTrigger = document.getElementById('notif-trigger');
  const notifPopover = document.getElementById('notif-popover');
  const notifList = document.getElementById('notif-list');
  const notifBadge = document.getElementById('notif-badge');
  const markAllReadBtn = document.getElementById('mark-all-read');

  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');

  const declarationModal = document.getElementById('declaration-modal');


  // =========================
  // NAVIGATION
  // =========================

  const closeMenus = () => {
    profileMenu.style.display = 'none';
    notifPopover.classList.add('hidden');
    mobileMenuOverlay.classList.add('hidden');
    document.body.classList.remove('mobile-nav-active');
  };

  const switchView = (view) => {

    closeMenus();

    if (view === 'home') {

      viewFeed.classList.remove('hidden');
      viewDashboard.classList.add('hidden');

    }

    else if (view === 'lost') {

      viewFeed.classList.remove('hidden');
      viewDashboard.classList.add('hidden');

      openLostForm();

    }

    else if (view === 'dashboard') {

      viewFeed.classList.add('hidden');
      viewDashboard.classList.remove('hidden');

      renderDashboard();

    }

    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.dataset.view === view
      );
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };


  navLinks.forEach(link => {

    link.onclick = (e) => {

      e.preventDefault();

      switchView(link.dataset.view);

    };

  });


  // LOGO

  document.getElementById('logo-home').onclick = () => {
    switchView('home');
  };


  // MOBILE MENU

  mobileBurger.onclick = () => {

    mobileMenuOverlay.classList.remove('hidden');

    document.body.classList.add('mobile-nav-active');

  };

  closeMobileMenu.onclick = closeMenus;


  // =========================
  // SEARCH : LOST ITEMS ONLY
  // =========================

  const handleSearch = () => {

    const query = searchInput.value.trim().toLowerCase();

    if (!query) return;

    const matches = ITEMS_DATA.filter(item =>

      item.title.toLowerCase().includes(query) ||

      item.location.toLowerCase().includes(query) ||

      item.description.toLowerCase().includes(query)

    );

    if (matches.length > 0) {

      switchView('dashboard');

      renderDashboard(matches);

    }

    else {

      alert(
        `Aucun objet perdu trouvé pour "${query}".`
      );

    }

  };

  searchBtn.onclick = handleSearch;

  searchInput.onkeydown = (e) => {

    if (e.key === 'Enter') {
      handleSearch();
    }

  };


  // =========================
  // MES ANNONCES
  // =========================

  const renderDashboard = (filteredData = null) => {

    const dashboardGrid = document.getElementById('dashboard-grid');

    const emptyState = document.getElementById('dashboard-empty');

    // Only lost announcements belonging to the user

    const userItems = filteredData ||
      ITEMS_DATA.filter(item =>
        item.owner === 'lina' && item.type === 'lost'
      );

    // STATISTICS

    const active = userItems.filter(
      item => item.status === 'active'
    ).length;

    const resolved = userItems.filter(
      item => item.status === 'resolved'
    ).length;

    document.getElementById('count-active').textContent = active;

    document.getElementById('count-resolved').textContent = resolved;

    const total = active + resolved;

    const rate = total > 0
      ? Math.round((resolved / total) * 100)
      : 0;

    document.getElementById('success-rate').textContent =
      `${rate}%`;


    // DISPLAY ANNOUNCEMENTS

    dashboardGrid.innerHTML = '';

    if (userItems.length === 0) {

      emptyState.classList.remove('hidden');

    }

    else {

      emptyState.classList.add('hidden');

      userItems.forEach(item => {

        const card = document.createElement('div');

        card.className =
          'item-card bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow';

        card.innerHTML = `

          <img
            src="${item.image}"
            class="item-image"
            alt="${item.title}"
          >

          <div class="item-info p-6">

            <div class="flex justify-between items-start mb-2">

              <h4 class="font-bold text-lg">
                ${item.title}
              </h4>

              <span class="text-[10px] font-black uppercase px-2 py-1 rounded-md bg-orange-100 text-orange-600">
                Perdu
              </span>

            </div>

            <p class="text-sm text-gray-500 flex items-center gap-1">

              <svg width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2">

                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>

              </svg>

              ${item.location}

            </p>

            <p class="text-xs text-gray-400 mt-2">
              Date : ${item.date}
            </p>

          </div>

          <div class="p-6 pt-0 flex gap-3">

            ${
              item.status === 'active'

              ? `
                <button
                  class="btn-action btn-resolve"
                  data-action="resolve"
                  data-id="${item.id}"
                >
                  Retrouvé
                </button>
              `

              : `
                <span class="flex-1 py-2 text-center text-green-600 font-bold bg-green-50 rounded-xl text-sm">
                  ✓ Résolu
                </span>
              `
            }

            <button
              class="px-4 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
              data-action="delete"
              data-id="${item.id}"
              aria-label="Supprimer l'annonce"
            >

              <svg width="18" height="18" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2">

                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>

              </svg>

            </button>

          </div>

        `;

        dashboardGrid.appendChild(card);

      });

    }

  };


  // DASHBOARD BUTTONS

  document.getElementById('dashboard-grid').onclick = (e) => {

    const button = e.target.closest('button[data-action]');

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === 'resolve') {

      resolveItem(id);

    }

    else if (button.dataset.action === 'delete') {

      deleteItem(id);

    }

  };


  // MARK AS RESOLVED

  const resolveItem = (id) => {

    const item = ITEMS_DATA.find(item => item.id === id);

    if (item) {

      item.status = 'resolved';

      renderDashboard();

    }

  };


  // DELETE ANNOUNCEMENT

  const deleteItem = (id) => {

    if (confirm('Supprimer définitivement cette annonce ?')) {

      ITEMS_DATA = ITEMS_DATA.filter(
        item => item.id !== id
      );

      renderDashboard();

    }

  };


  // =========================
  // LOST DECLARATION FORM
  // =========================

  const wizSteps = document.querySelectorAll('.step-content');

  const stepDots = document.querySelectorAll('.step-dot');

  const nextBtn = document.getElementById('next-step-btn');

  const prevBtn = document.getElementById('prev-step-btn');

  const catSelects = document.querySelectorAll('.cat-select');


  // OPEN LOST FORM

  const openLostForm = () => {

    resetWizard();

    declarationModal.classList.remove('hidden');

  };


  // UPDATE FORM STEPS

  const updateWizard = () => {

    wizSteps.forEach((step, index) => {

      step.classList.toggle(
        'active',
        index + 1 === wizardState.step
      );

    });

    stepDots.forEach((dot, index) => {

      dot.classList.toggle(
        'active',
        index + 1 === wizardState.step
      );

    });

    if (wizardState.step === 4) {

      document.getElementById('wizard-nav').classList.add('hidden');

    }

    else {

      document.getElementById('wizard-nav').classList.remove('hidden');

      prevBtn.style.visibility =
        wizardState.step === 1 ? 'hidden' : 'visible';

      nextBtn.textContent =
        wizardState.step === 3 ? 'Publier' : 'Continuer';

    }

  };


  // RESET FORM

  const resetWizard = () => {

    wizardState = {

      step: 1,

      data: {
        category: '',
        title: '',
        location: '',
        date: '',
        description: '',
        image: 'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=800'
      }

    };

    catSelects.forEach(category => {
      category.classList.remove('selected');
    });

    document.getElementById('wiz-title').value = '';

    document.getElementById('wiz-location').value = '';

    document.getElementById('wiz-date').value = '';

    document.getElementById('wiz-desc').value = '';

    updateWizard();

  };


  // LOST BUTTON ONLY

  document.getElementById('btn-lost').onclick = openLostForm;


  // FOUND BUTTON HAS NO ACTION
  // No event listener is attached to btn-found.


  // CLOSE FORM

  document.getElementById('wizard-close').onclick = () => {

    declarationModal.classList.add('hidden');

  };


  // SELECT CATEGORY

  catSelects.forEach(category => {

    category.onclick = () => {

      catSelects.forEach(item => {
        item.classList.remove('selected');
      });

      category.classList.add('selected');

      wizardState.data.category = category.dataset.val;

    };

  });


  // NEXT STEP / PUBLISH

  nextBtn.onclick = () => {

    const title = document.getElementById('wiz-title').value.trim();

    if (wizardState.step === 1 && !title) {

      alert("Veuillez donner un nom à l'objet.");

      return;

    }

    if (wizardState.step === 1 && !wizardState.data.category) {

      alert("Veuillez choisir une catégorie.");

      return;

    }


    if (wizardState.step < 3) {

      wizardState.step++;

      updateWizard();

    }

    else {

      // CREATE A LOST ANNOUNCEMENT ONLY

      const newItem = {

        id: Date.now(),

        type: 'lost',

        title: title,

        location:
          document.getElementById('wiz-location').value.trim() ||
          'Lieu inconnu',

        date:
          document.getElementById('wiz-date').value ||
          'Date inconnue',

        category: wizardState.data.category,

        description:
          document.getElementById('wiz-desc').value.trim(),

        image: wizardState.data.image,

        status: 'active',

        owner: 'lina'

      };


      ITEMS_DATA.unshift(newItem);

      wizardState.step = 4;

      updateWizard();

    }

  };


  // PREVIOUS STEP

  prevBtn.onclick = () => {

    if (wizardState.step > 1) {

      wizardState.step--;

      updateWizard();

    }

  };


  // FINISH AND VIEW ANNOUNCEMENTS

  document.getElementById('finish-wizard').onclick = () => {

    declarationModal.classList.add('hidden');

    switchView('dashboard');

  };


  // CREATE FIRST ANNOUNCEMENT

  document.getElementById('create-first-announcement').onclick = () => {

    switchView('home');

    openLostForm();

  };


  // BACK TO HOME

  document.getElementById('back-to-feed').onclick = () => {

    switchView('home');

  };


  // =========================
  // PROFILE & NOTIFICATIONS
  // =========================

  const toggleMenu = (menu, e) => {

    e.stopPropagation();

    const isProfile = menu === profileMenu;

    const isHidden = isProfile
      ? menu.style.display === 'none'
      : menu.classList.contains('hidden');

    profileMenu.style.display = 'none';

    notifPopover.classList.add('hidden');

    if (isProfile) {

      menu.style.display = isHidden ? 'flex' : 'none';

    }

    else {

      menu.classList.toggle('hidden');

    }

  };


  profileTrigger.onclick = (e) => {

    toggleMenu(profileMenu, e);

  };


  notifTrigger.onclick = (e) => {

    toggleMenu(notifPopover, e);

  };


  document.addEventListener('click', () => {

    profileMenu.style.display = 'none';

    notifPopover.classList.add('hidden');

  });


  // PREVENT MENU CLICKS FROM CLOSING ITSELF

  profileMenu.onclick = (e) => e.stopPropagation();

  notifPopover.onclick = (e) => e.stopPropagation();


  // MES ANNONCES

  document.getElementById('goto-dashboard').onclick = () => {

    switchView('dashboard');

  };


  // LOGOUT DEMO

  document.getElementById('logout-btn').onclick = () => {

    alert('Fonctionnalité de déconnexion à connecter.');

  };


  // =========================
  // NOTIFICATIONS
  // =========================

  const renderNotifs = () => {

    notifList.innerHTML = '';

    const unread = NOTIFICATIONS.filter(
      notification => !notification.read
    ).length;

    notifBadge.classList.toggle('hidden', unread === 0);

    notifBadge.textContent = unread;

    NOTIFICATIONS.forEach(notification => {

      const element = document.createElement('div');

      element.className =
        `p-4 border-b hover:bg-gray-50 transition-colors cursor-pointer ${
          notification.read ? 'opacity-50' : 'bg-orange-50/50'
        }`;

      element.innerHTML = `

        <p class="text-sm font-semibold">
          ${notification.text}
        </p>

        <span class="text-[10px] text-gray-400 uppercase font-bold">
          ${notification.time}
        </span>

      `;

      element.onclick = () => {

        notification.read = true;

        renderNotifs();

      };

      notifList.appendChild(element);

    });

  };


  // MARK ALL NOTIFICATIONS AS READ

  markAllReadBtn.onclick = () => {

    NOTIFICATIONS.forEach(notification => {

      notification.read = true;

    });

    renderNotifs();

  };


  // INITIALIZATION

  renderNotifs();

});
