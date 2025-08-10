let currentQuestion = 0;
let answers = [];
let nickname = "";

const screens = {
    start: document.getElementById('startScreen'),
    question: document.getElementById('questionScreen'),
    result: document.getElementById('resultScreen')
};

document.getElementById('startBtn').addEventListener('click', startDiagnosis);
document.getElementById('prevBtn').addEventListener('click', previousQuestion);
document.getElementById('nextBtn').addEventListener('click', nextQuestion);
document.getElementById('retryBtn').addEventListener('click', resetDiagnosis);
document.getElementById('shareTwitter').addEventListener('click', shareTwitter);
document.getElementById('shareLine').addEventListener('click', shareLine);
document.getElementById('copyUrl').addEventListener('click', copyUrl);

function startDiagnosis() {
    nickname = document.getElementById('nickname').value.trim();
    if (!nickname) {
        alert('ニックネームを入力してください');
        return;
    }
    
    screens.start.classList.remove('active');
    screens.question.classList.add('active');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('questionNumber').textContent = `質問 ${currentQuestion + 1}`;
    document.getElementById('questionText').textContent = question.text;
    
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';
        answerDiv.textContent = answer.text;
        answerDiv.onclick = () => selectAnswer(index);
        
        if (answers[currentQuestion] === index) {
            answerDiv.classList.add('selected');
        }
        
        answersContainer.appendChild(answerDiv);
    });
    
    updateProgress();
    updateNavigationButtons();
}

