document.addEventListener('DOMContentLoaded', function () {
  /* ------------------------------------------------------------------------
     1. Light / Dark theme toggle
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('theme-toggle');
  var themeColorMeta = document.getElementById('theme-color-meta');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#0f1514' : '#f8f9f7');
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  }

  if (themeToggle) {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('research-theme', next);
      } catch (e) {}
    });
  }

  // All three clips remain available if JavaScript is disabled.
  const demos = document.querySelector('.demos');
  if (demos) {
    const controls = demos.querySelector('.demo-controls');
    const clips = Array.from(demos.querySelectorAll('video'));
    const buttons = clips.map(function (clip, index) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = clip.getAttribute('aria-label');
      button.addEventListener('click', function () { selectClip(index); });
      controls.appendChild(button);
      return button;
    });

    function selectClip(index) {
      clips.forEach(function (clip, i) {
        if (i !== index) clip.pause();
        clip.hidden = i !== index;
        buttons[i].setAttribute('aria-pressed', String(i === index));
      });
    }

    selectClip(0);
    controls.hidden = false;
  }

  /* ------------------------------------------------------------------------
     2. Publication search & category filter (All / Journal / Conference)
     ------------------------------------------------------------------------ */
  var searchInput = document.getElementById('publication-search');
  var countEl = document.getElementById('publication-count');
  var emptyState = document.getElementById('no-papers');
  var filterButtons = Array.from(document.querySelectorAll('.filter-pill'));
  var pubList = document.querySelector('.publication-list');
  var activeCategory = 'all';

  var pubSections = [];
  if (pubList) {
    var headings = Array.from(pubList.querySelectorAll('h2'));
    headings.forEach(function (heading) {
      var nextUl = heading.nextElementSibling;
      while (nextUl && nextUl.tagName !== 'UL') {
        nextUl = nextUl.nextElementSibling;
      }
      if (!nextUl) return;
      var text = heading.textContent.toLowerCase();
      var category = text.includes('conference') ? 'conference' : 'journal';
      pubSections.push({
        heading: heading,
        list: nextUl,
        category: category,
        items: Array.from(nextUl.querySelectorAll('li'))
      });
    });
  }

  var allPapers = pubSections.reduce(function (acc, section) {
    return acc.concat(section.items);
  }, []);

  function filterPublications() {
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var shownTotal = 0;

    pubSections.forEach(function (section) {
      var categoryMatches = activeCategory === 'all' || section.category === activeCategory;
      var sectionShown = 0;

      section.items.forEach(function (item) {
        var textMatches = !query || item.textContent.toLowerCase().includes(query);
        var visible = categoryMatches && textMatches;
        item.hidden = !visible;
        if (visible) {
          sectionShown++;
          shownTotal++;
        }
      });

      section.heading.hidden = sectionShown === 0;
      section.list.hidden = sectionShown === 0;
    });

    if (countEl) {
      countEl.textContent = shownTotal + ' / ' + allPapers.length + ' papers';
    }
    if (emptyState) {
      emptyState.hidden = shownTotal > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterPublications);
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCategory = btn.dataset.filter || 'all';
      filterButtons.forEach(function (other) {
        var isCurrent = other === btn;
        other.classList.toggle('is-active', isCurrent);
        other.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });
      filterPublications();
    });
  });

  if (allPapers.length > 0) {
    filterPublications();
  }

  /* ------------------------------------------------------------------------
     3. One-click BibTeX copy with toast feedback
     ------------------------------------------------------------------------ */
  var toast = document.getElementById('cite-toast');
  var toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('visible');
    }, 3000);
  }

  document.querySelectorAll('.cite-btn').forEach(function (button) {
    button.addEventListener('click', async function () {
      var bib = document.getElementById('bib-' + button.dataset.bib);
      if (!bib) return;
      try {
        await navigator.clipboard.writeText(bib.textContent.trim());
        showToast('BibTeX copied to clipboard');
      } catch (error) {
        bib.style.display = 'block';
        bib.style.whiteSpace = 'pre-wrap';
        bib.scrollIntoView({ block: 'center' });
        showToast('Select the displayed BibTeX to copy it.');
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Back-to-top button visibility
     ------------------------------------------------------------------------ */
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    function updateBackToTop() {
      backToTop.hidden = window.scrollY < 480;
    }
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    updateBackToTop();
  }
});
