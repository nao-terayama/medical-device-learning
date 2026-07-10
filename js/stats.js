/* =========================================
   Medical Device Learning - 統計機能
   学習履歴(sessions)とカードの評価集計から
   学習時間・枚数・正答率・継続日数を算出する。
   ========================================= */

const Stats = (() => {
  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
  }

  /* ---------- 期間判定 ---------- */

  function startOfToday() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function startOfWeek() {
    const d = startOfToday();
    const day = d.getDay(); // 0=日
    const diff = day === 0 ? 6 : day - 1; // 月曜始まり
    d.setDate(d.getDate() - diff);
    return d;
  }

  function startOfMonth() {
    const d = startOfToday();
    d.setDate(1);
    return d;
  }

  function startOfYear() {
    const d = startOfToday();
    d.setMonth(0, 1);
    return d;
  }

  /** セッションを期間で絞り込んで指定フィールドを合計 */
  function sumSince(sessions, since, getter) {
    return sessions
      .filter((s) => !since || new Date(s.startedAt) >= since)
      .reduce((acc, s) => acc + getter(s), 0);
  }

  /* ---------- 表示フォーマット ---------- */

  function formatDuration(totalSec) {
    if (totalSec < 60) return `${totalSec}秒`;
    const hours = Math.floor(totalSec / 3600);
    const min = Math.round((totalSec % 3600) / 60);
    return hours > 0 ? `${hours}時間${min}分` : `${min}分`;
  }

  /* ---------- 継続日数(Streak) ---------- */

  function localDateKey(date) {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  /** 今日(または昨日)から遡って連続学習日数を数える */
  function calcStreak(sessions) {
    const days = new Set(sessions.map((s) => localDateKey(s.startedAt)));
    if (days.size === 0) return 0;

    const cursor = new Date();
    // 今日まだ学習していなければ昨日を起点にする(継続は途切れていない扱い)
    if (!days.has(localDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
      if (!days.has(localDateKey(cursor))) return 0;
    }

    let streak = 0;
    while (days.has(localDateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  /* ---------- 正答率 ---------- */

  /** セッションの評価内訳から全体正答率(%)を算出。学習実績なしは null */
  function overallAccuracy(sessions) {
    let correct = 0;
    let total = 0;
    sessions.forEach((s) => {
      const r = s.ratings || {};
      correct += (r.good || 0) + (r.easy || 0);
      total += (r.again || 0) + (r.hard || 0) + (r.good || 0) + (r.easy || 0);
    });
    return total > 0 ? Math.round((correct / total) * 100) : null;
  }

  /** カードの評価集計からカテゴリ別正答率を算出 */
  function categoryAccuracy(cards, categories) {
    const byCategory = {};
    cards.forEach((card) => {
      if (!card.statTotal) return;
      (card.categories || []).forEach((catId) => {
        if (!byCategory[catId]) byCategory[catId] = { correct: 0, total: 0 };
        byCategory[catId].correct += card.statCorrect || 0;
        byCategory[catId].total += card.statTotal;
      });
    });

    const groupOrder = ['regulatory_region', 'regulatory_topic', 'product'];
    return categories
      .filter((c) => byCategory[c.id])
      .sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group) || a.order - b.order)
      .map((c) => ({
        name: c.name,
        percent: Math.round((byCategory[c.id].correct / byCategory[c.id].total) * 100),
        total: byCategory[c.id].total,
      }));
  }

  /* ---------- 描画 ---------- */

  async function refresh() {
    const [sessions, cards, categories] = await Promise.all([
      DB.getAllSessions(),
      DB.getAllCards(),
      DB.getAllCategories(),
    ]);

    // 継続日数
    document.getElementById('stats-streak').textContent = calcStreak(sessions);

    // 学習時間
    const timeRows = [
      ['今日', startOfToday()],
      ['今週', startOfWeek()],
      ['今月', startOfMonth()],
      ['今年', startOfYear()],
      ['累計', null],
    ];
    document.getElementById('stats-time-rows').innerHTML = timeRows
      .map(([label, since]) => {
        const sec = sumSince(sessions, since, (s) => s.durationSec || 0);
        return `<div class="stats-row"><span>${label}</span><span>${formatDuration(sec)}</span></div>`;
      })
      .join('');

    // 学習枚数
    const countRows = [
      ['今日', startOfToday()],
      ['今週', startOfWeek()],
      ['今月', startOfMonth()],
      ['累計', null],
    ];
    document.getElementById('stats-count-rows').innerHTML = countRows
      .map(([label, since]) => {
        const count = sumSince(sessions, since, (s) => s.cardCount || 0);
        return `<div class="stats-row"><span>${label}</span><span>${count}枚</span></div>`;
      })
      .join('');

    // 正答率(全体)
    const overall = overallAccuracy(sessions);
    document.getElementById('stats-accuracy-overall').textContent =
      overall === null ? '--' : `${overall}%`;

    // 正答率(カテゴリ別)
    const catRows = categoryAccuracy(cards, categories);
    document.getElementById('stats-accuracy-categories').innerHTML =
      catRows.length === 0
        ? '<p class="placeholder-note">学習するとカテゴリ別の正答率が表示されます</p>'
        : catRows
            .map(
              (row) => `
              <div class="accuracy-row">
                <span class="accuracy-name">${esc(row.name)}</span>
                <div class="accuracy-bar"><div class="accuracy-bar-fill" style="width:${row.percent}%"></div></div>
                <span class="accuracy-percent">${row.percent}%</span>
              </div>`
            )
            .join('');
  }

  return { refresh };
})();
