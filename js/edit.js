/* =========================================
   Medical Device Learning - カード編集機能
   新規追加 / 編集 / 保存
   (削除はナレッジ詳細画面から行う)
   ========================================= */

const CardEditor = (() => {
  let editingCard = null;   // 編集中のカード(新規時は null)
  let importance = 3;
  let returnScreen = 'knowledge'; // 保存/キャンセル後に戻る画面

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
  }

  /* ---------- フォーム構築 ---------- */

  /** カテゴリチェックボックスをグループごとに描画 */
  async function renderCategoryCheckboxes(selectedIds) {
    const categories = await DB.getAllCategories();
    const container = document.getElementById('f-categories');
    const groupOrder = ['regulatory_region', 'regulatory_topic', 'product'];

    container.innerHTML = groupOrder
      .map((group) => {
        const items = categories
          .filter((c) => c.group === group)
          .sort((a, b) => a.order - b.order)
          .map(
            (c) => `
            <label class="checkbox-chip">
              <input type="checkbox" value="${esc(c.id)}" ${selectedIds.includes(c.id) ? 'checked' : ''}>
              <span>${esc(c.name)}</span>
            </label>`
          )
          .join('');
        return `
          <div class="category-group">
            <p class="category-group-label">${esc(DB.CATEGORY_GROUPS[group])}</p>
            <div class="checkbox-chips">${items}</div>
          </div>`;
      })
      .join('');
  }

  function setImportance(value) {
    importance = value;
    document.querySelectorAll('#f-importance .star').forEach((star) => {
      star.classList.toggle('filled', Number(star.dataset.value) <= value);
    });
  }

  /** フォームに値を反映して編集画面を開く */
  async function openForm(card) {
    editingCard = card;
    document.getElementById('edit-title').textContent = card ? 'カード編集' : '新規カード';
    document.getElementById('f-english').value = card?.english || '';
    document.getElementById('f-japanese').value = card?.japanese || '';
    document.getElementById('f-example-en').value = card?.exampleEn || '';
    document.getElementById('f-example-ja').value = card?.exampleJa || '';
    document.getElementById('f-note').value = card?.note || '';
    document.getElementById('f-tags').value = (card?.tags || []).join(', ');
    setImportance(card?.importance || 3);
    await renderCategoryCheckboxes(card?.categories || []);
    App.navigate('edit');
  }

  function openNew() {
    returnScreen = 'knowledge';
    openForm(null);
  }

  async function openEdit(cardId) {
    returnScreen = 'knowledge';
    const card = await DB.getCard(cardId);
    if (card) openForm(card);
  }

  /* ---------- 保存 ---------- */

  async function save() {
    const english = document.getElementById('f-english').value.trim();
    const japanese = document.getElementById('f-japanese').value.trim();

    if (!english || !japanese) {
      alert('英語と日本語は必須です。');
      return;
    }

    const categories = [...document.querySelectorAll('#f-categories input:checked')].map((c) => c.value);
    const tags = document.getElementById('f-tags').value
      .split(/[,、]/)
      .map((t) => t.trim())
      .filter(Boolean);

    const fields = {
      english,
      japanese,
      exampleEn: document.getElementById('f-example-en').value.trim(),
      exampleJa: document.getElementById('f-example-ja').value.trim(),
      note: document.getElementById('f-note').value.trim(),
      categories,
      tags,
      importance,
    };

    if (editingCard) {
      Object.assign(editingCard, fields);
      await DB.updateCard(editingCard);
    } else {
      await DB.addCard(DB.createCardObject(fields));
    }

    editingCard = null;
    App.navigate(returnScreen);
  }

  function cancel() {
    editingCard = null;
    App.navigate(returnScreen);
  }

  /* ---------- イベント ---------- */

  function bindEvents() {
    document.getElementById('btn-edit-save').addEventListener('click', save);
    document.getElementById('btn-edit-cancel').addEventListener('click', cancel);
    document.getElementById('f-importance').addEventListener('click', (e) => {
      const star = e.target.closest('.star');
      if (star) setImportance(Number(star.dataset.value));
    });
  }

  return { openNew, openEdit, bindEvents };
})();
