// ৩ সেকেন্ড পর Splash Screen হাইড হয়ে Main Content দেখাবে
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('splash-screen').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
    }, 3000); // 3000ms = 3 seconds
});
