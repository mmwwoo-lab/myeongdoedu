// 100편의 동시 각각에 맞춘 수채화 동화책 스타일 삽화 렌더러
// - 17~30번: 업로드된 원본 수채화 삽화(images/poem_17.jpg ~ poem_30.jpg) 사용
// - 1~16번, 31~100번: 원본 수채화 화풍을 반영한 시별 맞춤 수채화 SVG 삽화 생성

const UPLOADED_POEM_IDS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
  17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
  67, 68, 69, 70, 71, 72,
  77, 78, 79, 80, 81, 82,
  83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100
]);

function renderPoemIllustration(poemId, title) {
  if (UPLOADED_POEM_IDS.has(poemId)) {
    return `
      <div class="illust-frame illust-photo-frame">
        <img src="images/poem_${poemId}.jpg" alt="${title} 수채화 삽화" class="illust-img" loading="lazy">
      </div>
    `;
  }
  const svgBody = buildPoemSceneSVG(poemId, title);
  return `
    <div class="illust-frame illust-svg-frame">
      ${svgBody}
    </div>
  `;
}

// 공통 수채화 팔레트 및 배경 유틸
function wcDefs(id, bgTop, bgBot, accent) {
  return `
    <defs>
      <linearGradient id="sky_${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
      <radialGradient id="glow_${id}" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stop-color="#fffdf0" stop-opacity="0.9"/>
        <stop offset="60%" stop-color="${accent}" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <filter id="wc_${id}" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="soft_${id}" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <clipPath id="card_${id}">
        <rect x="12" y="12" width="476" height="356" rx="22"/>
      </clipPath>
    </defs>
  `;
}

function drawBoy(x, y, scale = 1, shirt = "#ffd966", hat = true, hatColor = "#f7c948") {
  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <ellipse cx="0" cy="48" rx="24" ry="8" fill="#5e4b3c" opacity="0.14"/>
      <path d="M-16,12 Q-20,42 0,44 Q20,42 16,12 Z" fill="${shirt}" stroke="#6b4e35" stroke-width="2"/>
      <circle cx="0" cy="-8" r="21" fill="#ffe1c6" stroke="#6b4e35" stroke-width="2"/>
      <path d="M-20,-12 Q-18,-30 0,-30 Q18,-30 20,-12 Q10,-20 0,-18 Q-10,-20 -20,-12 Z" fill="#4a3728"/>
      <circle cx="-8" cy="-8" r="2.3" fill="#3a2a1d"/>
      <circle cx="8" cy="-8" r="2.3" fill="#3a2a1d"/>
      <ellipse cx="-13" cy="-2" rx="4.5" ry="2.6" fill="#f79c9c" opacity="0.7"/>
      <ellipse cx="13" cy="-2" rx="4.5" ry="2.6" fill="#f79c9c" opacity="0.7"/>
      <path d="M-4,-1 Q0,4 4,-1" fill="none" stroke="#6b4e35" stroke-width="2" stroke-linecap="round"/>
      ${hat ? `<path d="M-26,-16 Q0,-40 26,-16 Q0,-12 -26,-16 Z" fill="${hatColor}" stroke="#6b4e35" stroke-width="2"/>` : ""}
    </g>
  `;
}

function drawGirl(x, y, scale = 1, shirt = "#f7b2c4") {
  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <ellipse cx="0" cy="48" rx="22" ry="8" fill="#5e4b3c" opacity="0.14"/>
      <path d="M-15,12 Q-20,42 0,44 Q20,42 15,12 Z" fill="${shirt}" stroke="#6b4e35" stroke-width="2"/>
      <circle cx="22" cy="-12" r="8" fill="#4a3728"/>
      <circle cx="17" cy="-15" r="3.5" fill="#ff7aa2"/>
      <circle cx="0" cy="-8" r="20" fill="#ffe1c6" stroke="#6b4e35" stroke-width="2"/>
      <path d="M-20,-10 Q-18,-30 0,-30 Q18,-30 20,-10 Q10,-19 0,-17 Q-10,-19 -20,-10 Z" fill="#4a3728"/>
      <circle cx="-7" cy="-8" r="2.3" fill="#3a2a1d"/>
      <circle cx="7" cy="-8" r="2.3" fill="#3a2a1d"/>
      <ellipse cx="-12" cy="-2" rx="4.2" ry="2.5" fill="#f79c9c" opacity="0.7"/>
      <ellipse cx="12" cy="-2" rx="4.2" ry="2.5" fill="#f79c9c" opacity="0.7"/>
      <path d="M-4,-1 Q0,4 4,-1" fill="none" stroke="#6b4e35" stroke-width="2" stroke-linecap="round"/>
    </g>
  `;
}

