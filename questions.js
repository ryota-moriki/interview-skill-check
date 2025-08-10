const questions = [
    {
        id: 1,
        text: "あなたの最終学歴は？",
        axis: "経歴力",
        answers: [
            { text: "旧帝大・早慶クラス", score: 5 },
            { text: "MARCH・関関同立クラス", score: 4 },
            { text: "日東駒専・産近甲龍クラス", score: 3 },
            { text: "その他大学・専門学校・高卒", score: 2 }
        ]
    },
    {
        id: 2,
        text: "職歴について最も当てはまるものは？",
        axis: "経歴力",
        answers: [
            { text: "大手企業での実績あり", score: 5 },
            { text: "中堅企業での経験豊富", score: 4 },
            { text: "転職回数が多い（3回以上）", score: 2 },
            { text: "新卒・第二新卒・職歴なし", score: 3 }
        ]
    },
    {
        id: 3,
        text: "保有している資格・スキルは？",
        axis: "経歴力",
        answers: [
            { text: "業界で評価される難関資格あり", score: 5 },
            { text: "実務に直結する資格複数", score: 4 },
            { text: "基本的な資格のみ", score: 3 },
            { text: "特になし", score: 1 }
        ]
    },
    {
        id: 4,
        text: "これまでの実績で最も誇れるものは？",
        axis: "経歴力",
        answers: [
            { text: "数値で示せる大きな成果", score: 5 },
            { text: "チームでの成功体験", score: 4 },
            { text: "個人的な改善・成長", score: 3 },
            { text: "特に思い当たらない", score: 1 }
        ]
    },
    {
        id: 5,
        text: "リーダーシップ経験は？",
        axis: "経歴力",
        answers: [
            { text: "部活・サークルの代表経験あり", score: 5 },
            { text: "プロジェクトリーダー経験あり", score: 4 },
            { text: "小規模なチームリーダー経験", score: 3 },
            { text: "リーダー経験なし", score: 2 }
        ]
    },
    {
        id: 6,
        text: "インターンシップ・アルバイト経験は？",
        axis: "経歴力",
        answers: [
            { text: "有名企業でのインターン経験あり", score: 5 },
            { text: "長期インターン・責任あるバイト経験", score: 4 },
            { text: "一般的なアルバイト経験のみ", score: 3 },
            { text: "ほとんど経験なし", score: 1 }
        ]
    },
    {
        id: 7,
        text: "初対面の人によく言われることは？",
        axis: "雰囲気力",
        answers: [
            { text: "話しやすい・感じが良い", score: 5 },
            { text: "真面目そう・しっかりしてる", score: 4 },
            { text: "おとなしそう・優しそう", score: 3 },
            { text: "特に印象に残らない", score: 2 }
        ]
    },
    {
        id: 8,
        text: "面接での服装・身だしなみへの意識は？",
        axis: "雰囲気力",
        answers: [
            { text: "完璧に整えて臨む", score: 5 },
            { text: "基本的なマナーは守る", score: 4 },
            { text: "最低限は気をつける", score: 3 },
            { text: "あまり気にしない", score: 1 }
        ]
    },
    {
        id: 9,
        text: "話し方について自己評価すると？",
        axis: "雰囲気力",
        answers: [
            { text: "ハキハキと自信を持って話せる", score: 5 },
            { text: "落ち着いて丁寧に話せる", score: 4 },
            { text: "緊張するが何とか話せる", score: 3 },
            { text: "声が小さい・早口になる", score: 2 }
        ]
    },
    {
        id: 10,
        text: "アイコンタクトについては？",
        axis: "雰囲気力",
        answers: [
            { text: "自然に相手の目を見て話せる", score: 5 },
            { text: "意識すれば目を見れる", score: 4 },
            { text: "時々目をそらしてしまう", score: 3 },
            { text: "目を見るのが苦手", score: 2 }
        ]
    },
    {
        id: 11,
        text: "笑顔の頻度は？",
        axis: "雰囲気力",
        answers: [
            { text: "自然に笑顔が出る", score: 5 },
            { text: "適度に笑顔を作れる", score: 4 },
            { text: "緊張で笑顔が固い", score: 3 },
            { text: "真顔になりがち", score: 2 }
        ]
    },
    {
        id: 12,
        text: "姿勢・立ち振る舞いは？",
        axis: "雰囲気力",
        answers: [
            { text: "背筋を伸ばし堂々としている", score: 5 },
            { text: "普通に良い姿勢を保てる", score: 4 },
            { text: "時々猫背になる", score: 3 },
            { text: "姿勢が悪い・落ち着きがない", score: 2 }
        ]
    },
    {
        id: 13,
        text: "志望業界への理解度は？",
        axis: "業界マッチ度",
        answers: [
            { text: "業界研究を徹底的に行った", score: 5 },
            { text: "主要企業や動向は把握している", score: 4 },
            { text: "基本的な知識はある", score: 3 },
            { text: "まだよく分からない", score: 1 }
        ]
    },
    {
        id: 14,
        text: "志望業界で働く人との接点は？",
        axis: "業界マッチ度",
        answers: [
            { text: "OB/OG訪問を複数回実施", score: 5 },
            { text: "セミナーや説明会に積極参加", score: 4 },
            { text: "情報収集は主にネット", score: 3 },
            { text: "ほとんど接点なし", score: 1 }
        ]
    },
    {
        id: 15,
        text: "志望業界に必要なスキルの保有度は？",
        axis: "業界マッチ度",
        answers: [
            { text: "即戦力レベルのスキルあり", score: 5 },
            { text: "基礎的なスキルは身につけた", score: 4 },
            { text: "これから学ぶ意欲がある", score: 3 },
            { text: "何が必要か分からない", score: 1 }
        ]
    },
    {
        id: 16,
        text: "志望動機の明確さは？",
        axis: "業界マッチ度",
        answers: [
            { text: "具体的な理由を複数説明できる", score: 5 },
            { text: "主な理由は明確に言える", score: 4 },
            { text: "なんとなくの理由はある", score: 2 },
            { text: "正直まだ曖昧", score: 1 }
        ]
    },
    {
        id: 17,
        text: "業界の将来性についての見解は？",
        axis: "業界マッチ度",
        answers: [
            { text: "データに基づいて説明できる", score: 5 },
            { text: "一般的な見解は理解している", score: 4 },
            { text: "漠然とした印象はある", score: 2 },
            { text: "考えたことがない", score: 1 }
        ]
    },
    {
        id: 18,
        text: "その業界で5年後の自分は？",
        axis: "業界マッチ度",
        answers: [
            { text: "具体的なキャリアプランがある", score: 5 },
            { text: "大まかな方向性は決まっている", score: 4 },
            { text: "とりあえず頑張りたい", score: 2 },
            { text: "イメージできない", score: 1 }
        ]
    },
    {
        id: 19,
        text: "業界の最新ニュースについて？",
        axis: "業界知識力",
        answers: [
            { text: "毎日チェックして詳しく把握", score: 5 },
            { text: "主要なニュースは押さえている", score: 4 },
            { text: "たまに見る程度", score: 2 },
            { text: "ほとんど知らない", score: 1 }
        ]
    },
    {
        id: 20,
        text: "競合他社の違いを説明できる？",
        axis: "業界知識力",
        answers: [
            { text: "各社の特徴を詳細に説明可能", score: 5 },
            { text: "主要な違いは理解している", score: 4 },
            { text: "なんとなく分かる", score: 2 },
            { text: "よく分からない", score: 1 }
        ]
    },
    {
        id: 21,
        text: "業界用語の理解度は？",
        axis: "業界知識力",
        answers: [
            { text: "専門用語も含めて理解", score: 5 },
            { text: "基本的な用語は分かる", score: 4 },
            { text: "調べながらなら分かる", score: 3 },
            { text: "ほとんど分からない", score: 1 }
        ]
    },
    {
        id: 22,
        text: "業界の課題について？",
        axis: "業界知識力",
        answers: [
            { text: "複数の課題と解決策を提示できる", score: 5 },
            { text: "主要な課題は理解している", score: 4 },
            { text: "なんとなく課題は分かる", score: 2 },
            { text: "特に把握していない", score: 1 }
        ]
    },
    {
        id: 23,
        text: "業界のビジネスモデルについて？",
        axis: "業界知識力",
        answers: [
            { text: "収益構造まで詳しく説明できる", score: 5 },
            { text: "基本的な仕組みは理解", score: 4 },
            { text: "概要は分かる", score: 3 },
            { text: "よく理解していない", score: 1 }
        ]
    },
    {
        id: 24,
        text: "業界の主要プレーヤーは？",
        axis: "業界知識力",
        answers: [
            { text: "国内外の企業を網羅的に把握", score: 5 },
            { text: "主要企業は押さえている", score: 4 },
            { text: "有名企業なら知っている", score: 2 },
            { text: "あまり知らない", score: 1 }
        ]
    },
    {
        id: 25,
        text: "論理的に話を組み立てられる？",
        axis: "論理的思考力",
        answers: [
            { text: "結論から述べ根拠を示せる", score: 5 },
            { text: "順序立てて説明できる", score: 4 },
            { text: "時々話が脱線する", score: 2 },
            { text: "思いつきで話してしまう", score: 1 }
        ]
    },
    {
        id: 26,
        text: "難しい質問への対応は？",
        axis: "論理的思考力",
        answers: [
            { text: "落ち着いて論理的に回答", score: 5 },
            { text: "考えながら答えられる", score: 4 },
            { text: "焦るが何とか答える", score: 3 },
            { text: "頭が真っ白になる", score: 1 }
        ]
    },
    {
        id: 27,
        text: "自分の意見の根拠は？",
        axis: "論理的思考力",
        answers: [
            { text: "データや事例で裏付けできる", score: 5 },
            { text: "経験に基づいて説明できる", score: 4 },
            { text: "感覚的な理由が多い", score: 2 },
            { text: "根拠を示すのが苦手", score: 1 }
        ]
    },
    {
        id: 28,
        text: "反対意見への対処は？",
        axis: "論理的思考力",
        answers: [
            { text: "冷静に議論できる", score: 5 },
            { text: "相手の意見も聞いて対応", score: 4 },
            { text: "動揺するが対応する", score: 3 },
            { text: "感情的になりやすい", score: 1 }
        ]
    },
    {
        id: 29,
        text: "問題解決のアプローチは？",
        axis: "論理的思考力",
        answers: [
            { text: "原因分析から解決策まで体系的", score: 5 },
            { text: "手順を踏んで考えられる", score: 4 },
            { text: "とりあえず試してみる", score: 2 },
            { text: "行き当たりばったり", score: 1 }
        ]
    },
    {
        id: 30,
        text: "仮説思考ができる？",
        axis: "論理的思考力",
        answers: [
            { text: "仮説を立てて検証できる", score: 5 },
            { text: "ある程度の予測はできる", score: 4 },
            { text: "後から理由付けすることが多い", score: 2 },
            { text: "考えるより行動が先", score: 1 }
        ]
    },
    {
        id: 31,
        text: "面接での駆け引きは？",
        axis: "したたかさ",
        answers: [
            { text: "相手の意図を読んで対応", score: 5 },
            { text: "状況に応じて柔軟に対応", score: 4 },
            { text: "正直に答えすぎる", score: 2 },
            { text: "素直すぎて損をする", score: 1 }
        ]
    },
    {
        id: 32,
        text: "不利な質問への対処は？",
        axis: "したたかさ",
        answers: [
            { text: "上手く話を転換できる", score: 5 },
            { text: "ポジティブに言い換える", score: 4 },
            { text: "正直に弱みを話す", score: 2 },
            { text: "動揺して失敗する", score: 1 }
        ]
    },
    {
        id: 33,
        text: "競争意識は？",
        axis: "したたかさ",
        answers: [
            { text: "絶対に勝ちたい", score: 5 },
            { text: "できれば勝ちたい", score: 4 },
            { text: "マイペースでいい", score: 2 },
            { text: "競争は苦手", score: 1 }
        ]
    },
    {
        id: 34,
        text: "政治力・根回しは？",
        axis: "したたかさ",
        answers: [
            { text: "人脈を活用して情報収集", score: 5 },
            { text: "必要に応じて根回しする", score: 4 },
            { text: "正攻法で勝負", score: 3 },
            { text: "そういうのは苦手", score: 1 }
        ]
    },
    {
        id: 35,
        text: "自己PRの戦略は？",
        axis: "したたかさ",
        answers: [
            { text: "企業に合わせて最適化", score: 5 },
            { text: "強みを効果的にアピール", score: 4 },
            { text: "ありのままの自分を見せる", score: 2 },
            { text: "アピールが下手", score: 1 }
        ]
    },
    {
        id: 36,
        text: "他の候補者との差別化は？",
        axis: "したたかさ",
        answers: [
            { text: "明確な差別化ポイントがある", score: 5 },
            { text: "自分の強みは理解している", score: 4 },
            { text: "普通に頑張るだけ", score: 2 },
            { text: "差別化できていない", score: 1 }
        ]
    },
    {
        id: 37,
        text: "面接の準備にかける時間は？",
        axis: "全体",
        answers: [
            { text: "徹底的に準備する（10時間以上）", score: 5 },
            { text: "しっかり準備する（5-10時間）", score: 4 },
            { text: "最低限の準備（2-5時間）", score: 3 },
            { text: "ほとんど準備しない", score: 1 }
        ]
    },
    {
        id: 38,
        text: "模擬面接の経験は？",
        axis: "全体",
        answers: [
            { text: "何度も練習してフィードバック受けた", score: 5 },
            { text: "数回は練習した", score: 4 },
            { text: "1-2回やった", score: 3 },
            { text: "やったことない", score: 1 }
        ]
    },
    {
        id: 39,
        text: "自己分析の深さは？",
        axis: "全体",
        answers: [
            { text: "価値観から将来まで明確", score: 5 },
            { text: "強み弱みは把握している", score: 4 },
            { text: "なんとなく分かる", score: 2 },
            { text: "よく分からない", score: 1 }
        ]
    },
    {
        id: 40,
        text: "面接への自信は？",
        axis: "全体",
        answers: [
            { text: "絶対に成功する自信がある", score: 5 },
            { text: "まあまあ自信はある", score: 4 },
            { text: "不安だが頑張る", score: 3 },
            { text: "正直自信がない", score: 1 }
        ]
    }
];