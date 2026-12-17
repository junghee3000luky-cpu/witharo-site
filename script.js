(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 상단 바: 스크롤하면 아래 경계선 */
  var topbar = document.querySelector('.topbar');
  var onScroll = function () {
    if (!topbar) return;
    if (window.scrollY > 8) topbar.classList.add('is-scrolled');
    else topbar.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 은은한 등장 모션 (모션 줄이기 설정이면 생략) */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.trust-grid li, .apt-trust li, .section-head, .p-card, .apt-card, .wp-card, .hub-region, .case-feature, .c-card, .faq-list details, .area-grid > *, .cta-inner > *'
    );

    document.documentElement.classList.add('reveal-on');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal', 'is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
      io.observe(el);
    });

    /* 관찰이 시작되기 전 화면에 이미 있는 요소는 즉시 표시 */
    window.setTimeout(function () {
      document.querySelectorAll('.reveal:not(.is-in)').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add('is-in');
      });
    }, 120);

    /* 안전장치: 어떤 이유로든 관찰이 동작하지 않으면 3초 뒤 전부 표시 */
    window.setTimeout(function () {
      document.querySelectorAll('.reveal:not(.is-in)').forEach(function (el) {
        el.classList.add('is-in');
      });
    }, 3000);
  }

  /* FAQ: 한 번에 하나만 열기 (원치 않으면 이 블록을 지우면 됩니다) */
  var details = document.querySelectorAll('.faq-list details');

  /* 주소 끝이 #q1 같은 질문 앵커면 그 질문을 펼쳐서 보여 주기 (Q&A 허브의 주요 질문 링크용) */
  var openFaqFromHash = function () {
    var id = location.hash ? decodeURIComponent(location.hash.slice(1)) : '';
    if (!id) return;
    var target = document.getElementById(id);
    if (!target || target.tagName !== 'DETAILS') return;
    var list = document.querySelector('.faq-list');
    if (!list || list.contains(target) === false) return;
    target.open = true;
    target.scrollIntoView();
  };
  openFaqFromHash();
  window.addEventListener('hashchange', openFaqFromHash);
  details.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      details.forEach(function (other) {
        if (other !== d) other.open = false;
      });
    });
  });
})();
