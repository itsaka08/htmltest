const splash = document.getElementById('splash');
const selector = document.getElementById('profile-selector');
const main = document.getElementById('main-content');
const pageTitle = document.getElementById('page-title');
const pageDesc = document.getElementById('page-desc');

// プロフィールごとのデータ
const contentData = {
    'こんにちは': 'みつかったー',
    '学歴': '2016年 咸陽小学校卒業。<br>2019年片島中学校卒業。<br>2022年宿毛高校卒業。<br>2025年龍馬学園卒業。',
    '資格': '・基本情報技術者試験<br>・応用情報技術者試験',
    '連絡先': 'お仕事の依頼やご相談は、<br>メール：example@gmail.com までお気軽にどうぞ。'
};

// 1. スプラッシュ画面の制御
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        splash.style.display = 'none';
        selector.style.display = 'flex';
    }, 2500);
});

// 2. プロフィール選択時の処理
function showContent(category) {
    // 選択画面を隠してメインを表示
    selector.style.display = 'none';
    main.classList.remove('hidden');
    
    // 内容を書き換え
    pageTitle.innerText = category;
    if (contentData[category]) {
        pageDesc.innerHTML = contentData[category];
    } else {
        pageDesc.innerText = 'デジタル体験の深淵へようこそ。';
    }

    // 演出としてページ最上部へ
    window.scrollTo(0, 0);
}


function playPreview(element) {
    const preview = element.querySelector('.video-preview');
    
    // もし動画(videoタグ)を使う場合はここで preview.play() を実行
    // 今回は色をアニメーションさせて「動いている感」を出します
    preview.style.animation = 'previewGradient 2s infinite alternate';
}

function stopPreview(element) {
    const preview = element.querySelector('.video-preview');
    preview.style.animation = 'none';
}

// CSS側に追加するアニメーション
const style = document.createElement('style');
style.innerHTML = `
@keyframes previewGradient {
    0% { filter: hue-rotate(0deg) brightness(1); }
    100% { filter: hue-rotate(45deg) brightness(1.5); }
}`;
document.head.appendChild(style);

// 3. プロフィール選択に戻る
function goBack() {
    main.classList.add('hidden');
    selector.style.display = 'flex';
}