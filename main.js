// ハンバーガーメニューの開け閉め
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// メニューのリンクを押したら閉じる
document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// スクロールしたらセクションをふわっと表示する
const fadeItems = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.1 });

fadeItems.forEach((item) => {
    observer.observe(item);
});

// お問い合わせフォームは見本なので、送信しないようにする
document.querySelector(".contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
});
