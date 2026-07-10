/* =========================================
   Medical Device Learning - IndexedDB レイヤー
   ストア構成:
     - cards      : フラッシュカード
     - sessions   : 学習履歴(セッション単位)
     - categories : カテゴリマスタ
   ========================================= */

const DB_NAME = 'mdl-db';
const DB_VERSION = 1;

/**
 * カテゴリ初期データ(マスタ)
 * group: 'regulatory_region' | 'regulatory_topic' | 'product'
 * 将来的に追加・編集できるようマスタとして categories ストアに保持する。
 */
const INITIAL_CATEGORIES = [
  // Regulatory(地域)
  { id: 'reg-fda',      group: 'regulatory_region', name: 'FDA',             order: 1 },
  { id: 'reg-eumdr',    group: 'regulatory_region', name: 'EU MDR',          order: 2 },
  { id: 'reg-pmda',     group: 'regulatory_region', name: 'PMDA',            order: 3 },
  { id: 'reg-nmpa',     group: 'regulatory_region', name: 'NMPA',            order: 4 },
  { id: 'reg-anvisa',   group: 'regulatory_region', name: 'ANVISA',          order: 5 },
  { id: 'reg-other',    group: 'regulatory_region', name: 'その他',           order: 6 },
  // Regulatory(内容)
  { id: 'topic-qms',    group: 'regulatory_topic',  name: 'QMS',             order: 1 },
  { id: 'topic-iso',    group: 'regulatory_topic',  name: 'ISO13485',        order: 2 },
  { id: 'topic-capa',   group: 'regulatory_topic',  name: 'CAPA',            order: 3 },
  { id: 'topic-comp',   group: 'regulatory_topic',  name: 'Complaint',       order: 4 },
  { id: 'topic-dc',     group: 'regulatory_topic',  name: 'Design Control',  order: 5 },
  { id: 'topic-rm',     group: 'regulatory_topic',  name: 'Risk Management', order: 6 },
  { id: 'topic-clin',   group: 'regulatory_topic',  name: 'Clinical',        order: 7 },
  { id: 'topic-pms',    group: 'regulatory_topic',  name: 'PMS',             order: 8 },
  // 製品
  { id: 'prod-defib',   group: 'product',           name: '除細動器',         order: 1 },
  { id: 'prod-vent',    group: 'product',           name: '人工呼吸器',       order: 2 },
  { id: 'prod-monitor', group: 'product',           name: '生体モニタ',       order: 3 },
];

/** カテゴリのグループ表示名 */
const CATEGORY_GROUPS = {
  regulatory_region: 'Regulatory(地域)',
  regulatory_topic:  'Regulatory(内容)',
  product:           '製品',
};

const DB = (() => {
  let dbInstance = null;

  /** DBを開く(初回はストア作成 + カテゴリ初期データ投入) */
  function open() {
    if (dbInstance) return Promise.resolve(dbInstance);

    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const db = e.target.result;

        // カード
        if (!db.objectStoreNames.contains('cards')) {
          const cards = db.createObjectStore('cards', { keyPath: 'id' });
          cards.createIndex('english', 'english', { unique: false });
          cards.createIndex('japanese', 'japanese', { unique: false });
          cards.createIndex('nextReview', 'nextReview', { unique: false });
          cards.createIndex('categories', 'categories', { unique: false, multiEntry: true });
          cards.createIndex('tags', 'tags', { unique: false, multiEntry: true });
        }

        // 学習履歴(セッション)
        if (!db.objectStoreNames.contains('sessions')) {
          const sessions = db.createObjectStore('sessions', { keyPath: 'id' });
          sessions.createIndex('startedAt', 'startedAt', { unique: false });
        }

        // カテゴリマスタ(初期データ投入)
        if (!db.objectStoreNames.contains('categories')) {
          const categories = db.createObjectStore('categories', { keyPath: 'id' });
          categories.createIndex('group', 'group', { unique: false });
          INITIAL_CATEGORIES.forEach((cat) => categories.add(cat));
        }
      };

      req.onsuccess = (e) => {
        dbInstance = e.target.result;
        dbInstance.onversionchange = () => {
          dbInstance.close();
          dbInstance = null;
        };
        resolve(dbInstance);
      };

      req.onerror = () => reject(req.error);
    });
  }

  /** リクエスト結果をPromiseで受け取るヘルパー */
  function requestToPromise(storeName, mode, fn) {
    return open().then(
      (db) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(storeName, mode);
          const store = tx.objectStore(storeName);
          const req = fn(store);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        })
    );
  }

  /** 一意なIDを生成 */
  function generateId() {
    if (crypto.randomUUID) return crypto.randomUUID();
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  /* ---------- カード ---------- */

  /**
   * 新規カードオブジェクトを生成(データモデル準拠)
   * SRS初期値: 次回復習日=今日(即出題可能) / 復習回数=0 / 理解度=2.0
   */
  function createCardObject(data) {
    const now = new Date().toISOString();
    return {
      id: generateId(),
      english: data.english || '',
      japanese: data.japanese || '',
      exampleEn: data.exampleEn || '',
      exampleJa: data.exampleJa || '',
      note: data.note || '',
      categories: data.categories || [],   // カテゴリID配列(複数選択可)
      tags: data.tags || [],               // 任意文字列(複数可)
      importance: data.importance || 3,    // ★1〜5
      nextReview: data.nextReview || now,  // 次回復習日(SRS)
      reviewCount: 0,                      // 復習回数(SRS)
      ease: 2.0,                           // 理解度=間隔係数(SRS)
      createdAt: now,
      updatedAt: now,
    };
  }

  function addCard(card) {
    return requestToPromise('cards', 'readwrite', (s) => s.add(card));
  }

  function updateCard(card) {
    card.updatedAt = new Date().toISOString();
    return requestToPromise('cards', 'readwrite', (s) => s.put(card));
  }

  function deleteCard(id) {
    return requestToPromise('cards', 'readwrite', (s) => s.delete(id));
  }

  function getCard(id) {
    return requestToPromise('cards', 'readonly', (s) => s.get(id));
  }

  function getAllCards() {
    return requestToPromise('cards', 'readonly', (s) => s.getAll());
  }

  /* ---------- 学習履歴 ---------- */

  /** 学習セッションを保存 */
  function addSession(session) {
    const record = {
      id: generateId(),
      startedAt: session.startedAt || new Date().toISOString(),
      cardCount: session.cardCount || 0,
      // 評価内訳: again=😣 / hard=🤔 / good=🙂 / easy=😎
      ratings: session.ratings || { again: 0, hard: 0, good: 0, easy: 0 },
      durationSec: session.durationSec || 0,
    };
    return requestToPromise('sessions', 'readwrite', (s) => s.add(record)).then(() => record);
  }

  function getAllSessions() {
    return requestToPromise('sessions', 'readonly', (s) => s.getAll());
  }

  /* ---------- カテゴリ ---------- */

  function getAllCategories() {
    return requestToPromise('categories', 'readonly', (s) => s.getAll());
  }

  function addCategory(category) {
    return requestToPromise('categories', 'readwrite', (s) => s.add(category));
  }

  function updateCategory(category) {
    return requestToPromise('categories', 'readwrite', (s) => s.put(category));
  }

  return {
    open,
    generateId,
    createCardObject,
    addCard,
    updateCard,
    deleteCard,
    getCard,
    getAllCards,
    addSession,
    getAllSessions,
    getAllCategories,
    addCategory,
    updateCategory,
    CATEGORY_GROUPS,
  };
})();
