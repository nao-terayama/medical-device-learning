/* =========================================
   Medical Device Learning - SRSロジック
   Anki(SM-2)を簡略化した4段階評価方式。
   係数調整はすべてこのファイル内で完結する。
   ========================================= */

const SRS = (() => {
  /** 評価ごとの設定(間隔倍率と理解度の増減) */
  const RATING_CONFIG = {
    again: { factor: 0,   easeDelta: -0.3 },  // 😣 覚えていない → 翌日に再出題
    hard:  { factor: 1.2, easeDelta: -0.15 }, // 🤔 少し迷った
    good:  { factor: 2.0, easeDelta: 0 },     // 🙂 覚えていた
    easy:  { factor: 3.0, easeDelta: +0.15 }, // 😎 完璧
  };

  const EASE_MIN = 1.0;
  const EASE_MAX = 3.0;
  const FIRST_INTERVAL_DAYS = 1; // 初回学習時の間隔は1日から

  /**
   * 評価に応じてカードのSRS情報を更新する(破壊的に card を書き換える)。
   * @param {object} card   カードオブジェクト
   * @param {string} rating 'again' | 'hard' | 'good' | 'easy'
   * @returns {object} 更新後の card
   */
  function applyRating(card, rating) {
    const config = RATING_CONFIG[rating];
    if (!config) throw new Error(`不明な評価: ${rating}`);

    // 理解度(間隔係数)を更新
    const ease = (card.ease ?? 2.0) + config.easeDelta;
    card.ease = Math.min(EASE_MAX, Math.max(EASE_MIN, Math.round(ease * 100) / 100));

    // 間隔を更新
    let intervalDays;
    if (rating === 'again' || card.reviewCount === 0 || !card.intervalDays) {
      // 覚えていない場合と初回学習は1日にリセット
      intervalDays = FIRST_INTERVAL_DAYS;
    } else {
      intervalDays = Math.max(1, Math.round(card.intervalDays * config.factor));
    }
    card.intervalDays = intervalDays;

    // 次回復習日(当日の深夜0時基準で intervalDays 日後)
    const next = new Date();
    next.setHours(0, 0, 0, 0);
    next.setDate(next.getDate() + intervalDays);
    card.nextReview = next.toISOString();

    card.reviewCount = (card.reviewCount || 0) + 1;
    return card;
  }

  /** カードが今日の復習対象かどうか(復習期限が今日以前) */
  function isDue(card) {
    if (card.reviewCount === 0) return false;
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    return new Date(card.nextReview) <= endOfToday;
  }

  /** 未学習カードかどうか */
  function isNew(card) {
    return (card.reviewCount || 0) === 0;
  }

  /** 苦手カードかどうか(学習済みで理解度が低い) */
  function isWeak(card) {
    return (card.reviewCount || 0) > 0 && (card.ease ?? 2.0) < 1.8;
  }

  return { applyRating, isDue, isNew, isWeak };
})();
