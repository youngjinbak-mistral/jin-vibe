const assert = require('assert');
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const SPEC_PATH = '/tmp/fcc-spec/content-spec.json';
const ALL_FILES = ['index.html', 'styles.css', 'data.js', 'deep-answers.js', 'components.js', 'app.js', 'app.test.cjs', 'README.md'];
const data = require('./data.js');
const deepAnswers = require('./deep-answers.js');
const comp = require('./components.js');
const app = require('./app.js');
const rawSpec = fs.existsSync(SPEC_PATH) ? JSON.parse(fs.readFileSync(SPEC_PATH, 'utf8')) : null;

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

test('Data integrity: verbatim preservation of content-spec.json, KR/EN parity & 6-step career arc', () => {
  if (rawSpec) {
    assert.deepStrictEqual(data.meta, rawSpec.meta);
    assert.deepStrictEqual(data.intro, rawSpec.intro);
    assert.deepStrictEqual(data.act1_scenarios, rawSpec.act1_scenarios);
    assert.deepStrictEqual(data.act2_chapters, rawSpec.act2_chapters);
    assert.deepStrictEqual(data.act3_reveal, rawSpec.act3_reveal);
  }
  assert.ok(data.meta && data.intro && data.act1_scenarios && data.act2_chapters && data.act3_reveal);
  checkNoUndefinedBilingual(data, 'data');
  checkNoUndefinedBilingual(deepAnswers, 'deepAnswers');
  assert.strictEqual(data.act1_scenarios.length, 3);
  assert.strictEqual(data.act2_chapters.length, 5);
  assert.strictEqual(data.act2_chapters[0].role_map.roles.length, 5);
  assert.strictEqual(data.act2_chapters[1].bottlenecks.length, 3);
  assert.strictEqual(data.act2_chapters[1].rubric.items.length, 4);
  assert.strictEqual(data.act2_chapters[2].comparison.rows.length, 4);
  assert.strictEqual(data.meta.speaker.arc.ko.length, 6);
  assert.strictEqual(data.meta.speaker.arc.en.length, 6);
  assert.strictEqual(data.act2_chapters[3].career_arc.length, 6);
  assert.strictEqual(data.act2_chapters[3].killer_project.steps.length, 4);
  assert.strictEqual(data.act2_chapters[3].extra_tracks.length, 2);
  assert.strictEqual(data.act2_chapters[4].cards.length, 6);
  assert.strictEqual(deepAnswers.length, 6);
  assert.strictEqual(data.act3_reveal.pipeline.agents.length, 5);
});

test('Privacy & confidentiality audit: zero student PII and zero confidential client names', () => {
  const bundle = ['index.html', 'styles.css', 'data.js', 'deep-answers.js', 'components.js', 'app.js']
    .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
    .join('\n');
  assert.strictEqual(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(bundle), false, 'Email detected');
  assert.strictEqual(/010-\d{3,4}-\d{4}/.test(bundle), false, 'Korean phone number detected');
  ['KB국민', '신한은행', '하나은행', '우리은행', '삼성전자', '현대차', '네이버클라우드'].forEach((term) => {
    assert.strictEqual(bundle.includes(term), false, 'Unexpected confidential client term: ' + term);
  });
});

