/* Naengsu Studio · Micro web tool 02
 * 2027 Habit & Goal Tracker — Weekly · Monthly · 12-Week A4 PDF generator
 * 100% client-side: no network requests, no cookies, no tracking.
 */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var LS_KEY = 'naengsu-ht-02-tracker-v1';
  var VIEWS = ['week', 'month', 'twelve'];
  var THEMES = ['sage', 'navy', 'rose', 'charcoal'];
  var MIN_HABITS = 5, MAX_HABITS = 8, DEFAULT_HABITS = 6;
  var GOAL_MAX = 70, HABIT_MAX = 34, NOTE_MAX = 140, NOTE12_MAX = 220;
  var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // Deterministic tick patterns for the "Fill example" button (7 days × 6 habits, and 12 weeks × 6 habits)
  var SAMPLE_WEEK = [
    [0, 1, 1, 1, 1, 1, 0],
    [1, 0, 1, 1, 0, 1, 1],
    [1, 1, 0, 1, 1, 0, 1],
    [0, 1, 1, 0, 1, 1, 1],
    [1, 1, 1, 1, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 0]
  ];
  var SAMPLE_12 = [
    [1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0],
    [1, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0],
    [0, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0]
  ];

  /* ============================================================
   *  i18n dictionary
   * ============================================================ */
  var DICT = {
    en: {
      wdShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      goalPh: ['e.g., Read 12 books this year', 'e.g., Walk 8,000 steps a day', 'e.g., Ship my portfolio site'],
      habitPh: ['e.g., 20-min walk', 'e.g., Read 10 pages', 'e.g., Drink 2 L water', 'e.g., Lights out by 23:00', 'e.g., 10-min tidy', 'e.g., No phone before 9 am', 'e.g., Stretch for 5 min', 'e.g., One-line journal'],
      viewName: { week: 'Weekly', month: 'Monthly', twelve: '12-Week' },
      sample: {
        goals: ['Read 12 books in 2027', 'Walk 8,000 steps a day', 'Finish my portfolio site'],
        habits: ['20-min walk', 'Read 10 pages', 'Drink 2 L water', 'Lights out by 23:00', '10-min tidy', 'No phone before 9 am'],
        noteWeek: 'Morning walks make the rest of the day easier.',
        noteMonth: 'Water and lights-out are working — tidy needs a fixed time.',
        noteTwelve: 'Three solid weeks in. Keep the morning walk and add a Sunday review.'
      },
      ui: {
        'meta.title': '2027 Habit & Goal Tracker — Weekly · Monthly · 12-Week A4 PDF — Naengsu Studio',
        'meta.desc': 'Free in-browser tracker: set 3 goals and 5–8 habits, pick a theme colour and switch between weekly, monthly and 12-week sheets. Live A4 preview, one-click print / save as PDF, JSON & CSV export. No sign-up, nothing leaves your browser.',

        'band.text': 'Launch Special — 50% Off Naengsu Studio Guides',
        'band.codePrefix': 'Code',
        'band.auto': 'auto-applied',

        'nav.tracker': 'Tracker',
        'nav.resources': 'Resources',
        'nav.hub': 'Hub ↗',
        'nav.langAria': 'Language',

        'hero.eyebrow': 'Naengsu Studio · Free micro tool 02',
        'hero.title': 'Habit &amp; goal tracker, <em>built for A4</em>',
        'hero.lede': 'Set three goals and five to eight habits, pick a mood (sage, navy, rose or charcoal), and switch between a weekly, monthly or 12-week sheet. The A4 preview updates as you type — then print it or save it as a PDF. Everything stays in your browser, and you can export JSON or CSV any time.',
        'hero.pill1': '3 goals · 5–8 habits',
        'hero.pill2': 'Week · Month · 12 weeks',
        'hero.pill3': 'A4 print / PDF',
        'hero.pill4': 'JSON & CSV export',
        'hero.pill5': 'No sign-up · No tracking',
        'hero.cta1': 'Open the tracker',

        'tr.kicker': '01 — Tracker builder',
        'tr.title': 'Set it up once. <em>Print it clean.</em>',
        'tr.sub': 'Pick a sheet type, a date, a colour and your goals and habits. The A4 sheet on the right updates live and prints on a single page — weekly, monthly or a 12-week spread.',
        'tr.step1': '1 · Sheet type',
        'tr.viewWeek': 'Week',
        'tr.viewWeekBlurb': '7-day grid',
        'tr.viewMonth': 'Month',
        'tr.viewMonthBlurb': '28–31 day grid',
        'tr.viewTwelve': '12 weeks',
        'tr.viewTwelveBlurb': 'One tick a week',
        'tr.step2': '2 · Date',
        'tr.weekLabel': 'Week of (Monday)',
        'tr.thisWeek': 'This week',
        'tr.monthLabel': 'Month',
        'tr.thisMonth': 'This month',
        'tr.twelveLabel': 'Week 1 starts (Monday)',
        'tr.thisTwelve': 'Start this week',
        'tr.step3': '3 · Theme color',
        'theme.sage': 'Sage',
        'theme.navy': 'Navy',
        'theme.rose': 'Rose',
        'theme.charcoal': 'Charcoal',
        'tr.step4': '4 · Top 3 goals',
        'tr.step5': '5 · Habits',
        'tr.addHabit': '+ Add habit',
        'tr.sample': 'Fill example',
        'tr.reset': 'Reset sheet',
        'tr.saved': 'Saved automatically',
        'tr.savedAt': 'Saved · {time}',
        'tr.resetAsk': 'Clear the goals, habits, ticks and notes on this tracker? This cannot be undone.',
        'tr.toastReset': 'Sheet cleared.',
        'tr.toastSample': 'Example filled.',
        'tr.toastThisWeek': 'Moved to this week — entries are kept.',
        'tr.toastThisMonth': 'Moved to this month — entries are kept.',
        'tr.toastThisTwelve': 'Moved to this week — entries are kept.',

        'prev.kicker': 'Live A4 preview',
        'prev.print': '🖨️ Print / Save as PDF',
        'prev.exportJson': 'Export JSON',
        'prev.exportCsv': 'Export CSV',
        'prev.toastJson': 'JSON downloaded.',
        'prev.toastCsv': 'CSV downloaded.',

        'sheet.kicker': 'Habit & Goal Tracker',
        'sheet.foot': 'Habit & Goal Tracker',
        'sheet.goalsLabel': 'Top 3 goals',
        'sheet.habitHead': 'Habit',
        'sheet.weekLabel': 'Habits · this week',
        'sheet.weekHint': 'Mon – Sun',
        'sheet.monthLabel': 'Habits · this month',
        'sheet.days': '{n} days',
        'sheet.twelveLabel': 'Habits · 12 weeks',
        'sheet.twelveHint': 'One tick per week',
        'sheet.noteWeek': 'One-line note for the weekly review',
        'sheet.noteWeekPh': 'What worked? What will you change next week?',
        'sheet.noteMonth': 'One-line reflection for next month',
        'sheet.noteMonthPh': 'What worked this month? What will you keep or drop?',
        'sheet.noteTwelve': 'Wins, lessons & the next 12 weeks',
        'sheet.noteTwelvePh': 'What moved forward? What did you learn? What comes next?',

        'stats.title': 'This sheet',
        'stats.goals': 'Goals',
        'stats.checks': 'Checks',
        'stats.done': 'Done',
        'stats.note': 'Counted from the ticks on the current sheet. Saved only in this browser.',

        'how.title': 'How to print it',
        'how.step1': 'Fill the goals, habits, colour and date in the builder — the A4 preview changes as you type.',
        'how.step2': 'Tick habits right on the sheet, or leave them blank to print an empty tracker.',
        'how.step3': 'Press Print / Save as PDF. Choose A4, portrait, margins Default, scale 100%.',
        'how.tip': 'Print tip: turning off “Headers and footers” in your browser dialogue gives the cleanest page. JSON / CSV export lets you back up or open the data in a spreadsheet.',

        'done.title': 'Printed your sheet? Keep the habit going.',
        'done.sub': 'The 2027 Minimalist Daily & Weekly Planner pairs with this tracker — A4 printable PDF on Etsy ($8.90) and a 134-page paperback on Amazon ($14.99). Every Gumroad guide is 50% off with LAUNCH50.',
        'done.cta1': 'Etsy planner · $8.90 →',
        'done.cta2': 'Gumroad · 50% off →',

        'res.kicker': '02 — Keep going',
        'res.title': 'Free to start. <em>Calm upgrades</em> if you want more.',
        'res.sub': 'Everything below is a real, live Naengsu Studio item: free Notion and Gumroad starters, 50%-off Gumroad guides with LAUNCH50 (auto-applied in these links), two live books on Amazon, and the NaengsuStudio Etsy shop.',
        'res.freeTitle': 'Free starters',
        'free1.badge': 'Notion · Free',
        'free1.title': '2027 Weekly OS — Korean Lite',
        'free1.desc': 'A one-page weekly OS plus 3 AI prompts — the Korean taster, ready to duplicate in Notion.',
        'free1.cta': 'Duplicate on Notion',
        'free2.badge': 'Gumroad · $0+',
        'free2.title': 'Free Starter Kit · 10 pages',
        'free2.desc': 'A sampler of the planner and prompt packs — pay $0+ and keep it.',
        'free2.cta': 'Get the free kit',
        'free3.badge': 'Free tool · EN / 한',
        'free3.title': '2027 AI Prompt Builder & Weekly Checklist',
        'free3.desc': 'Our first free browser tool: build work prompts and print a one-page weekly focus sheet.',
        'free3.cta': 'Open the free tool',
        'res.paidTitle': 'Digital guides & packs',
        'res.paidPill': '50% off',
        'paid.bundleBadge': 'Best value · All 6 products',
        'paid.bundleSub': '$63 value → $19.50 with LAUNCH50',
        'paid.bundleDesc': 'The Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible and both kawaii planner packs — one ZIP, instant download.',
        'paid.bundleCta': 'Get the bundle',
        'paid.autoShort': 'applied automatically at checkout',
        'paid.sbSub': '46-page linked PDF + 12 databases + 12 templates · English',
        'paid.sbDesc': 'A calm Notion-style life OS: goals, projects, reviews, 9 trackers and a 21-day launch plan — the full-year companion to this sheet.',
        'paid.planSub': '30-page A4 & iPad PDF · printable',
        'paid.planDesc': 'A gentle 2027 structure: monthly spreads, weekly and daily time-blocks and habit trackers — the full-year companion to this sheet.',
        'paid.execSub': '60-page PDF + Markdown + CSV · English',
        'paid.execDesc': '50 executive-grade prompts for reports, proposals, strategy and meetings.',
        'paid.auditSub': '16-page A4 PDF + 3 CSV templates · English',
        'paid.auditDesc': 'A 16-page A4 money system: annual dashboard, monthly budget, a subscription audit with Keep · Downgrade · Cancel verdicts, a side-hustle log and 3 CSV templates.',
        'paid.mosSub': '16-page A4 PDF + 3 CSV templates + 5 AI prompts · English',
        'paid.mosDesc': 'A 16-page A4 meeting system: a 30-day meeting audit, meeting cost calculator, timeboxed agendas, a decision log, 3-line summaries and 3 CSV templates.',
        'paid.get': 'Get it',
        'paid.allCta': 'See everything on the hub →',
        'res.booksTitle': 'Books & printable planners',
        'res.amazonHead': 'Live · 2',
        'res.amazonSub': 'Kindle eBook · Paperback',
        'book.am1meta': '50 prompts for reports, proposals, strategy & meetings',
        'book.am2meta': '134 pages · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': 'View on Amazon',
        'res.etsyHead': 'Live',
        'res.etsySub': 'printable PDF planners for print & GoodNotes',
        'book.et1meta': '30 pages · A4 · print at home or on an iPad',
        'book.et4meta': '14 pages · A4 · PDF + 3 CSV templates',
        'res.viewEtsy': 'View on Etsy',
        'res.etsyNote': 'More planner and sticker packs are in the same shop.',
        'res.viewEtsyShop': 'Visit the Etsy shop',
        'band2.title': 'Everything above is free. The guides keep the lights on.',
        'band2.sub': 'One-time purchases, instant download — 50% off with LAUNCH50, applied automatically through these links.',
        'band2.cta': 'See all products on the hub →',

        'footer.tagline': 'Calm 2027 systems & practical AI workflows — made in South Korea. Free micro tools, Notion templates and calm planners from one shelf.',
        'footer.ai': '<strong>AI disclosure.</strong> Naengsu Studio tools, templates, articles and this page were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher.',
        'footer.privacy': "Private by design: your goals, habits and ticks stay in this browser's local storage. No account, no server, no tracking.",
        'footer.made': 'Made with care — and a little AI.',

        'csv.title': 'Naengsu Studio · 2027 Habit & Goal Tracker',
        'csv.view': 'View',
        'csv.range': 'Range',
        'csv.exported': 'Exported',
        'csv.total': 'Total',
        'csv.habit': 'Habit',
        'csv.goal': 'Goal',
        'csv.done': 'Done',
        'csv.note': 'Note'
      }
    },

    ko: {
      wdShort: ['월', '화', '수', '목', '금', '토', '일'],
      goalPh: ['예: 올해 책 12권 읽기', '예: 매일 8천 걸음 걷기', '예: 포트폴리오 사이트 완성'],
      habitPh: ['예: 20분 산책', '예: 10쪽 독서', '예: 물 2L 마시기', '예: 11시 전 취침', '예: 10분 정리', '예: 아침 9시 전 폰 안 보기', '예: 5분 스트레칭', '예: 한 줄 일기'],
      viewName: { week: '주간', month: '월간', twelve: '12주' },
      sample: {
        goals: ['2027년 책 12권 읽기', '매일 8천 걸음 걷기', '포트폴리오 사이트 완성'],
        habits: ['20분 산책', '10쪽 독서', '물 2L 마시기', '11시 전 취침', '10분 정리', '아침 9시 전 폰 안 보기'],
        noteWeek: '아침 산책이 하루의 나머지를 가볍게 만들어 준다.',
        noteMonth: '물 마시기와 취침은 잘 됨 — 정리는 시간을 못 박아야겠다.',
        noteTwelve: '3주째 순항 중. 아침 산책은 유지하고 일요일 회고를 더하기.'
      },
      ui: {
        'meta.title': '2027 습관·목표 트래커 — 주간·월간·12주 A4 PDF 생성기 — Naengsu Studio',
        'meta.desc': '무료 브라우저 도구: 목표 3개와 습관 5~8개를 적고, 테마 컬러를 고르고, 주간·월간·12주 시트를 오가세요. 실시간 A4 미리보기, 클릭 한 번으로 인쇄/PDF 저장, JSON·CSV 내보내기. 가입 없음, 데이터는 브라우저 밖으로 나가지 않아요.',

        'band.text': '런칭 특가 — 냉수 스튜디오 가이드 50% 할인',
        'band.codePrefix': '코드',
        'band.auto': '자동 적용',

        'nav.tracker': '트래커',
        'nav.resources': '자료',
        'nav.hub': '허브 ↗',
        'nav.langAria': '언어',

        'hero.eyebrow': 'Naengsu Studio · 무료 마이크로 도구 02',
        'hero.title': '습관과 목표를 <em>A4 한 장에</em>',
        'hero.lede': '목표 3개와 습관 5~8개를 적고, 세이지·네이비·로즈·차콜 중 분위기를 고른 뒤 주간·월간·12주 시트를 오가세요. 입력하는 대로 A4 미리보기가 바뀌고, 인쇄하거나 PDF로 저장하면 끝. 모든 데이터는 이 브라우저에만 머물고, JSON·CSV로 언제든 내보낼 수 있어요.',
        'hero.pill1': '목표 3개 · 습관 5~8개',
        'hero.pill2': '주간 · 월간 · 12주',
        'hero.pill3': 'A4 인쇄 / PDF',
        'hero.pill4': 'JSON · CSV 내보내기',
        'hero.pill5': '가입 없음 · 추적 없음',
        'hero.cta1': '트래커 열기',

        'tr.kicker': '01 — 트래커 만들기',
        'tr.title': '한 번 세팅하면, <em>깔끔하게 인쇄</em>.',
        'tr.sub': '시트 종류와 날짜, 컬러, 목표와 습관을 고르세요. 오른쪽 A4 시트가 실시간으로 바뀌고, 주간·월간·12주 모두 한 장으로 인쇄돼요.',
        'tr.step1': '1 · 시트 종류',
        'tr.viewWeek': '주간',
        'tr.viewWeekBlurb': '7일 체크 그리드',
        'tr.viewMonth': '월간',
        'tr.viewMonthBlurb': '28~31일 체크 그리드',
        'tr.viewTwelve': '12주',
        'tr.viewTwelveBlurb': '주 1회 체크',
        'tr.step2': '2 · 날짜',
        'tr.weekLabel': '주 시작 (월요일)',
        'tr.thisWeek': '이번 주',
        'tr.monthLabel': '월',
        'tr.thisMonth': '이번 달',
        'tr.twelveLabel': '1주차 시작 (월요일)',
        'tr.thisTwelve': '이번 주로',
        'tr.step3': '3 · 테마 컬러',
        'theme.sage': '세이지',
        'theme.navy': '네이비',
        'theme.rose': '로즈',
        'theme.charcoal': '차콜',
        'tr.step4': '4 · 목표 3개',
        'tr.step5': '5 · 습관',
        'tr.addHabit': '+ 습관 추가',
        'tr.sample': '예시 채우기',
        'tr.reset': '초기화',
        'tr.saved': '자동 저장됨',
        'tr.savedAt': '저장됨 · {time}',
        'tr.resetAsk': '목표·습관·체크·메모를 모두 지울까요? 되돌릴 수 없어요.',
        'tr.toastReset': '초기화했어요.',
        'tr.toastSample': '예시를 채웠어요.',
        'tr.toastThisWeek': '이번 주로 옮겼어요 — 입력은 그대로예요.',
        'tr.toastThisMonth': '이번 달로 옮겼어요 — 입력은 그대로예요.',
        'tr.toastThisTwelve': '이번 주로 옮겼어요 — 입력은 그대로예요.',

        'prev.kicker': '실시간 A4 미리보기',
        'prev.print': '🖨️ 인쇄 / PDF 저장',
        'prev.exportJson': 'JSON 내보내기',
        'prev.exportCsv': 'CSV 내보내기',
        'prev.toastJson': 'JSON을 내려받았어요.',
        'prev.toastCsv': 'CSV를 내려받았어요.',

        'sheet.kicker': '습관·목표 트래커',
        'sheet.foot': '습관·목표 트래커',
        'sheet.goalsLabel': '목표 3개',
        'sheet.habitHead': '습관',
        'sheet.weekLabel': '이번 주 습관',
        'sheet.weekHint': '월 – 일',
        'sheet.monthLabel': '이번 달 습관',
        'sheet.days': '{n}일',
        'sheet.twelveLabel': '12주 습관',
        'sheet.twelveHint': '매주 1회 체크',
        'sheet.noteWeek': '주간 회고 한 줄 메모',
        'sheet.noteWeekPh': '잘된 점은? 다음 주에 바꿀 점은?',
        'sheet.noteMonth': '다음 달을 위한 한 줄 회고',
        'sheet.noteMonthPh': '이번 달 잘된 점은? 남길 것과 버릴 것은?',
        'sheet.noteTwelve': '성과·배운 점·다음 12주 메모',
        'sheet.noteTwelvePh': '무엇이 앞으로 갔나요? 무엇을 배웠나요? 다음은?',

        'stats.title': '이 시트',
        'stats.goals': '목표',
        'stats.checks': '체크',
        'stats.done': '달성률',
        'stats.note': '지금 시트의 체크에서 계산해요. 이 브라우저에만 저장됩니다.',

        'how.title': '인쇄하는 법',
        'how.step1': '왼쪽에서 목표·습관·컬러·날짜를 정하세요 — 입력하는 대로 A4 미리보기가 바뀌어요.',
        'how.step2': '시트에서 바로 체크하거나, 비워 둔 채로 빈 트래커를 인쇄해도 좋아요.',
        'how.step3': '인쇄 / PDF 저장을 누르고 A4, 세로, 여백 기본, 배율 100%를 고르세요.',
        'how.tip': '인쇄 팁: 브라우저 대화상자에서 “머리말/바닥글”을 끄면 가장 깔끔해요. JSON·CSV 내보내기로 백업하거나 스프레드시트에서 열 수 있어요.',

        'done.title': '시트를 인쇄했나요? 이제 습관을 이어 가요.',
        'done.sub': '2027 미니멀 주간·일간 플래너가 이 트래커와 짝이에요 — Etsy A4 인쇄용 PDF($8.90), 아마존 134쪽 페이퍼백($14.99). 검로드 가이드는 LAUNCH50으로 50% 할인이에요.',
        'done.cta1': 'Etsy 플래너 · $8.90 →',
        'done.cta2': '검로드 · 50% 할인 →',

        'res.kicker': '02 — 이어서 하기',
        'res.title': '무료로 시작하고, <em>더 필요할 때</em> 곁들이기.',
        'res.sub': '아래는 모두 실제로 판매·공개 중인 냉수 스튜디오 자료예요: 무료 노션·검로드 스타터, LAUNCH50 50% 할인 검로드 가이드(위 링크에 자동 적용), 아마존 판매 중인 책 2종, 그리고 NaengsuStudio Etsy 샵.',
        'res.freeTitle': '무료 선물',
        'free1.badge': '노션 · 무료',
        'free1.title': '2027 주간 운영 OS — 한국어 Lite',
        'free1.desc': '1페이지 주간 운영 OS와 실무 AI 프롬프트 3종 — 노션에서 바로 복제하는 한국어 맛보기예요.',
        'free1.cta': '노션으로 복제하기',
        'free2.badge': '검로드 · $0+',
        'free2.title': '무료 스타터 킷 · 10쪽',
        'free2.desc': '플래너·프롬프트 팩 맛보기 10쪽 — $0+로 받아서 가져가세요.',
        'free2.cta': '무료로 받기',
        'free3.badge': '무료 도구 · EN / 한',
        'free3.title': '2027 AI 프롬프트 빌더 & 주간 체크리스트',
        'free3.desc': '첫 번째 무료 브라우저 도구: 실무 프롬프트를 만들고 1페이지 주간 집중 체크리스트를 인쇄해요.',
        'free3.cta': '도구 열기',
        'res.paidTitle': '디지털 가이드·팩',
        'res.paidPill': '50% 할인',
        'paid.bundleBadge': '가장 알찬 구성 · 6종 전체',
        'paid.bundleSub': '$63 상당 → LAUNCH50 적용 $19.50',
        'paid.bundleDesc': '미니멀 플래너, AI 프롬프트 30선, 세컨드 브레인 & 라이프 OS, 임원 AI 프롬프트 바이블, 카와이 플래너 2종 — ZIP 하나로 즉시 다운로드.',
        'paid.bundleCta': '번들 받기',
        'paid.autoShort': '결제 때 자동 적용',
        'paid.sbSub': '46쪽 링크드 PDF + 12개 데이터베이스 + 12개 템플릿 · 영문',
        'paid.sbDesc': '노션 스타일의 차분한 라이프 OS: 목표, 프로젝트, 회고, 트래커 9종과 21일 런치 플랜 — 이 시트의 1년 짝꿍이에요.',
        'paid.planSub': '30쪽 A4·아이패드 PDF · 인쇄용',
        'paid.planDesc': '월간 스프레드, 주간·일간 타임블록, 습관 트래커까지 담은 2027 구조 — 이 시트의 1년 짝꿍이에요.',
        'paid.execSub': '60쪽 PDF + 마크다운 + CSV · 영문',
        'paid.execDesc': '보고서·제안·전략·회의를 위한 임원급 프롬프트 50선.',
        'paid.auditSub': '16쪽 A4 PDF + CSV 템플릿 3종 · 영문',
        'paid.auditDesc': '16쪽 A4 가계 시스템: 연간 대시보드, 월 예산, 유지·다운그레이드·해지 판정을 내리는 구독 감사, 부업 수입 기록, CSV 템플릿 3종.',
        'paid.mosSub': '16쪽 A4 PDF + CSV 템플릿 3종 + AI 프롬프트 5종 · 영문',
        'paid.mosDesc': '16쪽 A4 회의 시스템: 30일 미팅 감사, 회의 비용 계산기, 타임박스 안건, 결정 로그, 3줄 요약, CSV 템플릿 3종.',
        'paid.get': '받기',
        'paid.allCta': '허브에서 전체 보기 →',
        'res.booksTitle': '책 · 인쇄용 플래너',
        'res.amazonHead': '판매 중 · 2',
        'res.amazonSub': 'Kindle 전자책 · 페이퍼백',
        'book.am1meta': '보고서·제안·전략·회의를 위한 50개 프롬프트',
        'book.am2meta': '134쪽 · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': '아마존에서 보기',
        'res.etsyHead': '판매 중',
        'res.etsySub': '인쇄·굿노트용 PDF 플래너',
        'book.et1meta': '30쪽 · A4 · 집에서 인쇄하거나 아이패드로',
        'book.et4meta': '14쪽 · A4 · PDF + CSV 템플릿 3종',
        'res.viewEtsy': 'Etsy에서 보기',
        'res.etsyNote': '같은 샵에 플래너·스티커 팩이 더 있어요.',
        'res.viewEtsyShop': 'Etsy 샵 둘러보기',
        'band2.title': '위 자료는 모두 무료예요. 가이드 상품이 이 도구를 이어 갑니다.',
        'band2.sub': '한 번 구매, 즉시 다운로드 — 아래 링크로 들어가면 LAUNCH50 50% 할인이 자동 적용돼요.',
        'band2.cta': '허브에서 전체 상품 보기 →',

        'footer.tagline': '차분한 2027 시스템과 실무 AI 워크플로 — 한국에서 만듭니다. 무료 마이크로 도구, 노션 템플릿, 차분한 플래너를 한 곳에서.',
        'footer.ai': '<strong>AI 활용 고지.</strong> 냉수 스튜디오의 도구·템플릿·글과 이 페이지는 AI 어시스턴트(피클 AI)의 도움으로 초안을 쓰고 다듬었으며, 발행자가 방향을 정하고 검토했습니다.',
        'footer.privacy': '설계부터 비공개: 목표·습관·체크는 이 브라우저의 로컬 저장소에만 남습니다. 계정도, 서버도, 추적도 없어요.',
        'footer.made': '정성껏, 그리고 약간의 AI와 함께.',

        'csv.title': 'Naengsu Studio · 2027 습관·목표 트래커',
        'csv.view': '보기',
        'csv.range': '기간',
        'csv.exported': '내보낸 시각',
        'csv.total': '합계',
        'csv.habit': '습관',
        'csv.goal': '목표',
        'csv.done': '완료',
        'csv.note': '메모'
      }
    }
  };

  /* ============================================================
   *  State & storage
   * ============================================================ */
  var state = null;
  var savedTimeStr = '';
  var toastTimer = null;

  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function toISO(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseISO(s) { var p = String(s).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function mondayOf(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; }
  function thisMondayISO() { return toISO(mondayOf(new Date())); }
  function monthKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1); }
  function daysInMonth(y, m0) { return new Date(y, m0 + 1, 0).getDate(); }
  function isISO(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function isMonth(s) { return typeof s === 'string' && /^\d{4}-\d{2}$/.test(s); }

  function detectLang() {
    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return nav.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function blankState() {
    var habits = [];
    for (var i = 0; i < DEFAULT_HABITS; i++) habits.push({ id: 'h' + (i + 1), name: '' });
    return {
      lang: detectLang(),
      theme: 'sage',
      view: 'week',
      weekStart: thisMondayISO(),
      month: monthKey(new Date()),
      twelveStart: thisMondayISO(),
      goals: [{ text: '', done: false }, { text: '', done: false }, { text: '', done: false }],
      habits: habits,
      nextId: DEFAULT_HABITS + 1,
      checks: {},
      weekChecks: {},
      notes: { week: '', month: '', twelve: '' }
    };
  }

  function sanitizeCheckMap(src) {
    var out = {};
    if (!src || typeof src !== 'object') return out;
    Object.keys(src).forEach(function (hid) {
      var m = src[hid];
      if (!m || typeof m !== 'object') return;
      var clean = {};
      Object.keys(m).forEach(function (k) { if (isISO(k) && m[k]) clean[k] = true; });
      if (Object.keys(clean).length) out[hid] = clean;
    });
    return out;
  }

  function loadState() {
    var s = blankState();
    var raw = safeGet(LS_KEY);
    if (raw) {
      try {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') {
          if (o.lang === 'en' || o.lang === 'ko') s.lang = o.lang;
          if (THEMES.indexOf(o.theme) >= 0) s.theme = o.theme;
          if (VIEWS.indexOf(o.view) >= 0) s.view = o.view;
          if (isISO(o.weekStart)) s.weekStart = toISO(mondayOf(parseISO(o.weekStart)));
          if (isMonth(o.month)) s.month = o.month;
          if (isISO(o.twelveStart)) s.twelveStart = toISO(mondayOf(parseISO(o.twelveStart)));
          if (Array.isArray(o.goals)) {
            for (var i = 0; i < 3; i++) {
              var g = o.goals[i] || {};
              s.goals[i].text = typeof g.text === 'string' ? g.text.slice(0, GOAL_MAX) : '';
              s.goals[i].done = !!g.done;
            }
          }
          if (Array.isArray(o.habits) && o.habits.length) {
            var hs = [];
            o.habits.slice(0, MAX_HABITS).forEach(function (h) {
              var hh = h || {};
              var id = (typeof hh.id === 'string' && /^[a-zA-Z0-9_-]{1,12}$/.test(hh.id)) ? hh.id : ('h' + s.nextId++);
              if (hs.some(function (x) { return x.id === id; })) id = 'h' + s.nextId++;
              hs.push({ id: id, name: typeof hh.name === 'string' ? hh.name.slice(0, HABIT_MAX) : '' });
            });
            while (hs.length < MIN_HABITS) hs.push({ id: 'h' + (s.nextId++), name: '' });
            s.habits = hs;
            s.habits.forEach(function (h) {
              var m = /^h(\d+)$/.exec(h.id);
              if (m && +m[1] >= s.nextId) s.nextId = +m[1] + 1;
            });
          }
          s.checks = sanitizeCheckMap(o.checks);
          s.weekChecks = sanitizeCheckMap(o.weekChecks);
          if (o.notes && typeof o.notes === 'object') {
            s.notes.week = typeof o.notes.week === 'string' ? o.notes.week.slice(0, NOTE_MAX) : '';
            s.notes.month = typeof o.notes.month === 'string' ? o.notes.month.slice(0, NOTE_MAX) : '';
            s.notes.twelve = typeof o.notes.twelve === 'string' ? o.notes.twelve.slice(0, NOTE12_MAX) : '';
          }
        }
      } catch (e) {}
    }
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'ko') s.lang = q;
    } catch (e) {}
    return s;
  }

  function save() {
    safeSet(LS_KEY, JSON.stringify(state));
    var d = new Date();
    savedTimeStr = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    setSavedLabel();
  }

  function setSavedLabel() {
    var el = $('#saveText'); if (!el) return;
    var D = DICT[state.lang];
    el.textContent = savedTimeStr ? D.ui['tr.savedAt'].replace('{time}', savedTimeStr) : D.ui['tr.saved'];
  }

  /* ============================================================
   *  Dates & formatting
   * ============================================================ */
  function weekDates() {
    var s = parseISO(state.weekStart), out = [];
    for (var i = 0; i < 7; i++) out.push(addDays(s, i));
    return out;
  }
  function monthDates() {
    var p = state.month.split('-'), y = +p[0], m0 = +p[1] - 1, n = daysInMonth(y, m0), out = [];
    for (var i = 1; i <= n; i++) out.push(new Date(y, m0, i));
    return out;
  }
  function twelveWeeks() {
    var s = parseISO(state.twelveStart), out = [];
    for (var i = 0; i < 12; i++) out.push(addDays(s, i * 7));
    return out;
  }

  function fmtMonthDay(d, lang) {
    if (lang === 'ko') return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    return MONTHS_EN[d.getMonth()] + ' ' + d.getDate();
  }
  function fmtFull(d, lang) {
    if (lang === 'ko') return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    return MONTHS_EN[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }
  function fmtRange(a, b, lang) {
    if (lang === 'ko') {
      if (a.getFullYear() === b.getFullYear()) {
        if (a.getMonth() === b.getMonth()) return a.getFullYear() + '년 ' + (a.getMonth() + 1) + '월 ' + a.getDate() + '일 – ' + b.getDate() + '일';
        return a.getFullYear() + '년 ' + (a.getMonth() + 1) + '월 ' + a.getDate() + '일 – ' + (b.getMonth() + 1) + '월 ' + b.getDate() + '일';
      }
      return fmtFull(a, 'ko') + ' – ' + fmtFull(b, 'ko');
    }
    if (a.getFullYear() === b.getFullYear()) {
      if (a.getMonth() === b.getMonth()) return MONTHS_EN[a.getMonth()] + ' ' + a.getDate() + ' – ' + b.getDate() + ', ' + b.getFullYear();
      return MONTHS_EN[a.getMonth()] + ' ' + a.getDate() + ' – ' + MONTHS_EN[b.getMonth()] + ' ' + b.getDate() + ', ' + b.getFullYear();
    }
    return fmtFull(a, 'en') + ' – ' + fmtFull(b, 'en');
  }
  function fmtMonthTitle(monthStr, lang) {
    var p = monthStr.split('-'), y = +p[0], m0 = +p[1] - 1;
    if (lang === 'ko') return y + '년 ' + (m0 + 1) + '월';
    return MONTHS_EN[m0] + ' ' + y;
  }
  function currentRangeLabel() {
    if (state.view === 'week') { var d = weekDates(); return fmtRange(d[0], d[6], state.lang); }
    if (state.view === 'month') return fmtMonthTitle(state.month, state.lang);
    var w = twelveWeeks();
    return fmtRange(w[0], addDays(w[11], 6), state.lang);
  }

  /* ============================================================
   *  Check helpers
   * ============================================================ */
  function isDaily(hid, iso) { return !!(state.checks[hid] && state.checks[hid][iso]); }
  function setDaily(hid, iso, val) {
    if (!state.checks[hid]) state.checks[hid] = {};
    if (val) state.checks[hid][iso] = true; else delete state.checks[hid][iso];
    if (!Object.keys(state.checks[hid]).length) delete state.checks[hid];
  }
  function isWeekly(hid, iso) { return !!(state.weekChecks[hid] && state.weekChecks[hid][iso]); }
  function setWeekly(hid, iso, val) {
    if (!state.weekChecks[hid]) state.weekChecks[hid] = {};
    if (val) state.weekChecks[hid][iso] = true; else delete state.weekChecks[hid][iso];
    if (!Object.keys(state.weekChecks[hid]).length) delete state.weekChecks[hid];
  }

  /* ============================================================
   *  i18n / theme / toast
   * ============================================================ */
  function applyI18n() {
    var ui = DICT[state.lang].ui;
    document.documentElement.lang = state.lang;
    document.title = ui['meta.title'];
    var md = $('#metaDesc'); if (md) md.setAttribute('content', ui['meta.desc']);
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); if (ui[k] != null) el.textContent = ui[k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html'); if (ui[k] != null) el.innerHTML = ui[k];
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph'); if (ui[k] != null) el.setAttribute('placeholder', ui[k]);
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria'); if (ui[k] != null) el.setAttribute('aria-label', ui[k]);
    });
    $$('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });
    setSavedLabel();
    syncTheme();
  }

  function syncViewTabs() {
    $$('#viewTabs .seg-tab').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-view') === state.view ? 'true' : 'false');
    });
  }

  function syncTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $$('#themeSwatches .theme-swatch').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme') === state.theme ? 'true' : 'false');
    });
    var pt = $('#previewTheme'); if (pt) pt.textContent = DICT[state.lang].ui['theme.' + state.theme];
  }

  function toast(msg) {
    var el = $('#toast'); if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }

  /* ============================================================
   *  Controls (goal & habit inputs)
   * ============================================================ */
  function refreshFieldLabels() {
    var D = DICT[state.lang];
    $$('#goalFields input').forEach(function (inp, i) {
      inp.placeholder = D.goalPh[i] || '';
      inp.setAttribute('aria-label', (state.lang === 'ko' ? '목표 ' : 'Goal ') + (i + 1));
    });
    $$('#habitFields input').forEach(function (inp, i) {
      inp.placeholder = D.habitPh[i % D.habitPh.length];
      inp.setAttribute('aria-label', (state.lang === 'ko' ? '습관 ' : 'Habit ') + (i + 1));
    });
    $$('#habitFields .habit-remove').forEach(function (btn, i) {
      btn.setAttribute('aria-label', state.lang === 'ko' ? ('습관 ' + (i + 1) + ' 삭제') : ('Remove habit ' + (i + 1)));
    });
  }

  function buildGoalFields() {
    var box = $('#goalFields'); if (!box) return;
    box.innerHTML = '';
    state.goals.forEach(function (g, i) {
      var row = document.createElement('div'); row.className = 'goal-field';
      var n = document.createElement('span'); n.className = 'goal-n'; n.textContent = '0' + (i + 1);
      var inp = document.createElement('input');
      inp.type = 'text'; inp.maxLength = GOAL_MAX; inp.id = 'goalInput' + i; inp.value = g.text; inp.autocomplete = 'off';
      inp.addEventListener('input', function () {
        state.goals[i].text = inp.value.slice(0, GOAL_MAX);
        renderGoalList(); save();
      });
      row.appendChild(n); row.appendChild(inp); box.appendChild(row);
    });
    refreshFieldLabels();
  }

  function buildHabitFields() {
    var box = $('#habitFields'); if (!box) return;
    box.innerHTML = '';
    state.habits.forEach(function (h, i) {
      var row = document.createElement('div'); row.className = 'habit-field';
      var n = document.createElement('span'); n.className = 'goal-n'; n.textContent = pad2(i + 1);
      var inp = document.createElement('input');
      inp.type = 'text'; inp.maxLength = HABIT_MAX; inp.id = 'habitInput' + i; inp.value = h.name; inp.autocomplete = 'off';
      inp.addEventListener('input', function () {
        h.name = inp.value.slice(0, HABIT_MAX);
        renderCurrentGrid(); save();
      });
      var rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'habit-remove'; rm.setAttribute('data-idx', String(i));
      rm.innerHTML = '&times;';
      rm.disabled = state.habits.length <= MIN_HABITS;
      rm.setAttribute('aria-label', (state.lang === 'ko' ? '습관 ' : 'Remove habit ') + (i + 1) + (state.lang === 'ko' ? ' 삭제' : ''));
      row.appendChild(n); row.appendChild(inp); row.appendChild(rm); box.appendChild(row);
    });
    var cnt = $('#habitCount'); if (cnt) cnt.textContent = state.habits.length + ' / ' + MAX_HABITS;
    var add = $('#addHabitBtn'); if (add) add.disabled = state.habits.length >= MAX_HABITS;
    refreshFieldLabels();
  }

  /* ============================================================
   *  Sheet rendering
   * ============================================================ */
  function cellLabel(h, idx, dateObj) {
    var D = DICT[state.lang];
    var name = h.name.trim() || (D.ui['sheet.habitHead'] + ' ' + (idx + 1));
    return name + ' · ' + fmtMonthDay(dateObj, state.lang);
  }

  function renderGoalList() {
    var el = $('#goalList'); if (!el) return;
    var D = DICT[state.lang], ph = D.goalPh;
    var html = '';
    state.goals.forEach(function (g, i) {
      var txt = g.text.trim();
      var aria = state.lang === 'ko' ? ('목표 ' + (i + 1) + ' 완료') : ('Goal ' + (i + 1) + ' done');
      html += '<li class="goal-row' + (g.done ? ' done' : '') + '">' +
        '<label class="cell"><input type="checkbox" class="box sm goal-cb" data-goal="' + i + '"' + (g.done ? ' checked' : '') + ' aria-label="' + escAttr(aria) + '"></label>' +
        '<span class="goal-text">' + (txt ? esc(txt) : '<span class="ph">' + esc(ph[i]) + '</span>') + '</span></li>';
    });
    el.innerHTML = html;
  }

  function habitNameHtml(h, hi) {
    var D = DICT[state.lang];
    var name = h.name.trim();
    return name ? esc(name) : '<span class="ph">' + esc(D.habitPh[hi % D.habitPh.length]) + '</span>';
  }

  function renderWeekGrid(D) {
    var el = $('#weekGrid'); if (!el) return;
    var dates = weekDates();
    var html = '<div class="gh gname">' + esc(D.ui['sheet.habitHead']) + '</div>';
    dates.forEach(function (d) {
      var wd = (d.getDay() + 6) % 7;
      html += '<div class="gh gday' + (wd >= 5 ? ' we' : '') + '"><span class="dow">' + esc(D.wdShort[wd]) + '</span><span class="dnum">' + d.getDate() + '</span></div>';
    });
    state.habits.forEach(function (h, hi) {
      html += '<div class="hrow-name">' + habitNameHtml(h, hi) + '</div>';
      dates.forEach(function (d) {
        var iso = toISO(d);
        html += '<label class="hcell"><input type="checkbox" class="box sm cell-cb" data-h="' + escAttr(h.id) + '" data-d="' + iso + '"' + (isDaily(h.id, iso) ? ' checked' : '') + ' aria-label="' + escAttr(cellLabel(h, hi, d)) + '"></label>';
      });
    });
    el.innerHTML = html;
  }

  function renderMonthGrid(D) {
    var el = $('#monthGrid'); if (!el) return;
    var dates = monthDates();
    el.style.setProperty('--days', String(dates.length));
    var html = '<div class="gh gname">' + esc(D.ui['sheet.habitHead']) + '</div>';
    dates.forEach(function (d) {
      var wd = (d.getDay() + 6) % 7;
      html += '<div class="gh gday' + (wd >= 5 ? ' we' : '') + '"><span class="dnum">' + d.getDate() + '</span></div>';
    });
    state.habits.forEach(function (h, hi) {
      html += '<div class="hrow-name">' + habitNameHtml(h, hi) + '</div>';
      dates.forEach(function (d) {
        var iso = toISO(d);
        html += '<label class="hcell"><input type="checkbox" class="box cell-cb" data-h="' + escAttr(h.id) + '" data-d="' + iso + '"' + (isDaily(h.id, iso) ? ' checked' : '') + ' aria-label="' + escAttr(cellLabel(h, hi, d)) + '"></label>';
      });
    });
    el.innerHTML = html;
  }

  function renderTwelveGrid(D) {
    var el = $('#twelveGrid'); if (!el) return;
    var weeks = twelveWeeks();
    var html = '<div class="gh gname">' + esc(D.ui['sheet.habitHead']) + '</div>';
    weeks.forEach(function (mon, wi) {
      var mmdd = pad2(mon.getMonth() + 1) + '/' + pad2(mon.getDate());
      html += '<div class="gh gday"><span class="wk">W' + (wi + 1) + '</span><span class="wdate">' + mmdd + '</span></div>';
    });
    state.habits.forEach(function (h, hi) {
      html += '<div class="hrow-name">' + habitNameHtml(h, hi) + '</div>';
      weeks.forEach(function (mon, wi) {
        var iso = toISO(mon);
        var aria = cellLabel(h, hi, mon) + ' · W' + (wi + 1);
        html += '<label class="hcell"><input type="checkbox" class="box cell-cb" data-h="' + escAttr(h.id) + '" data-w="' + iso + '"' + (isWeekly(h.id, iso) ? ' checked' : '') + ' aria-label="' + escAttr(aria) + '"></label>';
      });
    });
    el.innerHTML = html;
  }

  function renderCurrentGrid() {
    var D = DICT[state.lang];
    if (state.view === 'week') renderWeekGrid(D);
    else if (state.view === 'month') renderMonthGrid(D);
    else renderTwelveGrid(D);
  }

  function renderSheet() {
    var D = DICT[state.lang];
    var range = currentRangeLabel();
    var sv = $('#sheetViewTag'); if (sv) sv.textContent = D.viewName[state.view];
    var sr = $('#sheetRange'); if (sr) sr.textContent = range;
    var pv = $('#previewView'); if (pv) pv.textContent = D.viewName[state.view];
    var pr = $('#previewRange'); if (pr) pr.textContent = range;
    var pt = $('#previewTheme'); if (pt) pt.textContent = D.ui['theme.' + state.theme];
    $('#viewWeek').hidden = state.view !== 'week';
    $('#viewMonth').hidden = state.view !== 'month';
    $('#viewTwelve').hidden = state.view !== 'twelve';
    $('#dateRowWeek').hidden = state.view !== 'week';
    $('#dateRowMonth').hidden = state.view !== 'month';
    $('#dateRowTwelve').hidden = state.view !== 'twelve';
    var mh = $('#monthHint'); if (mh) mh.textContent = D.ui['sheet.days'].replace('{n}', String(monthDates().length));
    renderGoalList();
    renderCurrentGrid();
    updateStats();
  }

  function syncDateInputs() {
    $('#weekStartInput').value = state.weekStart;
    $('#monthInput').value = state.month;
    $('#twelveStartInput').value = state.twelveStart;
    var wd = weekDates(), tw = twelveWeeks();
    $('#weekRangeLabel').textContent = fmtRange(wd[0], wd[6], state.lang);
    $('#monthRangeLabel').textContent = fmtMonthTitle(state.month, state.lang);
    $('#twelveRangeLabel').textContent = fmtRange(tw[0], addDays(tw[11], 6), state.lang);
  }

  function syncNotes() {
    $('#noteWeek').value = state.notes.week || '';
    $('#noteMonth').value = state.notes.month || '';
    $('#noteTwelve').value = state.notes.twelve || '';
  }

  function updateStats() {
    var goalsDone = 0;
    state.goals.forEach(function (g) { if (g.done) goalsDone++; });
    var checked = 0, possible = 0;
    if (state.view === 'week') {
      var w = weekDates().map(toISO);
      state.habits.forEach(function (h) {
        possible += w.length;
        w.forEach(function (iso) { if (isDaily(h.id, iso)) checked++; });
      });
    } else if (state.view === 'month') {
      var m = monthDates().map(toISO);
      state.habits.forEach(function (h) {
        possible += m.length;
        m.forEach(function (iso) { if (isDaily(h.id, iso)) checked++; });
      });
    } else {
      var t = twelveWeeks().map(toISO);
      state.habits.forEach(function (h) {
        possible += t.length;
        t.forEach(function (iso) { if (isWeekly(h.id, iso)) checked++; });
      });
    }
    var sg = $('#statGoals'); if (sg) sg.textContent = goalsDone + '/3';
    var sc = $('#statChecks'); if (sc) sc.textContent = checked + '/' + possible;
    var sp = $('#statPct'); if (sp) sp.textContent = (possible ? Math.round(checked / possible * 100) : 0) + '%';
  }

  /* ============================================================
   *  Language, sample, reset
   * ============================================================ */
  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ko') return;
    state.lang = lang;
    applyI18n();
    refreshFieldLabels();
    syncDateInputs();
    renderSheet();
    save();
  }

  function fillSample() {
    var D = DICT[state.lang], S = D.sample;
    state.goals.forEach(function (g, i) { g.text = S.goals[i]; g.done = false; });
    state.habits = S.habits.map(function (name) { return { id: 'h' + (state.nextId++), name: name }; });
    state.checks = {};
    state.weekChecks = {};
    var wdDates = weekDates();
    var wd = wdDates.map(toISO);
    state.habits.forEach(function (h, hi) {
      var pat = SAMPLE_WEEK[hi % SAMPLE_WEEK.length];
      wd.forEach(function (iso, di) { if (pat[di]) setDaily(h.id, iso, true); });
    });
    var wkSet = {};
    wd.forEach(function (iso) { wkSet[iso] = true; });
    var md = monthDates().map(toISO);
    state.habits.forEach(function (h, hi) {
      var pat = SAMPLE_WEEK[hi % SAMPLE_WEEK.length];
      md.forEach(function (iso, di) { if (!wkSet[iso] && pat[(di + hi) % 7]) setDaily(h.id, iso, true); });
    });
    var tw = twelveWeeks().map(toISO);
    state.habits.forEach(function (h, hi) {
      var pat = SAMPLE_12[hi % SAMPLE_12.length];
      tw.forEach(function (iso, wi) { if (pat[wi]) setWeekly(h.id, iso, true); });
    });
    state.notes.week = S.noteWeek;
    state.notes.month = S.noteMonth;
    state.notes.twelve = S.noteTwelve;
    buildGoalFields();
    buildHabitFields();
    syncNotes();
    renderSheet();
    save();
    toast(D.ui['tr.toastSample']);
  }

  function resetAll() {
    var D = DICT[state.lang];
    if (!window.confirm(D.ui['tr.resetAsk'])) return;
    var habits = [];
    for (var i = 0; i < DEFAULT_HABITS; i++) habits.push({ id: 'h' + (state.nextId++), name: '' });
    state.goals = [{ text: '', done: false }, { text: '', done: false }, { text: '', done: false }];
    state.habits = habits;
    state.checks = {};
    state.weekChecks = {};
    state.notes = { week: '', month: '', twelve: '' };
    buildGoalFields();
    buildHabitFields();
    syncNotes();
    renderSheet();
    save();
    toast(D.ui['tr.toastReset']);
  }

  /* ============================================================
   *  Export (JSON / CSV) — pure browser Blob download
   * ============================================================ */
  function download(name, text, mime) {
    try {
      var blob = new Blob([text], { type: mime });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        if (a.parentNode) a.parentNode.removeChild(a);
        URL.revokeObjectURL(url);
      }, 500);
    } catch (e) {}
  }

  function exportJson() {
    var payload = {
      app: 'Naengsu Studio · 2027 Habit & Goal Tracker',
      version: 1,
      exportedAt: new Date().toISOString(),
      lang: state.lang,
      theme: state.theme,
      view: state.view,
      weekStart: state.weekStart,
      month: state.month,
      twelveStart: state.twelveStart,
      range: currentRangeLabel(),
      goals: state.goals.map(function (g) { return { text: g.text, done: !!g.done }; }),
      habits: state.habits.map(function (h) { return { id: h.id, name: h.name }; }),
      checks: state.checks,
      weekChecks: state.weekChecks,
      notes: state.notes
    };
    download('2027-habit-tracker-' + toISO(new Date()) + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    toast(DICT[state.lang].ui['prev.toastJson']);
  }

  function csvCell(v) {
    var s = v == null ? '' : String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function buildCsv() {
    var D = DICT[state.lang];
    var headers = [], cols = [];
    if (state.view === 'week') {
      weekDates().forEach(function (d) { headers.push(toISO(d)); cols.push({ kind: 'd', iso: toISO(d) }); });
    } else if (state.view === 'month') {
      monthDates().forEach(function (d) { headers.push(toISO(d)); cols.push({ kind: 'd', iso: toISO(d) }); });
    } else {
      twelveWeeks().forEach(function (d, i) { headers.push('W' + (i + 1) + ' ' + toISO(d)); cols.push({ kind: 'w', iso: toISO(d) }); });
    }
    var rows = [];
    rows.push([D.ui['csv.title']]);
    rows.push([D.ui['csv.view'], D.viewName[state.view]]);
    rows.push([D.ui['csv.range'], currentRangeLabel()]);
    rows.push([D.ui['csv.exported'], new Date().toISOString()]);
    rows.push([]);
    rows.push([D.ui['sheet.habitHead']].concat(headers, [D.ui['csv.total']]));
    state.habits.forEach(function (h, hi) {
      var name = h.name.trim() || (D.ui['csv.habit'] + ' ' + (hi + 1));
      var vals = cols.map(function (c) { return (c.kind === 'd' ? isDaily(h.id, c.iso) : isWeekly(h.id, c.iso)) ? '1' : ''; });
      var total = vals.filter(function (v) { return v === '1'; }).length;
      rows.push([name].concat(vals, [String(total)]));
    });
    rows.push([]);
    state.goals.forEach(function (g, i) {
      rows.push([D.ui['csv.goal'] + ' ' + (i + 1), g.text, g.done ? D.ui['csv.done'] : '']);
    });
    var note = state.notes[state.view] || '';
    if (note) { rows.push([]); rows.push([D.ui['csv.note'], note]); }
    var csv = rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
    return '\uFEFF' + csv;
  }

  function exportCsv() {
    var name;
    if (state.view === 'week') name = '2027-habit-tracker-weekly-' + state.weekStart + '.csv';
    else if (state.view === 'month') name = '2027-habit-tracker-monthly-' + state.month + '.csv';
    else name = '2027-habit-tracker-12week-' + state.twelveStart + '.csv';
    download(name, buildCsv(), 'text/csv;charset=utf-8');
    toast(DICT[state.lang].ui['prev.toastCsv']);
  }

  /* ============================================================
   *  Init
   * ============================================================ */
  function init() {
    state = loadState();
    document.documentElement.setAttribute('data-theme', state.theme);

    applyI18n();
    buildGoalFields();
    buildHabitFields();
    syncViewTabs();
    syncTheme();
    syncDateInputs();
    syncNotes();
    renderSheet();

    // view tabs
    $$('#viewTabs .seg-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-view');
        if (VIEWS.indexOf(v) < 0 || v === state.view) return;
        state.view = v;
        syncViewTabs();
        renderSheet();
        save();
      });
    });

    // theme swatches
    $$('#themeSwatches .theme-swatch').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-theme');
        if (THEMES.indexOf(t) < 0) return;
        state.theme = t;
        syncTheme();
        save();
      });
    });

    // dates
    $('#weekStartInput').addEventListener('change', function () {
      var v = String(this.value || '');
      if (!isISO(v)) { this.value = state.weekStart; return; }
      state.weekStart = toISO(mondayOf(parseISO(v)));
      this.value = state.weekStart;
      syncDateInputs(); renderSheet(); save();
    });
    $('#weekJumpBtn').addEventListener('click', function () {
      state.weekStart = thisMondayISO();
      syncDateInputs(); renderSheet(); save();
      toast(DICT[state.lang].ui['tr.toastThisWeek']);
    });
    $('#monthInput').addEventListener('change', function () {
      var v = String(this.value || '').trim();
      if (!/^\d{4}-\d{2}$/.test(v)) { this.value = state.month; return; }
      var mm = +v.slice(5, 7);
      if (mm < 1 || mm > 12) { this.value = state.month; return; }
      state.month = v;
      syncDateInputs(); renderSheet(); save();
    });
    $('#monthJumpBtn').addEventListener('click', function () {
      state.month = monthKey(new Date());
      syncDateInputs(); renderSheet(); save();
      toast(DICT[state.lang].ui['tr.toastThisMonth']);
    });
    $('#twelveStartInput').addEventListener('change', function () {
      var v = String(this.value || '');
      if (!isISO(v)) { this.value = state.twelveStart; return; }
      state.twelveStart = toISO(mondayOf(parseISO(v)));
      this.value = state.twelveStart;
      syncDateInputs(); renderSheet(); save();
    });
    $('#twelveJumpBtn').addEventListener('click', function () {
      state.twelveStart = thisMondayISO();
      syncDateInputs(); renderSheet(); save();
      toast(DICT[state.lang].ui['tr.toastThisTwelve']);
    });

    // habits add / remove
    $('#addHabitBtn').addEventListener('click', function () {
      if (state.habits.length >= MAX_HABITS) return;
      state.habits.push({ id: 'h' + (state.nextId++), name: '' });
      buildHabitFields(); renderCurrentGrid(); updateStats(); save();
      var inputs = $$('#habitFields input');
      if (inputs.length) inputs[inputs.length - 1].focus();
    });
    $('#habitFields').addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.habit-remove') : null;
      if (!btn || btn.disabled) return;
      var idx = +btn.getAttribute('data-idx');
      if (!(idx >= 0 && idx < state.habits.length)) return;
      if (state.habits.length <= MIN_HABITS) return;
      var removed = state.habits.splice(idx, 1)[0];
      if (removed) { delete state.checks[removed.id]; delete state.weekChecks[removed.id]; }
      buildHabitFields(); renderCurrentGrid(); updateStats(); save();
    });

    // notes
    $('#noteWeek').addEventListener('input', function () { state.notes.week = this.value.slice(0, NOTE_MAX); save(); });
    $('#noteMonth').addEventListener('input', function () { state.notes.month = this.value.slice(0, NOTE_MAX); save(); });
    $('#noteTwelve').addEventListener('input', function () { state.notes.twelve = this.value.slice(0, NOTE12_MAX); save(); });

    // sheet checkboxes (delegated)
    $('#sheet').addEventListener('change', function (e) {
      var t = e.target;
      if (!t || !t.matches) return;
      if (t.matches('.goal-cb')) {
        var gi = +t.getAttribute('data-goal');
        if (!(gi >= 0 && gi < 3)) return;
        state.goals[gi].done = !!t.checked;
        var row = t.closest('.goal-row'); if (row) row.classList.toggle('done', !!t.checked);
        updateStats(); save();
      } else if (t.matches('.cell-cb')) {
        var hid = t.getAttribute('data-h');
        if (t.hasAttribute('data-d')) setDaily(hid, t.getAttribute('data-d'), !!t.checked);
        else if (t.hasAttribute('data-w')) setWeekly(hid, t.getAttribute('data-w'), !!t.checked);
        updateStats(); save();
      }
    });

    // sample / reset
    $('#sampleBtn').addEventListener('click', fillSample);
    $('#resetBtn').addEventListener('click', resetAll);

    // print
    $('#printBtn').addEventListener('click', function () { window.print(); });
    $('#heroPrintBtn').addEventListener('click', function () { window.print(); });

    // export
    $('#exportJsonBtn').addEventListener('click', exportJson);
    $('#exportCsvBtn').addEventListener('click', exportCsv);

    // language
    $$('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
