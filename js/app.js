/* =========================================
   Medical Device Learning - アプリ本体
   Phase 1: タブバー・画面遷移・初期化
   ========================================= */

const App = (() => {
  /** 画面ID(data-nav の値)→ 画面要素のマッピング */
  const SCREENS = ['home', 'study', 'knowledge', 'stats', 'edit'];
  let currentScreen = 'home';

  /** 画面を切り替える */
  function navigate(screenName) {
    if (!SCREENS.includes(screenName)) return;
    currentScreen = screenName;

    // 画面の表示切り替え
    SCREENS.forEach((name) => {
      const el = document.getElementById(`screen-${name}`);
      if (el) el.hidden = name !== screenName;
    });

    // タブバーのアクティブ状態(edit はタブ外なのでどのタブも非アクティブ)
    document.querySelectorAll('.tab-item').forEach((tab) => {
      const isActive = tab.dataset.nav === screenName;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    // 画面ごとの表示更新
    if (screenName === 'home') refreshHome();
    if (screenName === 'knowledge') Knowledge.refresh();
    if (screenName === 'study') Study.enter();
    if (screenName === 'stats') Stats.refresh();

    window.scrollTo(0, 0);
  }

  /** ホーム画面「今日の学習」のカウントを更新 */
  async function refreshHome() {
    try {
      const cards = await DB.getAllCards();
      const due = cards.filter(SRS.isDue).length;    // 復習期限が今日以前
      const fresh = cards.filter(SRS.isNew).length;  // 未学習
      const weak = cards.filter(SRS.isWeak).length;  // 理解度が低い

      document.getElementById('home-due-count').textContent = due;
      document.getElementById('home-new-count').textContent = fresh;
      document.getElementById('home-weak-count').textContent = weak;
    } catch (err) {
      console.error('ホーム画面の更新に失敗しました:', err);
    }
  }

  /** イベント登録 */
  function bindEvents() {
    // タブバー・ホームのメニューリンク(data-nav 属性で遷移)
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });

    // 「学習をはじめる」ボタン
    document.getElementById('btn-start-study').addEventListener('click', () => {
      navigate('study');
    });
  }

  /** Service Worker 登録 */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch((err) => {
        console.warn('Service Worker の登録に失敗しました:', err);
      });
    }
  }

  /** 初期化 */
  async function init() {
    try {
      await DB.open();
      await Seed.seedIfNeeded();
    } catch (err) {
      console.error('IndexedDB の初期化に失敗しました:', err);
    }
    Speech.init();
    bindEvents();
    Knowledge.bindEvents();
    CardEditor.bindEvents();
    Study.bindEvents();
    navigate('home');
    registerServiceWorker();
  }

  return { init, navigate };
})();

document.addEventListener('DOMContentLoaded', App.init);
