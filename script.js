// Chào mừng
window.onload = () => alert("Chào mừng bạn đến với website Giới thiệu Trường Đại học Văn hiến. Đây không phải web chính của trường nhé !");

// Nút lên đầu trang
const topBtn = document.getElementById("topBtn");
window.onscroll = () => topBtn.style.display = window.scrollY > 100 ? "block" : "none";
topBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
