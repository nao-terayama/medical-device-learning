/* =========================================
   Medical Device Learning - 発音機能
   Web Speech API (speechSynthesis) で英語を読み上げる。
   iOS Safari ではユーザーのタップイベントから直接
   呼び出す必要があるため、必ずボタンの click ハンドラ内で
   Speech.speak() を同期的に呼ぶこと。
   ========================================= */

const Speech = (() => {
  /** en-US の音声を優先して取得 */
  function pickVoice() {
    const voices = speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang === 'en-US' && v.localService) ||
      voices.find((v) => v.lang === 'en-US') ||
      voices.find((v) => v.lang.startsWith('en')) ||
      null
    );
  }

  /** 英語テキストを読み上げる（タップイベントから直接呼ぶこと） */
  function speak(text) {
    if (!('speechSynthesis' in window) || !text) return;

    // 連打時は前の読み上げを止める
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    speechSynthesis.speak(utterance);
  }

  /** 音声リストの事前ロード（ブラウザによっては非同期で届くため先に要求しておく） */
  function init() {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  }

  return { speak, init };
})();