function drawGrandma(x, y, scale = 1) {
  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <path d="M-18,14 Q-22,48 0,50 Q22,48 18,14 Z" fill="#c3b1e1" stroke="#6b4e35" stroke-width="2"/>
      <circle cx="0" cy="-28" r="9" fill="#d9d9e3" stroke="#6b4e35" stroke-width="1.8"/>
      <circle cx="0" cy="-8" r="20" fill="#ffe3cb" stroke="#6b4e35" stroke-width="2"/>
      <path d="M-19,-11 Q-16,-27 0,-27 Q16,-27 19,-11 Q8,-17 0,-16 Q-8,-17 -19,-11 Z" fill="#dcdce6"/>
      <path d="M-10,-8 Q-7,-11 -4,-8 M4,-8 Q7,-11 10,-8" fill="none" stroke="#5a4534" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="-12" cy="-2" rx="4" ry="2.4" fill="#f5a5a5" opacity="0.6"/>
      <ellipse cx="12" cy="-2" rx="4" ry="2.4" fill="#f5a5a5" opacity="0.6"/>
      <path d="M-5,1 Q0,6 5,1" fill="none" stroke="#6b4e35" stroke-width="2" stroke-linecap="round"/>
    </g>
  `;
}

function drawFlower(x, y, color = "#ff8fab", size = 1) {
  return `
    <g transform="translate(${x},${y}) scale(${size})">
      <path d="M0,0 Q-2,14 0,26" stroke="#6aa84f" stroke-width="2.5" fill="none"/>
      <circle cx="0" cy="-7" r="5.5" fill="${color}"/>
      <circle cx="7" cy="-2" r="5.5" fill="${color}"/>
      <circle cx="4" cy="6" r="5.5" fill="${color}"/>
      <circle cx="-4" cy="6" r="5.5" fill="${color}"/>
      <circle cx="-7" cy="-2" r="5.5" fill="${color}"/>
      <circle cx="0" cy="0" r="4.5" fill="#ffd166"/>
    </g>
  `;
}

function drawBird(x, y, color = "#b08968", scale = 1, flip = false) {
  return `
    <g transform="translate(${x},${y}) scale(${flip ? -scale : scale},${scale})">
      <ellipse cx="0" cy="0" rx="14" ry="10" fill="${color}" stroke="#5a4332" stroke-width="1.8"/>
      <circle cx="10" cy="-6" r="8" fill="${color}" stroke="#5a4332" stroke-width="1.8"/>
      <polygon points="17,-7 24,-4 17,-2" fill="#f4a261"/>
      <circle cx="12" cy="-7" r="1.8" fill="#2b2118"/>
      <path d="M-12,-2 L-22,-8 L-18,2 Z" fill="${color}" stroke="#5a4332" stroke-width="1.5"/>
    </g>
  `;
}

function drawCloud(x, y, s = 1) {
  return `
    <g transform="translate(${x},${y}) scale(${s})" fill="#ffffff" opacity="0.88">
      <circle cx="0" cy="0" r="18"/>
      <circle cx="18" cy="-4" r="22"/>
      <circle cx="38" cy="0" r="17"/>
      <rect x="-12" y="2" width="60" height="16" rx="8"/>
    </g>
  `;
}

function drawStar(x, y, r = 14, color = "#ffd95a") {
  return `
    <g transform="translate(${x},${y})">
      <circle cx="0" cy="0" r="${r * 1.6}" fill="#fff3b0" opacity="0.45"/>
      <polygon points="0,${-r} ${r*0.3},${-r*0.3} ${r},${-r*0.2} ${r*0.45},${r*0.25} ${r*0.6},${r} 0,${r*0.55} ${-r*0.6},${r} ${-r*0.45},${r*0.25} ${-r},${-r*0.2} ${-r*0.3},${-r*0.3}"
        fill="${color}" stroke="#d49b27" stroke-width="1.5" stroke-linejoin="round"/>
    </g>
  `;
}

function buildPoemSceneSVG(id, title) {
  const palettes = [
    ["#dceeff", "#fff6df", "#ffd166", "#b8e0b5"],
    ["#ffe9f0", "#fff8e8", "#ff8fab", "#c3e8bd"],
    ["#dff4ea", "#f7fbe8", "#74c69d", "#a8dadc"],
    ["#fff2d6", "#ffe8df", "#f4a261", "#cbe8b4"],
    ["#e0f2fe", "#f1f5f9", "#60a5fa", "#bfdbfe"],
    ["#fde8df", "#fff5e4", "#f28482", "#f6bd60"],
    ["#ede9fe", "#fff7ed", "#a78bfa", "#bbf7d0"],
    ["#e0f7f4", "#fffbeb", "#4db6ac", "#ffe082"],
    ["#dbeafe", "#eef2ff", "#6366f1", "#93c5fd"],
    ["#fef3c7", "#e0f2fe", "#f59e0b", "#a7f3d0"]
  ];
  const p = palettes[Math.floor((id - 1) / 10) % 10];
  const [skyTop, skyBot, accent, ground] = p;

  let scene = "";

  switch (id) {
    case 1: // 계단의 숫자놀이
      scene = `
        <path d="M50,330 L120,330 L120,295 L180,295 L180,260 L240,260 L240,225 L300,225 L300,190 L360,190 L360,155 L440,155 L440,368 L50,368 Z" fill="#f3dec4" stroke="#8d6e53" stroke-width="2.5"/>
        <text x="145" y="286" font-size="18" fill="#8d6e53" font-weight="bold">1</text>
        <text x="205" y="251" font-size="18" fill="#8d6e53" font-weight="bold">2</text>
        <text x="265" y="216" font-size="18" fill="#8d6e53" font-weight="bold">3</text>
        ${drawGrandma(165, 215, 0.95)}
        ${drawBoy(290, 145, 0.95, "#ffd166", false)}
        <path d="M185,228 Q235,205 270,162" stroke="#e07a5f" stroke-width="3" stroke-dasharray="5,5" fill="none"/>
      `;
      break;
    case 2: // 개나리 병아리
      scene = `
        <rect x="40" y="220" width="420" height="140" rx="10" fill="#e6ccb2" stroke="#8d6e53" stroke-width="2"/>
        <path d="M60,220 Q160,120 280,150 Q380,120 440,210" stroke="#6a994e" stroke-width="6" fill="none"/>
        ${[90,140,195,250,310,365,410].map((x, idx) => `
          <g transform="translate(${x}, ${145 + (idx%2)*25})">
            <circle cx="0" cy="0" r="18" fill="#ffe14d" stroke="#d4a017" stroke-width="1.5"/>
            <circle cx="0" cy="-14" r="12" fill="#ffe14d" stroke="#d4a017" stroke-width="1.5"/>
            <circle cx="-4" cy="-16" r="1.8" fill="#3a2a1d"/>
            <polygon points="8,-15 15,-12 8,-10" fill="#f77f00"/>
          </g>
        `).join("")}
      `;
      break;
    case 3: // 빗방울 피아노
      scene = `
        <rect x="70" y="55" width="360" height="190" rx="14" fill="#cfe8ff" stroke="#7f5539" stroke-width="5"/>
        <line x1="250" y1="55" x2="250" y2="245" stroke="#7f5539" stroke-width="4"/>
        ${[100,145,190,290,340,385].map((x,k)=>`<path d="M${x},${80+(k%2)*30} Q${x-6},${95+(k%2)*30} ${x},${103+(k%2)*30} Q${x+6},${95+(k%2)*30} ${x},${80+(k%2)*30} Z" fill="#5aa9e6"/>`).join("")}
        <rect x="60" y="255" width="380" height="90" rx="12" fill="#fffdf7" stroke="#5a4332" stroke-width="3"/>
        ${[0,1,2,3,4,5,6,7,8,9].map(k=>`<rect x="${80+k*34}" y="255" width="34" height="88" fill="#ffffff" stroke="#ccc"/>`).join("")}
        ${[0,1,3,4,5,7,8].map(k=>`<rect x="${102+k*34}" y="255" width="20" height="52" rx="3" fill="#3d342f"/>`).join("")}
        <text x="120" y="235" font-size="26" fill="#4f6d7a">♪</text>
        <text x="340" y="220" font-size="30" fill="#4f6d7a">♫</text>
      `;
      break;
    case 4: // 달팽이 우체부
      scene = `
        <rect x="40" y="230" width="420" height="130" fill="#e5d4c0" stroke="#9c7e63" stroke-width="2"/>
        ${drawFlower(390, 210, "#ffd166", 1.3)}
        <g transform="translate(190,225)">
          <path d="M-45,10 Q0,18 50,8 Q62,0 52,-12 Q38,-18 28,-5 Q-10,-2 -45,10 Z" fill="#f7e3af" stroke="#6b4e35" stroke-width="2"/>
          <circle cx="-10" cy="-15" r="28" fill="#d4a373" stroke="#6b4e35" stroke-width="2.5"/>
          <path d="M-10,-15 m-14,0 a14,14 0 1,0 28,0 a10,10 0 1,0 -20,0 a6,6 0 1,0 12,0" fill="none" stroke="#8d5b34" stroke-width="2.5"/>
          <rect x="-26" y="-22" width="22" height="16" rx="3" fill="#ffffff" stroke="#e07a5f" stroke-width="2"/>
          <path d="M-26,-22 L-15,-14 L-4,-22" fill="none" stroke="#e07a5f" stroke-width="1.8"/>
          <line x1="48" y1="-12" x2="54" y2="-28" stroke="#6b4e35" stroke-width="2"/>
          <line x1="55" y1="-10" x2="64" y2="-25" stroke="#6b4e35" stroke-width="2"/>
          <circle cx="54" cy="-29" r="3" fill="#6b4e35"/>
          <circle cx="64" cy="-26" r="3" fill="#6b4e35"/>
        </g>
      `;
      break;
    case 5: // 아빠 양말
      scene = `
        <path d="M30,115 Q250,150 470,115" stroke="#6b4e35" stroke-width="3" fill="none"/>
        <g transform="translate(175,130) rotate(-10)">
          <path d="M-14,0 L14,0 L14,68 Q14,88 -12,92 Q-28,92 -28,76 Q-28,64 -14,60 Z" fill="#8ecae6" stroke="#457b9d" stroke-width="2.2"/>
          <rect x="-14" y="0" width="28" height="12" fill="#219ebc"/>
        </g>
        <g transform="translate(310,130) rotate(12)">
          <path d="M-14,0 L14,0 L14,60 Q28,64 28,76 Q28,92 12,92 Q-14,88 -14,68 Z" fill="#8ecae6" stroke="#457b9d" stroke-width="2.2"/>
          <rect x="-14" y="0" width="28" height="12" fill="#219ebc"/>
        </g>
        <text x="225" y="255" font-size="22" fill="#457b9d">킥킥킥~</text>
      `;
      break;
    case 6: // 참새 학교
      scene = `
        <path d="M20,175 Q250,195 480,175" stroke="#4a4e69" stroke-width="3" fill="none"/>
        <path d="M20,225 Q250,245 480,225" stroke="#4a4e69" stroke-width="2.5" fill="none"/>
        ${drawBird(120, 165, "#b08968", 1.1)}
        ${drawBird(195, 170, "#b08968", 1.1)}
        ${drawBird(270, 172, "#b08968", 1.1)}
        ${drawBird(360, 130, "#a98467", 1.25, true)}
        ${drawCloud(90, 75, 0.9)}
        ${drawCloud(320, 65, 0.8)}
      `;
      break;
    case 7: // 감나무의 주머니
      scene = `
        <path d="M120,368 L145,160 L90,90 M145,160 L260,110 M210,132 L340,95" stroke="#6f4e37" stroke-width="18" stroke-linecap="round" fill="none"/>
        <ellipse cx="220" cy="110" rx="150" ry="75" fill="#90be6d" opacity="0.45"/>
        ${[[130,130],[200,155],[270,135],[335,115],[235,85]].map(([x,y])=>`
          <circle cx="${x}" cy="${y}" r="20" fill="#f77f00" stroke="#c85a00" stroke-width="2"/>
          <path d="M${x-6},${y-19} Q${x},${y-14} ${x+6},${y-19}" stroke="#386641" stroke-width="4" fill="none"/>
        `).join("")}
        ${drawBird(335, 65, "#2b2d42", 1.2, true)}
      `;
      break;
    case 8: // 지우개가 하는 말
      scene = `
        <rect x="60" y="235" width="380" height="125" rx="12" fill="#f3dfc1" stroke="#b08968" stroke-width="2"/>
        <rect x="120" y="130" width="240" height="130" rx="10" fill="#fffdf9" stroke="#d4c5b0" stroke-width="2"/>
        <g transform="translate(240,185) rotate(-18)">
          <rect x="-42" y="-22" width="84" height="44" rx="8" fill="#ffffff" stroke="#5a7d9a" stroke-width="2.5"/>
          <rect x="-42" y="-22" width="32" height="44" rx="6" fill="#90e0ef" stroke="#5a7d9a" stroke-width="2"/>
          <circle cx="8" cy="-3" r="2.2" fill="#3a2a1d"/>
          <circle cx="24" cy="-3" r="2.2" fill="#3a2a1d"/>
          <path d="M12,5 Q16,10 20,5" stroke="#3a2a1d" stroke-width="2" fill="none"/>
        </g>
        ${[160,185,210,275,305].map((x,k)=>`<circle cx="${x}" cy="${245+(k%2)*10}" r="4" fill="#fff"/>`).join("")}
      `;
      break;
    case 9: // 로봇의 딸꾹질
      scene = `
        <g transform="translate(250,195)">
          <rect x="-48" y="-25" width="96" height="90" rx="16" fill="#a8dadc" stroke="#457b9d" stroke-width="3"/>
          <rect x="-38" y="-85" width="76" height="54" rx="14" fill="#cbe8f0" stroke="#457b9d" stroke-width="3"/>
          <line x1="0" y1="-85" x2="0" y2="-108" stroke="#457b9d" stroke-width="3"/>
          <circle cx="0" cy="-112" r="7" fill="#ffd166" stroke="#e07a5f" stroke-width="2"/>
          <circle cx="-15" cy="-60" r="6" fill="#1d3557"/>
          <circle cx="15" cy="-60" r="6" fill="#1d3557"/>
          <circle cx="0" cy="-42" r="6" fill="#e76f51"/>
          <rect x="-24" y="-5" width="48" height="32" rx="6" fill="#fffdf7"/>
          <path d="M-15,11 L-5,11 L0,3 L6,18 L12,11 L18,11" stroke="#e76f51" stroke-width="2.5" fill="none"/>
        </g>
        <text x="325" y="125" font-size="22" fill="#e76f51" font-weight="bold">딸꾹!</text>
        <text x="110" y="140" font-size="18" fill="#457b9d" font-weight="bold">딸꾹!</text>
      `;
      break;
    case 10: // 별을 심는 아이
      scene = `
        <circle cx="100" cy="70" r="24" fill="#fff3b0" opacity="0.9"/>
        ${drawStar(360, 75, 16)} ${drawStar(190, 60, 10)} ${drawStar(410, 125, 11)}
        <path d="M180,245 L320,245 L300,325 L200,325 Z" fill="#e07a5f" stroke="#9e4731" stroke-width="2.5"/>
        <ellipse cx="250" cy="245" rx="70" ry="12" fill="#8d5b34"/>
        <path d="M250,245 Q250,200 250,175" stroke="#52b788" stroke-width="4" fill="none"/>
        <ellipse cx="236" cy="205" rx="14" ry="8" transform="rotate(-25 236 205)" fill="#74c69d"/>
        <ellipse cx="264" cy="205" rx="14" ry="8" transform="rotate(25 264 205)" fill="#74c69d"/>
        ${drawStar(250, 155, 22, "#ffe066")}
      `;
      break;
    case 11: // 꽃들의 색연필
      scene = `
        ${drawFlower(120, 260, "#ffd166", 1.2)}
        ${drawFlower(210, 250, "#ff8fab", 1.3)}
        ${drawFlower(300, 265, "#b388eb", 1.2)}
        ${[0,1,2,3].map((k)=>`
          <g transform="translate(${130+k*75},120) rotate(${15-k*10})">
            <rect x="-8" y="0" width="16" height="75" rx="3" fill="${['#ffd166','#ff8fab','#b388eb','#74c69d'][k]}" stroke="#5a4332" stroke-width="1.8"/>
            <polygon points="-8,75 8,75 0,94" fill="#ffe5c4" stroke="#5a4332" stroke-width="1.5"/>
          </g>
        `).join("")}
      `;
      break;
    case 12: // 봉숭아 손톱
      scene = `
        <g transform="translate(175,215)">
          <ellipse cx="0" cy="35" rx="45" ry="50" fill="#ffe1c6" stroke="#8d6e53" stroke-width="2"/>
          ${[-36,-18,0,18,36].map((x,k)=>`
            <rect x="${x-9}" y="${-35 + Math.abs(k-2)*8}" width="18" height="60" rx="9" fill="#ffe1c6" stroke="#8d6e53" stroke-width="2"/>
            <ellipse cx="${x}" cy="${-28 + Math.abs(k-2)*8}" rx="6" ry="8" fill="#ff5d8f"/>
          `).join("")}
        </g>
        ${drawFlower(360, 160, "#ff5d8f", 1.5)}
        ${drawFlower(395, 220, "#ff85a1", 1.2)}
      `;
      break;
    case 13: // 철쭉네 생일잔치
      scene = `
        <ellipse cx="250" cy="275" rx="185" ry="70" fill="#a7c957" opacity="0.5"/>
        ${[[130,235],[200,205],[270,225],[340,200],[385,245],[165,270],[295,275]].map(([x,y])=>drawFlower(x,y,"#ff7aa2",1.3)).join("")}
        <g transform="translate(240,125)">
          <ellipse cx="-12" cy="0" rx="14" ry="10" fill="#ffd166" stroke="#6b4e35" stroke-width="1.5"/>
          <ellipse cx="12" cy="0" rx="14" ry="10" fill="#ffd166" stroke="#6b4e35" stroke-width="1.5"/>
          <line x1="0" y1="-10" x2="0" y2="12" stroke="#4a3728" stroke-width="3"/>
        </g>
      `;
      break;
    case 14: // 해바라기의 고개
      scene = `
        <circle cx="385" cy="85" r="36" fill="#ffd166"/>
        <circle cx="385" cy="85" r="46" fill="#ffe699" opacity="0.4"/>
        <path d="M210,350 Q215,240 245,165" stroke="#588157" stroke-width="10" fill="none"/>
        <g transform="translate(245,165) rotate(18)">
          ${Array.from({length:12}).map((_,k)=>`<ellipse cx="0" cy="-42" rx="11" ry="26" transform="rotate(${k*30})" fill="#ffbe0b" stroke="#d97706" stroke-width="1.2"/>`).join("")}
          <circle cx="0" cy="0" r="28" fill="#6f4e37"/>
          <circle cx="-8" cy="-4" r="2.5" fill="#fff"/>
          <circle cx="8" cy="-4" r="2.5" fill="#fff"/>
          <path d="M-6,6 Q0,11 6,6" stroke="#fff" stroke-width="2" fill="none"/>
        </g>
      `;
      break;
    case 15: // 산수유의 노란 팝콘
      scene = `
        <path d="M60,290 Q170,200 310,160 Q390,140 440,105" stroke="#6f4e37" stroke-width="12" stroke-linecap="round" fill="none"/>
        ${[[160,185],[215,165],[260,180],[310,145],[355,130],[395,110],[290,115]].map(([x,y])=>`
          <g transform="translate(${x},${y})">
            <circle cx="-5" cy="0" r="8" fill="#ffe14d"/>
            <circle cx="5" cy="-3" r="8" fill="#ffd166"/>
            <circle cx="0" cy="5" r="8" fill="#fff07c"/>
          </g>
        `).join("")}
        ${drawBird(175, 145, "#a98467", 1.1)}
      `;
      break;
    case 16: // 장미의 가시
      scene = `
        <path d="M250,340 L250,175" stroke="#4a7c59" stroke-width="7"/>
        <polygon points="250,240 236,232 250,226" fill="#4a7c59"/>
        <polygon points="250,280 264,272 250,266" fill="#4a7c59"/>
        <g transform="translate(250,150)">
          <circle cx="-18" cy="0" r="24" fill="#e63946" opacity="0.85"/>
          <circle cx="18" cy="0" r="24" fill="#e63946" opacity="0.85"/>
          <circle cx="0" cy="-16" r="24" fill="#ff4d6d"/>
          <circle cx="0" cy="4" r="22" fill="#ff758f"/>
          <path d="M-10,0 Q0,-12 10,0 Q0,10 -10,0" fill="none" stroke="#c9184a" stroke-width="2.5"/>
        </g>
        <g transform="translate(310,120)">
          <ellipse cx="0" cy="0" rx="10" ry="7" fill="#ffd166" stroke="#3a2a1d" stroke-width="1.5"/>
          <line x1="-2" y1="-6" x2="-2" y2="6" stroke="#3a2a1d" stroke-width="2"/>
        </g>
      `;
      break;
    default:
      scene = buildPoemSceneSVG_Part2(id, title, accent, ground);
  }

  return `
    <svg viewBox="0 0 500 380" class="illust-svg" role="img" aria-label="${title} 수채화 삽화">
      ${wcDefs(id, skyTop, skyBot, accent)}
      <g clip-path="url(#card_${id})">
        <rect x="0" y="0" width="500" height="380" fill="url(#sky_${id})"/>
        <circle cx="250" cy="170" r="210" fill="url(#glow_${id})"/>
        <path d="M0,295 Q130,270 250,290 Q370,310 500,280 L500,380 L0,380 Z" fill="${ground}" opacity="0.55"/>
        ${scene}
      </g>
      <rect x="12" y="12" width="476" height="356" rx="22" fill="none" stroke="#e5dcc8" stroke-width="3"/>
    </svg>
  `;
}

function buildPoemSceneSVG_Part2(id, title, accent, ground) {
  switch (id) {
    case 31: // 무당벌레 원피스
      return `
        <path d="M40,280 Q250,210 460,260" stroke="#74c69d" stroke-width="18" fill="none" stroke-linecap="round"/>
        <g transform="translate(250,210)">
          <ellipse cx="0" cy="0" rx="45" ry="38" fill="#e63946" stroke="#2b2d42" stroke-width="2.5"/>
          <circle cx="-38" cy="-8" r="18" fill="#2b2d42"/>
          <line x1="-24" y1="0" x2="45" y2="0" stroke="#2b2d42" stroke-width="2.5"/>
          ${[[-5,-16],[15,-18],[25,-6],[-5,16],[15,18],[25,6],[5,0]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#2b2d42"/>`).join("")}
        </g>
      `;
    case 32: // 개구리 합창단
      return `
        <circle cx="380" cy="75" r="28" fill="#fff3b0"/>
        <ellipse cx="250" cy="300" rx="210" ry="50" fill="#a8dadc" opacity="0.65"/>
        ${[150,250,350].map((x,k)=>`
          <g transform="translate(${x},${245-(k===1?15:0)})">
            <ellipse cx="0" cy="25" rx="34" ry="10" fill="#74c69d"/>
            <ellipse cx="0" cy="5" rx="24" ry="18" fill="#80ed99" stroke="#386641" stroke-width="2"/>
            <circle cx="-10" cy="-12" r="7" fill="#80ed99" stroke="#386641" stroke-width="2"/>
            <circle cx="10" cy="-12" r="7" fill="#80ed99" stroke="#386641" stroke-width="2"/>
            <circle cx="-10" cy="-12" r="2.5" fill="#2b2d42"/>
            <circle cx="10" cy="-12" r="2.5" fill="#2b2d42"/>
            <ellipse cx="0" cy="3" rx="8" ry="6" fill="#ff8fab"/>
          </g>
        `).join("")}
        <text x="200" y="155" font-size="26" fill="#386641">♪ ♫</text>
      `;
    case 33: // 거미의 빨랫줄
      return `
        <g stroke="#94a3b8" stroke-width="1.8" fill="none">
          <circle cx="250" cy="180" r="35"/><circle cx="250" cy="180" r="70"/><circle cx="250" cy="180" r="105"/>
          ${[0,45,90,135,180,225,270,315].map(a=>`<line x1="250" y1="180" x2="${250+120*Math.cos(a*Math.PI/180)}" y2="${180+120*Math.sin(a*Math.PI/180)}"/>`).join("")}
        </g>
        ${[[210,145],[290,150],[185,215],[310,220],[250,250]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#e0f2fe" stroke="#60a5fa" stroke-width="1.5"/>`).join("")}
        <circle cx="250" cy="180" r="12" fill="#475569"/>
      `;
    case 34: // 잠자리 비행장
      return `
        <path d="M90,340 Q150,240 205,215 L235,205" stroke="#ffe1c6" stroke-width="26" stroke-linecap="round" fill="none"/>
        <g transform="translate(245,165) rotate(-12)">
          <ellipse cx="-25" cy="-14" rx="34" ry="9" fill="#bae6fd" opacity="0.8" stroke="#38bdf8"/>
          <ellipse cx="25" cy="-14" rx="34" ry="9" fill="#bae6fd" opacity="0.8" stroke="#38bdf8"/>
          <ellipse cx="-20" cy="4" rx="28" ry="8" fill="#bae6fd" opacity="0.8" stroke="#38bdf8"/>
          <ellipse cx="20" cy="4" rx="28" ry="8" fill="#bae6fd" opacity="0.8" stroke="#38bdf8"/>
          <rect x="-4" y="-20" width="8" height="58" rx="4" fill="#ef4444"/>
          <circle cx="0" cy="-24" r="8" fill="#ef4444"/>
        </g>
      `;
    case 35: // 달팽이의 운동화
      return `
        <g transform="translate(200,220)">
          <path d="M-40,12 Q0,18 45,8 Q55,0 45,-12 Q32,-16 24,-5 Z" fill="#f7e3af" stroke="#6b4e35" stroke-width="2"/>
          <circle cx="-10" cy="-15" r="26" fill="#d4a373" stroke="#6b4e35" stroke-width="2.2"/>
        </g>
        <g transform="translate(335,220)">
          <path d="M-28,15 L28,15 Q34,15 32,0 L10,-16 L-24,-16 Z" fill="#ff7aa2" stroke="#6b4e35" stroke-width="2"/>
          <rect x="-28" y="12" width="60" height="8" rx="4" fill="#fff"/>
        </g>
      `;
    case 36: // 병아리의 그림자
      return `
        <circle cx="110" cy="80" r="32" fill="#ffd166"/>
        <ellipse cx="290" cy="270" rx="35" ry="12" fill="#6b7280" opacity="0.35"/>
        <g transform="translate(230,220)">
          <ellipse cx="0" cy="10" rx="26" ry="22" fill="#ffe14d" stroke="#d4a017" stroke-width="2"/>
          <circle cx="14" cy="-16" r="16" fill="#ffe14d" stroke="#d4a017" stroke-width="2"/>
          <polygon points="28,-18 37,-14 28,-10" fill="#f77f00"/>
          <circle cx="18" cy="-18" r="2.2" fill="#2b2d42"/>
        </g>
      `;
    case 37: // 꿀벌의 도시락
      return `
        ${drawFlower(180, 240, "#ff8fab", 1.6)}
        ${drawFlower(320, 250, "#ffd166", 1.5)}
        <g transform="translate(245,145)">
          <ellipse cx="-10" cy="-18" rx="14" ry="10" fill="#e0f2fe" stroke="#93c5fd"/>
          <ellipse cx="10" cy="-18" rx="14" ry="10" fill="#e0f2fe" stroke="#93c5fd"/>
          <ellipse cx="0" cy="0" rx="22" ry="15" fill="#ffd166" stroke="#3a2a1d" stroke-width="2"/>
          <line x1="-6" y1="-14" x2="-6" y2="14" stroke="#3a2a1d" stroke-width="4"/>
          <line x1="6" y1="-14" x2="6" y2="14" stroke="#3a2a1d" stroke-width="4"/>
        </g>
      `;
    case 38: // 고양이 세수
      return `
        <g transform="translate(250,210)">
          <ellipse cx="0" cy="40" rx="45" ry="38" fill="#f4a261" stroke="#6b4e35" stroke-width="2"/>
          <polygon points="-28,-25 -36,-55 -10,-35" fill="#f4a261" stroke="#6b4e35" stroke-width="2"/>
          <polygon points="28,-25 36,-55 10,-35" fill="#f4a261" stroke="#6b4e35" stroke-width="2"/>
          <circle cx="0" cy="-12" r="34" fill="#f4a261" stroke="#6b4e35" stroke-width="2"/>
          <circle cx="-12" cy="-15" r="3" fill="#2b2d42"/>
          <circle cx="12" cy="-15" r="3" fill="#2b2d42"/>
          <ellipse cx="22" cy="-2" rx="11" ry="14" fill="#fff3e0" stroke="#6b4e35" stroke-width="2"/>
        </g>
      `;
    case 39: // 오리네 줄넘기
      return `
        <ellipse cx="260" cy="275" rx="185" ry="50" fill="#90e0ef" opacity="0.7"/>
        ${[[140,240,1.2],[230,248,0.85],[310,252,0.8]].map(([x,y,s])=>`
          <g transform="translate(${x},${y}) scale(${s})">
            <ellipse cx="0" cy="0" rx="24" ry="15" fill="#fffdf7" stroke="#6b4e35" stroke-width="2"/>
            <circle cx="16" cy="-16" r="11" fill="#fffdf7" stroke="#6b4e35" stroke-width="2"/>
            <polygon points="26,-18 35,-15 26,-12" fill="#f77f00"/>
          </g>
        `).join("")}
      `;
    case 40: // 지렁이 농부
      return `
        <path d="M50,230 L450,230 L450,368 L50,368 Z" fill="#8d5b34" opacity="0.75"/>
        ${drawFlower(140, 210, "#ff8fab", 1.2)}
        ${drawFlower(360, 210, "#ffd166", 1.2)}
        <path d="M170,290 Q205,265 240,290 Q275,315 310,285" stroke="#f4978e" stroke-width="18" stroke-linecap="round" fill="none"/>
        <circle cx="312" cy="283" r="2.5" fill="#2b2d42"/>
      `;
    case 41: // 봄의 초인종
      return `
        ${[130,200,270,340].map((x,k)=>`
          <g transform="translate(${x},${265-(k%2)*15})">
            <path d="M0,45 Q0,15 0,0" stroke="#52b788" stroke-width="4" fill="none"/>
            <ellipse cx="-10" cy="0" rx="12" ry="7" transform="rotate(-25 -10 0)" fill="#74c69d"/>
            <ellipse cx="10" cy="0" rx="12" ry="7" transform="rotate(25 10 0)" fill="#95d5b2"/>
          </g>
        `).join("")}
        <text x="175" y="135" font-size="28" fill="#52b788" font-weight="bold">딩동딩동!</text>
      `;
    case 42: // 봄비의 발자국
      return `
        ${[90,140,195,250,310,365,410].map((x,k)=>`<line x1="${x}" y1="${60+(k%3)*30}" x2="${x-8}" y2="${95+(k%3)*30}" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>`).join("")}
        ${[130,210,290,370].map((x)=>`
          <g transform="translate(${x},275)">
            <ellipse cx="-8" cy="0" rx="10" ry="6" fill="#74c69d"/>
            <ellipse cx="8" cy="-8" rx="10" ry="6" fill="#52b788"/>
          </g>
        `).join("")}
      `;
    case 43: // 여름 구름 아이스크림
      return `
        <g transform="translate(250,145)">
          <circle cx="0" cy="-35" r="44" fill="#fffdf7" stroke="#e5dcc8" stroke-width="2"/>
          <circle cx="-32" cy="-12" r="34" fill="#fffdf7" stroke="#e5dcc8" stroke-width="2"/>
          <circle cx="32" cy="-12" r="34" fill="#fffdf7" stroke="#e5dcc8" stroke-width="2"/>
          <polygon points="-38,14 38,14 0,95" fill="#f4a261" stroke="#b5651d" stroke-width="2"/>
        </g>
        ${drawBoy(140, 275, 0.85, "#90e0ef", false)}
      `;
    case 44: // 매미의 여름방학
      return `
        <path d="M160,368 L180,60 L240,60 L220,368 Z" fill="#8d5b34"/>
        <ellipse cx="260" cy="110" rx="140" ry="70" fill="#74c69d" opacity="0.6"/>
        <g transform="translate(200,190)">
          <ellipse cx="0" cy="0" rx="18" ry="30" fill="#6b705c" stroke="#3a3d32" stroke-width="2"/>
          <ellipse cx="-12" cy="5" rx="10" ry="24" fill="#dbeafe" opacity="0.75"/>
          <ellipse cx="12" cy="5" rx="10" ry="24" fill="#dbeafe" opacity="0.75"/>
        </g>
        <text x="270" y="160" font-size="24" fill="#386641" font-weight="bold">맴맴맴~</text>
      `;
    case 45: // 수박의 비밀
      return `
        <g transform="translate(250,220)">
          <path d="M-110,0 A110,110 0 0,0 110,0 Z" fill="#386641"/>
          <path d="M-98,0 A98,98 0 0,0 98,0 Z" fill="#ef476f"/>
          ${[[-45,25],[-15,45],[20,30],[45,20],[0,20]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="7" fill="#2b2d42"/>`).join("")}
        </g>
        ${drawBoy(130, 145, 0.8, "#ffd166", false)}
      `;
    case 46: // 가을 운동회
      return `
        ${[[110,120,"#f77f00"],[185,150,"#e63946"],[270,110,"#fcbf49"],[345,165,"#e63946"],[390,115,"#f77f00"]].map(([x,y,c])=>`
          <ellipse cx="${x}" cy="${y}" rx="18" ry="11" transform="rotate(25 ${x} ${y})" fill="${c}"/>
        `).join("")}
        ${drawBoy(250, 245, 1, "#f4a261", true, "#e63946")}
      `;
    case 47: // 밤송이 고슴도치
      return `
        <g transform="translate(250,235)">
          <circle cx="0" cy="0" r="54" fill="#8d5b34" stroke="#5a381e" stroke-width="2"/>
          ${Array.from({length:16}).map((_,k)=>`<line x1="0" y1="0" x2="${70*Math.cos(k*22.5*Math.PI/180)}" y2="${70*Math.sin(k*22.5*Math.PI/180)}" stroke="#5a381e" stroke-width="3"/>`).join("")}
          <ellipse cx="-18" cy="10" rx="14" ry="18" fill="#b5651d"/>
          <ellipse cx="18" cy="10" rx="14" ry="18" fill="#b5651d"/>
          <ellipse cx="0" cy="-6" rx="14" ry="18" fill="#9c4f13"/>
        </g>
      `;
    case 48: // 첫눈의 이름
      return `
        ${[[90,80],[160,120],[230,70],[310,130],[390,90],[130,190],[280,210],[370,185]].map(([x,y])=>`
          <g transform="translate(${x},${y})" stroke="#ffffff" stroke-width="3">
            <line x1="-10" y1="0" x2="10" y2="0"/><line x1="0" y1="-10" x2="0" y2="10"/>
            <line x1="-7" y1="-7" x2="7" y2="7"/><line x1="-7" y1="7" x2="7" y2="-7"/>
          </g>
        `).join("")}
        ${drawGirl(240, 255, 0.95, "#e63946")}
      `;
    case 49: // 눈사람의 목도리
      return `
        <g transform="translate(290,235)">
          <circle cx="0" cy="25" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="0" cy="-35" r="32" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="-10" cy="-42" r="3" fill="#2b2d42"/><circle cx="10" cy="-42" r="3" fill="#2b2d42"/>
          <polygon points="0,-35 24,-30 0,-26" fill="#f77f00"/>
          <rect x="-26" y="-12" width="52" height="14" rx="7" fill="#e63946"/>
          <rect x="8" y="-6" width="14" height="38" rx="5" fill="#e63946"/>
        </g>
        ${drawBoy(165, 245, 0.95, "#60a5fa", true, "#e63946")}
      `;
    case 50: // 겨울잠 자는 봄
      return `
        <path d="M50,275 L450,275" stroke="#a8dadc" stroke-width="6"/>
        <ellipse cx="250" cy="315" rx="40" ry="22" fill="#74c69d" opacity="0.5"/>
        <rect x="220" y="170" width="90" height="54" rx="8" fill="#fffdf7" stroke="#8d6e53" stroke-width="2.5"/>
        <line x1="265" y1="224" x2="265" y2="275" stroke="#8d6e53" stroke-width="5"/>
        <text x="234" y="203" font-size="18" fill="#5a4332" font-weight="bold">쉿! 봄</text>
      `;
    case 51: // 엄마의 장바구니
      return `
        <path d="M160,185 L340,185 L315,285 L185,285 Z" fill="#dda15e" stroke="#8d5b34" stroke-width="3"/>
        <path d="M190,185 Q250,110 310,185" stroke="#8d5b34" stroke-width="5" fill="none"/>
        <circle cx="215" cy="175" r="20" fill="#e63946"/>
        <ellipse cx="265" cy="170" rx="12" ry="24" transform="rotate(20 265 170)" fill="#f77f00"/>
        <rect x="275" y="165" width="32" height="22" rx="4" fill="#6f4e37"/>
      `;
    case 52: // 아빠의 구두
      return `
        <g transform="translate(185,245)">
          <path d="M-45,20 L50,20 Q65,20 60,0 Q35,-15 0,-12 L-45,-25 Z" fill="#4a3728"/>
        </g>
        <g transform="translate(325,252) scale(0.75)">
          <path d="M-35,20 L45,20 Q55,20 50,0 L15,-18 L-35,-18 Z" fill="#4ea8de" stroke="#1d3557" stroke-width="2"/>
          <rect x="-35" y="16" width="85" height="8" rx="4" fill="#fff"/>
        </g>
      `;
    case 53: // 할아버지 안경
      return `
        <g transform="translate(250,210)">
          <circle cx="0" cy="0" r="48" fill="#ffe3cb" stroke="#6b4e35" stroke-width="2.5"/>
          <circle cx="-18" cy="-42" r="16" fill="none" stroke="#4a4e69" stroke-width="4"/>
          <circle cx="18" cy="-42" r="16" fill="none" stroke="#4a4e69" stroke-width="4"/>
          <line x1="-2" y1="-42" x2="2" y2="-42" stroke="#4a4e69" stroke-width="4"/>
          <path d="M-16,-4 Q-10,-9 -4,-4 M4,-4 Q10,-9 16,-4" stroke="#5a4534" stroke-width="2.5" fill="none"/>
          <path d="M-12,15 Q0,26 12,15" stroke="#6b4e35" stroke-width="2.5" fill="none"/>
        </g>
      `;
    case 54: // 할머니 손맛
      return `
        <ellipse cx="250" cy="245" rx="130" ry="50" fill="#fffdf7" stroke="#cbd5e1" stroke-width="3"/>
        ${[190,250,310].map((x,k)=>`<path d="M${x-26},240 Q${x},205 ${x+26},240 Q${x},260 ${x-26},240 Z" fill="#fef3c7" stroke="#d4a373" stroke-width="2"/>`).join("")}
        ${drawGrandma(160, 145, 0.85)}
        ${drawBoy(330, 155, 0.8, "#ffd166", false)}
      `;
    case 55: // 동생의 첫걸음
      return `
        ${drawBoy(160, 225, 0.75, "#a7f3d0", false)}
        ${drawBoy(320, 205, 1.0, "#ffd166", false)}
        <path d="M195,255 Q245,235 280,240" stroke="#f77f00" stroke-width="3" stroke-dasharray="6,6" fill="none"/>
      `;
    case 56: // 가족사진
      return `
        <rect x="85" y="75" width="330" height="230" rx="16" fill="#fffdf7" stroke="#d4a373" stroke-width="8"/>
        ${drawGrandma(160, 185, 0.78)}
        ${drawBoy(250, 180, 0.85, "#90e0ef", false)}
        ${drawGirl(335, 185, 0.8, "#ff8fab")}
        <text x="205" y="120" font-size="22" fill="#e76f51" font-weight="bold">찰칵! ✌️</text>
      `;
    case 57: // 우산 속 세 식구
      return `
        ${[100,150,210,310,380].map(x=>`<line x1="${x}" y1="60" x2="${x-10}" y2="110" stroke="#60a5fa" stroke-width="3"/>`).join("")}
        <path d="M115,175 Q250,65 385,175 Z" fill="#ffd166" stroke="#d97706" stroke-width="3"/>
        <line x1="250" y1="175" x2="250" y2="285" stroke="#6b4e35" stroke-width="5"/>
        ${drawBoy(210, 240, 0.85, "#90e0ef", false)}
        ${drawGirl(290, 245, 0.78, "#ff8fab")}
      `;
    case 58: // 아빠의 코골이
      return `
        <rect x="65" y="190" width="370" height="80" rx="16" fill="#3b82f6"/>
        <rect x="85" y="140" width="80" height="55" rx="10" fill="#93c5fd"/>
        <circle cx="135" cy="278" r="22" fill="#1e3a8a"/><circle cx="250" cy="278" r="22" fill="#1e3a8a"/><circle cx="365" cy="278" r="22" fill="#1e3a8a"/>
        ${drawCloud(125, 105, 0.7)} ${drawCloud(165, 75, 0.85)}
        <text x="260" y="140" font-size="24" fill="#1e3a8a" font-weight="bold">칙칙폭폭~</text>
      `;
    case 59: // 할머니의 털실
      return `
        <circle cx="170" cy="230" r="52" fill="#e63946" stroke="#9e1b24" stroke-width="2.5"/>
        <path d="M135,205 Q170,235 205,205 M130,235 Q170,260 210,235" stroke="#ff758f" stroke-width="3" fill="none"/>
        <path d="M220,245 Q280,265 340,210" stroke="#e63946" stroke-width="6" fill="none"/>
        <rect x="305" y="150" width="40" height="90" rx="10" fill="#e63946"/>
      `;
    case 60: // 우리 집 저녁달
      return `
        <circle cx="360" cy="95" r="38" fill="#ffe066"/>
        <ellipse cx="250" cy="255" rx="120" ry="42" fill="#fffdf7" stroke="#cbd5e1" stroke-width="3"/>
        ${[0,1,2,3,4,5].map(k=>`<ellipse cx="${250+34*Math.cos(k*Math.PI/3)}" cy="${252+18*Math.sin(k*Math.PI/3)}" rx="16" ry="10" fill="#f77f00" stroke="#d97706"/>`).join("")}
      `;
    case 61: // 730번 버스
      return `
        <rect x="85" y="135" width="330" height="145" rx="22" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
        <rect x="115" y="160" width="270" height="55" rx="10" fill="#e0f2fe"/>
        <rect x="195" y="225" width="110" height="28" rx="6" fill="#fffdf7"/>
        <text x="218" y="246" font-size="20" fill="#1d4ed8" font-weight="bold">730번</text>
        <circle cx="155" cy="282" r="24" fill="#334155"/><circle cx="345" cy="282" r="24" fill="#334155"/>
      `;
    case 62: // 시장의 꽈배기
      return `
        <path d="M125,220 Q165,165 205,220 Q245,275 285,220 Q325,165 365,220" stroke="#f4a261" stroke-width="26" stroke-linecap="round" fill="none"/>
        <path d="M125,220 Q165,275 205,220 Q245,165 285,220 Q325,275 365,220" stroke="#e9c46a" stroke-width="18" stroke-linecap="round" fill="none"/>
      `;
    case 63: // 옥수수 이빨
      return `
        <g transform="translate(250,195) rotate(-15)">
          <ellipse cx="0" cy="0" rx="45" ry="90" fill="#ffd166" stroke="#d97706" stroke-width="2.5"/>
          ${[-20,0,20].map(x=>[-45,-15,15,45].map(y=>`<rect x="${x-7}" y="${y-7}" width="14" height="14" rx="4" fill="#fff3b0" stroke="#eab308"/>`).join("")).join("")}
        </g>
      `;
    case 64: // 택배 상자 자동차
      return `
        <rect x="135" y="175" width="230" height="105" rx="8" fill="#dda15e" stroke="#8d5b34" stroke-width="3"/>
        <circle cx="185" cy="280" r="26" fill="#334155"/><circle cx="315" cy="280" r="26" fill="#334155"/>
        ${drawBoy(250, 150, 0.85, "#90e0ef", false)}
      `;
    case 65: // 놀이터 그네
      return `
        <line x1="120" y1="65" x2="380" y2="65" stroke="#6b4e35" stroke-width="8"/>
        <line x1="205" y1="65" x2="180" y2="235" stroke="#94a3b8" stroke-width="3"/>
        <line x1="295" y1="65" x2="270" y2="235" stroke="#94a3b8" stroke-width="3"/>
        <rect x="165" y="232" width="120" height="14" rx="6" fill="#f77f00"/>
        ${drawBoy(225, 185, 0.9, "#ffd166", false)}
        ${drawCloud(360, 115, 0.9)}
      `;
    case 66: // 신호등 삼 형제
      return `
        <rect x="200" y="75" width="100" height="225" rx="22" fill="#334155" stroke="#1e293b" stroke-width="4"/>
        <circle cx="250" cy="125" r="26" fill="#ef4444"/>
        <circle cx="250" cy="188" r="26" fill="#facc15"/>
        <circle cx="250" cy="251" r="26" fill="#22c55e"/>
        <rect x="242" y="300" width="16" height="68" fill="#475569"/>
      `;
    case 67: // 분리수거 삼총사
      return `
        ${[["#60a5fa","종이",120],["#4ade80","병",220],["#fbbf24","플라스틱",320]].map(([c,t,x])=>`
          <rect x="${x}" y="160" width="75" height="115" rx="10" fill="${c}" stroke="#334155" stroke-width="2.5"/>
          <text x="${x+37}" y="225" text-anchor="middle" font-size="16" fill="#1e293b" font-weight="bold">${t}</text>
        `).join("")}
      `;
    case 68: // 아파트 청소 아줌마
      return `
        <line x1="280" y1="95" x2="215" y2="255" stroke="#8d5b34" stroke-width="8" stroke-linecap="round"/>
        <polygon points="185,250 245,250 260,305 170,305" fill="#f4a261" stroke="#b5651d" stroke-width="2"/>
        ${drawGirl(145, 220, 0.85, "#a7f3d0")}
      `;
    case 69: // 신천의 백로
      return `
        <ellipse cx="250" cy="295" rx="190" ry="42" fill="#93c5fd" opacity="0.65"/>
        <g transform="translate(265,205)">
          <line x1="0" y1="20" x2="0" y2="85" stroke="#475569" stroke-width="4"/>
          <ellipse cx="0" cy="0" rx="34" ry="20" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <path d="M22,-8 Q40,-45 25,-65" stroke="#ffffff" stroke-width="12" stroke-linecap="round" fill="none"/>
          <polygon points="28,-68 54,-64 28,-58" fill="#f59e0b"/>
        </g>
      `;
    case 70: // 동네 고양이의 집
      return `
        <ellipse cx="250" cy="285" rx="170" ry="38" fill="#a7c957" opacity="0.5"/>
        <g transform="translate(250,235)">
          <ellipse cx="0" cy="22" rx="40" ry="24" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
          <circle cx="-22" cy="-8" r="24" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
          <polygon points="-40,-20 -44,-46 -22,-28" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
          <polygon points="-4,-28 2,-46 -18,-20" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
          <circle cx="-30" cy="-10" r="2.5" fill="#1e293b"/><circle cx="-14" cy="-10" r="2.5" fill="#1e293b"/>
        </g>
      `;
    case 71: // 책가방의 배
      return `
        <rect x="165" y="125" width="170" height="165" rx="28" fill="#3b82f6" stroke="#1e40af" stroke-width="3"/>
        <rect x="195" y="185" width="110" height="75" rx="14" fill="#93c5fd" stroke="#1e40af" stroke-width="2"/>
        <path d="M215,125 Q250,85 285,125" stroke="#1e40af" stroke-width="8" fill="none"/>
      `;
    case 72: // 연필의 키
      return `
        <g transform="translate(185,180)">
          <rect x="-14" y="-85" width="28" height="165" fill="#ffd166" stroke="#b5651d" stroke-width="2"/>
          <polygon points="-14,80 14,80 0,110" fill="#ffe5c4" stroke="#b5651d" stroke-width="2"/>
        </g>
        <g transform="translate(305,220)">
          <rect x="-14" y="-35" width="28" height="80" fill="#ff8fab" stroke="#be185d" stroke-width="2"/>
          <polygon points="-14,45 14,45 0,72" fill="#ffe5c4" stroke="#be185d" stroke-width="2"/>
        </g>
      `;
    case 73: // 종이비행기
      return `
        <path d="M80,260 Q180,220 260,175" stroke="#93c5fd" stroke-width="3" stroke-dasharray="7,7" fill="none"/>
        <g transform="translate(310,155) rotate(-18)">
          <polygon points="-65,20 75,-10 -35,-30" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
          <polygon points="-35,-30 75,-10 -15,35" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
        </g>
      `;
    case 74: // 칠판의 눈
      return `
        <rect x="65" y="85" width="370" height="205" rx="12" fill="#2d6a4f" stroke="#8d5b34" stroke-width="10"/>
        ${[130,190,250,310,360].map((x,k)=>`<circle cx="${x}" cy="${180+(k%2)*35}" r="5" fill="#ffffff" opacity="0.8"/>`).join("")}
        <text x="155" y="165" font-size="34" fill="#ffffff" opacity="0.9">가 나 다 1 2 3</text>
      `;
    case 75: // 틀린 답의 손
      return `
        <rect x="130" y="110" width="240" height="175" rx="12" fill="#fffdf7" stroke="#cbd5e1" stroke-width="2.5"/>
        <text x="185" y="185" font-size="36" fill="#475569">2 + 3 = 5</text>
        <circle cx="315" cy="175" r="24" fill="none" stroke="#ef4444" stroke-width="4"/>
      `;
    case 76: // 급식실의 냄새
      return `
        <rect x="115" y="135" width="270" height="160" rx="16" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
        <ellipse cx="205" cy="225" rx="58" ry="38" fill="#fffdf7"/>
        <ellipse cx="220" cy="230" rx="34" ry="22" fill="#f59e0b"/>
        <text x="200" y="115" font-size="22" fill="#d97706" font-weight="bold">솔솔~ 카레!</text>
      `;
    case 77: // 친구의 우산
      return `
        <path d="M115,175 Q250,65 385,175 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
        <line x1="250" y1="175" x2="250" y2="285" stroke="#475569" stroke-width="5"/>
        ${drawBoy(215, 240, 0.85, "#ffd166", false)}
        ${drawBoy(285, 240, 0.85, "#a7f3d0", false)}
      `;
    case 78: // 운동장의 흙
      return `
        <circle cx="250" cy="230" r="46" fill="#ffffff" stroke="#334155" stroke-width="3"/>
        <polygon points="250,205 268,220 260,242 240,242 232,220" fill="#334155"/>
        ${drawBoy(140, 210, 0.9, "#fbbf24", false)}
      `;
    case 79: // 색종이 무지개
      return `
        ${["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"].map((c,k)=>`
          <rect x="${90+k*46}" y="145" width="40" height="90" rx="6" fill="${c}" stroke="#fff" stroke-width="2"/>
        `).join("")}
      `;
    case 80: // 빈 책상
      return `
        <rect x="130" y="160" width="240" height="24" rx="6" fill="#dda15e" stroke="#8d5b34" stroke-width="2.5"/>
        <line x1="160" y1="184" x2="160" y2="295" stroke="#64748b" stroke-width="8"/>
        <line x1="340" y1="184" x2="340" y2="295" stroke="#64748b" stroke-width="8"/>
        <rect x="215" y="135" width="70" height="25" rx="4" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
      `;
    case 81: // 인공지능 친구
      return `
        <g transform="translate(175,205)">
          <rect x="-35" y="-35" width="70" height="70" rx="16" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>
          <circle cx="-12" cy="-8" r="5" fill="#1e3a8a"/><circle cx="12" cy="-8" r="5" fill="#1e3a8a"/>
        </g>
        ${drawGirl(315, 215, 0.9, "#f9a8d4")}
      `;
    case 82: // 로봇의 그림
      return `
        <rect x="150" y="95" width="200" height="180" rx="10" fill="#fffdf7" stroke="#b08968" stroke-width="5"/>
        <circle cx="290" cy="145" r="24" fill="#a855f7"/>
        ${drawFlower(215, 225, "#ef4444", 1.3)}
      `;
    case 83: // 스마트폰의 휴가
      return `
        <rect x="195" y="115" width="110" height="175" rx="18" fill="#334155" stroke="#0f172a" stroke-width="3"/>
        <rect x="207" y="133" width="86" height="136" rx="8" fill="#e0f2fe"/>
        <text x="250" y="205" text-anchor="middle" font-size="22" fill="#1d4ed8" font-weight="bold">쿨쿨 Zzz</text>
      `;
    case 84: // 우주선을 접는 날
      return `
        <g transform="translate(250,180) rotate(-35)">
          <polygon points="0,-75 35,20 -35,20" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>
          <polygon points="-35,20 -55,45 -20,30" fill="#ef4444"/>
          <polygon points="35,20 55,45 20,30" fill="#ef4444"/>
          <circle cx="0" cy="-15" r="14" fill="#60a5fa"/>
        </g>
        ${drawStar(120, 95, 14)} ${drawStar(380, 115, 12)}
      `;
    case 85: // 드론과 참새
      return `
        <g transform="translate(175,145)">
          <line x1="-45" y1="0" x2="45" y2="0" stroke="#475569" stroke-width="5"/>
          <ellipse cx="-45" cy="-8" rx="22" ry="5" fill="#94a3b8"/>
          <ellipse cx="45" cy="-8" rx="22" ry="5" fill="#94a3b8"/>
          <rect x="-20" y="-12" width="40" height="24" rx="8" fill="#60a5fa"/>
        </g>
        ${drawBird(335, 165, "#b08968", 1.3, true)}
      `;
    case 86: // 미래 자동차
      return `
        <circle cx="380" cy="80" r="32" fill="#ffd166"/>
        <path d="M125,245 Q150,175 250,175 Q350,175 375,245 Z" fill="#4ade80" stroke="#15803d" stroke-width="3"/>
        <circle cx="180" cy="252" r="24" fill="#334155"/><circle cx="320" cy="252" r="24" fill="#334155"/>
        <circle cx="100" cy="215" r="14" fill="#bae6fd" opacity="0.7"/><circle cx="72" cy="190" r="10" fill="#bae6fd" opacity="0.7"/>
      `;
    case 87: // 로봇 청소기
      return `
        <ellipse cx="250" cy="245" rx="75" ry="28" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
        <circle cx="250" cy="240" r="16" fill="#60a5fa"/>
        <path d="M325,245 L365,245 L365,265 L345,270 Z" fill="#fbbf24" stroke="#b45309"/>
      `;
    case 88: // 컴퓨터 속 지구
      return `
        <circle cx="250" cy="180" r="85" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
        <path d="M210,130 Q245,145 235,195 Q205,210 190,170 Z" fill="#4ade80"/>
        <path d="M275,145 Q315,165 300,215 Q265,205 275,145 Z" fill="#4ade80"/>
      `;
    case 89: // 달나라 학교
      return `
        <circle cx="250" cy="310" r="150" fill="#fef08a" stroke="#eab308" stroke-width="3"/>
        <circle cx="370" cy="85" r="28" fill="#60a5fa"/>
        ${drawBoy(250, 145, 0.9, "#fbbf24", false)}
      `;
    case 90: // 로봇의 생일
      return `
        <g transform="translate(250,210)">
          <rect x="-45" y="-25" width="90" height="80" rx="16" fill="#a8dadc" stroke="#457b9d" stroke-width="3"/>
          <polygon points="-24,-25 24,-25 0,-75" fill="#ff8fab" stroke="#be185d" stroke-width="2"/>
          <circle cx="-15" cy="5" r="5" fill="#1d3557"/><circle cx="15" cy="5" r="5" fill="#1d3557"/>
        </g>
      `;
    case 91: // 지구의 물병
      return `
        <rect x="205" y="120" width="90" height="165" rx="22" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/>
        <rect x="205" y="185" width="90" height="100" rx="18" fill="#60a5fa" opacity="0.7"/>
        <rect x="230" y="95" width="40" height="25" rx="4" fill="#0284c7"/>
      `;
    case 92: // 북극곰의 편지
      return `
        <g transform="translate(250,210)">
          <circle cx="0" cy="25" r="55" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
          <circle cx="0" cy="-32" r="38" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
          <circle cx="-28" cy="-60" r="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="28" cy="-60" r="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="-12" cy="-35" r="3.5" fill="#1e293b"/><circle cx="12" cy="-35" r="3.5" fill="#1e293b"/>
          <ellipse cx="0" cy="-22" rx="8" ry="6" fill="#334155"/>
        </g>
      `;
    case 93: // 작은 나무 한 그루
      return `
        <line x1="250" y1="285" x2="250" y2="175" stroke="#8d5b34" stroke-width="14" stroke-linecap="round"/>
        <circle cx="250" cy="145" r="55" fill="#74c69d"/>
        <circle cx="215" cy="165" r="38" fill="#52b788"/>
        <circle cx="285" cy="165" r="38" fill="#95d5b2"/>
      `;
    case 94: // 바다 거북이의 식탁
      return `
        <g transform="translate(250,195)">
          <ellipse cx="0" cy="0" rx="58" ry="38" fill="#52b788" stroke="#1b4332" stroke-width="2.5"/>
          <circle cx="62" cy="-6" r="18" fill="#74c69d" stroke="#1b4332" stroke-width="2"/>
          <ellipse cx="-25" cy="40" rx="22" ry="10" fill="#74c69d" stroke="#1b4332" stroke-width="2"/>
          <ellipse cx="25" cy="40" rx="22" ry="10" fill="#74c69d" stroke="#1b4332" stroke-width="2"/>
        </g>
      `;
    case 95: // 마음을 재는 자
      return `
        <rect x="95" y="175" width="310" height="52" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
        ${[0,1,2,3,4,5,6,7,8,9,10].map(k=>`<line x1="${115+k*27}" y1="175" x2="${115+k*27}" y2="${k%2===0?202:192}" stroke="#854d0e" stroke-width="2.5"/>`).join("")}
        <text x="250" y="135" text-anchor="middle" font-size="26" fill="#e11d48">♥ ♥ ♥</text>
      `;
    case 96: // 우리 반 다른 꽃
      return `
        ${drawFlower(120, 230, "#ff8fab", 1.3)}
        ${drawFlower(205, 200, "#ffd166", 1.4)}
        ${drawFlower(295, 235, "#a78bfa", 1.2)}
        ${drawFlower(375, 205, "#60a5fa", 1.35)}
      `;
    case 97: // 평화의 종이배
      return `
        <ellipse cx="250" cy="265" rx="180" ry="40" fill="#93c5fd" opacity="0.65"/>
        <g transform="translate(250,210)">
          <polygon points="-75,0 75,0 45,35 -45,35" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>
          <polygon points="-40,0 0,-55 40,0" fill="#f1f5f9" stroke="#475569" stroke-width="2.5"/>
        </g>
      `;
    case 98: // 내일의 운동장
      return `
        ${drawBoy(160, 225, 0.9, "#fbbf24", false)}
        ${drawGirl(255, 225, 0.9, "#ff8fab")}
        ${drawBoy(350, 225, 0.9, "#60a5fa", false)}
        ${drawCloud(130, 80, 0.85)} ${drawCloud(320, 75, 0.9)}
      `;
    case 99: // 꿈을 넣는 저금통
      return `
        <g transform="translate(250,225)">
          <ellipse cx="0" cy="0" rx="75" ry="55" fill="#ffafcc" stroke="#be185d" stroke-width="2.5"/>
          <ellipse cx="68" cy="4" rx="18" ry="14" fill="#ffc8dd" stroke="#be185d" stroke-width="2"/>
          <rect x="-18" y="-52" width="36" height="8" rx="4" fill="#9d174d"/>
          <circle cx="35" cy="-12" r="4" fill="#1e293b"/>
        </g>
        ${drawStar(250, 115, 18)}
      `;
    case 100: // 내 주머니 속에 작은 별 하나
      return `
        ${drawStar(135, 85, 12)} ${drawStar(365, 75, 14)} ${drawStar(405, 145, 10)}
        ${drawBoy(250, 225, 1.25, "#ffd166", false)}
        ${drawStar(250, 255, 18, "#fff066")}
      `;
    default:
      return `
        ${drawStar(250, 150, 28, accent)}
        ${drawFlower(160, 255, "#ff8fab", 1.1)}
        ${drawFlower(340, 255, "#ffd166", 1.1)}
      `;
  }
}
