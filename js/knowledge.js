/* =========================================
   Medical Device Learning - ナレッジ機能
   検索(英語・日本語・略語 部分一致) /
   カテゴリ絞り込み / 一覧 / 詳細表示
   ========================================= */

const Knowledge = (() => {
  let allCards = [];
  let categoryMap = {};       // id → カテゴリオブジェクト
  let activeCategory = null;  // 絞り込み中のカテゴリID
  let currentDetailId = null; // 詳細表示中のカードID

  /* ---------- ユーティリティ ---------- */

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
  }

  function categoryNames(ids) {
    return (ids || []).map((id) => categoryMap[id]?.name || id);
  }

  /* ---------- 一覧・検索 ---------- */

  /** 検索クエリとカテゴリフィルタでカードを絞り込む */
  function filterCards() {
    const query = document.getElementById('knowledge-search').value.trim().toLowerCase();
    return allCards.filter((card) => {
      if (activeCategory && !(card.categories || []).includes(activeCategory)) return false;
      if (!query) return true;
      // 英語(略語含む)・日本語・タグを部分一致で検索
      const haystack = [card.english, card.japanese, ...(card.tags || [])]
        .join('\n')
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  /** 一覧を描画 */
  function renderList() {
    const cards = filterCards();
    const list = document.getElementById('knowledge-list');
    const empty = document.getElementById('knowledge-empty');
    const count = document.getElementById('knowledge-count');

    count.textContent = `${cards.length}件`;
    empty.hidden = cards.length > 0;

    list.innerHTML = cards
      .map(
        (card) => `
        <li class="knowledge-item" data-id="${card.id}">
          <div class="knowledge-item-main">
            <span class="knowledge-item-en">${esc(card.english)}</span>
            <span class="knowledge-item-ja">${esc(card.japanese)}</span>
          </div>
          <div class="knowledge-item-cats">
            ${categoryNames(card.categories).map((n) => `<span class="cat-badge">${esc(n)}</span>`).join('')}
          </div>
        </li>`
      )
      .join('');
  }

  /** カテゴリフィルタのチップを描画 */
  function renderCategoryFilter(categories) {
    const container = document.getElementById('knowledge-category-filter');
    const chips = ['<button type="button" class="filter-chip active" data-cat="">すべて</button>'];

    const groupOrder = ['regulatory_region', 'regulatory_topic', 'product'];
    groupOrder.forEach((group) => {
      categories
        .filter((c) => c.group === group)
        .sort((a, b) => a.order - b.order)
        .forEach((c) => {
          chips.push(`<button type="button" class="filter-chip" data-cat="${esc(c.id)}">${esc(c.name)}</button>`);
        });
    });
    container.innerHTML = chips.join('');
  }

  /* ---------- 詳細 ---------- */

  function showDetail(cardId) {
    const card = allCards.find((c) => c.id === cardId);
    if (!card) return;
    currentDetailId = cardId;

    const body = document.getElementById('knowledge-detail-body');
    const stars = '★'.repeat(card.importance || 0) + '☆'.repeat(5 - (card.importance || 0));

    body.innerHTML = `
      <section class="card-panel detail-panel">
        <div class="detail-term-row">
          <h2 class="detail-en">${esc(card.english)}</h2>
          <button type="button" class="btn-speak" data-speak="${esc(card.english)}" aria-label="発音">🔊</button>
        </div>
        <p class="detail-ja">${esc(card.japanese)}</p>
        <p class="detail-importance">${stars}</p>
        <div class="detail-cats">
          ${categoryNames(card.categories).map((n) => `<span class="cat-badge">${esc(n)}</span>`).join('')}
          ${(card.tags || []).map((t) => `<span class="tag-badge">#${esc(t)}</span>`).join('')}
        </div>
      </section>

      ${card.exampleEn || card.exampleJa ? `
      <section class="card-panel">
        <h3 class="panel-title">例文</h3>
        ${card.exampleEn ? `
        <div class="detail-example-row">
          <p class="detail-example-en">${esc(card.exampleEn)}</p>
          <button type="button" class="btn-speak" data-speak="${esc(card.exampleEn)}" aria-label="例文を発音">🔊</button>
        </div>` : ''}
        ${card.exampleJa ? `<p class="detail-example-ja">${esc(card.exampleJa)}</p>` : ''}
      </section>` : ''}

      ${card.note ? `
      <section class="card-panel">
        <h3 class="panel-title">説明</h3>
        <p class="detail-note">${esc(card.note)}</p>
      </section>` : ''}
    `;

    document.getElementById('knowledge-list-view').hidden = true;
    document.getElementById('knowledge-detail-view').hidden = false;
    window.scrollTo(0, 0);
  }

  function showList() {
    currentDetailId = null;
    document.getElementById('knowledge-detail-view').hidden = true;
    document.getElementById('knowledge-list-view').hidden = false;
  }

  /* ---------- データ更新 ---------- */

  /** ナレッジ画面表示時にデータを再読込して描画 */
  async function refresh() {
    const [cards, categories] = await Promise.all([DB.getAllCards(), DB.getAllCategories()]);
    allCards = cards.sort((a, b) => a.english.localeCompare(b.english));
    categoryMap = {};
    categories.forEach((c) => (categoryMap[c.id] = c));

    if (!document.getElementById('knowledge-category-filter').children.length) {
      renderCategoryFilter(categories);
    }
    renderList();

    // 詳細表示中に編集から戻ってきた場合は詳細を更新
    if (currentDetailId) {
      if (allCards.some((c) => c.id === currentDetailId)) {
        showDetail(currentDetailId);
      } else {
        showList();
      }
    }
  }

  /* ---------- イベント ---------- */

  function bindEvents() {
    // 検索
    document.getElementById('knowledge-search').addEventListener('input', renderList);

    // カテゴリチップ
    document.getElementById('knowledge-category-filter').addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      activeCategory = chip.dataset.cat || null;
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderList();
    });

    // 一覧 → 詳細
    document.getElementById('knowledge-list').addEventListener('click', (e) => {
      const item = e.target.closest('.knowledge-item');
      if (item) showDetail(item.dataset.id);
    });

    // 詳細 → 一覧
    document.getElementById('btn-detail-back').addEventListener('click', showList);

    // 発音ボタン(iOS Safari 対応のためタップから直接 speak を呼ぶ)
    document.getElementById('knowledge-detail-body').addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-speak');
      if (btn) Speech.speak(btn.dataset.speak);
    });

    // 追加・編集
    document.getElementById('btn-add-card').addEventListener('click', () => CardEditor.openNew());
    document.getElementById('btn-detail-edit').addEventListener('click', () => {
      if (currentDetailId) CardEditor.openEdit(currentDetailId);
    });

    // 削除(確認ダイアログ)
    document.getElementById('btn-detail-delete').addEventListener('click', async () => {
      const card = allCards.find((c) => c.id === currentDetailId);
      if (!card) return;
      if (!confirm(`「${card.english}」を削除しますか？\nこの操作は取り消せません。`)) return;
      await DB.deleteCard(card.id);
      showList();
      await refresh();
    });
  }

  return { refresh, bindEvents, showDetail, showList };
})();
