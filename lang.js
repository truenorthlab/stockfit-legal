// 언어 전환. 문서마다 복제하지 않도록 한 파일에 둔다.
const LABELS = { ja: "日本語", ko: "한국어", en: "English" };

function pick(lang) {
  document.querySelectorAll(".doc").forEach((s) => { s.hidden = s.dataset.lang !== lang; });
  document.querySelectorAll(".langbtn").forEach((b) => {
    b.classList.toggle("active", b.textContent === LABELS[lang]);
  });
}

// 앱이 고른 언어(`?lang=ko`)가 먼저, 없으면 기기 언어, 그것도 없으면 일본어.
const asked = new URLSearchParams(location.search).get("lang");
const preferred = asked || (navigator.language || "ja").slice(0, 2);
pick(LABELS[preferred] ? preferred : "ja");
