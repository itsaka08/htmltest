// 要素の取得
const splash = document.getElementById('splash');
const selector = document.getElementById('profile-selector');
const main = document.getElementById('main-content');
const pageTitle = document.getElementById('page-title');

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
}

// 3. アカウント選択に戻る
function goBack() {
    main.classList.add('hidden');
    selector.style.display = 'flex';
}