function copyText() {
  var textToCopy = document.getElementById('textToCopy');
  //textToCopy.select();
  //textToCopy.setSelectionRange(0, 99999); // 모바일에서 동작
  //document.execCommand('copy');
  navigator.clipboard.writeText(textToCopy.textContent);
  alert('복사되었습니다.');
}

function toggleMenu() {
  const navMenuEl = document.getElementById('nav__menu');
  navMenuEl.classList.toggle('show');
}

function init() {
  const navToggleEl = document.getElementById('nav-toggle');
  navToggleEl.addEventListener('click', () => {
    // Menu Toggle
    toggleMenu();
  });

  // info accordion
  const infoItemList = document.querySelectorAll('.info__item');
  infoItemList.forEach((el) => {
    el.addEventListener('click', () => {
      const item = el.nextElementSibling;
      const isActive = el.classList.contains('active');
      const isShow = item.classList.contains('show');

      document
        .querySelectorAll('.info__item')
        .forEach((i) => i.classList.remove('active'));
      document
        .querySelectorAll('.info__list')
        .forEach((i) => i.classList.remove('show'));

      if (!isActive) {
        el.classList.add('active');
      }
      if (!isShow) {
        item.classList.add('show');
      }
    });
  });

  const navLinkList = document.querySelectorAll('.nav__link');
  navLinkList.forEach((el) => el.addEventListener('click', toggleMenu));
}

init();