function selectAnswer(index) {
    answers[currentQuestion] = index;
    
    document.querySelectorAll('.answer-option').forEach((option, i) => {
        if (i === index) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
    
    updateNavigationButtons();
    
    if (currentQuestion < questions.length - 1) {
        setTimeout(() => {
            nextQuestion();
        }, 300);
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function nextQuestion() {
    if (currentQuestion === questions.length - 1 && answers[currentQuestion] !== undefined) {
        showResults();
    } else if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${currentQuestion + 1} / ${questions.length}`;
}

function updateNavigationButtons() {
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    
    const nextBtn = document.getElementById('nextBtn');
    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = '結果を見る';
        nextBtn.disabled = answers[currentQuestion] === undefined;
    } else {
        nextBtn.textContent = '次へ';
        nextBtn.disabled = answers[currentQuestion] === undefined;
    }
}

function calculateScores() {
    const axisScores = {
        "経歴力": [],
        "雰囲気力": [],
        "業界マッチ度": [],
        "業界知識力": [],
        "論理的思考力": [],
        "したたかさ": [],
        "全体": []
    };
    
    questions.forEach((question, index) => {
        if (answers[index] !== undefined) {
            const score = question.answers[answers[index]].score;
            if (axisScores[question.axis]) {
                axisScores[question.axis].push(score);
            }
        }
    });
    
    const finalScores = {};
    for (let axis in axisScores) {
        if (axis !== "全体" && axisScores[axis].length > 0) {
            const avg = axisScores[axis].reduce((a, b) => a + b, 0) / axisScores[axis].length;
            finalScores[axis] = Math.round(avg * 20);
        }
    }
    
    const overallAvg = Object.values(finalScores).reduce((a, b) => a + b, 0) / Object.values(finalScores).length;
    finalScores["総合"] = Math.round(overallAvg);
    
    return finalScores;
}

function getGrade(score) {
    if (score >= 90) return 'S';
    if (score >= 75) return 'A';
    if (score >= 60) return 'B';
    if (score >= 40) return 'C';
    return 'D';
}

function getOverallComment(grade) {
    const comments = {
        'S': "文句なしのエリート候補！どの企業も欲しがる逸材です。このまま突き進んでください。",
        'A': "かなり優秀！主要企業なら十分戦えます。あと一歩で最高レベルに到達できます。",
        'B': "平均以上の実力あり。しっかり準備すれば良い結果が期待できます。",
        'C': "正直まだまだ。でも改善の余地は大いにあります。今から本気で準備しましょう。",
        'D': "厳しい現実ですが...このままでは苦戦必至。根本的な見直しが必要です。"
    };
    return comments[grade];
}

function getAxisComment(axis, score) {
    const comments = {
        "経歴力": {
            high: "履歴書だけで勝負できるレベル。この武器を最大限活用しましょう。",
            mid: "悪くない経歴。でも決定打に欠けるので、他の要素で補強が必要。",
            low: "正直、経歴では勝負できません。他の部分で圧倒的な差をつける必要があります。"
        },
        "雰囲気力": {
            high: "第一印象で面接官の心を掴めています。この強みを維持してください。",
            mid: "印象は悪くないけど、記憶に残らない可能性大。もっとインパクトを。",
            low: "残念ながら印象で損をしています。表情・声・姿勢を今すぐ改善！"
        },
        "業界マッチ度": {
            high: "志望業界との相性バッチリ！この調子で突き進みましょう。",
            mid: "方向性は悪くないけど、もっと業界研究を深める必要があります。",
            low: "本当にこの業界でいいんですか？もう一度考え直すことをお勧めします。"
        },
        "業界知識力": {
            high: "業界のプロ並みの知識量。面接官も感心するレベルです。",
            mid: "基本は押さえているけど、深さが足りない。もっと勉強しましょう。",
            low: "知識不足が致命的。今すぐ業界研究を始めないと間に合いません。"
        },
        "論理的思考力": {
            high: "コンサル並みの思考力！どんな質問も論理的に返せるでしょう。",
            mid: "筋は通っているけど、説得力に欠ける。構造化して話す練習を。",
            low: "話が散らかってます。結論ファーストで話す訓練が急務です。"
        },
        "したたかさ": {
            high: "社会の荒波を渡っていける強かさあり。この調子で勝ち抜いてください。",
            mid: "素直なのは良いけど、もう少し戦略的になった方が有利です。",
            low: "正直すぎて損するタイプ。もっと自分を売り込む技術を身につけて。"
        }
    };
    
    const level = score >= 75 ? 'high' : score >= 50 ? 'mid' : 'low';
    return comments[axis][level];
}

function getAdvice(scores) {
    const weakAxes = Object.entries(scores)
        .filter(([axis, score]) => axis !== "総合" && score < 60)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3);
    
    const advice = [];
    
    weakAxes.forEach(([axis, score]) => {
        const adviceMap = {
            "経歴力": {
                title: "経歴力を補強する",
                content: "今からでも遅くない！インターンや資格取得、プロジェクト経験を積んで実績を作りましょう。数字で語れる成果を1つでも作ることが重要。"
            },
            "雰囲気力": {
                title: "第一印象を改善する",
                content: "鏡の前で笑顔と姿勢の練習を毎日5分。話し方は録音して聞き返す。服装は店員さんに相談してプロに選んでもらいましょう。"
            },
            "業界マッチ度": {
                title: "業界との相性を高める",
                content: "OB/OG訪問を最低3人。業界セミナーに参加。関連資格の勉強を始める。本当にこの業界でいいか再考することも大切。"
            },
            "業界知識力": {
                title: "業界知識を深める",
                content: "業界ニュースを毎日30分チェック。主要企業の決算資料を読む。業界の専門書を最低3冊読破。知識は武器になります。"
            },
            "論理的思考力": {
                title: "論理的思考を鍛える",
                content: "PREP法で話す練習。ケース面接の問題集を解く。日常会話でも「なぜなら」を使って根拠を示す習慣をつけましょう。"
            },
            "したたかさ": {
                title: "戦略的な立ち回りを学ぶ",
                content: "自己PRを企業ごとにカスタマイズ。弱みを強みに変える話法を準備。他の候補者との差別化ポイントを3つ用意しましょう。"
            }
        };
        
        if (adviceMap[axis]) {
            advice.push(adviceMap[axis]);
        }
    });
    
    return advice;
}

function showResults() {
    screens.question.classList.remove('active');
    screens.result.classList.add('active');
    
    const scores = calculateScores();
    const overallGrade = getGrade(scores["総合"]);
    
    document.getElementById('resultNickname').textContent = nickname;
    const scoreDisplay = document.getElementById('overallScore');
    scoreDisplay.textContent = overallGrade;
    scoreDisplay.className = `score-display grade-${overallGrade}`;
    document.getElementById('overallComment').textContent = getOverallComment(overallGrade);
    
    const labels = Object.keys(scores).filter(key => key !== "総合");
    const data = labels.map(label => scores[label]);
    
    const ctx = document.getElementById('radarChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: '面接力スコア',
                data: data,
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(102, 126, 234, 1)'
            }]
        },
        options: {
            scale: {
                ticks: {
                    beginAtZero: true,
                    max: 100,
                    stepSize: 20
                }
            },
            responsive: true,
            maintainAspectRatio: true
        }
    });
    
    const detailedContainer = document.getElementById('detailedScoresContainer');
    detailedContainer.innerHTML = '';
    
    labels.forEach(axis => {
        const scoreItem = document.createElement('div');
        scoreItem.className = 'score-item';
        
        const grade = getGrade(scores[axis]);
        
        scoreItem.innerHTML = `
            <div class="score-header">
                <span class="score-label">${axis}</span>
                <span class="score-grade grade-${grade}">${grade}</span>
            </div>
            <p class="score-comment-detail">${getAxisComment(axis, scores[axis])}</p>
        `;
        
        detailedContainer.appendChild(scoreItem);
    });
    
    const adviceContainer = document.getElementById('adviceContainer');
    adviceContainer.innerHTML = '';
    
    const adviceItems = getAdvice(scores);
    adviceItems.forEach(item => {
        const adviceDiv = document.createElement('div');
        adviceDiv.className = 'advice-item';
        adviceDiv.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.content}</p>
        `;
        adviceContainer.appendChild(adviceDiv);
    });
}

function shareTwitter() {
    const scores = calculateScores();
    const grade = getGrade(scores["総合"]);
    const text = `【面接力診断結果】\n${nickname}さんの総合評価は「${grade}」でした！\n\nきれいごと抜きの本音診断で自分の実力をチェック！`;
    const url = window.location.href;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank');
}

function shareLine() {
    const scores = calculateScores();
    const grade = getGrade(scores["総合"]);
    const text = `【面接力診断結果】\n${nickname}さんの総合評価は「${grade}」でした！\n\nきれいごと抜きの本音診断で自分の実力をチェック！\n診断はこちら→`;
    const url = window.location.href;
    
    // LINEの共有URLにテキストとURLを両方含める
    const shareText = text + '\n' + url;
    const lineUrl = `https://line.me/R/msg/text/?${encodeURIComponent(shareText)}`;
    window.open(lineUrl, '_blank');
}

function copyUrl() {
    const url = window.location.href;
    
    // クリップボードAPIを使用
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            showCopySuccess('URLをコピーしました！');
        }).catch(() => {
            // フォールバック
            copyToClipboardFallback(url);
        });
    } else {
        copyToClipboardFallback(url);
    }
}

function copyToClipboardFallback(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showCopySuccess('URLをコピーしました！');
}

function showCopySuccess(message) {
    const notification = document.createElement('div');
    notification.className = 'copy-success';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        document.body.removeChild(notification);
    }, 2500);
}

function resetDiagnosis() {
    currentQuestion = 0;
    answers = [];
    nickname = "";
    
    screens.result.classList.remove('active');
    screens.start.classList.add('active');
    
    document.getElementById('nickname').value = '';
}