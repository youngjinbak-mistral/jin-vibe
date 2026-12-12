const assert = require('assert');
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const ALL_FILES = ['index.html', 'styles.css', 'data.js', 'deep-answers.js', 'components.js', 'app.js', 'app.test.cjs', 'README.md'];
const data = require('./data.js');
const deepAnswers = require('./deep-answers.js');
const comp = require('./components.js');
const app = require('./app.js');

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log('PASS:', name);
  } catch (err) {
    console.error('FAIL:', name);
    console.error(err);
    process.exitCode = 1;
  }
}

function checkNoUndefinedBilingual(obj, trail) {
  if (obj === undefined || obj === null) {
    throw new Error('Null/undefined at ' + trail);
  }
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => checkNoUndefinedBilingual(v, trail + '[' + i + ']'));
    return;
  }
  if (typeof obj === 'object') {
    const keys = Object.keys(obj);
    if (keys.includes('ko') || keys.includes('en')) {
      assert.strictEqual(typeof obj.ko, typeof obj.en, 'Type mismatch ko/en at ' + trail);
      if (typeof obj.ko === 'string') {
        assert.ok(obj.ko.trim().length > 0, 'Empty ko at ' + trail);
        assert.ok(obj.en.trim().length > 0, 'Empty en at ' + trail);
      } else if (Array.isArray(obj.ko)) {
        assert.strictEqual(obj.ko.length, obj.en.length, 'Array length mismatch ko/en at ' + trail);
      }
    }
    keys.forEach((k) => checkNoUndefinedBilingual(obj[k], trail + '.' + k));
  }
}

test('Data integrity, preserved Youngjin edits & EN sync in deep-answers.js and data.js', () => {
  checkNoUndefinedBilingual(data, 'data');
  checkNoUndefinedBilingual(deepAnswers, 'deepAnswers');

  assert.strictEqual(data.meta.speaker.role.ko, 'Mistral AI · Deployment Strategist');
  assert.strictEqual(data.meta.speaker.role.en, 'Mistral AI · Deployment Strategist');
  assert.ok(data.intro.body.ko.includes('여러분이 보내주신 질문들에 답하겠습니다.'));
  assert.ok(data.act1_scenarios[0].synthesis.takeaway.ko.startsWith('대학 진학을 부정하는 이야기가 아닙니다.'));
  assert.ok(data.act1_scenarios[0].synthesis.takeaway.en.startsWith('This is not a critique of going to university.'));

  const byId = Object.fromEntries(deepAnswers.map((c) => [c.id, c]));
  assert.strictEqual(deepAnswers.length, 6);
  deepAnswers.forEach((c) => {
    assert.strictEqual(c.status, 'final');
    assert.strictEqual('author_note' in c, false, 'author_note must be removed from ' + c.id);
  });
  assert.strictEqual(byId['q-tacit'].short_answer.ko, '이해가 처음, 구조화는 귀납적으로, 반복적 리뷰.');
  assert.strictEqual(byId['q-tacit'].short_answer.en, 'Understand first, structure inductively, iterate and review.');
  assert.ok(byId['q-tacit'].answer.ko.includes('충분한 이해가 선행돼야만'));
  assert.ok(byId['q-tacit'].answer.en.includes('Deep understanding has to come first'));
  assert.ok(byId['q-unknowns'].answer.ko.endsWith('근데, 뭘 알고 싶은 건가요?'));
  assert.ok(byId['q-unknowns'].answer.en.endsWith('But first, what is it that you actually want to know?'));
  assert.strictEqual(byId['q-living'].short_answer.ko, '기준이 스스로에게 있지 않은 한은 답이 없습니다.');
  assert.strictEqual(byId['q-living'].short_answer.en, 'Unless the standard comes from yourself, there is no real answer.');
  assert.ok(byId['q-living'].answer.ko.startsWith('잘 사는 게 뭘까요?'));
  assert.ok(byId['q-living'].answer.en.startsWith('What does it even mean to live well?'));

  const bundle = ['data.js', 'deep-answers.js', 'components.js', 'app.js']
    .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
    .join('\n');
  assert.strictEqual(/초안입니다|Personal draft/i.test(bundle), false, 'Draft note text leaked');

  assert.strictEqual(data.act1_scenarios.length, 3);
  assert.strictEqual(data.act2_chapters.length, 5);
  assert.strictEqual(data.act2_chapters[0].role_map.roles.length, 5);
  assert.strictEqual(data.act2_chapters[1].bottlenecks.length, 3);
  assert.strictEqual(data.act2_chapters[1].rubric.items.length, 4);
  assert.strictEqual(data.act2_chapters[2].comparison.rows.length, 4);
  assert.strictEqual(data.meta.speaker.arc.ko.length, 6);
  assert.strictEqual(data.act2_chapters[3].career_arc.length, 6);
  assert.strictEqual(data.act3_reveal.pipeline.agents.length, 5);
});

