// 要素の取得
const splash = document.getElementById('splash');
const selector = document.getElementById('profile-selector');
const main = document.getElementById('main-content');
const pageTitle = document.getElementById('page-title');
const pageDesc = document.getElementById('page-desc'); // 説明文の要素を取得

// ★ ここに表示したい内容をまとめて定義します
const contentData = {
    'こんにちは': '何書けばいいでしょうか',
    '学歴': '20XX年 〇〇高校 卒業<br>20XX年 〇〇大学 入学、プログラミングに目覚める。',
    '資格': '・ITパスポート<br>・基本情報技術者試験<br>・TOEIC 700点',
    '連絡先': 'お問い合わせはTwitter(@your_id)またはメール(example@gmail.com)までお願いします。'
};

// 1. ページ読み込み完了時の処理
window.addEventListener('DOMContentLoaded', () => {
    // 2.5秒間ロゴを見せてからアカウント選択画面を表示
    setTimeout(() => {
        splash.style.display = 'none';
        selector.style.display = 'flex';
    }, 2500);
});

// 2. アカウント（プロフィール）をクリックした時
function showContent(category) {
    selector.style.display = 'none';
    main.classList.remove('hidden');
    pageTitle.innerText = category;

    // ★ 説明文を書き換え（HTMLタグを使えるようにinnerHTMLを使います）
    if (contentData[category]) {
        pageDesc.innerHTML = contentData[category];
    } else {
        pageDesc.innerText = 'コンテンツを準備中です。';
    }
}

// 3. アカウント選択に戻る
function goBack() {
    main.classList.add('hidden');
    selector.style.display = 'flex';
}