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

  /* PDF「英単語.pdf」から取り込んだ用語集(2026-07-10 追加) */
  const PDF_GLOSSARY_CARDS = [
    { english: "ABG (Arterial Blood Gas Analysis)", japanese: "動脈血ガス分析", note: "動脈血を用いて、酸素化・換気・酸塩基平衡を評価する検査。", categories: ["topic-clin"], tags: ["用語集", "略語"], importance: 3 },
    { english: "AI Report (Accident Incident Report)", japanese: "AIレポート", note: "Accident Incident（事故・インシデント）レポート。", categories: ["topic-pms"], tags: ["用語集", "略語"], importance: 3 },
    { english: "Al Hayat (Al Hayat Medical Services)", japanese: "アル・ハヤト", note: "NKEの現地代理店（Al Hayat Medical Services）。", categories: ["reg-other"], tags: ["用語集"], importance: 2 },
    { english: "APSF (Anesthesia Patient Safety Foundation)", japanese: "麻酔患者安全財団", note: "麻酔に関連する医療の安全性を向上させることを目的とした国際的な非営利団体。", categories: ["topic-clin"], tags: ["用語集", "略語"], importance: 2 },
    { english: "arrhythmia", japanese: "不整脈", note: "心臓の拍動リズムが乱れている状態。", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Atelectasis", japanese: "肺胞虚脱、無気肺", exampleEn: "", exampleJa: "", note: "本来は空気で拡張している肺胞が、空気を失って潰れた状態になること。肺胞が虚脱するとガス交換が行われなくなり、低酸素血症になる恐れがある。現象説明では alveolar collapse と表現されることもある。（関連: Alveolar collapse, PEEP, Hypoxemia, Lung recruitment）", categories: ["topic-clin", "prod-vent"], tags: ["用語集"], importance: 3 },
    { english: "Bag-valve-mask ventilation", japanese: "バッグバルブマスク換気", note: "手動で患者に空気や酸素を送り込む人工呼吸の方法。", categories: ["prod-vent"], tags: ["用語集"], importance: 3 },
    { english: "Risk-benefit balance", japanese: "ベネフィット・リスクバランス", note: "医療機器や医療介入によって得られるベネフィット（有益性）と、使用に伴うリスク（危険性）を比較・評価し、総合的に許容可能かを判断する考え方。リスクの有無ではなく、ベネフィットとの相対評価。（関連: Benefit-risk profile, Risk-benefit assessment）", categories: ["topic-rm", "topic-pms"], tags: ["用語集"], importance: 4 },
    { english: "Risk-Benefit profile", japanese: "リスク・ベネフィットプロファイル", note: "特定されたリスクとベネフィットを総合した全体像・特徴・傾向のこと。医療機器ではリスク評価を起点にリスクがベネフィットで正当化されるかを見るため Risk-benefit の順、医薬品ではベネフィットを起点にするため Benefit-risk の順で表現されるのが一般的。", categories: ["topic-rm", "topic-pms"], tags: ["用語集"], importance: 3 },
    { english: "BSI (British Standards Institution)", japanese: "英国規格協会", note: "英国規格協会。医療機器の認証機関（ノーティファイドボディ）としても知られる。", categories: ["reg-eumdr"], tags: ["用語集", "略語"], importance: 3 },
    { english: "C4C", japanese: "C4C（顧客管理システム）", note: "NKAが使用する顧客関連システム（CRM）。SAP社製品。", categories: [], tags: ["用語集"], importance: 2 },
    { english: "capacitor", japanese: "コンデンサ", note: "電気を貯めることができ、貯めた電気を必要な時に放出できる部品。", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "CEN (European Committee for Standardization)", japanese: "欧州標準化委員会", note: "欧州標準化委員会。これによる規格は EN（欧州規格）と呼ばれる。", categories: ["reg-eumdr"], tags: ["用語集", "略語"], importance: 2 },
    { english: "CPR (Cardiopulmonary Resuscitation)", japanese: "心肺蘇生法", note: "心臓や呼吸が止まった人に行う救命措置。", categories: ["topic-clin"], tags: ["用語集", "略語"], importance: 4 },
    { english: "ECG (Electrocardiogram)", japanese: "心電計（心電図）", note: "心臓の電気活動を記録する装置・検査。", categories: ["prod-monitor"], tags: ["用語集", "略語"], importance: 3 },
    { english: "EEG (Electroencephalogram)", japanese: "脳波計（脳波）", note: "脳の電気活動を記録する装置・検査。", categories: ["prod-monitor"], tags: ["用語集", "略語"], importance: 3 },
    { english: "EOS (End Of Support)", japanese: "サービス終了", note: "製品のサポート・保守が終了すること。", categories: [], tags: ["用語集", "略語"], importance: 2 },
    { english: "EU MDR (Medical Device Regulation)", japanese: "欧州医療機器規則", note: "欧州連合（EU）において医療機器の安全性・性能・品質を確保するための規制。従来の MDD（Medical Device Directive）に代わり、2021年5月から完全施行された。", categories: ["reg-eumdr"], tags: ["用語集", "略語"], importance: 4 },
    { english: "FSCA (Field Safety Corrective Action)", japanese: "市販後是正処置", note: "市販後に判明した安全性上の問題に対応するため、製造業者が実施する是正措置。製品回収・修理・部品交換・ソフトウェアアップデートなど。", categories: ["topic-pms"], tags: ["用語集", "略語"], importance: 4 },
    { english: "FSN (Field Safety Notice)", japanese: "安全性情報通知", note: "FSCA（市販後是正処置）を実施する際に、医療機関やユーザーに通知する文書。", categories: ["topic-pms"], tags: ["用語集", "略語"], importance: 3 },
    { english: "grease", japanese: "グリス", note: "機械的な動作をスムーズにするための潤滑剤。", categories: [], tags: ["用語集"], importance: 1 },
    { english: "GVP (Good Vigilance Practice)", japanese: "適正ビジランス基準", note: "EUおよびUKにおける市販後安全対策（ビジランス）実施のための指針。有害事象報告・PSUR・信号検出・リスク管理など実務要件を定めている。", categories: ["topic-pms", "reg-eumdr"], tags: ["用語集", "略語"], importance: 4 },
    { english: "heart rate", japanese: "心拍数", note: "心臓が1分間に拍動する回数。", categories: ["prod-monitor"], tags: ["用語集"], importance: 3 },
    { english: "Invasive", japanese: "侵襲", note: "体に直接的な影響を与え、器具を挿入したり組織を切開する医療行為。採血は侵襲的な医療行為である。", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "IRC (Investigation Request for Complaint)", japanese: "苦情調査依頼", note: "苦情に対する調査依頼。", categories: ["topic-comp"], tags: ["用語集", "略語"], importance: 3 },
    { english: "LCD (Liquid Crystal Display)", japanese: "液晶ディスプレイ", note: "液晶ディスプレイ。", categories: ["prod-monitor"], tags: ["用語集", "略語"], importance: 1 },
    { english: "MDR (Medical Device Regulation)", japanese: "欧州医療機器規則", note: "EUにおける医療機器規制。上市前評価から市販後監視までの包括的な法規制枠組み。（関連: Regulation (EU) 2017/745）", categories: ["reg-eumdr"], tags: ["用語集", "略語"], importance: 4 },
    { english: "MedDRA (Medical Dictionary for Regulatory Activities)", japanese: "ICH国際医薬用語集", note: "医薬品や医療機器に関する副作用や安全性情報を標準化して記録・共有するための国際的な医学用語集。製品の登録・情報管理・安全性モニタリングに使用される。一般医療機器メーカーは有料で使用できる。", categories: ["topic-pms"], tags: ["用語集", "略語"], importance: 4 },
    { english: "MESA (Medical Equipment Safety Adviser)", japanese: "医療機器安全アドバイザー", note: "医療機器の安全に関する助言を担う役割。", categories: ["topic-pms"], tags: ["用語集", "略語"], importance: 2 },
    { english: "MFER (Medical waveform Format Encoding Rules)", japanese: "医用波形記述規約", note: "心電図・脳波・呼吸波形・血液波形などの医用波形データを記述・交換するためのフォーマット。", categories: ["prod-monitor"], tags: ["用語集", "略語"], importance: 2 },
    { english: "MHRA (Medicines and Healthcare products Regulatory Agency)", japanese: "英国医薬品・医療機器規制庁", note: "イギリスの医薬品・医療機器規制庁。保健省の下にある執行機関で、医薬品や医療機器の承認・安全性監視・品質管理などを担当。", categories: ["reg-other"], tags: ["用語集", "略語"], importance: 3 },
    { english: "MST (Med Safer Tracker)", japanese: "Med Safer Tracker", note: "Med Safer Tracker。", categories: [], tags: ["用語集", "略語"], importance: 1 },
    { english: "NIBP (Non-Invasive Blood Pressure)", japanese: "非侵襲的血圧測定", note: "動脈に直接カテーテルを挿入する観血式血圧測定（IBP）とは異なり、腕や手首にカフ（圧迫帯）を巻いて血圧を測定する方法。", categories: ["prod-monitor"], tags: ["用語集", "略語"], importance: 3 },
    { english: "Non-Invasive", japanese: "非侵襲", note: "体に傷をつけず、内部に器具を挿入しない医療行為。", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "pacemaker pulse", japanese: "ペースメーカーパルス", note: "心臓ペースメーカーが心臓に与える電気信号。心臓のリズムを与えるために人工的に送られる。", categories: ["prod-monitor"], tags: ["用語集"], importance: 2 },
    { english: "PEEP (Positive End-Expiratory Pressure)", japanese: "呼気終末陽圧", note: "人工呼吸管理において、呼気終末に一定の陽圧を維持する設定。肺胞虚脱を防ぎ、酸素化を改善する。", categories: ["prod-vent"], tags: ["用語集", "略語"], importance: 3 },
    { english: "Pharmaceutical Production 0730 No. 8", japanese: "薬生発0730第8号", note: "2021年7月30日に厚生労働省医薬・生活衛生局長から発出された通知。「医薬品等の副作用等の報告について」の一部改正に関するもの。", categories: ["reg-pmda"], tags: ["用語集"], importance: 2 },
    { english: "PMCF (Post-Market Clinical Follow-up)", japanese: "市販後臨床フォローアップ", note: "市販後において、臨床的安全性および性能に関する追加的な臨床データを計画的・体系的に収集・評価する活動。PMSの一部として位置づけられ、残存リスクやベネフィットの妥当性を継続的に確認することを目的とする。（関連: PMS, clinical evidence, clinical review）", categories: ["topic-pms", "topic-clin", "reg-eumdr"], tags: ["用語集", "略語"], importance: 4 },
    { english: "PMS (Post Marketing Surveillance)", japanese: "市販後調査", note: "市販後に製品の安全性・性能を監視する活動。", categories: ["topic-pms"], tags: ["用語集", "略語"], importance: 4 },
    { english: "pressure ulcer", japanese: "褥瘡（じょくそう）", note: "長時間同じ姿勢でいることによって皮膚やその下の組織が圧迫され、血流が悪くなって壊死（えし）してしまう状態。", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "PSIRT (Product Security Incident Response Team)", japanese: "製品セキュリティインシデント対応チーム", note: "製品セキュリティインシデントに対応するチームのこと。", categories: ["topic-pms"], tags: ["用語集", "略語"], importance: 2 },
    { english: "PSUR (Periodic Safety Update Report)", japanese: "定期的安全性最新報告", note: "一定期間ごとに作成される市販後の安全性情報の総括報告書。", categories: ["topic-pms", "reg-eumdr"], tags: ["用語集", "略語"], importance: 4 },
    { english: "pulse rate", japanese: "脈拍数", note: "動脈で感じる脈の回数。通常、心拍数と脈拍数は一致する。", categories: ["prod-monitor"], tags: ["用語集"], importance: 3 },
    { english: "QMSR (Quality Management System Regulation)", japanese: "品質マネジメントシステム規則", note: "米国FDAの品質システム規制の新枠組み。QSRから移行中。", categories: ["topic-qms", "reg-fda"], tags: ["用語集", "略語"], importance: 4 },
    { english: "QSR (Quality System Regulation)", japanese: "品質システム規則", note: "米国FDAが定める医療機器の品質マネジメントシステムに関する規制。設計管理・製造管理・CAPAなどを含む。QMSRに移行中。", categories: ["topic-qms", "reg-fda"], tags: ["用語集", "略語"], importance: 4 },
    { english: "Risk-benefit assessment", japanese: "リスク・ベネフィット評価", note: "ある医療行為・医療機器・医薬品によって生じ得るリスク（不利益・危害）とベネフィット（有益性）を比較・評価し、総合的に許容可能かを判断するプロセス。", categories: ["topic-rm"], tags: ["用語集"], importance: 4 },
    { english: "self-extubation", japanese: "自己抜管", note: "患者自身が意図的または無意識に、体内に挿入されている医療用チューブ（特に気管チューブなど）を自分で抜いてしまうこと。", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "serious", japanese: "重篤", note: "病気やケガの症状が重く、生命の危険がある状況で、症状が大変重いこと。", categories: ["topic-pms"], tags: ["用語集"], importance: 3 },
    { english: "shelf-life", japanese: "耐用期間", note: "耐久性のある医療機器について、使用できる標準的な使用期限を示す用語。Use-by-date との使い分けに注意。", categories: ["topic-qms"], tags: ["用語集"], importance: 2 },
    { english: "signal", japanese: "信号、兆候", note: "新たな有害事象、または既知の有害事象の頻度・重篤度・特性の変化を示唆する情報で、さらなる評価が必要と考えられるもの。", categories: ["topic-pms"], tags: ["用語集"], importance: 3 },
    { english: "signal detection", japanese: "信号検出", exampleEn: "Signal detection activities were performed.", exampleJa: "信号検出活動が実施された。", note: "市販後に収集されたデータから、既知または未知のリスクがある兆候を体系的に見つけ出すプロセス。因果関係の確定ではなく、評価対象の抽出。（関連: Signal evaluation, Signal management, Risk identification）", categories: ["topic-pms"], tags: ["用語集"], importance: 3 },
    { english: "surgical field", japanese: "術野", note: "手術を行う際に医師が直接目で見える範囲。", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "terminal breathing", japanese: "死戦期呼吸", note: "心停止直前または直後に見られる異常な呼吸パターン。", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "TÜV (Technischer Überwachungs-Verein)", japanese: "テュフ（技術検査協会）", note: "ドイツ起源の第三者認定機関（ノーティファイドボディ）。", categories: ["reg-eumdr"], tags: ["用語集", "略語"], importance: 3 },
    { english: "Defibrillator", japanese: "除細動器", exampleEn: "The defibrillator delivers an electric shock to restore the heart rhythm.", exampleJa: "除細動器は心拍リズムを回復させるために電気ショックを与える。", note: "心臓の異常なリズムを正常に戻すために電気ショックを与える装置。AEDを含む広義で使われることもあるが、一般にはマニュアル除細動器も含む。（関連: AED, cardioversion, shock）", categories: ["prod-defib", "topic-clin"], tags: ["用語集"], importance: 4 },
    { english: "Defibrillation", japanese: "除細動", exampleEn: "Defibrillation is the process of removing fibrillation.", exampleJa: "除細動は細動を除去するプロセスである。", note: "心室細動などの致死性不整脈を電気ショックで停止させること。「細動を除去すること」が本質で、必ずしも自発循環再開そのものを意味しない。（関連: fibrillation, shock）", categories: ["prod-defib", "topic-clin"], tags: ["用語集"], importance: 4 },
    { english: "Fibrillation", japanese: "細動", exampleEn: "Fibrillation is a state of disordered excitation of the myocardium.", exampleJa: "細動は心筋が無秩序に興奮している状態である。", note: "心筋が無秩序に興奮している状態。VFとAFでは部位も重篤度も異なるため区別して使う。（関連: VF, AF）", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Myocardium", japanese: "心筋", exampleEn: "The myocardium contracts to pump blood.", exampleJa: "心筋は血液を送り出すために収縮する。", note: "心臓の筋肉組織。myocardial は「心筋の」という形容詞。", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Disordered excitation", japanese: "無秩序な興奮", exampleEn: "VF is characterized by disordered excitation of the myocardium.", exampleJa: "VFは心筋の無秩序な興奮を特徴とする。", note: "心筋の電気的興奮が正常な伝導経路ではなく乱れている状態。細動の説明で使いやすい表現。", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "Remove fibrillation", japanese: "細動を取り除く", exampleEn: "The purpose of defibrillation is to remove fibrillation.", exampleJa: "除細動の目的は細動を取り除くことである。", note: "細動状態を停止させること。defibrillation の平易な説明表現。", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "Cardiac arrest", japanese: "心停止", exampleEn: "Cardiac arrest means that the heart is no longer pumping effectively.", exampleJa: "心停止とは心臓が効果的に拍出していない状態を意味する。", note: "心臓のポンプ機能が停止した状態。電気活動が残っていてもPEAでは心停止に該当する。（関連: PEA, asystole, VF）", categories: ["topic-clin"], tags: ["用語集"], importance: 4 },
    { english: "Pumping function", japanese: "ポンプ機能", exampleEn: "The heart's pumping function is not working.", exampleJa: "心臓のポンプ機能が働いていない。", note: "心臓が血液を全身へ送り出す機能。cardiac arrest の説明で頻出。（関連: cardiac output）", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "Asystole", japanese: "心静止", exampleEn: "Asystole is a non-shockable rhythm.", exampleJa: "心静止は除細動適応のないリズムである。", note: "心臓の電気活動がほぼ消失した状態。通常はショック適応ではない。（関連: non-shockable rhythm）", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Ventricular fibrillation (VF)", japanese: "心室細動", exampleEn: "Ventricular fibrillation requires immediate defibrillation.", exampleJa: "心室細動には直ちに除細動が必要である。", note: "心室が無秩序に興奮し、有効な拍出が得られない致死性不整脈。代表的な shockable rhythm。（関連: shockable rhythm, cardiac arrest）", categories: ["topic-clin", "prod-defib"], tags: ["用語集", "略語"], importance: 4 },
    { english: "Pulseless ventricular tachycardia (pulseless VT)", japanese: "無脈性心室頻拍", exampleEn: "Pulseless VT is treated with defibrillation.", exampleJa: "無脈性心室頻拍は除細動で治療する。", note: "心室頻拍であるが有効な脈が触れない状態。VT と pulseless VT は区別して使う。除細動適応。（関連: VT, shockable rhythm）", categories: ["topic-clin", "prod-defib"], tags: ["用語集", "略語"], importance: 3 },
    { english: "Pulseless electrical activity (PEA)", japanese: "無脈性電気活動", exampleEn: "PEA is electrical activity without effective pulse.", exampleJa: "PEAは有効な脈を伴わない電気活動である。", note: "電気活動は見られるが有効な拍出がない状態。ショック適応ではない。（関連: cardiac arrest, non-shockable rhythm）", categories: ["topic-clin"], tags: ["用語集", "略語"], importance: 3 },
    { english: "Indications", japanese: "適応", exampleEn: "Please confirm the indications for use.", exampleJa: "使用適応を確認してください。", note: "ある処置や医療機器が用いられるべき対象や条件。regulatory/clinical 両方で頻出。（関連: indications for use, contraindications）", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Indications for defibrillation", japanese: "除細動の適応", exampleEn: "The main indications for defibrillation are VF and pulseless VT.", exampleJa: "除細動の主な適応はVFと無脈性VTである。", note: "除細動を実施すべき心電図所見や臨床状態。通常はVFとpulseless VT。（関連: VF, pulseless VT）", categories: ["topic-clin", "prod-defib"], tags: ["用語集"], importance: 3 },
    { english: "Atrial fibrillation (AF)", japanese: "心房細動", exampleEn: "Atrial fibrillation may be treated with cardioversion.", exampleJa: "心房細動はカルディオバージョンで治療されることがある。", note: "心房が無秩序に興奮する不整脈。defibrillation ではなく cardioversion の文脈で使われることが多い。（関連: cardioversion）", categories: ["topic-clin"], tags: ["用語集", "略語"], importance: 3 },
    { english: "Asynchronous defibrillation", japanese: "非同期除細動", exampleEn: "Asynchronous defibrillation is used for VF.", exampleJa: "非同期除細動はVFに用いられる。", note: "心電図に同期させずにショックを与える除細動。VFやpulseless VTで用いられる。（関連: defibrillation）", categories: ["prod-defib", "topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Synchronous defibrillation", japanese: "同期除細動", exampleEn: "Synchronous defibrillation delivers a shock in sync with the R wave.", exampleJa: "同期除細動はR波に同期してショックを与える。", note: "R波に同期してショックを与える方法。一般には cardioversion とほぼ同義で説明される。（関連: cardioversion, synchronization）", categories: ["prod-defib", "topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Cardioversion", japanese: "カルディオバージョン", exampleEn: "Cardioversion must be synchronized with the R wave.", exampleJa: "カルディオバージョンはR波に同期させる必要がある。", note: "心電図のR波に同期してショックを与え、頻脈性不整脈を停止させる処置。AFや血行動態不安定な頻拍で使う。（関連: synchronization, AF）", categories: ["prod-defib", "topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Synchronization", japanese: "同期", exampleEn: "Synchronization aligns the shock with the R wave.", exampleJa: "同期はショックをR波に合わせる。", note: "心電図の特定波形に合わせてショックを与えること。通常は R wave sync を指す。（関連: R wave, cardioversion）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "R wave", japanese: "R波", exampleEn: "The shock is delivered in sync with the R wave.", exampleJa: "ショックはR波に同期して与えられる。", note: "心電図QRS波の主要な陽性波。同期ショックの基準として重要。（関連: ECG, synchronization）", categories: ["prod-monitor", "topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "Refractory period", japanese: "不応期", exampleEn: "Electrical stimulation during the refractory period may be dangerous.", exampleJa: "不応期の電気刺激は危険となり得る。", note: "心筋が刺激に反応しにくい期間。スライドでは vulnerable period との使い分けに注意が必要。（関連: vulnerable period）", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "Excitability", japanese: "興奮性", exampleEn: "Excitability changes during the cardiac cycle.", exampleJa: "興奮性は心周期の中で変化する。", note: "刺激に応答して活動電位を発生させる性質。電気生理の説明で使う。（関連: refractory period）", categories: ["topic-clin"], tags: ["用語集"], importance: 2 },
    { english: "Electrical stimulation", japanese: "電気刺激", exampleEn: "Electrical stimulation can trigger myocardial contraction.", exampleJa: "電気刺激は心筋収縮を引き起こし得る。", note: "電流を用いて組織を刺激すること。ペーシングや除細動の説明に使える。（関連: pacing, shock）", categories: ["topic-clin", "prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Deliver a shock", japanese: "ショックを与える", exampleEn: "Deliver a shock immediately when VF is detected.", exampleJa: "VFが確認されたら直ちにショックを与える。", note: "患者に電気エネルギーを放出すること。動詞は give より deliver が医療機器説明で自然。（関連: discharge, defibrillation）", categories: ["prod-defib"], tags: ["用語集"], importance: 3 },
    { english: "Power ON", japanese: "電源オン", exampleEn: "Power ON the device before selecting the energy level.", exampleJa: "エネルギー設定前に装置の電源を入れる。", note: "機器の電源を入れること。操作手順の最初に使う。（関連: turn on）", categories: ["prod-defib"], tags: ["用語集"], importance: 1 },
    { english: "Energy selection", japanese: "エネルギー選択", exampleEn: "Select the appropriate energy before charging.", exampleJa: "充電前に適切なエネルギーを選択する。", note: "ショックエネルギーを設定すること。joule設定の文脈で使う。（関連: joules, charging）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Charging", japanese: "充電", exampleEn: "The device is charging now.", exampleJa: "装置は現在充電中である。", note: "除細動器のコンデンサにエネルギーを蓄えること。discharge と対で使う。（関連: capacitor, discharge）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Discharge", japanese: "放電", exampleEn: "Press both buttons to discharge the energy.", exampleJa: "両方のボタンを押してエネルギーを放電する。", note: "蓄えた電気エネルギーを放出すること。一般動詞としても名詞としても使える。（関連: deliver a shock）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Paddle", japanese: "パドル", exampleEn: "Apply gel to the paddle before use.", exampleJa: "使用前にパドルへジェルを塗布する。", note: "除細動器で胸壁に当ててショックを伝える電極。disposable pad と区別する。（関連: external paddle, internal paddle）", categories: ["prod-defib"], tags: ["用語集"], importance: 3 },
    { english: "Apply gel", japanese: "ジェルを塗布する", exampleEn: "Apply gel to the paddle to improve conduction.", exampleJa: "伝導を改善するためにパドルへジェルを塗布する。", note: "通電抵抗を下げるためにジェルを塗ること。manual paddles で使う表現。（関連: paddle）", categories: ["prod-defib"], tags: ["用語集"], importance: 1 },
    { english: "Press firmly", japanese: "しっかり押し当てる", exampleEn: "Press the paddle firmly against the chest.", exampleJa: "パドルを胸にしっかり押し当てる。", note: "パドルや電極を胸壁へ十分な力で当てること。接触不良防止。（関連: paddle placement）", categories: ["prod-defib"], tags: ["用語集"], importance: 1 },
    { english: "Discharge waveform", japanese: "放電波形", exampleEn: "The discharge waveform is biphasic.", exampleJa: "放電波形は二相性である。", note: "除細動時に出力される電流・電圧波形。monophasic/biphasic の説明で使う。（関連: biphasic waveform）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Biphasic waveform", japanese: "二相性波形", exampleEn: "A biphasic waveform improves defibrillation efficiency.", exampleJa: "二相性波形は除細動効率を向上させる。", note: "電流の向きが途中で反転する放電波形。現在の除細動器で主流。（関連: monophasic waveform）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "External paddle", japanese: "外部パドル", exampleEn: "Use the external paddle for transthoracic defibrillation.", exampleJa: "経胸壁除細動には外部パドルを用いる。", note: "胸壁の外側に当てて使用するパドル。manual defibrillator で使用。（関連: paddle）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Internal paddle", japanese: "内部パドル", exampleEn: "The internal paddle is used during open-chest procedures.", exampleJa: "内部パドルは開胸手技中に用いられる。", note: "開胸時に心臓へ直接当てて使うパドル。手術室の文脈。（関連: surgical field）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Disposable pad", japanese: "ディスポパッド", exampleEn: "Attach the disposable pads to the patient's chest.", exampleJa: "患者の胸部にディスポパッドを貼付する。", note: "使い捨ての貼付型電極。disposable paddle より pad が一般的。（関連: electrode, AED）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Electrode", japanese: "電極", exampleEn: "Place the electrodes correctly before analysis.", exampleJa: "解析前に電極を正しく装着する。", note: "身体と機器の間で電気信号または電流をやり取りする部品。monitoring と defibrillation の両方で使用。（関連: pad, paddle）", categories: ["prod-defib", "prod-monitor"], tags: ["用語集"], importance: 3 },
    { english: "Position of the paddle", japanese: "パドルの位置", exampleEn: "Correct paddle position is essential for effective shock delivery.", exampleJa: "適切なパドル位置は有効なショックに不可欠である。", note: "パドルまたはパッドを配置する部位。通電効率や解析精度に影響。（関連: pad placement）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Apex-Anterior chest method", japanese: "心尖部-前胸部法", exampleEn: "The apex-anterior chest method is commonly used.", exampleJa: "心尖部-前胸部法は一般的に用いられる。", note: "心尖部付近と前胸部に電極を配置する方法。表記ゆれあり（Apex-anterior method とも）。（関連: paddle position）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Anterior-Posterior method", japanese: "前後法", exampleEn: "The anterior-posterior method is used for transcutaneous pacing in some cases.", exampleJa: "前後法は場合により経皮ペーシングに用いられる。", note: "胸の前面と背面に電極を配置する方法。一部用途ではモニタやAED解析に不向き。（関連: paddle position）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Apex-Back method", japanese: "心尖部-背部法", exampleEn: "The apex-back method may not be suitable for AED analysis.", exampleJa: "心尖部-背部法はAED解析に適さないことがある。", note: "心尖部付近と背部に電極を配置する方法。用途制限の説明と一緒に使うことがある。（関連: paddle position）", categories: ["prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Transcutaneous pacing", japanese: "経皮ペーシング", exampleEn: "Transcutaneous pacing is used for severe bradycardia.", exampleJa: "経皮ペーシングは重度の徐脈に用いられる。", note: "体表から電気刺激を加えて心拍を維持する一時的処置。temporary emergency treatment の文脈で使う。（関連: pacing, bradycardia）", categories: ["prod-defib", "topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Bradycardia", japanese: "徐脈", exampleEn: "Bradycardia with symptoms may require pacing.", exampleJa: "症状を伴う徐脈ではペーシングが必要となることがある。", note: "脈拍数が異常に低い状態。症候性か、hemodynamic instability を伴うかが重要。（関連: heart rate, pacing）", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Hemodynamic instability", japanese: "血行動態不安定", exampleEn: "Hemodynamic instability is an indication for urgent intervention.", exampleJa: "血行動態不安定は緊急介入の適応である。", note: "血圧低下や意識障害など循環動態が維持できない状態。ショックやペーシング適応の判断で頻出。（関連: shock, symptomatic bradycardia）", categories: ["topic-clin"], tags: ["用語集"], importance: 3 },
    { english: "Stimulate the heart", japanese: "心臓を刺激する", exampleEn: "The device can stimulate the heart temporarily.", exampleJa: "その装置は一時的に心臓を刺激できる。", note: "電気刺激により心筋を反応させること。ペーシングの説明で使いやすい平易表現。（関連: pacing）", categories: ["topic-clin", "prod-defib"], tags: ["用語集"], importance: 2 },
    { english: "Force contraction", japanese: "収縮を強制的に起こす", exampleEn: "Pacing forces the heart to contract when the intrinsic rhythm is too slow.", exampleJa: "ペーシングは固有リズムが遅すぎるときに心臓の収縮を起こさせる。", note: "電気刺激で心筋収縮を誘発すること。やや平易な説明表現で、取説文言ではより正式な表現に置換することもある。（関連: stimulate the heart）", categories: ["topic-clin", "prod-defib"], tags: ["用語集"], importance: 2 },
  ];

  /* シードは「バッチ」単位で管理し、未投入のバッチのみ追加する。
     これにより、既存端末にも後から追加した単語だけを反映できる。 */
  const SEED_BATCHES = [
    { id: 'v1-initial', cards: SAMPLE_CARDS },
    { id: 'v2-pdf-glossary', cards: PDF_GLOSSARY_CARDS },
  ];

  const BATCH_KEY = 'mdl-seeded-batches';

  /** 投入済みバッチID一覧を取得(旧フラグからの移行を含む) */
  function getDoneBatches() {
    let done = [];
    try {
      done = JSON.parse(localStorage.getItem(BATCH_KEY)) || [];
    } catch {
      done = [];
    }
    // 旧バージョン(mdl-seeded-v1)で初期投入済みの端末は v1-initial 済みとみなす
    if (localStorage.getItem(SEED_FLAG) && !done.includes('v1-initial')) {
      done.push('v1-initial');
    }
    return done;
  }

  /** 未投入のシードバッチを投入する */
  async function seedIfNeeded() {
    const done = getDoneBatches();
    let added = false;
    for (const batch of SEED_BATCHES) {
      if (done.includes(batch.id)) continue;
      for (const data of batch.cards) {
        await DB.addCard(DB.createCardObject(data));
      }
      done.push(batch.id);
      added = true;
    }
    localStorage.setItem(BATCH_KEY, JSON.stringify(done));
    localStorage.setItem(SEED_FLAG, '1'); // 後方互換のため旧フラグも維持
    return added;
  }

  return { seedIfNeeded };
})();
