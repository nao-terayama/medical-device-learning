/* =========================================
   Medical Device Learning - サンプル初期データ
   初回起動時のみ、医療機器業界の用語カードを投入する。
   ========================================= */

const Seed = (() => {
  const SEED_FLAG = 'mdl-seeded-v1';

  const SAMPLE_CARDS = [
    {
      english: 'CAPA (Corrective and Preventive Action)',
      japanese: '是正処置および予防処置',
      exampleEn: 'We opened a CAPA to address the recurring nonconformity found during the internal audit.',
      exampleJa: '内部監査で発見された繰り返し発生する不適合に対処するため、CAPAを起票しました。',
      note: '品質マネジメントシステムの中核プロセス。問題の根本原因を特定し、再発防止（是正）と未然防止（予防）を行う。FDA査察でも最重要チェック項目のひとつ。',
      categories: ['topic-capa', 'topic-qms'],
      tags: ['略語', '頻出'],
      importance: 5,
    },
    {
      english: 'Complaint',
      japanese: '苦情',
      exampleEn: 'All complaints must be evaluated to determine whether they are reportable to the authorities.',
      exampleJa: 'すべての苦情は、当局への報告対象かどうかを判断するために評価されなければなりません。',
      note: '医療機器の同一性・品質・耐久性・信頼性・安全性・有効性・性能に関する不備の申し立て。日常会話の「クレーム」とは異なり、規制上の定義がある用語。',
      categories: ['topic-comp', 'topic-qms'],
      tags: ['頻出'],
      importance: 5,
    },
    {
      english: 'Adverse Event (AE)',
      japanese: '有害事象',
      exampleEn: 'The adverse event was reported to PMDA within the required timeframe.',
      exampleJa: 'その有害事象は所定の期限内にPMDAへ報告されました。',
      note: '医療機器の使用に関連して生じた好ましくない医学的事象。因果関係の有無を問わず「事象」として扱う点に注意。',
      categories: ['topic-pms', 'reg-pmda'],
      tags: ['略語', '安全性'],
      importance: 5,
    },
    {
      english: 'Recall',
      japanese: '回収（リコール）',
      exampleEn: 'The company initiated a voluntary recall of the affected lots.',
      exampleJa: '同社は対象ロットの自主回収を開始しました。',
      note: '市場に出た製品の修理・交換・返品・廃棄などの是正措置。日本では改修（修理・改良）と回収（引き上げ）を区別する。米国ではClass I〜IIIに分類される。',
      categories: ['topic-pms', 'reg-fda'],
      tags: ['安全性'],
      importance: 4,
    },
    {
      english: '510(k) (Premarket Notification)',
      japanese: '510(k)（市販前届出）',
      exampleEn: 'The device was cleared through the 510(k) pathway based on substantial equivalence.',
      exampleJa: 'その機器は実質的同等性に基づき510(k)経由でクリアランスを取得しました。',
      note: '米国FDAの市販前届出制度。既存の合法的に販売されている機器（predicate device）との実質的同等性（substantial equivalence）を示す。「approval」ではなく「clearance」と呼ぶ点に注意。',
      categories: ['reg-fda'],
      tags: ['略語', '申請'],
      importance: 5,
    },
    {
      english: 'PMA (Premarket Approval)',
      japanese: '市販前承認',
      exampleEn: 'Class III devices generally require a PMA supported by clinical data.',
      exampleJa: 'クラスIII機器は一般に、臨床データに裏付けられたPMAが必要です。',
      note: '米国FDAで最もリスクの高いクラスIII機器に求められる承認制度。510(k)より遥かに厳格で、通常は臨床試験データが必要。',
      categories: ['reg-fda', 'topic-clin'],
      tags: ['略語', '申請'],
      importance: 4,
    },
    {
      english: 'Design Control',
      japanese: '設計管理',
      exampleEn: 'Design inputs must be documented and reviewed before proceeding to design output.',
      exampleJa: '設計インプットは、設計アウトプットに進む前に文書化しレビューされなければなりません。',
      note: '設計開発プロセスを体系的に管理する仕組み。Design Input / Output / Review / Verification / Validation / Transfer / Changes / History File（DHF）で構成される。',
      categories: ['topic-dc', 'topic-qms'],
      tags: ['頻出'],
      importance: 5,
    },
    {
      english: 'Risk Management',
      japanese: 'リスクマネジメント',
      exampleEn: 'Risk management activities shall be performed throughout the product life cycle in accordance with ISO 14971.',
      exampleJa: 'リスクマネジメント活動は、ISO 14971に従って製品ライフサイクル全体を通じて実施されなければなりません。',
      note: '医療機器のリスクマネジメント規格はISO 14971。ハザードの特定→リスク推定→リスク評価→リスクコントロール→残留リスク評価の流れで行う。',
      categories: ['topic-rm'],
      tags: ['ISO14971'],
      importance: 5,
    },
    {
      english: 'Nonconformity (NC)',
      japanese: '不適合',
      exampleEn: 'A major nonconformity was raised against the supplier during the audit.',
      exampleJa: '監査においてサプライヤに対し重大な不適合が指摘されました。',
      note: '要求事項を満たしていない状態。監査ではMajor（重大）/ Minor（軽微）に分類されることが多い。不適合品はNonconforming Product。',
      categories: ['topic-qms', 'topic-iso'],
      tags: ['略語', '監査'],
      importance: 4,
    },
    {
      english: 'PMS (Post-Market Surveillance)',
      japanese: '市販後調査（市販後監視）',
      exampleEn: 'The PMS plan defines how field data will be collected and analyzed.',
      exampleJa: 'PMS計画には、市場データをどのように収集・分析するかが規定されています。',
      note: '市販後に製品の安全性・性能を監視する活動。EU MDRではPMS計画・PSUR（定期的安全性最新報告）の作成が義務付けられている。',
      categories: ['topic-pms', 'reg-eumdr'],
      tags: ['略語'],
      importance: 4,
    },
    {
      english: 'Notified Body (NB)',
      japanese: 'ノーティファイドボディ（欧州認証機関）',
      exampleEn: 'The Notified Body conducted an unannounced audit of the manufacturing site.',
      exampleJa: 'ノーティファイドボディが製造施設の抜き打ち監査を実施しました。',
      note: 'EUで適合性評価を行う第三者認証機関。CEマーキング取得に必要（クラスI自己宣言品を除く）。TÜV、BSIなどが代表例。',
      categories: ['reg-eumdr'],
      tags: ['略語', '監査'],
      importance: 4,
    },
    {
      english: 'Technical Documentation (Technical File)',
      japanese: '技術文書（テクニカルファイル）',
      exampleEn: 'The technical documentation shall be kept up to date and made available to the Notified Body upon request.',
      exampleJa: '技術文書は常に最新の状態に維持し、要求に応じてノーティファイドボディに提出できるようにしなければなりません。',
      note: 'EU MDRで要求される、機器の設計・製造・性能に関する文書一式。Annex II / III に要求事項が規定されている。',
      categories: ['reg-eumdr'],
      tags: ['文書'],
      importance: 3,
    },
    {
      english: 'IFU (Instructions for Use)',
      japanese: '取扱説明書（使用説明書）',
      exampleEn: 'The IFU must include all residual risk information relevant to the user.',
      exampleJa: '取扱説明書には、使用者に関連するすべての残留リスク情報を記載しなければなりません。',
      note: '医療機器に添付される使用説明文書。ラベリング（labeling）の一部。各国の言語要求に注意（EUでは加盟国の公用語が必要な場合が多い）。',
      categories: ['topic-qms'],
      tags: ['略語', '文書'],
      importance: 4,
    },
    {
      english: 'Clinical Evaluation',
      japanese: '臨床評価',
      exampleEn: 'The clinical evaluation report (CER) was updated with the latest post-market clinical follow-up data.',
      exampleJa: '臨床評価報告書（CER）は最新の市販後臨床フォローアップデータで更新されました。',
      note: 'EU MDRの中核要求。臨床データを収集・評価し、安全性と性能を実証する継続的プロセス。報告書はCER、市販後のフォローアップはPMCFと呼ばれる。',
      categories: ['topic-clin', 'reg-eumdr'],
      tags: ['文書'],
      importance: 4,
    },
    {
      english: 'Root Cause Analysis (RCA)',
      japanese: '根本原因分析',
      exampleEn: 'The root cause analysis identified an inadequate work instruction as the primary cause.',
      exampleJa: '根本原因分析の結果、不十分な作業指示書が主要因であると特定されました。',
      note: 'CAPAプロセスの中核。なぜなぜ分析（5 Whys）、特性要因図（Fishbone/Ishikawa diagram）などの手法が使われる。',
      categories: ['topic-capa'],
      tags: ['略語', '手法'],
      importance: 4,
    },
    {
      english: 'Defibrillator',
      japanese: '除細動器',
      exampleEn: 'The defibrillator delivers an electrical shock to restore a normal heart rhythm.',
      exampleJa: '除細動器は電気ショックを与えて正常な心拍リズムを回復させます。',
      note: 'AED（Automated External Defibrillator：自動体外式除細動器）は一般市民も使用可能。植込み型はICD（Implantable Cardioverter Defibrillator）。',
      categories: ['prod-defib'],
      tags: ['製品'],
      importance: 3,
    },
    {
      english: 'Ventilator',
      japanese: '人工呼吸器',
      exampleEn: 'The patient was placed on a mechanical ventilator in the ICU.',
      exampleJa: '患者はICUで人工呼吸器を装着されました。',
      note: 'mechanical ventilation＝人工換気。侵襲的（気管挿管）と非侵襲的（NPPV：マスク換気）がある。呼吸回路はbreathing circuit。',
      categories: ['prod-vent'],
      tags: ['製品'],
      importance: 3,
    },
    {
      english: 'Patient Monitor',
      japanese: '生体モニタ（患者モニタ）',
      exampleEn: 'The patient monitor displays ECG, SpO2, and non-invasive blood pressure in real time.',
      exampleJa: '生体モニタは心電図・SpO2・非観血血圧をリアルタイムで表示します。',
      note: 'バイタルサイン（vital signs）を連続監視する装置。主要パラメータ：ECG（心電図）、SpO2（経皮的動脈血酸素飽和度）、NIBP（非観血血圧）、EtCO2（呼気終末二酸化炭素）。',
      categories: ['prod-monitor'],
      tags: ['製品', '略語'],
      importance: 3,
    },
    {
      english: 'UDI (Unique Device Identification)',
      japanese: '機器固有識別（UDI）',
      exampleEn: 'Each label must bear a UDI carrier in both human-readable and machine-readable formats.',
      exampleJa: '各ラベルには、目視可能な形式と機械読取可能な形式の両方でUDIキャリアを表示しなければなりません。',
      note: '医療機器を一意に識別するコード体系。DI（機器識別子）とPI（製造識別子：ロット・シリアル・期限など）で構成。FDA・EU MDRともに要求。',
      categories: ['reg-fda', 'reg-eumdr'],
      tags: ['略語', 'ラベリング'],
      importance: 4,
    },
  ];

  /** 初回起動時のみサンプルカードを投入する */
  async function seedIfNeeded() {
    if (localStorage.getItem(SEED_FLAG)) return false;

    const existing = await DB.getAllCards();
    if (existing.length === 0) {
      for (const data of SAMPLE_CARDS) {
        await DB.addCard(DB.createCardObject(data));
      }
    }
    localStorage.setItem(SEED_FLAG, '1');
    return true;
  }

  return { seedIfNeeded };
})();
