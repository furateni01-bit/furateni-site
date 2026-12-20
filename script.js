// 画面に入ってきた要素を「ふわっと」表示する
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".fade").forEach((el) => observer.observe(el));

// LINE・Instagramのボタンが押された回数を、アクセス解析に記録する
document.querySelectorAll("a[href]").forEach((a) => {
  a.addEventListener("click", () => {
    if (typeof window.gtag !== "function") return;
    const href = a.getAttribute("href");
    let name = "";
    if (href.includes("lin.ee") || href.includes("line.me")) name = "line_click";
    else if (href.includes("instagram.com")) name = "instagram_click";
    if (!name) return;
    // どこのボタンが押されたか（上のバー／最初の画面／最後 など）もいっしょに記録
    const place = a.closest("header") ? "header" : a.closest(".hero") ? "hero" : a.closest(".cta") ? "cta" : a.closest("footer") ? "footer" : "other";
    gtag("event", name, { place: place });
  });
});