test('Privacy & confidentiality audit: zero student PII, zero confidential client names, zero model names in Act 3', () => {
  const bundle = ['index.html', 'styles.css', 'data.js', 'deep-answers.js', 'components.js', 'app.js']
    .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
    .join('\n');
  assert.strictEqual(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(bundle), false, 'Email detected');
  assert.strictEqual(/010-\d{3,4}-\d{4}/.test(bundle), false, 'Korean phone number detected');
  ['KB국민', '신한은행', '하나은행', '우리은행', '삼성전자', '현대차', '네이버클라우드'].forEach((term) => {
    assert.strictEqual(bundle.includes(term), false, 'Unexpected confidential client term: ' + term);
  });
  const act3Json = JSON.stringify({
    reveal: data.act3_reveal,
    why: data.enrichment.act3_agent_why,
  });
  assert.strictEqual(/모델 5개|5-모델|5-Model|Split across 5 models/i.test(act3Json), false, 'Model-split phrasing leaked in Act 3');
  assert.strictEqual(/서사\(|디자인\(|코드\(|리뷰\(|배포\(/i.test(act3Json), false, 'Parenthetical model name leaked in Act 3');
  assert.ok(data.ui.footer_org.ko.includes('공식 입장이 아닙니다'));
  assert.ok(data.ui.footer_org.en.includes('not official Mistral AI positions'));
});

test('Zero code comments, zero em dashes or prose double-hyphens across all 8 files & relative asset paths', () => {
  ALL_FILES.forEach((f) => {
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    assert.strictEqual(/[\u2014\u2015]/.test(src), false, 'Em dash found in ' + f);
  });
  ['data.js', 'deep-answers.js'].forEach((f) => {
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    assert.strictEqual(/\s--\s/.test(src), false, 'Prose double-hyphen found in ' + f);
  });

  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  assert.strictEqual(/<!--/.test(html), false, 'HTML comment found');
  assert.ok(html.includes('href="./styles.css"'));
  assert.ok(html.includes('src="./data.js"'));
  assert.ok(html.includes('src="./deep-answers.js"'));
  assert.ok(html.includes('src="./components.js"'));
  assert.ok(html.includes('src="./app.js"'));
  assert.strictEqual(/href="\/|src="\//.test(html), false, 'Root-absolute local path found');

  const css = fs.readFileSync(path.join(DIR, 'styles.css'), 'utf8');
  assert.strictEqual(/\/\*/.test(css), false, 'CSS comment found');

  ['data.js', 'deep-answers.js', 'components.js', 'app.js', 'app.test.cjs'].forEach((f) => {
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    assert.strictEqual(/\/\*/.test(src), false, 'Block comment in ' + f);
    assert.strictEqual(/(^|\s)\/\//.test(src), false, 'Line comment in ' + f);
  });
});

test('Editorial voice, Aura tokens, Zoom-friendly typography & 6-step career arc', () => {
  const contentBundle = ['index.html', 'data.js', 'deep-answers.js', 'components.js', 'app.js']
    .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
    .join('\n');
  ['골라보시죠', '털어놓', '공동창업자가 아니'].forEach((slop) => {
    assert.strictEqual(contentBundle.includes(slop), false, 'Forbidden AI-slop phrase found: ' + slop);
  });

  const ch4HtmlKo = comp.renderAct2(app.reduceState(app.createInitialState('ko'), { type: 'NAVIGATE', hash: '#act2/4' }, data, deepAnswers), data, deepAnswers);
  const ch4HtmlEn = comp.renderAct2(app.reduceState(app.createInitialState('en'), { type: 'NAVIGATE', hash: '#act2/4' }, data, deepAnswers), data, deepAnswers);
  ['고려대학교', '경영 컨설팅', '스타트업', '창업', '쿠팡 PO', 'Mistral AI'].forEach((step) => {
    assert.ok(ch4HtmlKo.includes(step), 'Missing KO career arc step: ' + step);
  });
  ['Korea University', 'Management Consulting', 'Startups', 'Founder', 'PO at Coupang', 'Mistral AI'].forEach((step) => {
    assert.ok(ch4HtmlEn.includes(step), 'Missing EN career arc step: ' + step);
  });

  const css = fs.readFileSync(path.join(DIR, 'styles.css'), 'utf8');
  assert.ok(css.includes('--cream-50'));
  assert.ok(css.includes('--steel-950'));
  assert.ok(css.includes('--orange-500'));
  assert.ok(css.includes('#8c1d40'));
  assert.ok(css.includes('--text-body: clamp(1.0625rem, 1.45vw, 1.25rem)'));
  assert.ok(css.includes('--text-body: clamp(1.2rem, 1.7vw, 1.42rem)'));
  assert.strictEqual(/box-shadow/i.test(css), false, 'box-shadow declaration found in styles.css');

  const topbarHtml = comp.renderTopbar(app.createInitialState('ko'), data);
  assert.ok(topbarHtml.includes('shape-rendering="crispEdges"'));
  assert.ok(topbarHtml.includes('var(--accent-ku)'));
});

test('Zero-spoiler Act 3 gate: hidden from topbar and discreet footer dot trigger', () => {
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  assert.ok(titleMatch && !/curtain|agent|코드|code/i.test(titleMatch[1]));

  ['ko', 'en'].forEach((lang) => {
    const s = app.createInitialState(lang);
    const topbar = comp.renderTopbar(s, data);
    assert.strictEqual(topbar.includes('#curtain'), false, 'Act 3 leaked into topbar in ' + lang);
    assert.strictEqual(topbar.includes('ACT 3'), false, 'ACT 3 label leaked into topbar in ' + lang);
    const footer = comp.renderFooter(s, data);
    assert.ok(footer.includes('footer-curtain-dot'));
    assert.strictEqual(/agent|prompt|에이전트|코드/i.test(footer), false, 'Spoiler leaked in footer');
    const sCh5 = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/5' }, data, deepAnswers);
    const ch5Html = comp.renderAct2(sCh5, data, deepAnswers);
    const gatePart = ch5Html.slice(ch5Html.indexOf('curtain-gate'));
    assert.strictEqual(/agent|prompt|에이전트|코드|한 줄도/i.test(gatePart), false, 'Spoiler leaked in Ch 5 gate');
  });
});

test('Act 1: Verdict pull-quotes, 1/2 choice shortcuts, live room voting & Peek alternate path', () => {
  let s = app.createInitialState('ko');
  s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act1/1' }, data, deepAnswers);
  const prePickHtml = comp.renderAct1(s, data);
  assert.ok(prePickHtml.includes('choice-keycap'));
  assert.deepStrictEqual(app.resolveKeyAction(s, '1', 'body'), { type: 'PICK_CHOICE', scenario: 0, choice: 'A' });
  assert.deepStrictEqual(app.resolveKeyAction(s, '2', 'body'), { type: 'PICK_CHOICE', scenario: 0, choice: 'B' });
  assert.strictEqual(app.resolveKeyAction(s, '1', 'input'), null);

  s = app.reduceState(s, { type: 'VOTE', scenario: 0, choice: 'A', delta: 2 }, data, deepAnswers);
  s = app.reduceState(s, { type: 'VOTE', scenario: 0, choice: 'B', delta: -1 }, data, deepAnswers);
  assert.deepStrictEqual(s.votes[0], { A: 2, B: 0 });
  s = app.reduceState(s, { type: 'VOTE_RESET', scenario: 0 }, data, deepAnswers);
  assert.deepStrictEqual(s.votes[0], { A: 0, B: 0 });

  [0, 1].forEach((scIdx) => {
    ['ko', 'en'].forEach((lang) => {
      let scState = app.reduceState(app.createInitialState(lang), { type: 'NAVIGATE', hash: '#act1/' + (scIdx + 1) }, data, deepAnswers);
      scState = app.reduceState(scState, { type: 'PICK_CHOICE', scenario: scIdx, choice: 'A' }, data, deepAnswers);
      const singleHtml = comp.renderAct1(scState, data);
      assert.ok(singleHtml.includes('verdict-quote'));
      assert.ok(singleHtml.includes(comp.esc(data.act1_scenarios[scIdx].choices[0].verdict[lang])));
      assert.ok(singleHtml.includes('beats-flow'));
      assert.strictEqual(singleHtml.includes('undefined'), false);

      scState = app.reduceState(scState, { type: 'TOGGLE_PEEK', scenario: scIdx }, data, deepAnswers);
      const peekHtml = comp.renderAct1(scState, data);
      assert.ok(peekHtml.includes('compare-grid'));
      assert.ok(peekHtml.includes(comp.esc(data.act1_scenarios[scIdx].choices[1].verdict[lang])));
    });
  });

  const shortcutHtml = comp.renderShortcutsModal(app.reduceState(s, { type: 'TOGGLE_SHORTCUTS' }, data, deepAnswers), data);
  assert.ok(shortcutHtml.includes('1 / 2'));
});

test('Act 1 Scenario 3: 650ms quiet-pause state, uncluttered dark stage & reduced-motion instant reveal', () => {
  ['A', 'B'].forEach((pick) => {
    ['ko', 'en'].forEach((lang) => {
      let s = app.createInitialState(lang);
      s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act1/3' }, data, deepAnswers);
      assert.strictEqual(app.getThemeForState(s, data), 'light');
      s = app.reduceState(s, { type: 'PICK_CHOICE', scenario: 2, choice: pick, reducedMotion: false }, data, deepAnswers);
      assert.strictEqual(app.getThemeForState(s, data), 'dark');
      assert.strictEqual(s.fourthWallStep, 0);
      assert.strictEqual(app.resolveKeyAction(s, '1', 'body'), null);
      const pausedHtml = comp.renderAct1(s, data);
      assert.ok(pausedHtml.includes('is-paused'));
      assert.strictEqual(pausedHtml.includes('choice-grid'), false);
      assert.strictEqual(pausedHtml.includes('vote-bar'), false);

      s = app.reduceState(s, { type: 'FW_ADVANCE' }, data, deepAnswers);
      assert.strictEqual(s.fourthWallStep, 1);
      assert.strictEqual((comp.renderAct1(s, data).match(/fw-line-enter/g) || []).length, 1);

      s = app.reduceState(s, { type: 'FW_SHOW_ALL' }, data, deepAnswers);
      assert.strictEqual(s.fourthWallStep, 4);
      const finalHtml = comp.renderAct1(s, data);
      const expectedEnding = lang === 'ko' ? '여러분도 마찬가지입니다.' : 'Same for you too.';
      assert.ok(finalHtml.includes(expectedEnding));
      assert.ok(finalHtml.includes('#act2/1'));

      let rmState = app.reduceState(app.createInitialState(lang), { type: 'NAVIGATE', hash: '#act1/3' }, data, deepAnswers);
      rmState = app.reduceState(rmState, { type: 'PICK_CHOICE', scenario: 2, choice: pick, reducedMotion: true }, data, deepAnswers);
      assert.strictEqual(rmState.fourthWallStep, 4);
    });
  });
});

test('Act 2: Visited dots, 5 chapters, non-linear Chapter 5 6-card grid, Deep Modal & SecurityError-safe storage', () => {
  const brokenStorage = {
    getItem() { const err = new Error('Blocked'); err.name = 'SecurityError'; throw err; },
    setItem() { const err = new Error('Blocked'); err.name = 'SecurityError'; throw err; }
  };
  assert.strictEqual(app.readStorage(brokenStorage, 'fcc_lang', 'ko'), 'ko');
  assert.strictEqual(app.writeStorage(brokenStorage, 'fcc_lang', 'en'), false);

  ['ko', 'en'].forEach((lang) => {
    let s = app.createInitialState(lang);
    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/1' }, data, deepAnswers);
    assert.strictEqual(s.visitedChapters[0], true);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('visited-dot'));

    s = app.reduceState(s, { type: 'SELECT_ROLE', index: 2 }, data, deepAnswers);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('75%'));

    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/2' }, data, deepAnswers);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-nogo'));
    s = app.reduceState(s, { type: 'TOGGLE_POC', index: 0 }, data, deepAnswers);
    s = app.reduceState(s, { type: 'TOGGLE_POC', index: 1 }, data, deepAnswers);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-conditional'));
    s = app.reduceState(s, { type: 'POC_SET_ALL', value: true }, data, deepAnswers);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-go'));

    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/3' }, data, deepAnswers);
    s = app.reduceState(s, { type: 'SET_LENS', lens: 'korea' }, data, deepAnswers);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-emph'));

    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/5' }, data, deepAnswers);
    const gridHtml = comp.renderAct2(s, data, deepAnswers);
    assert.ok(gridHtml.includes('deep-grid'));
    assert.strictEqual((gridHtml.match(/data-action="open-deep-modal"/g) || []).length, 6);

    s = app.reduceState(s, { type: 'OPEN_DEEP_MODAL', id: 'q-unknowns' }, data, deepAnswers);
    assert.strictEqual(s.activeDeepCardId, 'q-unknowns');
    assert.strictEqual(s.visitedDeepCards['q-unknowns'], true);
    const modalHtml = comp.renderDeepModal(s, data, deepAnswers);
    assert.ok(modalHtml.includes('deep-modal-card'));
    assert.ok(modalHtml.includes(comp.esc(deepAnswers[3].answer[lang])));

    assert.deepStrictEqual(app.resolveKeyAction(s, 'Escape', 'body'), { type: 'CLOSE_DEEP_MODAL' });
    assert.deepStrictEqual(app.resolveKeyAction(s, 'ArrowLeft', 'body'), { type: 'DEEP_MODAL_STEP', delta: -1 });
    assert.deepStrictEqual(app.resolveKeyAction(s, 'ArrowRight', 'body'), { type: 'DEEP_MODAL_STEP', delta: 1 });
    ['l', 'p', 'r', '1', '2', '?', ' '].forEach((k) => {
      assert.strictEqual(app.resolveKeyAction(s, k, 'body'), null, 'Key must be blocked in deep modal: ' + k);
    });

    s = app.reduceState(s, { type: 'DEEP_MODAL_STEP', delta: 1 }, data, deepAnswers);
    assert.strictEqual(s.activeDeepCardId, 'q-reflection');
    assert.strictEqual(s.visitedDeepCards['q-reflection'], true);

    s = app.reduceState(s, { type: 'CLOSE_DEEP_MODAL' }, data, deepAnswers);
    assert.strictEqual(s.activeDeepCardId, null);

    s = app.reduceState(s, { type: 'SET_CH5_MODE', mode: 'inline' }, data, deepAnswers);
    const inlineHtml = comp.renderAct2(s, data, deepAnswers);
    assert.ok(inlineHtml.includes('accordion-list'));
    s = app.reduceState(s, { type: 'CARDS_TOGGLE_ALL' }, data, deepAnswers);
    assert.strictEqual(Object.values(s.openCards).filter(Boolean).length, 6);
  });
});

test('Act 3: Broader headline & subhead, dark reveal, 5-agent inspector & closing thesis', () => {
  ['ko', 'en'].forEach((lang) => {
    let s = app.createInitialState(lang);
    s = app.reduceState(s, { type: 'OPEN_CURTAIN' }, data, deepAnswers);
    assert.strictEqual(s.curtainUnlocked, true);
    assert.strictEqual(app.getThemeForState(s, data), 'dark');
    s = app.reduceState(s, { type: 'SELECT_AGENT', index: 3 }, data, deepAnswers);
    s = app.reduceState(s, { type: 'TOGGLE_PROMPT' }, data, deepAnswers);
    const html = comp.renderAct3(s, data);
    assert.strictEqual(html.includes('undefined'), false);
    assert.strictEqual(/[\u2014\u2015]/.test(html), false);
    const expectedHeadline = lang === 'ko'
      ? '평범한 실행은 이제 끝났습니다. 자기 서사를 만들고 AI를 지휘하는 힘이 새로운 해자입니다.'
      : 'Business-as-usual execution is dead. Your narrative and directing AI are the new moat.';
    assert.ok(html.includes(comp.esc(expectedHeadline)));
    assert.ok(html.includes(comp.esc(data.act3_reveal.subhead[lang])));
    assert.ok(html.includes(comp.esc(data.act3_reveal.pipeline.agents[3].name[lang])));
    assert.ok(html.includes('is-expanded'));
  });
});

test('Key guards, multi-paragraph rendering, inline italics & localized titles', () => {
  let fwState = app.reduceState(app.createInitialState('en'), { type: 'NAVIGATE', hash: '#act1/3' }, data, deepAnswers);
  fwState = app.reduceState(fwState, { type: 'PICK_CHOICE', scenario: 2, choice: 'A', reducedMotion: false }, data, deepAnswers);
  assert.strictEqual(app.resolveKeyAction(fwState, ' ', 'button'), null);
  assert.strictEqual(app.resolveKeyAction(fwState, 'Enter', 'a'), null);
  assert.deepStrictEqual(app.resolveKeyAction(fwState, ' ', 'body'), { type: 'FW_ADVANCE' });

  const modalState = app.reduceState(fwState, { type: 'TOGGLE_SHORTCUTS' }, data, deepAnswers);
  assert.deepStrictEqual(app.resolveKeyAction(modalState, 'Escape', 'body'), { type: 'ESCAPE' });
  assert.deepStrictEqual(app.resolveKeyAction(modalState, '?', 'body'), { type: 'TOGGLE_SHORTCUTS' });
  ['ArrowLeft', 'ArrowRight', 'l', 'p', 'r', '1', '2', ' '].forEach((k) => {
    assert.strictEqual(app.resolveKeyAction(modalState, k, 'body'), null);
  });

  assert.strictEqual(comp.escRich('<script>*hi*</script>'), '&lt;script&gt;<em>hi</em>&lt;/script&gt;');
  assert.strictEqual(comp.renderParagraphs('One.\n\nTwo.'), '<p class="answer-para">One.</p><p class="answer-para">Two.</p>');
  assert.strictEqual(app.getDocumentTitle('ko'), 'F.C.C. · Mistral AI | 정답 없는 갈림길');
  assert.strictEqual(app.getDocumentTitle('en'), 'F.C.C. · Mistral AI | Decisions in the Blur');
});

console.log('\nTotal tests passed:', passed);
