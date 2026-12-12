(function (root) {
  var CHAPTER_SLUGS = {
    roles: 0,
    'demo-to-prod': 1,
    'open-sovereign': 2,
    career: 3,
    reflections: 4
  };

  function readStorage(storage, key, fallback) {
    try {
      if (!storage || typeof storage.getItem !== 'function') return fallback;
      var val = storage.getItem(key);
      return val == null ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(storage, key, value) {
    try {
      if (!storage || typeof storage.setItem !== 'function') return false;
      storage.setItem(key, String(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function readJsonMap(storage, key) {
    var raw = readStorage(storage, key, '');
    if (!raw) return {};
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function createInitialState(defaultLang) {
    return {
      lang: defaultLang === 'en' ? 'en' : 'ko',
      presenter: false,
      route: { act: 'intro', index: 0 },
      lastAct1Index: 0,
      lastAct2Index: 0,
      showVoteBar: false,
      votes: [{ A: 0, B: 0 }, { A: 0, B: 0 }, { A: 0, B: 0 }],
      act1Choices: [null, null, null],
      act1Peek: [false, false, false],
      fourthWallStep: 0,
      selectedRole: 1,
      pocChecks: [false, false, false, false],
      ch3Lens: 'all',
      openCards: {},
      visitedChapters: {},
      visitedDeepCards: {},
      activeDeepCardId: null,
      ch5InlineMode: false,
      curtainUnlocked: false,
      selectedAgent: 0,
      promptExpanded: false,
      promptCopied: false,
      showShortcuts: false
    };
  }

  function parseHash(hashStr) {
    var raw = String(hashStr || '').replace(/^#\/?/, '').trim().toLowerCase();
    if (!raw || raw === 'intro') return { act: 'intro', index: 0 };
    if (raw === 'curtain' || raw === 'act3') return { act: 'curtain', index: 0 };
    if (raw.indexOf('act1') === 0) {
      var parts1 = raw.split('/');
      var n1 = parseInt(parts1[1], 10);
      var idx1 = isNaN(n1) ? 0 : Math.max(0, Math.min(2, n1 - 1));
      return { act: 'act1', index: idx1 };
    }
    if (raw.indexOf('act2') === 0) {
      var parts2 = raw.split('/');
      var seg = parts2[1] || '1';
      if (CHAPTER_SLUGS[seg] != null) return { act: 'act2', index: CHAPTER_SLUGS[seg] };
      var n2 = parseInt(seg, 10);
      var idx2 = isNaN(n2) ? 0 : Math.max(0, Math.min(4, n2 - 1));
      return { act: 'act2', index: idx2 };
    }
    return { act: 'intro', index: 0 };
  }

  function toHash(route) {
    if (!route || route.act === 'intro') return '#intro';
    if (route.act === 'act1') return '#act1/' + (route.index + 1);
    if (route.act === 'act2') return '#act2/' + (route.index + 1);
    if (route.act === 'curtain') return '#curtain';
    return '#intro';
  }

  function getThemeForState(state, data) {
    if (state.route.act === 'curtain') return 'dark';
    if (state.route.act === 'act1') {
      var sc = data && data.act1_scenarios && data.act1_scenarios[state.route.index];
      if (sc && sc.is_fourth_wall_break && state.act1Choices[state.route.index]) return 'dark';
    }
    return 'light';
  }

  function getDocumentTitle(lang) {
    return lang === 'en'
      ? 'F.C.C. · Mistral AI | Decisions in the Blur'
      : 'F.C.C. · Mistral AI | 정답 없는 갈림길';
  }

  function resolveKeyAction(state, key, tagName) {
    var tag = String(tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return null;
    if (state.showShortcuts) {
      if (key === 'Escape') return { type: 'ESCAPE' };
      if (key === '?') return { type: 'TOGGLE_SHORTCUTS' };
      return null;
    }
    if (state.activeDeepCardId) {
      if (key === 'Escape') return { type: 'CLOSE_DEEP_MODAL' };
      if (key === 'ArrowLeft') return { type: 'DEEP_MODAL_STEP', delta: -1 };
      if (key === 'ArrowRight') return { type: 'DEEP_MODAL_STEP', delta: 1 };
      return null;
    }
    if (state.route.act === 'act1' && !(state.route.index === 2 && state.act1Choices[2])) {
      if (key === '1') return { type: 'PICK_CHOICE', scenario: state.route.index, choice: 'A' };
      if (key === '2') return { type: 'PICK_CHOICE', scenario: state.route.index, choice: 'B' };
    }
    if (key === 'ArrowRight') return { type: 'STEP_NEXT' };
    if (key === 'ArrowLeft') return { type: 'STEP_PREV' };
    if (key === 'l' || key === 'L') return { type: 'TOGGLE_LANG' };
    if (key === 'p' || key === 'P') return { type: 'TOGGLE_PRESENTER' };
    if (key === 'r' || key === 'R') return { type: 'OPEN_CURTAIN' };
    if (key === '?') return { type: 'TOGGLE_SHORTCUTS' };
    if (key === 'Escape') return { type: 'ESCAPE' };
    if ((key === ' ' || key === 'Enter') && tag !== 'button' && tag !== 'a' && state.route.act === 'act1' && state.route.index === 2 && state.act1Choices[2] && state.fourthWallStep < 4) {
      return { type: 'FW_ADVANCE' };
    }
    return null;
  }

  function getCardsList(data, deepAnswers) {
    if (Array.isArray(deepAnswers) && deepAnswers.length > 0) return deepAnswers;
    if (root && Array.isArray(root.FCC_DEEP_ANSWERS) && root.FCC_DEEP_ANSWERS.length > 0) return root.FCC_DEEP_ANSWERS;
    return (data && data.act2_chapters && data.act2_chapters[4] && data.act2_chapters[4].cards) || [];
  }

  function cloneState(s) {
    return {
      lang: s.lang,
      presenter: s.presenter,
      route: { act: s.route.act, index: s.route.index },
      lastAct1Index: s.lastAct1Index,
      lastAct2Index: s.lastAct2Index,
      showVoteBar: s.showVoteBar,
      votes: s.votes.map(function (v) { return { A: v.A, B: v.B }; }),
      act1Choices: s.act1Choices.slice(),
      act1Peek: s.act1Peek.slice(),
      fourthWallStep: s.fourthWallStep,
      selectedRole: s.selectedRole,
      pocChecks: s.pocChecks.slice(),
      ch3Lens: s.ch3Lens,
      openCards: Object.assign({}, s.openCards),
      visitedChapters: Object.assign({}, s.visitedChapters),
      visitedDeepCards: Object.assign({}, s.visitedDeepCards),
      activeDeepCardId: s.activeDeepCardId,
      ch5InlineMode: s.ch5InlineMode,
      curtainUnlocked: s.curtainUnlocked,
      selectedAgent: s.selectedAgent,
      promptExpanded: s.promptExpanded,
      promptCopied: s.promptCopied,
      showShortcuts: s.showShortcuts
    };
  }

  function reduceState(state, action, data, deepAnswers) {
    var next = cloneState(state);
    var type = action && action.type;

    if (type === 'NAVIGATE') {
      var r = typeof action.hash === 'string' ? parseHash(action.hash) : action.route;
      next.route = r;
      if (r.act === 'act1') next.lastAct1Index = r.index;
      if (r.act === 'act2') {
        next.lastAct2Index = r.index;
        next.visitedChapters[r.index] = true;
      }
      if (r.act === 'curtain') next.curtainUnlocked = true;
      next.showShortcuts = false;
      next.activeDeepCardId = null;
      return next;
    }
    if (type === 'TOGGLE_LANG') {
      next.lang = next.lang === 'ko' ? 'en' : 'ko';
      return next;
    }
    if (type === 'TOGGLE_PRESENTER') {
      next.presenter = !next.presenter;
      return next;
    }
    if (type === 'TOGGLE_VOTE_BAR') {
      next.showVoteBar = !next.showVoteBar;
      return next;
    }
    if (type === 'VOTE') {
      var vi = action.scenario;
      var vc = action.choice;
      if (next.votes[vi] && (vc === 'A' || vc === 'B')) {
        next.votes[vi][vc] = Math.max(0, next.votes[vi][vc] + (action.delta || 0));
      }
      return next;
    }
    if (type === 'VOTE_RESET') {
      if (next.votes[action.scenario]) next.votes[action.scenario] = { A: 0, B: 0 };
      return next;
    }
    if (type === 'PICK_CHOICE') {
      var si = action.scenario;
      next.act1Choices[si] = action.choice;
      var sc = data && data.act1_scenarios && data.act1_scenarios[si];
      if (sc && sc.is_fourth_wall_break) {
        next.fourthWallStep = action.reducedMotion ? 4 : 0;
      }
      return next;
    }
    if (type === 'TOGGLE_PEEK') {
      next.act1Peek[action.scenario] = !next.act1Peek[action.scenario];
      return next;
    }
    if (type === 'FW_ADVANCE') {
      next.fourthWallStep = Math.min(4, next.fourthWallStep + 1);
      return next;
    }
    if (type === 'FW_SHOW_ALL') {
      next.fourthWallStep = 4;
      return next;
    }
    if (type === 'FW_REPLAY') {
      next.act1Choices[2] = null;
      next.fourthWallStep = 0;
      return next;
    }
    if (type === 'SELECT_ROLE') {
      next.selectedRole = Math.max(0, Math.min(4, action.index));
      return next;
    }
    if (type === 'TOGGLE_POC') {
      var pi = action.index;
      if (pi >= 0 && pi < 4) next.pocChecks[pi] = !next.pocChecks[pi];
      return next;
    }
    if (type === 'POC_SET_ALL') {
      next.pocChecks = [action.value, action.value, action.value, action.value];
      return next;
    }
    if (type === 'SET_LENS') {
      next.ch3Lens = action.lens || 'all';
      return next;
    }
    if (type === 'SET_CH5_MODE') {
      next.ch5InlineMode = action.mode === 'inline';
      return next;
    }
    if (type === 'OPEN_DEEP_MODAL') {
      if (action.id) {
        next.activeDeepCardId = action.id;
        next.visitedDeepCards[action.id] = true;
        next.showShortcuts = false;
      }
      return next;
    }
    if (type === 'CLOSE_DEEP_MODAL') {
      next.activeDeepCardId = null;
      return next;
    }
    if (type === 'DEEP_MODAL_STEP') {
      var list = getCardsList(data, deepAnswers);
      if (list.length > 0 && next.activeDeepCardId) {
        var cur = list.findIndex(function (c) { return c.id === next.activeDeepCardId; });
        var target = (cur === -1 ? 0 : (cur + (action.delta || 1) + list.length) % list.length);
        next.activeDeepCardId = list[target].id;
        next.visitedDeepCards[list[target].id] = true;
      }
      return next;
    }
    if (type === 'TOGGLE_CARD') {
      var willOpen = !next.openCards[action.id];
      next.openCards[action.id] = willOpen;
      if (willOpen) next.visitedDeepCards[action.id] = true;
      return next;
    }
    if (type === 'CARDS_TOGGLE_ALL') {
      var cards = getCardsList(data, deepAnswers);
      var allOpen = cards.every(function (c) { return Boolean(next.openCards[c.id]); });
      cards.forEach(function (c) {
        next.openCards[c.id] = !allOpen;
        if (!allOpen) next.visitedDeepCards[c.id] = true;
      });
      return next;
    }
    if (type === 'OPEN_CURTAIN') {
      next.curtainUnlocked = true;
      next.route = { act: 'curtain', index: 0 };
      next.showShortcuts = false;
      next.activeDeepCardId = null;
      return next;
    }
    if (type === 'SELECT_AGENT') {
      next.selectedAgent = Math.max(0, Math.min(4, action.index));
      return next;
    }
    if (type === 'TOGGLE_PROMPT') {
      next.promptExpanded = !next.promptExpanded;
      return next;
    }
    if (type === 'SET_PROMPT_COPIED') {
      next.promptCopied = Boolean(action.value);
      return next;
    }
    if (type === 'TOGGLE_SHORTCUTS') {
      next.showShortcuts = !next.showShortcuts;
      return next;
    }
    if (type === 'ESCAPE') {
      if (next.showShortcuts) next.showShortcuts = false;
      else if (next.activeDeepCardId) next.activeDeepCardId = null;
      else if (next.promptExpanded) next.promptExpanded = false;
      else if (next.presenter) next.presenter = false;
      return next;
    }
    if (type === 'RESTART_ACT1') {
      next.act1Choices = [null, null, null];
      next.act1Peek = [false, false, false];
      next.fourthWallStep = 0;
      next.route = { act: 'act1', index: 0 };
      next.lastAct1Index = 0;
      next.activeDeepCardId = null;
      return next;
    }
    if (type === 'STEP_NEXT') {
      if (next.route.act === 'intro') {
        next.route = { act: 'act1', index: 0 };
        next.lastAct1Index = 0;
      } else if (next.route.act === 'act1') {
        if (next.route.index === 2 && next.act1Choices[2] && next.fourthWallStep < 4) {
          next.fourthWallStep = Math.min(4, next.fourthWallStep + 1);
        } else if (next.route.index < 2) {
          next.route = { act: 'act1', index: next.route.index + 1 };
          next.lastAct1Index = next.route.index;
        } else {
          next.route = { act: 'act2', index: 0 };
          next.lastAct2Index = 0;
          next.visitedChapters[0] = true;
        }
      } else if (next.route.act === 'act2' && next.route.index < 4) {
        next.route = { act: 'act2', index: next.route.index + 1 };
        next.lastAct2Index = next.route.index;
        next.visitedChapters[next.route.index] = true;
      }
      return next;
    }
    if (type === 'STEP_PREV') {
      if (next.route.act === 'act1') {
        if (next.route.index > 0) {
          next.route = { act: 'act1', index: next.route.index - 1 };
          next.lastAct1Index = next.route.index;
        } else {
          next.route = { act: 'intro', index: 0 };
        }
      } else if (next.route.act === 'act2') {
        if (next.route.index > 0) {
          next.route = { act: 'act2', index: next.route.index - 1 };
          next.lastAct2Index = next.route.index;
          next.visitedChapters[next.route.index] = true;
        } else {
          next.route = { act: 'act1', index: 2 };
          next.lastAct1Index = 2;
        }
      } else if (next.route.act === 'curtain') {
        next.route = { act: 'act2', index: 4 };
        next.lastAct2Index = 4;
        next.visitedChapters[4] = true;
      }
      return next;
    }
    return next;
  }

  function initBrowser() {
    if (typeof document === 'undefined' || !root.FCC_DATA || !root.FCC_COMPONENTS) return;
    var data = root.FCC_DATA;
    var comp = root.FCC_COMPONENTS;
    var storage = null;
    try { storage = root.localStorage; } catch (e) {}

    var state = createInitialState(data.meta.default_language);
    var savedLang = readStorage(storage, 'fcc_lang', '');
    if (savedLang === 'ko' || savedLang === 'en') state.lang = savedLang;
    if (readStorage(storage, 'fcc_presenter', '') === 'true') state.presenter = true;
    state.visitedChapters = readJsonMap(storage, 'fcc_visited_chapters');
    state.visitedDeepCards = readJsonMap(storage, 'fcc_visited_deep');

    var fwTimer = null;
    var copyTimer = null;

    state = reduceState(state, { type: 'NAVIGATE', hash: root.location.hash || '#intro' }, data, root.FCC_DEEP_ANSWERS);

    function prefersReducedMotion() {
      return Boolean(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function clearFwTimer() {
      if (fwTimer) {
        clearTimeout(fwTimer);
        fwTimer = null;
      }
    }

    function scheduleFwAdvance() {
      clearFwTimer();
      if (prefersReducedMotion()) return;
      if (state.route.act === 'act1' && state.route.index === 2 && state.act1Choices[2] && state.fourthWallStep < 4) {
        var delay = state.fourthWallStep === 0 ? 650 : 1800;
        fwTimer = setTimeout(function () {
          dispatch({ type: 'FW_ADVANCE' }, false);
        }, delay);
      }
    }

    function triggerCurtainSweep() {
      if (prefersReducedMotion()) return;
      var overlay = document.getElementById('curtain-overlay');
      if (!overlay) return;
      overlay.classList.remove('is-open');
      overlay.classList.add('is-animating');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          overlay.classList.add('is-open');
        });
      });
      setTimeout(function () {
        overlay.classList.remove('is-animating', 'is-open');
      }, 620);
    }

    function render() {
      var htmlEl = document.documentElement;
      htmlEl.lang = state.lang;
      htmlEl.dataset.theme = getThemeForState(state, data);
      htmlEl.dataset.presenter = String(state.presenter);
      document.title = getDocumentTitle(state.lang);

      var skip = document.getElementById('skip-link');
      if (skip) skip.textContent = comp.t(data.ui.skip_to_content, state.lang);

      var topbar = document.getElementById('topbar-root');
      if (topbar) topbar.innerHTML = comp.renderTopbar(state, data);

      var main = document.getElementById('main-content');
      if (main) {
        if (state.route.act === 'intro') main.innerHTML = comp.renderIntro(state, data);
        else if (state.route.act === 'act1') main.innerHTML = comp.renderAct1(state, data);
        else if (state.route.act === 'act2') main.innerHTML = comp.renderAct2(state, data, root.FCC_DEEP_ANSWERS);
        else main.innerHTML = comp.renderAct3(state, data);
      }

      var footer = document.getElementById('footer-root');
      if (footer) footer.innerHTML = comp.renderFooter(state, data);

      var modal = document.getElementById('modal-root');
      if (modal) {
        modal.innerHTML = state.showShortcuts
          ? comp.renderShortcutsModal(state, data)
          : comp.renderDeepModal(state, data, root.FCC_DEEP_ANSWERS);
      }

      scheduleFwAdvance();
    }

    function syncHash(scrollTop) {
      var target = toHash(state.route);
      if (root.location.hash !== target) {
        if (root.history && root.history.replaceState) {
          root.history.replaceState(null, '', target);
        } else {
          root.location.hash = target;
        }
      }
      if (scrollTop) root.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }

    function dispatch(action, shouldScroll) {
      var prevRoute = toHash(state.route);
      var enteringCurtain = action.type === 'OPEN_CURTAIN' || (action.type === 'NAVIGATE' && parseHash(action.hash).act === 'curtain' && state.route.act !== 'curtain');
      state = reduceState(state, action, data, root.FCC_DEEP_ANSWERS);
      writeStorage(storage, 'fcc_lang', state.lang);
      writeStorage(storage, 'fcc_presenter', String(state.presenter));
      writeStorage(storage, 'fcc_visited_chapters', JSON.stringify(state.visitedChapters));
      writeStorage(storage, 'fcc_visited_deep', JSON.stringify(state.visitedDeepCards));
      if (enteringCurtain) triggerCurtainSweep();
      var nextRoute = toHash(state.route);
      if (prevRoute !== nextRoute) {
        clearFwTimer();
        syncHash(shouldScroll !== false);
      }
      render();
    }

    function fallbackCopyText(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var copied = false;
      try { copied = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      return copied;
    }

    function copySanitizedPrompt() {
      var text = comp.t(data.act3_reveal.sanitized_prompt.code, state.lang);
      var onDone = function () {
        dispatch({ type: 'SET_PROMPT_COPIED', value: true }, false);
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          dispatch({ type: 'SET_PROMPT_COPIED', value: false }, false);
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onDone, function () {
          fallbackCopyText(text);
          onDone();
        });
      } else {
        fallbackCopyText(text);
        onDone();
      }
    }

    document.addEventListener('click', function (e) {
      var stopEl = e.target.closest('[data-stop-prop="true"]');
      var navEl = e.target.closest('[data-nav]');
      if (navEl) {
        dispatch({ type: 'NAVIGATE', hash: navEl.getAttribute('data-nav') }, true);
        return;
      }
      var actEl = e.target.closest('[data-action]');
      if (!actEl) return;
      var act = actEl.getAttribute('data-action');
      if ((act === 'close-modal' || act === 'close-deep-modal') && stopEl && actEl !== stopEl && !actEl.classList.contains('util-btn')) return;
      if (act === 'toggle-lang') dispatch({ type: 'TOGGLE_LANG' }, false);
      else if (act === 'toggle-presenter') dispatch({ type: 'TOGGLE_PRESENTER' }, false);
      else if (act === 'toggle-shortcuts') dispatch({ type: 'TOGGLE_SHORTCUTS' }, false);
      else if (act === 'close-modal') dispatch({ type: 'ESCAPE' }, false);
      else if (act === 'toggle-vote-bar') dispatch({ type: 'TOGGLE_VOTE_BAR' }, false);
      else if (act === 'vote') dispatch({ type: 'VOTE', scenario: Number(actEl.dataset.scenario), choice: actEl.dataset.choice, delta: Number(actEl.dataset.delta) }, false);
      else if (act === 'vote-reset') dispatch({ type: 'VOTE_RESET', scenario: Number(actEl.dataset.scenario) }, false);
      else if (act === 'pick-choice') dispatch({ type: 'PICK_CHOICE', scenario: Number(actEl.dataset.scenario), choice: actEl.dataset.choice, reducedMotion: prefersReducedMotion() }, false);
      else if (act === 'toggle-peek') dispatch({ type: 'TOGGLE_PEEK', scenario: Number(actEl.dataset.scenario) }, false);
      else if (act === 'fw-show-all') dispatch({ type: 'FW_SHOW_ALL' }, false);
      else if (act === 'fw-replay') dispatch({ type: 'FW_REPLAY' }, false);
      else if (act === 'fw-advance') dispatch({ type: 'FW_ADVANCE' }, false);
      else if (act === 'select-role') dispatch({ type: 'SELECT_ROLE', index: Number(actEl.dataset.index) }, false);
      else if (act === 'toggle-poc') dispatch({ type: 'TOGGLE_POC', index: Number(actEl.dataset.index) }, false);
      else if (act === 'poc-all') dispatch({ type: 'POC_SET_ALL', value: true }, false);
      else if (act === 'poc-reset') dispatch({ type: 'POC_SET_ALL', value: false }, false);
      else if (act === 'set-lens') dispatch({ type: 'SET_LENS', lens: actEl.dataset.lens }, false);
      else if (act === 'set-ch5-mode') dispatch({ type: 'SET_CH5_MODE', mode: actEl.dataset.mode }, false);
      else if (act === 'open-deep-modal') dispatch({ type: 'OPEN_DEEP_MODAL', id: actEl.dataset.id }, false);
      else if (act === 'close-deep-modal') dispatch({ type: 'CLOSE_DEEP_MODAL' }, false);
      else if (act === 'deep-modal-step') dispatch({ type: 'DEEP_MODAL_STEP', delta: Number(actEl.dataset.delta) }, false);
      else if (act === 'toggle-card') dispatch({ type: 'TOGGLE_CARD', id: actEl.dataset.id }, false);
      else if (act === 'cards-toggle-all') dispatch({ type: 'CARDS_TOGGLE_ALL' }, false);
      else if (act === 'open-curtain') dispatch({ type: 'OPEN_CURTAIN' }, true);
      else if (act === 'select-agent') dispatch({ type: 'SELECT_AGENT', index: Number(actEl.dataset.index) }, false);
      else if (act === 'toggle-prompt') dispatch({ type: 'TOGGLE_PROMPT' }, false);
      else if (act === 'copy-prompt') copySanitizedPrompt();
      else if (act === 'restart-act1') dispatch({ type: 'RESTART_ACT1' }, true);
    });

    document.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target && e.target.isContentEditable) return;
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      var action = resolveKeyAction(state, e.key, tag);
      if (!action) return;
      e.preventDefault();
      if (action.type === 'PICK_CHOICE') action.reducedMotion = prefersReducedMotion();
      var shouldScroll = action.type === 'STEP_NEXT' || action.type === 'STEP_PREV' || action.type === 'OPEN_CURTAIN';
      dispatch(action, shouldScroll);
    });

    root.addEventListener('hashchange', function () {
      var parsed = parseHash(root.location.hash);
      if (toHash(parsed) !== toHash(state.route)) {
        dispatch({ type: 'NAVIGATE', hash: root.location.hash }, true);
      }
    });

    render();
  }

  var api = {
    readStorage: readStorage,
    writeStorage: writeStorage,
    createInitialState: createInitialState,
    parseHash: parseHash,
    toHash: toHash,
    getThemeForState: getThemeForState,
    getDocumentTitle: getDocumentTitle,
    resolveKeyAction: resolveKeyAction,
    reduceState: reduceState,
    initBrowser: initBrowser
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.FCC_APP = api;
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initBrowser);
    } else {
      initBrowser();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