test('Zero code comments, zero em dashes across all 8 files & relative asset paths', () => {
  ALL_FILES.forEach((f) => {
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    assert.strictEqual(/[\u2014\u2015]/.test(src), false, 'Em dash found in ' + f);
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

test('Editorial voice, Seoul office founding member accuracy & Aura visual system audit', () => {
  const contentBundle = ['index.html', 'data.js', 'deep-answers.js', 'components.js', 'app.js']
    .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
    .join('\n');
  ['골라보시죠', '털어놓', '공동창업자가 아니'].forEach((slop) => {
    assert.strictEqual(contentBundle.includes(slop), false, 'Forbidden AI-slop phrase found: ' + slop);
  });
  assert.ok(data.meta.speaker.role.ko.includes('서울 오피스 창립 멤버'));
  assert.ok(data.meta.speaker.role.en.includes('Founding Member, Mistral AI Seoul Office'));

  const ch4HtmlKo = comp.renderAct2(app.reduceState(app.createInitialState('ko'), { type: 'NAVIGATE', hash: '#act2/4' }, data), data, deepAnswers);
  const ch4HtmlEn = comp.renderAct2(app.reduceState(app.createInitialState('en'), { type: 'NAVIGATE', hash: '#act2/4' }, data), data, deepAnswers);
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
  assert.strictEqual(/box-shadow/i.test(css), false, 'box-shadow declaration found in styles.css');

  const topbarHtml = comp.renderTopbar(app.createInitialState('ko'), data);
  assert.ok(topbarHtml.includes('shape-rendering="crispEdges"'));
  assert.ok(topbarHtml.includes('var(--accent-ku)'));
});

test('Standalone deep-answers.js feeds Chapter 5 with multi-paragraph rendering & draft pill toggle', () => {
  const customCards = [
    {
      id: 'q-custom-1',
      status: 'personal_draft',
      tag: { ko: '테스트', en: 'Test' },
      question: { ko: '질문 1', en: 'Question 1' },
      short_answer: { ko: '요약 1', en: 'Summary 1' },
      answer: { ko: '첫 번째 문단입니다.\n\n두 번째 문단입니다.', en: 'First paragraph.\n\nSecond paragraph.' }
    },
    {
      id: 'q-custom-2',
      status: 'final',
      tag: { ko: '완료', en: 'Final' },
      question: { ko: '질문 2', en: 'Question 2' },
      short_answer: { ko: '요약 2', en: 'Summary 2' },
      answer: { ko: '확정된 답변입니다.', en: 'Finalized answer.' }
    }
  ];
  let s = app.reduceState(app.createInitialState('ko'), { type: 'NAVIGATE', hash: '#act2/5' }, data);
  const html = comp.renderAct2(s, data, customCards);
  assert.ok(html.includes('<p class="answer-para">첫 번째 문단입니다.</p><p class="answer-para">두 번째 문단입니다.</p>'));
  assert.strictEqual((html.match(/class="draft-pill"/g) || []).length, 1);

  const realHtml = comp.renderAct2(s, data, deepAnswers);
  assert.strictEqual((realHtml.match(/class="draft-pill"/g) || []).length, 6);
  assert.ok(realHtml.includes(comp.esc(deepAnswers[0].answer.ko)));
});

test('Zero-spoiler Act 3 gate: hidden from topbar and no AI reveal leak before Curtain Call', () => {
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  assert.ok(titleMatch && !/curtain|agent|코드|code/i.test(titleMatch[1]));

  ['ko', 'en'].forEach((lang) => {
    const s = app.createInitialState(lang);
    const topbar = comp.renderTopbar(s, data);
    assert.strictEqual(topbar.includes('#curtain'), false, 'Act 3 leaked into topbar in ' + lang);
    assert.strictEqual(topbar.includes('ACT 3'), false, 'ACT 3 label leaked into topbar in ' + lang);
    const footer = comp.renderFooter(s, data);
    assert.strictEqual(/agent|prompt|에이전트|코드/i.test(footer), false, 'Spoiler leaked in footer');
    const sCh5 = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/5' }, data);
    const ch5Html = comp.renderAct2(sCh5, data, deepAnswers);
    const gatePart = ch5Html.slice(ch5Html.indexOf('curtain-gate'));
    assert.strictEqual(/agent|prompt|에이전트|코드|한 줄도/i.test(gatePart), false, 'Spoiler leaked in Ch 5 gate');
  });
});

test('Hash routing, KR/EN toggle state preservation, and Presenter Mode', () => {
  assert.deepStrictEqual(app.parseHash('#intro'), { act: 'intro', index: 0 });
  assert.deepStrictEqual(app.parseHash('#act1/2'), { act: 'act1', index: 1 });
  assert.deepStrictEqual(app.parseHash('#act2/4'), { act: 'act2', index: 3 });
  assert.deepStrictEqual(app.parseHash('#/act2/open-sovereign'), { act: 'act2', index: 2 });
  assert.deepStrictEqual(app.parseHash('#curtain'), { act: 'curtain', index: 0 });
  assert.strictEqual(app.toHash({ act: 'act1', index: 2 }), '#act1/3');
  assert.strictEqual(app.toHash({ act: 'act2', index: 4 }), '#act2/5');
  assert.strictEqual(app.toHash({ act: 'curtain', index: 0 }), '#curtain');

  let s = app.createInitialState('ko');
  s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act1/1' }, data);
  s = app.reduceState(s, { type: 'PICK_CHOICE', scenario: 0, choice: 'A' }, data);
  s = app.reduceState(s, { type: 'TOGGLE_LANG' }, data);
  assert.strictEqual(s.lang, 'en');
  assert.strictEqual(s.route.act, 'act1');
  assert.strictEqual(s.act1Choices[0], 'A');
  s = app.reduceState(s, { type: 'TOGGLE_PRESENTER' }, data);
  assert.strictEqual(s.presenter, true);
  s = app.reduceState(s, { type: 'ESCAPE' }, data);
  assert.strictEqual(s.presenter, false);
});

test('Act 1: Live room voting, Scenario 1 & 2 two-beat reveal + Peek alternate path', () => {
  let s = app.createInitialState('ko');
  s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act1/1' }, data);
  s = app.reduceState(s, { type: 'VOTE', scenario: 0, choice: 'A', delta: 1 }, data);
  s = app.reduceState(s, { type: 'VOTE', scenario: 0, choice: 'A', delta: 1 }, data);
  s = app.reduceState(s, { type: 'VOTE', scenario: 0, choice: 'B', delta: -1 }, data);
  assert.deepStrictEqual(s.votes[0], { A: 2, B: 0 });
  s = app.reduceState(s, { type: 'VOTE_RESET', scenario: 0 }, data);
  assert.deepStrictEqual(s.votes[0], { A: 0, B: 0 });

  [0, 1].forEach((scIdx) => {
    let scState = app.reduceState(s, { type: 'NAVIGATE', hash: '#act1/' + (scIdx + 1) }, data);
    scState = app.reduceState(scState, { type: 'PICK_CHOICE', scenario: scIdx, choice: 'A' }, data);
    const singleHtml = comp.renderAct1(scState, data);
    assert.ok(singleHtml.includes('beats-flow'));
    assert.ok(singleHtml.includes(comp.esc(data.act1_scenarios[scIdx].synthesis.headline.ko)));
    assert.strictEqual(singleHtml.includes('undefined'), false);

    scState = app.reduceState(scState, { type: 'TOGGLE_PEEK', scenario: scIdx }, data);
    const peekHtml = comp.renderAct1(scState, data);
    assert.ok(peekHtml.includes('compare-grid'));
    assert.ok(peekHtml.includes(comp.esc(data.act1_scenarios[scIdx].choices[0].beats[1].text.ko)));
    assert.ok(peekHtml.includes(comp.esc(data.act1_scenarios[scIdx].choices[1].beats[1].text.ko)));
  });
});

test('Act 1 Scenario 3: Fourth-wall break triggers dark theme on BOTH A and B', () => {
  ['A', 'B'].forEach((pick) => {
    ['ko', 'en'].forEach((lang) => {
      let s = app.createInitialState(lang);
      s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act1/3' }, data);
      assert.strictEqual(app.getThemeForState(s, data), 'light');
      s = app.reduceState(s, { type: 'PICK_CHOICE', scenario: 2, choice: pick }, data);
      assert.strictEqual(app.getThemeForState(s, data), 'dark');
      assert.strictEqual(s.fourthWallStep, 1);
      s = app.reduceState(s, { type: 'FW_ADVANCE' }, data);
      assert.strictEqual(s.fourthWallStep, 2);
      s = app.reduceState(s, { type: 'FW_SHOW_ALL' }, data);
      assert.strictEqual(s.fourthWallStep, 4);
      const html = comp.renderAct1(s, data);
      const expectedPunchline = data.act1_scenarios[2].fourth_wall_sequence[lang][3].text;
      assert.ok(html.includes(comp.esc(expectedPunchline)), 'Missing punchline for ' + pick + '/' + lang);
      assert.ok(html.includes('#act2/1'), 'Missing transition CTA to Act 2');
    });
  });
});

test('Act 2: All 5 chapters & interactive widgets render cleanly in KR and EN', () => {
  ['ko', 'en'].forEach((lang) => {
    let s = app.createInitialState(lang);
    for (let i = 1; i <= 5; i++) {
      s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/' + i }, data);
      const html = comp.renderAct2(s, data, deepAnswers);
      assert.strictEqual(html.includes('undefined'), false, 'undefined in act2/' + i + ' ' + lang);
    }

    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/1' }, data);
    s = app.reduceState(s, { type: 'SELECT_ROLE', index: 2 }, data);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('75%'));

    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/2' }, data);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-nogo'));
    s = app.reduceState(s, { type: 'TOGGLE_POC', index: 0 }, data);
    s = app.reduceState(s, { type: 'TOGGLE_POC', index: 1 }, data);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-conditional'));
    s = app.reduceState(s, { type: 'POC_SET_ALL', value: true }, data);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-go'));

    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/3' }, data);
    s = app.reduceState(s, { type: 'SET_LENS', lens: 'korea' }, data);
    assert.ok(comp.renderAct2(s, data, deepAnswers).includes('is-emph'));

    s = app.reduceState(s, { type: 'NAVIGATE', hash: '#act2/5' }, data);
    s = app.reduceState(s, { type: 'CARDS_TOGGLE_ALL' }, data);
    assert.strictEqual(Object.values(s.openCards).filter(Boolean).length, 6);
    s = app.reduceState(s, { type: 'CARDS_TOGGLE_ALL' }, data);
    assert.strictEqual(Object.values(s.openCards).filter(Boolean).length, 0);
  });
});

test('Act 3: Curtain Call dark reveal, 5-agent inspector, prompt toggle & closing thesis', () => {
  ['ko', 'en'].forEach((lang) => {
    let s = app.createInitialState(lang);
    s = app.reduceState(s, { type: 'OPEN_CURTAIN' }, data);
    assert.strictEqual(s.curtainUnlocked, true);
    assert.strictEqual(app.getThemeForState(s, data), 'dark');
    s = app.reduceState(s, { type: 'SELECT_AGENT', index: 3 }, data);
    s = app.reduceState(s, { type: 'TOGGLE_PROMPT' }, data);
    const html = comp.renderAct3(s, data);
    assert.strictEqual(html.includes('undefined'), false);
    assert.ok(html.includes(comp.esc(data.act3_reveal.headline[lang])));
    assert.ok(html.includes(comp.esc(data.act3_reveal.pipeline.agents[3].name[lang])));
    assert.ok(html.includes('is-expanded'));
    assert.ok(html.includes(comp.esc(data.act3_reveal.unifying_punchline.closing_signoff[lang])));
  });
});

test('QA regressions: key guards, inline italics, fw entrance animation, localized title & self-contained spec guard', () => {
  const testSrc = fs.readFileSync(path.join(DIR, 'app.test.cjs'), 'utf8');
  assert.ok(testSrc.includes('fs.existsSync(SPEC_PATH)'));

  let fwState = app.createInitialState('en');
  fwState = app.reduceState(fwState, { type: 'NAVIGATE', hash: '#act1/3' }, data);
  fwState = app.reduceState(fwState, { type: 'PICK_CHOICE', scenario: 2, choice: 'A' }, data);
  const step1Html = comp.renderAct1(fwState, data);
  assert.strictEqual((step1Html.match(/fw-line-enter/g) || []).length, 1);

  assert.strictEqual(app.resolveKeyAction(fwState, ' ', 'button'), null);
  assert.strictEqual(app.resolveKeyAction(fwState, 'Enter', 'button'), null);
  assert.strictEqual(app.resolveKeyAction(fwState, ' ', 'a'), null);
  assert.strictEqual(app.resolveKeyAction(fwState, 'Enter', 'a'), null);
  assert.deepStrictEqual(app.resolveKeyAction(fwState, ' ', 'body'), { type: 'FW_ADVANCE' });
  assert.deepStrictEqual(app.resolveKeyAction(fwState, 'Enter', 'div'), { type: 'FW_ADVANCE' });

  const modalState = app.reduceState(fwState, { type: 'TOGGLE_SHORTCUTS' }, data);
  assert.deepStrictEqual(app.resolveKeyAction(modalState, 'Escape', 'body'), { type: 'ESCAPE' });
  assert.deepStrictEqual(app.resolveKeyAction(modalState, '?', 'body'), { type: 'TOGGLE_SHORTCUTS' });
  ['ArrowLeft', 'ArrowRight', 'l', 'L', 'p', 'P', 'r', 'R', ' ', 'Enter'].forEach((k) => {
    assert.strictEqual(app.resolveKeyAction(modalState, k, 'body'), null, 'Shortcut should be ignored while modal open: ' + k);
  });

  assert.strictEqual(comp.escRich('<script>*hi*</script>'), '&lt;script&gt;<em>hi</em>&lt;/script&gt;');
  assert.strictEqual(app.getDocumentTitle('ko'), 'F.C.C. · Mistral AI | 정답 없는 갈림길');
  assert.strictEqual(app.getDocumentTitle('en'), 'F.C.C. · Mistral AI | Decisions in the Blur');
});

console.log('\nTotal tests passed:', passed);
