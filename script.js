/* ============================================================
   한희경 AI 강사 공식 홈페이지 스크립트

   ★ SNS 주소를 바꾸고 싶다면 아래 SNS_LINKS 배열의
     url 값만 수정하면 됩니다. (한 곳에 정리되어 있습니다)
   ============================================================ */

const SNS_LINKS = [
  {
    name: "유튜브",
    desc: "한희경TV · AI 강의와 영상 콘텐츠",
    url: "https://www.youtube.com/@한희경TV",
    icon: "▶",
    external: true
  },
  {
    name: "페이스북",
    desc: "강의 소식과 다양한 활동 이야기",
    url: "https://facebook.com/queenofqn",
    icon: "f",
    external: true
  },
  {
    name: "네이버 블로그",
    desc: "AI 활용법, 강의 후기, 콘텐츠 제작 정보",
    url: "https://blog.naver.com/bighappygirl",
    icon: "N",
    external: true
  },
  {
    name: "인스타그램",
    desc: "강의 현장, 숏폼, 이미지 콘텐츠",
    url: "https://instagram.com/queenofqn7",
    icon: "◎",
    external: true
  },
  {
    name: "패들렛",
    desc: "AI 강의자료와 수업 학습 보드",
    url: "https://padlet.com/queenofqn7/han_ai_class",
    icon: "▤",
    external: true
  }
];

/* SNS 버튼을 화면에 렌더링합니다.
   전화/이메일은 별도로 index.html에 고정 배치되어 있으므로
   여기서는 외부 SNS 채널만 그립니다. */
function renderSnsButtons() {
  const container = document.getElementById("sns-buttons");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  SNS_LINKS.forEach((item) => {
    const link = document.createElement("a");
    link.className = "sns-btn";
    link.href = item.url;

    // 전화/이메일이 아닌 SNS 버튼은 새 창에서 열리도록 처리
    if (item.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    link.innerHTML = `
      <span class="sns-icon" aria-hidden="true">${item.icon}</span>
      <span class="sns-text">
        <strong>${item.name}</strong>
        <small>${item.desc}</small>
      </span>
      <span class="sns-external" aria-hidden="true">↗</span>
    `;
    link.setAttribute("aria-label", `${item.name} 새 창에서 열기 - ${item.desc}`);

    fragment.appendChild(link);
  });

  container.appendChild(fragment);
}

document.addEventListener("DOMContentLoaded", renderSnsButtons);
