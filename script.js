document.addEventListener('DOMContentLoaded', () => {
  const burgerIcon = document.getElementById('burgerIcon');
  const sideMenu = document.getElementById('sideMenu');
  const closeBtn = document.getElementById('closeBtn');

  // 點擊漢堡選單打開側邊欄
  burgerIcon.addEventListener('click', () => {
    sideMenu.classList.add('active');
  });

  // 點擊叉叉按鈕關閉側邊欄
  closeBtn.addEventListener('click', () => {
    sideMenu.classList.remove('active');
  });
});