document.addEventListener('DOMContentLoaded', function () {
  /* ==== THEME TOGGLE ==== */
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  function applyTheme(isDark) {
    if (isDark) {
      body.classList.add('dark-mode');
      themeToggle.textContent = '☀️'; 
    } else {
      body.classList.remove('dark-mode');
      themeToggle.textContent = '🌙'; 
    }
  }


  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia &&
                      window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    applyTheme(true);
  } else {
    applyTheme(false);
  }

  themeToggle.addEventListener('click', function () {
    const nowDark = !body.classList.contains('dark-mode');
    applyTheme(nowDark);
    localStorage.setItem('theme', nowDark ? 'dark' : 'light');
  });

  /* ==== EDITABLE ABOUT SECTION==== */
  const aboutContainer = document.querySelector('.about-desc');
  if (aboutContainer) {
    const h1 = aboutContainer.querySelector('h1');
    if (h1) {
      const editBtn = document.createElement('button');
      editBtn.id = 'edit-about';
      editBtn.className = 'edit-btn';
      editBtn.textContent = 'Edit About';
      h1.appendChild(editBtn);

      const editableEl = aboutContainer.querySelector('p');
      const savedAbout = localStorage.getItem('aboutContent');
      if (savedAbout && editableEl) editableEl.innerHTML = savedAbout;

      editBtn.addEventListener('click', function () {
        if (!editableEl) return;
        const isEditing = editableEl.isContentEditable;
        if (!isEditing) {
          editableEl.contentEditable = "true";
          editableEl.classList.add('editable');
          editableEl.focus();
          editBtn.textContent = 'Save About';
        } else {
          editableEl.contentEditable = "false";
          editableEl.classList.remove('editable');
          editBtn.textContent = 'Edit About';
          localStorage.setItem('aboutContent', editableEl.innerHTML);
        }
      });
    }
  }

  /* ==== EDITABLE HOME DESCRIPTION ===== */

  const homeContainer = document.querySelector('.home-text');
  if (homeContainer) {
    const h1 = homeContainer.querySelector('h1'); // attach button near title
    if (h1) {
      const editBtn = document.createElement('button');
      editBtn.id = 'edit-home';
      editBtn.className = 'edit-btn';
      editBtn.textContent = 'Edit Home';
      h1.appendChild(editBtn);

      const editableEl = homeContainer.querySelector('p'); // the description
      const savedHome = localStorage.getItem('homeContent');
      if (savedHome && editableEl) editableEl.innerHTML = savedHome;

      editBtn.addEventListener('click', function () {
        if (!editableEl) return;
        const isEditing = editableEl.isContentEditable;
        if (!isEditing) {
          editableEl.contentEditable = "true";
          editableEl.classList.add('editable');
          editableEl.focus();
          editBtn.textContent = 'Save Home';
        } else {
          editableEl.contentEditable = "false";
          editableEl.classList.remove('editable');
          editBtn.textContent = 'Edit Home';
          localStorage.setItem('homeContent', editableEl.innerHTML);
        }
      });
    }
  }
});
