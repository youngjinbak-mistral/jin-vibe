(function (root) {
  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escRich(val) {
    return esc(val).replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  }

  function t(node, lang) {
    if (node == null) return '';
    if (typeof node === 'string') return node;
    return node[lang] != null ? node[lang] : (node.ko != null ? node.ko : '');
  }

  function cornerDots() {
    return '<span class="corner-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  }

  function mistralPixelMSvg() {
    return '<svg width="21" height="15" viewBox="0 0 7 5" fill="none" shape-rendering="crispEdges" aria-hidden="true">'
      + '<rect x="0" y="0" width="2" height="1" fill="#ffd800"/><rect x="5" y="0" width="2" height="1" fill="#ffd800"/>'
      + '<rect x="0" y="1" width="3" height="1" fill="#ffaf00"/><rect x="4" y="1" width="3" height="1" fill="#ffaf00"/>'
      + '<rect x="0" y="2" width="7" height="1" fill="#ff8205"/>'
      + '<rect x="0" y="3" width="2" height="1" fill="#fa500f"/><rect x="3" y="3" width="1" height="1" fill="#fa500f"/><rect x="5" y="3" width="2" height="1" fill="#fa500f"/>'
      + '<rect x="0" y="4" width="2" height="1" fill="#e10500"/><rect x="5" y="4" width="2" height="1" fill="#e10500"/>'
      + '</svg>';
  }

  function kuShieldSvg() {
    return '<svg width="17" height="19" viewBox="0 0 18 20" fill="none" aria-hidden="true">'
      + '<path d="M2 2 H16 V10 C16 14.5 12.5 17.5 9 19 C5.5 17.5 2 14.5 2 10 Z" fill="var(--accent-ku)"/>'
      + '<path d="M3.5 3.5 H14.5 V9.8 C14.5 13.4 11.7 15.9 9 17.2 C6.3 15.9 3.5 13.4 3.5 9.8 Z" stroke="#ffffff" stroke-opacity="0.35" stroke-width="0.7"/>'
      + '<text x="9" y="12" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="6.4" font-weight="700">KU</text>'
      + '</svg>';
  }

  function renderParagraphs(text) {
    return String(text || '')
      .split(/\n\s*\n/)
      .map(function (p) { return p.trim(); })
      .filter(Boolean)
      .map(function (p) { return '<p class="answer-para">' + escRich(p) + '</p>'; })
      .join('');
  }

  function getDeepCards(data, deepAnswers) {
    if (Array.isArray(deepAnswers) && deepAnswers.length > 0) return deepAnswers;
    if (root && Array.isArray(root.FCC_DEEP_ANSWERS) && root.FCC_DEEP_ANSWERS.length > 0) return root.FCC_DEEP_ANSWERS;
    return (data && data.act2_chapters && data.act2_chapters[4] && data.act2_chapters[4].cards) || [];
  }

  function renderTopbar(state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var navActs = (data.meta.nav_acts[lang] || []).filter(function (a) { return a.id !== 'act3'; });
    var act1Dots = [0, 1, 2].map(function (idx) {
      var done = Boolean(state.act1Choices[idx]);
      var cur = state.route.act === 'act1' && state.route.index === idx;
      var cls = 'mini-dot' + (cur ? ' is-current' : (done ? ' is-done' : ''));
      return '<span class="' + cls + '" aria-hidden="true"></span>';
    }).join('');

    var navHtml = navActs.map(function (item) {
      var active = state.route.act === item.id;
      var target = item.id === 'intro' ? '#intro' : (item.id === 'act1' ? '#act1/' + (state.lastAct1Index + 1) : '#act2/' + (state.lastAct2Index + 1));
      var extra = item.id === 'act1' ? '<span class="mini-dots">' + act1Dots + '</span>' : '';
      return '<button type="button" class="act-pill' + (active ? ' is-active' : '') + '" data-nav="' + target + '" aria-current="' + (active ? 'page' : 'false') + '">'
        + esc(item.label) + extra + '</button>';
    }).join('');

    if (state.curtainUnlocked) {
      var curActive = state.route.act === 'curtain';
      navHtml += '<button type="button" class="act-pill act-pill-curtain' + (curActive ? ' is-active' : '') + '" data-nav="#curtain" aria-current="' + (curActive ? 'page' : 'false') + '">'
        + esc(t(ui.nav_curtain, lang)) + '</button>';
    }

    return '<div class="topbar-inner">'
      + '<button type="button" class="brand-btn" data-nav="#intro">'
      + mistralPixelMSvg() + '<span class="brand-x" aria-hidden="true">&times;</span>' + kuShieldSvg() + '<span>F.C.C.</span></button>'
      + '<nav class="act-nav" aria-label="' + esc(t(ui.nav_aria, lang)) + '">' + navHtml + '</nav>'
      + '<div class="topbar-utils">'
      + '<button type="button" class="util-btn lang-toggle" data-action="toggle-lang" aria-label="' + esc(t(ui.lang_toggle_label, lang)) + '">'
      + '<span class="lang-seg' + (lang === 'ko' ? ' is-on' : '') + '">KR</span>'
      + '<span class="lang-seg' + (lang === 'en' ? ' is-on' : '') + '">EN</span>'
      + '</button>'
      + '<button type="button" class="util-btn presenter-toggle-btn" data-action="toggle-presenter" aria-pressed="' + (state.presenter ? 'true' : 'false') + '" aria-label="' + esc(t(ui.presenter_aria, lang)) + '">'
      + esc(state.presenter ? t(ui.presenter_btn_active, lang) : t(ui.presenter_btn, lang))
      + '</button>'
      + '<button type="button" class="util-btn util-icon-btn" data-action="toggle-shortcuts" aria-label="' + esc(t(ui.shortcuts_btn_aria, lang)) + '">?</button>'
      + '</div></div>';
  }

  function renderIntro(state, data) {
    var lang = state.lang;
    var meta = data.meta;
    var intro = data.intro;
    var ui = data.ui;
    var arcHtml = (meta.speaker.arc[lang] || []).map(function (step, i, arr) {
      return '<span class="pill-tag' + (i === arr.length - 1 ? ' is-flame' : (i === 0 ? ' is-ku' : '')) + '">' + esc(step) + '</span>'
        + (i < arr.length - 1 ? '<span class="arc-arrow" aria-hidden="true">&rarr;</span>' : '');
    }).join('');

    return '<section class="reading-col">'
      + '<div class="aura-frame">' + cornerDots()
      + '<div class="ku-subtitle">' + esc(t(meta.event_badge, lang)) + '</div>'
      + '<p class="eyebrow" style="margin:0">' + esc(t(intro.kicker, lang)) + '</p>'
      + '<h1 class="display-title">' + esc(t(intro.headline, lang)) + '</h1>'
      + '<p class="lead-copy">' + escRich(t(meta.subtitle, lang)) + '</p>'
      + '<h2 class="sub-heading" style="font-size:var(--text-lg)">' + esc(t(meta.title, lang)) + '</h2>'
      + '<p style="margin:0">' + escRich(t(intro.body, lang)) + '</p>'
      + '<div class="cta-row">'
      + '<button type="button" class="btn-primary" data-nav="#act1/1">' + esc(t(intro.cta, lang)) + '</button>'
      + '<button type="button" class="btn-secondary" data-nav="#act2/1">' + esc(t(ui.intro_secondary_cta, lang)) + '</button>'
      + '</div></div>'
      + '<div class="speaker-card">'
      + '<div class="speaker-head"><span class="speaker-name">' + esc(t(meta.speaker.name, lang)) + '</span><span class="speaker-role">' + esc(t(meta.speaker.role, lang)) + '</span></div>'
      + '<div class="arc-chips">' + arcHtml + '</div>'
      + '<div class="icebreaker-box"><span class="icebreaker-label">' + esc(t(ui.speaker_icebreaker_label, lang)) + '</span>' + escRich(t(meta.speaker.icebreaker, lang)) + '</div>'
      + '</div></section>';
  }

  function renderVoteBar(idx, state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var votes = state.votes[idx] || { A: 0, B: 0 };
    var total = votes.A + votes.B;
    var pctA = total > 0 ? Math.round((votes.A / total) * 100) : 50;
    var pctB = total > 0 ? 100 - pctA : 50;

    return '<div class="vote-bar">'
      + '<div class="vote-bar-head">'
      + '<span><strong>' + esc(t(ui.vote_toggle, lang)) + '</strong> &middot; ' + esc(t(ui.vote_hint, lang)) + '</span>'
      + '<span>' + total + ' ' + esc(t(ui.vote_total, lang)) + ' <button type="button" class="vote-reset-btn" data-action="vote-reset" data-scenario="' + idx + '">' + esc(t(ui.vote_reset, lang)) + '</button></span>'
      + '</div>'
      + '<div class="vote-controls">'
      + '<div class="vote-counter"><button type="button" class="vote-step-btn" data-action="vote" data-scenario="' + idx + '" data-choice="A" data-delta="-1" aria-label="Decrease A">&minus;</button>'
      + '<span>A ' + votes.A + '</span>'
      + '<button type="button" class="vote-step-btn" data-action="vote" data-scenario="' + idx + '" data-choice="A" data-delta="1" aria-label="Increase A">+</button></div>'
      + '<div class="vote-track" aria-hidden="true"><div class="vote-fill-a" style="width:' + pctA + '%"></div><div class="vote-fill-b" style="width:' + pctB + '%"></div></div>'
      + '<div class="vote-counter"><button type="button" class="vote-step-btn" data-action="vote" data-scenario="' + idx + '" data-choice="B" data-delta="-1" aria-label="Decrease B">&minus;</button>'
      + '<span>B ' + votes.B + '</span>'
      + '<button type="button" class="vote-step-btn" data-action="vote" data-scenario="' + idx + '" data-choice="B" data-delta="1" aria-label="Increase B">+</button></div>'
      + '</div></div>';
  }

  function renderVerdict(choice, lang, ui) {
    if (!choice || !choice.verdict) return '';
    return '<div class="verdict-quote">'
      + '<span class="mono-badge">' + esc(t(ui.verdict_label, lang)) + '</span>'
      + '<p class="verdict-quote-text">' + escRich(t(choice.verdict, lang)) + '</p>'
      + '</div>';
  }

  function renderBeatsList(choice, lang, ui) {
    return choice.beats.map(function (beat, bi) {
      return (bi === 1 ? '<div class="beat-connector">&darr; ' + esc(t(ui.beat_connector, lang)) + ' &darr;</div>' : '')
        + '<div class="beat-card' + (bi === 1 ? ' is-twist' : '') + '">'
        + '<span class="mono-badge">' + esc(t(beat.timing, lang)) + '</span>'
        + '<p style="margin:8px 0 0">' + escRich(t(beat.text, lang)) + '</p></div>';
    }).join('');
  }

  function renderAct1(state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var idx = state.route.index;
    var sc = data.act1_scenarios[idx];
    var pickedId = state.act1Choices[idx];
    var votes = state.votes[idx] || { A: 0, B: 0 };

    if (sc.is_fourth_wall_break && pickedId) {
      var seq = sc.fourth_wall_sequence[lang] || [];
      var revealed = state.fourthWallStep;
      var isPaused = revealed === 0;
      var allShown = revealed >= seq.length;
      var linesHtml = seq.map(function (item, li) {
        var vis = li < revealed;
        var isNew = vis && li === revealed - 1;
        return '<p class="fw-line style-' + esc(item.style) + (vis ? ' is-visible' : '') + (isNew ? ' fw-line-enter' : '') + '" data-fw-id="' + esc(item.id) + '">' + escRich(item.text) + '</p>';
      }).join('');

      return '<section class="reading-col">'
        + '<div class="aura-frame fourth-wall-stage' + (isPaused ? ' is-paused' : '') + '" data-action="fw-advance" aria-live="polite">' + cornerDots()
        + '<div class="fw-lines">' + linesHtml + '</div>'
        + '<div class="fw-controls">'
        + (allShown
          ? '<div class="cta-row" style="margin-top:0"><button type="button" class="btn-primary" data-nav="#act2/1">' + esc(t(sc.transition_cta, lang)) + '</button>'
            + '<button type="button" class="btn-ghost" data-action="fw-replay">' + esc(t(ui.fourth_wall_replay, lang)) + '</button></div>'
          : '<span class="fw-note">' + esc(t(ui.fourth_wall_hint, lang)) + '</span>'
            + '<button type="button" class="btn-ghost" data-action="fw-show-all">' + esc(t(ui.fourth_wall_show_all, lang)) + '</button>')
        + '</div></div></section>';
    }

    var stepperHtml = data.act1_scenarios.map(function (item, si) {
      var cls = 'step-btn' + (si === idx ? ' is-active' : (state.act1Choices[si] ? ' is-done' : ''));
      return '<button type="button" class="' + cls + '" data-nav="#act1/' + (si + 1) + '">' + esc(item.number) + '</button>';
    }).join('');

    var choicesHtml = sc.choices.map(function (ch, ci) {
      var sel = pickedId === ch.id;
      var muted = Boolean(pickedId) && !sel;
      var vCount = votes[ch.id] || 0;
      return '<button type="button" class="choice-card' + (sel ? ' is-selected' : '') + (muted ? ' is-muted' : '') + '" data-action="pick-choice" data-scenario="' + idx + '" data-choice="' + esc(ch.id) + '" aria-pressed="' + (sel ? 'true' : 'false') + '">'
        + '<div class="choice-card-top"><span class="choice-meta-left"><span class="choice-keycap" aria-hidden="true">' + (ci + 1) + '</span><span class="mono-badge">' + esc(t(ui.choice_prefix, lang)) + ' ' + esc(ch.id) + '</span></span>'
        + (sel ? '<span class="pill-tag is-flame">' + esc(t(ui.choice_selected, lang)) + '</span>' : (vCount > 0 ? '<span class="pill-tag is-flame">' + vCount + ' ' + esc(t(ui.vote_total, lang)) + '</span>' : '')) + '</div>'
        + '<span class="choice-headline">' + esc(t(ch.label, lang)) + '</span>'
        + '<span class="choice-sub">' + esc(t(ch.short_tag, lang)) + '</span>'
        + '</button>';
    }).join('');

    var outcomeHtml = '';
    if (pickedId && !sc.is_fourth_wall_break) {
      var pickedObj = sc.choices.find(function (c) { return c.id === pickedId; }) || sc.choices[0];
      var peeking = Boolean(state.act1Peek[idx]);
      var timelineHtml = peeking
        ? '<div class="compare-grid">' + sc.choices.map(function (c) {
            var isPicked = c.id === pickedId;
            return '<div class="compare-col' + (isPicked ? ' is-picked' : '') + '">'
              + '<div class="choice-card-top"><span class="mono-badge">' + esc(t(ui.choice_prefix, lang)) + ' ' + esc(c.id) + '</span>'
              + '<span class="pill-tag' + (isPicked ? ' is-flame' : '') + '">' + esc(isPicked ? t(ui.your_pick_badge, lang) : t(ui.alternate_path_badge, lang)) + '</span></div>'
              + '<strong>' + esc(t(c.label, lang)) + '</strong>'
              + renderVerdict(c, lang, ui)
              + renderBeatsList(c, lang, ui) + '</div>';
          }).join('') + '</div>'
        : renderVerdict(pickedObj, lang, ui) + '<div class="beats-flow">' + renderBeatsList(pickedObj, lang, ui) + '</div>';

      outcomeHtml = '<div class="outcome-panel" aria-live="polite">'
        + timelineHtml
        + '<div class="cta-row" style="margin-top:0">'
        + '<button type="button" class="btn-secondary" data-action="toggle-peek" data-scenario="' + idx + '" aria-expanded="' + (peeking ? 'true' : 'false') + '">'
        + esc(peeking ? t(ui.peek_close_cta, lang) : t(sc.peek_other_cta, lang)) + '</button></div>'
        + '<div class="synthesis-card">'
        + '<span class="pill-tag is-ku">' + esc(t(sc.synthesis.badge, lang)) + '</span>'
        + '<p class="synthesis-quote">' + escRich(t(sc.synthesis.headline, lang)) + '</p>'
        + '<p style="margin:0">' + escRich(t(sc.synthesis.takeaway, lang)) + '</p></div>'
        + '<div class="cta-row"><button type="button" class="btn-primary" data-nav="#act1/' + (idx + 2) + '">' + esc(t(ui.next_scenario_cta, lang)) + '</button></div>'
        + '</div>';
    }

    return '<section class="reading-col">'
      + '<div class="aura-frame">' + cornerDots()
      + '<div class="scenario-meta-row">'
      + '<span class="mono-badge">' + esc(t(ui.scenario_prefix, lang)) + ' ' + esc(sc.number) + ' / 03</span>'
      + '<div class="stepper">' + stepperHtml + '</div>'
      + '<button type="button" class="util-btn" data-action="toggle-vote-bar" aria-expanded="' + (state.showVoteBar ? 'true' : 'false') + '">' + esc(t(ui.vote_toggle, lang)) + '</button>'
      + '</div>'
      + '<span class="pill-tag is-ku">' + esc(t(sc.age_tag, lang)) + '</span>'
      + '<h1 class="section-title">' + esc(t(sc.title, lang)) + '</h1>'
      + '<div class="narrative-card"><p style="margin:0">' + escRich(t(sc.setup, lang)) + '</p><p class="narrative-prompt">' + escRich(t(sc.prompt, lang)) + '</p></div>'
      + (state.showVoteBar || state.presenter ? renderVoteBar(idx, state, data) : '')
      + '<div class="choice-grid">' + choicesHtml + '</div>'
      + outcomeHtml + '</div></section>';
  }

  function renderCh1(ch, state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var roles = ch.role_map.roles;
    var activeIdx = state.selectedRole;
    var role = roles[activeIdx] || roles[1];
    var meta = data.enrichment.ch1_role_meta[activeIdx] || data.enrichment.ch1_role_meta[1];

    var nodesHtml = roles.map(function (r, i) {
      var rm = data.enrichment.ch1_role_meta[i];
      return '<button type="button" class="role-node' + (i === activeIdx ? ' is-active' : '') + '" data-action="select-role" data-index="' + i + '" aria-pressed="' + (i === activeIdx ? 'true' : 'false') + '">'
        + '<span class="mono-badge">' + esc(t(rm.stage, lang)) + '</span>'
        + '<span class="role-node-title">' + esc(t(r.name, lang)) + '</span>'
        + (r.highlight ? '<span class="pill-tag is-flame">' + esc(t(ui.ch1_you_are_here, lang)) + '</span>' : '')
        + '</button>';
    }).join('');

    var partnersHtml = meta.partners.map(function (pi) {
      return '<button type="button" class="partner-chip" data-action="select-role" data-index="' + pi + '">' + esc(t(roles[pi].name, lang)) + '</button>';
    }).join('');

    var pointsHtml = ch.key_points.map(function (kp) {
      return '<div class="surface-card"><h3 class="sub-heading" style="font-size:var(--text-lg)">' + esc(t(kp.heading, lang)) + '</h3><p style="margin:0;color:var(--ink-secondary)">' + escRich(t(kp.body, lang)) + '</p></div>';
    }).join('');

    return '<div class="section-stack">'
      + '<div class="surface-card"><h2 class="sub-heading">' + esc(t(ch.role_map.title, lang)) + '</h2>'
      + '<div class="role-rail">' + nodesHtml + '</div>'
      + '<div class="role-inspector">'
      + '<div class="tag-row"><span class="pill-tag is-ku">' + esc(t(meta.stage, lang)) + '</span>'
      + (role.highlight ? '<span class="pill-tag is-flame">' + esc(t(ui.ch1_you_are_here, lang)) + '</span>' : '') + '</div>'
      + '<h3 style="margin:0;font-size:var(--text-xl)">' + esc(t(role.name, lang)) + '</h3>'
      + '<p style="margin:0;color:var(--ink-secondary)">' + escRich(t(role.focus, lang)) + '</p>'
      + '<div><div class="mono-badge" style="margin-bottom:6px">' + esc(t(ui.ch1_balance_title, lang)) + '</div>'
      + '<div class="balance-bar-track"><div class="balance-biz" style="width:' + meta.bizPct + '%"></div><div class="balance-tech" style="width:' + meta.techPct + '%"></div></div>'
      + '<div class="balance-labels"><span>' + esc(t(ui.ch1_biz_label, lang)) + ' ' + meta.bizPct + '%</span><span>' + esc(t(ui.ch1_tech_label, lang)) + ' ' + meta.techPct + '%</span></div></div>'
      + '<div><div class="mono-badge" style="margin-bottom:6px">' + esc(t(ui.ch1_partners_label, lang)) + '</div><div class="partner-chips">' + partnersHtml + '</div></div>'
      + '</div></div>'
      + '<div class="two-col">' + pointsHtml + '</div></div>';
  }

  function renderCh2(ch, state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var bottlenecksHtml = ch.bottlenecks.map(function (b) {
      return '<div class="surface-card"><span class="mono-badge">' + esc(b.num) + '</span><h3 style="margin:8px 0 8px;font-size:var(--text-lg)">' + esc(t(b.title, lang)) + '</h3><p style="margin:0;color:var(--ink-secondary);font-size:var(--text-sm)">' + escRich(t(b.body, lang)) + '</p></div>';
    }).join('');

    var demoRows = data.enrichment.ch2_demo_vs_prod;
    var tableHtml = '<table class="matrix-table"><thead><tr><th>' + esc(t(ui.ch3_col_axis, lang)) + '</th><th>' + esc(t(ui.ch2_demo_col, lang)) + '</th><th>' + esc(t(ui.ch2_prod_col, lang)) + '</th></tr></thead><tbody>'
      + demoRows.map(function (r) {
        return '<tr><td><strong>' + esc(t(r.dim, lang)) + '</strong></td><td>' + esc(t(r.demo, lang)) + '</td><td>' + esc(t(r.prod, lang)) + '</td></tr>';
      }).join('') + '</tbody></table>'
      + '<div class="matrix-cards-mobile">' + demoRows.map(function (r) {
        return '<div class="surface-card"><strong>' + esc(t(r.dim, lang)) + '</strong><p style="margin:6px 0 4px;font-size:var(--text-sm);color:var(--ink-secondary)">' + esc(t(ui.ch2_demo_col, lang)) + ': ' + esc(t(r.demo, lang)) + '</p><p style="margin:0;font-size:var(--text-sm)">' + esc(t(ui.ch2_prod_col, lang)) + ': ' + esc(t(r.prod, lang)) + '</p></div>';
      }).join('') + '</div>';

    var checkedCount = state.pocChecks.filter(Boolean).length;
    var verdictKey = checkedCount <= 1 ? 'nogo' : (checkedCount <= 3 ? 'conditional' : 'go');
    var verdict = ui.ch2_verdicts[verdictKey];
    var itemsHtml = ch.rubric.items.map(function (item, i) {
      var on = Boolean(state.pocChecks[i]);
      return '<button type="button" class="check-item" role="checkbox" aria-checked="' + (on ? 'true' : 'false') + '" data-action="toggle-poc" data-index="' + i + '">'
        + '<span class="check-box" aria-hidden="true">' + (on ? '&#10003;' : '') + '</span>'
        + '<span><strong style="display:block;margin-bottom:4px">' + esc(t(item.label, lang)) + '</strong><span style="font-size:var(--text-sm);color:var(--ink-secondary)">' + escRich(t(item.detail, lang)) + '</span></span>'
        + '</button>';
    }).join('');

    return '<div class="section-stack">'
      + '<div class="three-col">' + bottlenecksHtml + '</div>'
      + '<div><h2 class="sub-heading">' + esc(t(ui.ch2_matrix_title, lang)) + '</h2>' + tableHtml + '</div>'
      + '<div class="surface-card">'
      + '<div class="scenario-meta-row" style="margin-bottom:12px"><h2 class="sub-heading" style="margin:0">' + esc(t(ch.rubric.title, lang)) + '</h2>'
      + '<div class="cta-row" style="margin-top:0"><button type="button" class="util-btn" data-action="poc-all">' + esc(t(ui.ch2_check_all, lang)) + '</button>'
      + '<button type="button" class="util-btn" data-action="poc-reset">' + esc(t(ui.ch2_reset_checks, lang)) + '</button></div></div>'
      + '<div class="checklist-grid">' + itemsHtml + '</div>'
      + '<div class="verdict-banner is-' + verdictKey + '" aria-live="polite">'
      + '<span class="mono-badge" style="color:inherit">' + esc(t(ui.ch2_verdict_label, lang)) + ' &middot; ' + checkedCount + ' / 4</span>'
      + '<div style="font-weight:700;margin-top:4px">' + esc(t(verdict.title, lang)) + '</div>'
      + '<div style="font-size:var(--text-sm);opacity:0.92">' + esc(t(verdict.desc, lang)) + '</div></div>'
      + '</div></div>';
  }

  function renderCh3(ch, state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var lens = state.ch3Lens;
    var lensesHtml = ui.ch3_lenses.map(function (l) {
      return '<button type="button" class="lens-pill' + (lens === l.id ? ' is-active' : '') + '" data-action="set-lens" data-lens="' + esc(l.id) + '">' + esc(t(l.label, lang)) + '</button>';
    }).join('');

    var rowsHtml = ch.comparison.rows.map(function (r, i) {
      var meta = data.enrichment.ch3_row_meta[i];
      var match = lens === 'all' || meta.lenses.indexOf(lens) !== -1;
      var cls = lens === 'all' ? '' : (match ? ' is-emph' : ' is-dimmed');
      return '<tr class="' + cls + '"><td><strong>' + esc(t(r.axis, lang)) + '</strong></td><td>' + escRich(t(r.detail, lang)) + '</td><td style="color:var(--ink-secondary)">' + esc(t(meta.closed, lang)) + '</td></tr>';
    }).join('');

    var mobileHtml = ch.comparison.rows.map(function (r, i) {
      var meta = data.enrichment.ch3_row_meta[i];
      var match = lens === 'all' || meta.lenses.indexOf(lens) !== -1;
      return '<div class="surface-card" style="opacity:' + (match ? '1' : '0.45') + '">'
        + '<strong>' + esc(t(r.axis, lang)) + '</strong>'
        + '<p style="margin:8px 0 6px;font-size:var(--text-sm)"><span class="mono-badge">Mistral</span> ' + escRich(t(r.detail, lang)) + '</p>'
        + '<p style="margin:0;font-size:var(--text-sm);color:var(--ink-secondary)">' + esc(t(ui.ch3_col_closed, lang)) + ': ' + esc(t(meta.closed, lang)) + '</p></div>';
    }).join('');

    return '<div class="section-stack">'
      + '<div><h2 class="sub-heading">' + esc(t(ch.comparison.title, lang)) + '</h2>'
      + '<div class="lens-bar"><span class="mono-badge">' + esc(t(ui.ch3_lens_label, lang)) + '</span>' + lensesHtml + '</div>'
      + '<table class="matrix-table"><thead><tr><th>' + esc(t(ui.ch3_col_axis, lang)) + '</th><th>' + esc(t(ui.ch3_col_mistral, lang)) + '</th><th>' + esc(t(ui.ch3_col_closed, lang)) + '</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>'
      + '<div class="matrix-cards-mobile">' + mobileHtml + '</div></div>'
      + '<div class="two-col">'
      + '<div class="surface-card" style="border-left:2px solid var(--accent-ku)"><h3 class="sub-heading" style="font-size:var(--text-lg)">' + esc(t(ch.korea_fit.heading, lang)) + '</h3><p style="margin:0;color:var(--ink-secondary)">' + escRich(t(ch.korea_fit.body, lang)) + '</p></div>'
      + '<div class="surface-card" style="border-left:2px solid var(--accent-primary)"><h3 class="sub-heading" style="font-size:var(--text-lg)">' + esc(t(ch.signal_filter.heading, lang)) + '</h3><p style="margin:0;color:var(--ink-secondary)">' + escRich(t(ch.signal_filter.body, lang)) + '</p></div>'
      + '</div></div>';
  }

  function renderCh4(ch, state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var arcHtml = ch.career_arc.map(function (st, i, arr) {
      var cls = 'surface-card arc-stage-card' + (i === 0 ? ' is-ku-origin' : (i === arr.length - 1 ? ' is-mistral-now' : ''));
      return '<div class="' + cls + '">'
        + '<span class="mono-badge">0' + (i + 1) + '</span>'
        + '<h3 style="margin:0;font-size:var(--text-lg)">' + esc(t(st.stage, lang)) + '</h3>'
        + '<div><span class="arc-sub-label">' + esc(t(ui.ch4_changed_label, lang)) + '</span><span style="font-size:var(--text-sm);color:var(--ink-secondary)">' + escRich(t(st.changed, lang)) + '</span></div>'
        + '<div><span class="arc-sub-label" style="color:var(--accent-text)">' + esc(t(ui.ch4_transferred_label, lang)) + '</span><span style="font-size:var(--text-sm)">' + escRich(t(st.transferred, lang)) + '</span></div>'
        + '</div>';
    }).join('');

    var wrapperPts = (data.enrichment.ch4_wrapper_points[lang] || []).map(function (p) {
      return '<li style="margin-bottom:6px">' + esc(p) + '</li>';
    }).join('');

    var stepsHtml = ch.killer_project.steps.map(function (s) {
      return '<div class="killer-step"><span class="killer-step-num">' + esc(s.step) + '</span><span>' + escRich(t(s.text, lang)) + '</span></div>';
    }).join('');

    var extraHtml = ch.extra_tracks.map(function (tr) {
      return '<div class="surface-card"><span class="pill-tag is-ku">' + esc(t(tr.audience, lang)) + '</span><p style="margin:12px 0 0;color:var(--ink-secondary)">' + escRich(t(tr.advice, lang)) + '</p></div>';
    }).join('');

    return '<div class="section-stack">'
      + '<div><h2 class="sub-heading">' + esc(t(ui.ch4_arc_title, lang)) + '</h2><div class="career-arc-grid">' + arcHtml + '</div></div>'
      + '<div class="surface-card"><h2 class="sub-heading" style="font-size:var(--text-lg)">' + esc(t(ch.tech_bar.heading, lang)) + '</h2><p style="margin:0;color:var(--ink-secondary)">' + escRich(t(ch.tech_bar.body, lang)) + '</p></div>'
      + '<div><span class="pill-tag is-flame">' + esc(t(ch.killer_project.badge, lang)) + '</span>'
      + '<h2 class="sub-heading" style="margin-top:10px">' + esc(t(ch.killer_project.headline, lang)) + '</h2>'
      + '<div class="two-col">'
      + '<div class="surface-card" style="background:var(--bg-subtle)"><h3 style="margin:0 0 10px;font-size:var(--text-lg);color:var(--ink-secondary)">' + esc(t(ui.ch4_wrapper_title, lang)) + '</h3><ul style="margin:0;padding-left:18px;color:var(--ink-secondary);font-size:var(--text-sm)">' + wrapperPts + '</ul></div>'
      + '<div class="surface-card" style="border-top:2px solid var(--accent-primary)"><h3 style="margin:0;font-size:var(--text-lg)">' + esc(t(ui.ch4_eval_title, lang)) + '</h3><div class="killer-steps">' + stepsHtml + '</div></div>'
      + '</div></div>'
      + '<div class="two-col">' + extraHtml + '</div></div>';
  }

  function renderCh5(ch, state, data, deepAnswers) {
    var lang = state.lang;
    var ui = data.ui;
    var gate = data.act3_reveal.spoiler_gate;
    var cards = getDeepCards(data, deepAnswers);
    var visitedMap = state.visitedDeepCards || {};
    var inlineMode = Boolean(state.ch5InlineMode);
    var allOpen = cards.every(function (c) { return Boolean(state.openCards[c.id]); });

    var viewControls = '<div class="cta-row" style="margin-top:0;justify-content:space-between">'
      + '<div class="cta-row" style="margin-top:0">'
      + '<button type="button" class="util-btn" data-action="set-ch5-mode" data-mode="grid" aria-pressed="' + (!inlineMode ? 'true' : 'false') + '">' + esc(t(ui.ch5_view_grid, lang)) + '</button>'
      + '<button type="button" class="util-btn" data-action="set-ch5-mode" data-mode="inline" aria-pressed="' + (inlineMode ? 'true' : 'false') + '">' + esc(t(ui.ch5_view_inline, lang)) + '</button>'
      + '</div>'
      + (inlineMode ? '<button type="button" class="util-btn" data-action="cards-toggle-all">' + esc(allOpen ? t(ui.ch5_collapse_all, lang) : t(ui.ch5_expand_all, lang)) + '</button>' : '')
      + '</div>';

    var contentHtml = '';
    if (inlineMode) {
      contentHtml = '<div class="accordion-list">' + cards.map(function (c, i) {
        var open = Boolean(state.openCards[c.id]);
        var visited = Boolean(visitedMap[c.id]);
        var bodyText = c.answer ? t(c.answer, lang) : t(c.detail, lang);
        var isDraft = c.status === 'personal_draft';
        var tagText = c.tag ? t(c.tag, lang) : '';
        return '<div class="accordion-item' + (open ? ' is-open' : '') + '">'
          + '<button type="button" class="accordion-trigger" data-action="toggle-card" data-id="' + esc(c.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '">'
          + '<span class="mono-badge"><span class="visited-dot' + (visited ? '' : ' is-unvisited') + '" aria-hidden="true"></span>Q' + (i + 1) + '</span>'
          + '<span><strong style="display:block">' + esc(t(c.question, lang)) + '</strong></span>'
          + '<span class="pill-tag">' + esc(tagText) + ' ' + (open ? '&minus;' : '+') + '</span>'
          + '</button>'
          + '<div class="accordion-panel"><div class="accordion-inner"><div class="accordion-body">'
          + (isDraft ? '<span class="draft-pill">' + esc(t(ui.ch5_draft_badge, lang)) + '</span>' : '')
          + (c.short_answer ? '<p class="accordion-short">' + escRich(t(c.short_answer, lang)) + '</p>' : '')
          + renderParagraphs(bodyText)
          + '</div></div></div></div>';
      }).join('') + '</div>';
    } else {
      contentHtml = '<div class="deep-grid">' + cards.map(function (c, i) {
        var visited = Boolean(visitedMap[c.id]);
        var tagText = c.tag ? t(c.tag, lang) : '';
        return '<button type="button" class="deep-card' + (visited ? ' is-visited' : '') + '" data-action="open-deep-modal" data-id="' + esc(c.id) + '">'
          + '<div class="deep-card-head">'
          + '<span class="mono-badge">Q' + (i + 1) + '</span>'
          + '<span class="pill-tag">' + esc(tagText) + '</span>'
          + '</div>'
          + '<p class="deep-card-title">' + esc(t(c.question, lang)) + '</p>'
          + '<div class="deep-card-foot">'
          + '<span>' + esc(visited ? t(ui.ch5_visited, lang) : t(ui.ch5_open_card, lang)) + '</span>'
          + '<span class="visited-dot' + (visited ? '' : ' is-unvisited') + '" aria-label="' + esc(visited ? t(ui.ch5_visited, lang) : t(ui.ch5_open_card, lang)) + '"></span>'
          + '</div></button>';
      }).join('') + '</div>';
    }

    return '<div class="section-stack">'
      + viewControls
      + contentHtml
      + '<div class="curtain-gate">'
      + '<div><span class="mono-badge" style="color:var(--orange-300)">' + esc(t(gate.badge, lang)) + '</span><p>' + esc(t(gate.prompt, lang)) + '</p></div>'
      + '<button type="button" class="btn-primary" data-action="open-curtain">' + esc(t(gate.button, lang)) + '</button>'
      + '</div></div>';
  }

  function renderAct2(state, data, deepAnswers) {
    var lang = state.lang;
    var ui = data.ui;
    var idx = state.route.index;
    var ch = data.act2_chapters[idx];
    var shortLabels = ui.chapter_short_labels[lang] || [];
    var visitedCh = state.visitedChapters || {};

    var tabsHtml = data.act2_chapters.map(function (c, ci) {
      var isVisited = Boolean(visitedCh[ci]);
      return '<button type="button" role="tab" class="chapter-tab" aria-selected="' + (ci === idx ? 'true' : 'false') + '" data-nav="#act2/' + (ci + 1) + '">'
        + (isVisited ? '<span class="visited-dot" aria-hidden="true"></span>' : '')
        + esc(shortLabels[ci] || c.number) + '</button>';
    }).join('');

    var tagsHtml = (ch.audience_tags[lang] || []).map(function (tg) {
      return '<span class="pill-tag is-ku">' + esc(tg) + '</span>';
    }).join('');

    var body = '';
    if (idx === 0) body = renderCh1(ch, state, data);
    else if (idx === 1) body = renderCh2(ch, state, data);
    else if (idx === 2) body = renderCh3(ch, state, data);
    else if (idx === 3) body = renderCh4(ch, state, data);
    else body = renderCh5(ch, state, data, deepAnswers);

    return '<section>'
      + '<p class="eyebrow">' + esc(t(ui.act2_eyebrow, lang)) + ' &middot; ' + esc(ch.number) + ' / 05</p>'
      + '<div class="chapter-tabs" role="tablist">' + tabsHtml + '</div>'
      + '<div role="tabpanel">'
      + '<div class="tag-row">' + tagsHtml + '</div>'
      + '<h1 class="section-title">' + esc(t(ch.title, lang)) + '</h1>'
      + '<p class="lead-copy">' + escRich(t(ch.lead, lang)) + '</p>'
      + body
      + '<div class="cta-row" style="justify-content:space-between;margin-top:32px">'
      + (idx > 0 ? '<button type="button" class="btn-secondary" data-nav="#act2/' + idx + '">' + esc(t(ui.prev_chapter, lang)) + '</button>' : '<span></span>')
      + (idx < 4 ? '<button type="button" class="btn-primary" data-nav="#act2/' + (idx + 2) + '">' + esc(t(ui.next_chapter, lang)) + '</button>' : '<span></span>')
      + '</div></div></section>';
  }

  function renderAct3(state, data) {
    var lang = state.lang;
    var ui = data.ui;
    var r = data.act3_reveal;
    var activeAgentIdx = state.selectedAgent;
    var activeAgent = r.pipeline.agents[activeAgentIdx] || r.pipeline.agents[0];
    var whyList = data.enrichment.act3_agent_why[lang] || [];

    var humanItems = (r.split.human.items[lang] || []).map(function (it) { return '<li style="margin-bottom:8px">' + escRich(it) + '</li>'; }).join('');
    var aiItems = (r.split.ai.items[lang] || []).map(function (it) { return '<li style="margin-bottom:8px">' + escRich(it) + '</li>'; }).join('');

    var nodesHtml = r.pipeline.agents.map(function (ag, i) {
      return '<button type="button" class="pipeline-node' + (i === activeAgentIdx ? ' is-active' : '') + '" data-action="select-agent" data-index="' + i + '" aria-pressed="' + (i === activeAgentIdx ? 'true' : 'false') + '">'
        + '<span class="mono-badge">' + esc(ag.step) + '</span>'
        + '<strong style="font-size:var(--text-sm)">' + esc(t(ag.name, lang)) + '</strong>'
        + '</button>';
    }).join('');

    var pointsHtml = r.unifying_punchline.points.map(function (pt) {
      return '<div class="surface-card"><h3 style="margin:0 0 8px;font-size:var(--text-lg)">' + esc(t(pt.title, lang)) + '</h3><p style="margin:0;color:var(--ink-secondary);font-size:var(--text-sm)">' + escRich(t(pt.body, lang)) + '</p></div>';
    }).join('');

    return '<section class="section-stack">'
      + '<div class="aura-frame">' + cornerDots()
      + '<p class="eyebrow" style="margin:0">' + esc(t(ui.act3_eyebrow, lang)) + '</p>'
      + '<h1 class="display-title">' + esc(t(r.headline, lang)) + '</h1>'
      + '<p class="lead-copy" style="margin-bottom:0">' + escRich(t(r.subhead, lang)) + '</p></div>'
      + '<div class="two-col">'
      + '<div class="surface-card" style="border-top:2px solid var(--accent-ku)"><span class="pill-tag is-ku">' + esc(t(r.split.human.badge, lang)) + '</span><ul style="margin:14px 0 0;padding-left:18px;color:var(--ink-secondary)">' + humanItems + '</ul></div>'
      + '<div class="surface-card" style="border-top:2px solid var(--accent-primary)"><span class="pill-tag is-flame">' + esc(t(r.split.ai.badge, lang)) + '</span><ul style="margin:14px 0 0;padding-left:18px;color:var(--ink-secondary)">' + aiItems + '</ul></div>'
      + '</div>'
      + '<div class="surface-card pipeline-flow">'
      + '<div><h2 class="sub-heading" style="margin-bottom:4px">' + esc(t(r.pipeline.title, lang)) + '</h2><p style="margin:0;font-size:var(--text-sm);color:var(--ink-secondary)">' + esc(t(ui.act3_pipeline_hint, lang)) + '</p></div>'
      + '<div class="orchestrator-box"><span class="mono-badge">' + esc(t(ui.act3_orchestrator_badge, lang)) + '</span><strong>' + esc(t(r.pipeline.orchestrator, lang)) + '</strong></div>'
      + '<div class="pipeline-nodes">' + nodesHtml + '</div>'
      + '<div class="pipeline-inspector" aria-live="polite">'
      + '<span class="mono-badge">' + esc(activeAgent.step) + ' &middot; ' + esc(t(activeAgent.name, lang)) + '</span>'
      + '<p style="margin:8px 0 6px"><strong>' + esc(t(ui.act3_inspector_mandate, lang)) + ':</strong> ' + esc(t(activeAgent.role, lang)) + '</p>'
      + '<p style="margin:0;font-size:var(--text-sm);color:var(--ink-secondary)"><strong>' + esc(t(ui.act3_inspector_why, lang)) + ':</strong> ' + esc(whyList[activeAgentIdx] || '') + '</p>'
      + '</div></div>'
      + '<div class="prompt-viewer' + (state.promptExpanded ? ' is-expanded' : '') + '">'
      + '<div class="prompt-bar"><div><strong style="font-size:var(--text-sm)">' + esc(t(r.sanitized_prompt.title, lang)) + '</strong> <span class="pill-tag is-flame" style="margin-left:6px">' + esc(t(ui.act3_prompt_badge, lang)) + '</span></div>'
      + '<div class="cta-row" style="margin-top:0">'
      + '<button type="button" class="util-btn" data-action="toggle-prompt">' + esc(state.promptExpanded ? t(ui.act3_prompt_collapse, lang) : t(ui.act3_prompt_expand, lang)) + '</button>'
      + '<button type="button" class="util-btn" data-action="copy-prompt">' + esc(state.promptCopied ? t(ui.act3_prompt_copied, lang) : t(ui.act3_prompt_copy, lang)) + '</button>'
      + '</div></div>'
      + '<pre class="prompt-code">' + esc(t(r.sanitized_prompt.code, lang)) + '</pre></div>'
      + '<div class="aura-frame thesis-banner">' + cornerDots()
      + '<span class="mono-badge">' + esc(t(r.unifying_punchline.badge, lang)) + '</span>'
      + '<div class="two-col">' + pointsHtml + '</div>'
      + '<p class="final-statement">' + escRich(t(r.unifying_punchline.final_statement, lang)) + '</p>'
      + '<p class="signoff">' + esc(t(r.unifying_punchline.closing_signoff, lang)) + '</p>'
      + '</div>'
      + '<div class="cta-row">'
      + '<button type="button" class="btn-secondary" data-nav="#act2/1">' + esc(t(ui.act3_back_act2, lang)) + '</button>'
      + '<button type="button" class="btn-ghost" data-action="restart-act1">' + esc(t(ui.act3_restart_act1, lang)) + '</button>'
      + '</div></section>';
  }

  function renderFooter(state, data) {
    var lang = state.lang;
    var ui = data.ui;
    return '<div class="footer-inner">'
      + '<span>' + esc(t(ui.footer_org, lang)) + '</span>'
      + '<div class="footer-actions">'
      + '<button type="button" class="footer-link-btn" data-action="toggle-shortcuts">' + esc(t(ui.footer_shortcuts, lang)) + '</button>'
      + '<button type="button" class="footer-curtain-dot" data-action="open-curtain" aria-label="' + esc(t(ui.footer_curtain_btn, lang)) + '">&middot;</button>'
      + '</div></div>';
  }

  function renderDeepModal(state, data, deepAnswers) {
    if (!state.activeDeepCardId) return '';
    var lang = state.lang;
    var ui = data.ui;
    var cards = getDeepCards(data, deepAnswers);
    var idx = cards.findIndex(function (c) { return c.id === state.activeDeepCardId; });
    if (idx === -1) return '';
    var c = cards[idx];
    var bodyText = c.answer ? t(c.answer, lang) : t(c.detail, lang);
    var isDraft = c.status === 'personal_draft';
    var tagText = c.tag ? t(c.tag, lang) : '';

    return '<div class="modal-backdrop" data-action="close-deep-modal" role="dialog" aria-modal="true" aria-label="' + esc(t(c.question, lang)) + '">'
      + '<div class="deep-modal-card" data-stop-prop="true">'
      + '<div class="modal-head" style="margin-bottom:0">'
      + '<div class="tag-row" style="margin-bottom:0"><span class="mono-badge">Q' + (idx + 1) + ' / ' + cards.length + '</span><span class="pill-tag is-ku">' + esc(tagText) + '</span></div>'
      + '<button type="button" class="util-btn" data-action="close-deep-modal">' + esc(t(ui.modal_close, lang)) + '</button>'
      + '</div>'
      + '<h2 class="deep-modal-title">' + esc(t(c.question, lang)) + '</h2>'
      + (isDraft ? '<span class="draft-pill">' + esc(t(ui.ch5_draft_badge, lang)) + '</span>' : '')
      + (c.short_answer ? '<p class="accordion-short">' + escRich(t(c.short_answer, lang)) + '</p>' : '')
      + '<div class="deep-modal-body">' + renderParagraphs(bodyText) + '</div>'
      + '<div class="deep-modal-foot">'
      + '<button type="button" class="btn-secondary" data-action="deep-modal-step" data-delta="-1">' + esc(t(ui.ch5_prev_q, lang)) + '</button>'
      + '<button type="button" class="btn-secondary" data-action="deep-modal-step" data-delta="1">' + esc(t(ui.ch5_next_q, lang)) + '</button>'
      + '</div></div></div>';
  }

  function renderShortcutsModal(state, data) {
    if (!state.showShortcuts) return '';
    var lang = state.lang;
    var ui = data.ui;
    var rows = ui.shortcuts_list.map(function (s) {
      return '<div class="shortcut-row"><span>' + esc(t(s.desc, lang)) + '</span><kbd class="kbd-chip">' + esc(s.key) + '</kbd></div>';
    }).join('');
    return '<div class="modal-backdrop" data-action="close-modal" role="dialog" aria-modal="true" aria-label="' + esc(t(ui.modal_shortcuts_title, lang)) + '">'
      + '<div class="modal-card" data-stop-prop="true">'
      + '<div class="modal-head"><h2 style="margin:0;font-size:var(--text-lg)">' + esc(t(ui.modal_shortcuts_title, lang)) + '</h2>'
      + '<button type="button" class="util-btn" data-action="close-modal">' + esc(t(ui.modal_close, lang)) + '</button></div>'
      + rows + '</div></div>';
  }

  var api = {
    esc: esc,
    escRich: escRich,
    t: t,
    renderParagraphs: renderParagraphs,
    renderTopbar: renderTopbar,
    renderIntro: renderIntro,
    renderAct1: renderAct1,
    renderAct2: renderAct2,
    renderAct3: renderAct3,
    renderFooter: renderFooter,
    renderDeepModal: renderDeepModal,
    renderShortcutsModal: renderShortcutsModal
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.FCC_COMPONENTS = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
