/* =========================================
   Medical Device Learning - 学習機能
   出題キュー生成 → カード表示 → 答え表示 →
   4段階評価 → SRS更新 → 結果表示・履歴保存
   ========================================= */

const Study = (() => {
  const NEW_LIMIT_KEY = 'mdl-new-limit';        // 新規カード1日上限の設定
  const NEW_TODAY_KEY = 'mdl-new-studied';      // 今日学習した新規カード数 {date, count}
  const DEFAULT_NEW_LIMIT = 10;

  let queue = [];          // 出題キュー [{card, direction}]
  let index = 0;
  let answerShown = false;
  let startTime = null;
  let ratings = { again: 0, hard: 0, good: 0, easy: 0 };
  let newStudiedInSession = 0;
  let categoryMap = {};

  /* ---------- 設定・日次カウンタ ---------- */

  function getNewLimit() {
    const v = parseInt(localStorage.getItem(NEW_LIMIT_KEY), 10);
    return Number.isFinite(v) && v >= 0 ? v : DEFAULT_NEW_LIMIT;
  }

  function setNewLimit(value) {
    localStorage.setItem(NEW_LIMIT_KEY, String(value));
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  /** 今日すでに学習した新規カード数 */
  function getNewStudiedToday() {
    try {
      const data = JSON.parse(localStorage.getItem(NEW_TODAY_KEY));
      return data && data.date === todayKey() ? data.count : 0;
    } catch {
      return 0;
    }
  }

  function addNewStudiedToday(count) {
    localStorage.setItem(
      NEW_TODAY_KEY,
      JSON.stringify({ date: todayKey(), count: getNewStudiedToday() + count })
    );
  }

  /* ---------- 出題キュー ---------- */

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /** 今日の出題対象を取得 { due, fresh } */
  async function getTodayCards() {
    const cards = await DB.getAllCards();
    const due = cards.filter(SRS.isDue);
    const remaining = Math.max(0, getNewLimit() - getNewStudiedToday());
    const fresh = shuffle(cards.filter(SRS.isNew)).slice(0, remaining);
    return { due, fresh };
  }

  /* ---------- 学習設定ビュー ---------- */

  async function showSetup() {
    document.getElementById('study-setup-view').hidden = false;
    document.getElementById('study-card-view').hidden = true;
    document.getElementById('study-result-view').hidden = true;

    document.getElementById('study-new-limit').value = getNewLimit();

    const { due, fresh } = await getTodayCards();
    document.getElementById('study-due-count').textContent = due.length;
    document.getElementById('study-new-count').textContent = fresh.length;

    const nothing = due.length + fresh.length === 0;
    document.getElementById('btn-study-begin').hidden = nothing;
    document.getElementById('study-nothing').hidden = !nothing;
  }

  /* ---------- 学習セッション ---------- */

  async function begin() {
    const direction = document.querySelector('#study-direction input:checked').value;
    const { due, fresh } = await getTodayCards();
    const cards = shuffle([...due, ...fresh]);
    if (cards.length === 0) return;

    const categories = await DB.getAllCategories();
    categoryMap = {};
    categories.forEach((c) => (categoryMap[c.id] = c));

    queue = cards.map((card) => ({
      card,
      direction: direction === 'random' ? (Math.random() < 0.5 ? 'en-ja' : 'ja-en') : direction,
    }));
    index = 0;
    ratings = { again: 0, hard: 0, good: 0, easy: 0 };
    newStudiedInSession = 0;
    startTime = Date.now();

    document.getElementById('study-setup-view').hidden = true;
    document.getElementById('study-card-view').hidden = false;
    showCard();
  }

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
  }

  /** 現在のカードを表示(表面) */
  function showCard() {
    const { card, direction } = queue[index];
    answerShown = false;

    document.getElementById('study-progress').textContent = `${index + 1} / ${queue.length}`;
    document.getElementById('flashcard-direction-label').textContent =
      direction === 'en-ja' ? '英語 → 日本語' : '日本語 → 英語';
    document.getElementById('flashcard-question').textContent =
      direction === 'en-ja' ? card.english : card.japanese;

    // 裏面を隠す
    document.getElementById('flashcard-back').hidden = true;
    document.getElementById('btn-show-answer').hidden = false;
    document.getElementById('rating-buttons').hidden = true;
    window.scrollTo(0, 0);
  }

  /** 答え(裏面)を表示 */
  function showAnswer() {
    if (answerShown) return;
    answerShown = true;
    const { card } = queue[index];

    document.getElementById('flashcard-english').textContent = card.english;
    document.getElementById('flashcard-japanese').textContent = card.japanese;

    const exampleBlock = document.getElementById('flashcard-example-block');
    exampleBlock.hidden = !card.exampleEn && !card.exampleJa;
    document.getElementById('flashcard-example-en').textContent = card.exampleEn || '';
    document.getElementById('btn-speak-example').hidden = !card.exampleEn;
    document.getElementById('flashcard-example-ja').textContent = card.exampleJa || '';

    const note = document.getElementById('flashcard-note');
    note.hidden = !card.note;
    note.textContent = card.note || '';

    document.getElementById('flashcard-cats').innerHTML = (card.categories || [])
      .map((id) => `<span class="cat-badge">${esc(categoryMap[id]?.name || id)}</span>`)
      .join('');

    document.getElementById('flashcard-back').hidden = false;
    document.getElementById('btn-show-answer').hidden = true;
    document.getElementById('rating-buttons').hidden = false;
  }

  /** 自己評価 → SRS更新 → 次のカードへ */
  async function rate(rating) {
    if (!answerShown) return;
    const { card } = queue[index];

    if (SRS.isNew(card)) newStudiedInSession += 1;
    SRS.applyRating(card, rating);
    // カテゴリ別正答率の集計用(正答=🙂/😎)
    card.statTotal = (card.statTotal || 0) + 1;
    if (rating === 'good' || rating === 'easy') {
      card.statCorrect = (card.statCorrect || 0) + 1;
    }
    await DB.updateCard(card);
    ratings[rating] += 1;

    index += 1;
    if (index < queue.length) {
      showCard();
    } else {
      await finish();
    }
  }

  /** セッション終了 → 履歴保存 → 結果表示 */
  async function finish() {
    const durationSec = Math.round((Date.now() - startTime) / 1000);
    const cardCount = index;

    addNewStudiedToday(newStudiedInSession);
    await DB.addSession({
      startedAt: new Date(startTime).toISOString(),
      cardCount,
      ratings: { ...ratings },
      durationSec,
    });

    document.getElementById('result-count').textContent = cardCount;
    const min = Math.floor(durationSec / 60);
    const sec = durationSec % 60;
    document.getElementById('result-time').textContent =
      min > 0 ? `学習時間 ${min}分${sec}秒` : `学習時間 ${sec}秒`;
    document.getElementById('result-again').textContent = ratings.again;
    document.getElementById('result-hard').textContent = ratings.hard;
    document.getElementById('result-good').textContent = ratings.good;
    document.getElementById('result-easy').textContent = ratings.easy;

    document.getElementById('study-card-view').hidden = true;
    document.getElementById('study-result-view').hidden = false;
    window.scrollTo(0, 0);
  }

  /** 途中終了(それまでの学習分は記録する) */
  async function quit() {
    if (index > 0) {
      await finish();
    } else {
      showSetup();
    }
  }

  /* ---------- イベント ---------- */

  function bindEvents() {
    document.getElementById('btn-study-begin').addEventListener('click', begin);
    document.getElementById('btn-show-answer').addEventListener('click', showAnswer);
    document.getElementById('btn-study-quit').addEventListener('click', quit);
    document.getElementById('btn-result-home').addEventListener('click', () => App.navigate('home'));

    document.getElementById('rating-buttons').addEventListener('click', (e) => {
      const btn = e.target.closest('.rating-btn');
      if (btn) rate(btn.dataset.rating);
    });

    // 発音(iOS Safari 対応のためタップから直接呼ぶ)
    document.getElementById('btn-speak-term').addEventListener('click', () => {
      Speech.speak(queue[index]?.card.english);
    });
    document.getElementById('btn-speak-example').addEventListener('click', () => {
      Speech.speak(queue[index]?.card.exampleEn);
    });

    // 新規カード上限の設定変更
    document.getElementById('study-new-limit').addEventListener('change', (e) => {
      const v = Math.max(0, Math.min(99, parseInt(e.target.value, 10) || 0));
      e.target.value = v;
      setNewLimit(v);
      showSetup();
    });
  }

  /** 学習タブ表示時のエントリポイント */
  function enter() {
    showSetup();
  }

  return { enter, bindEvents };
})();
