// Hand-drawn SVG illustrations for "Size this week" (weeks 20–40).
// Watercolor look: one shared filter warps the edges slightly and adds paper grain.
(function () {
  const INK = "#4A3B40";
  const o = `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
  const hi = (x, y, rx, ry, rot = 0, a = 0.35) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#fff" opacity="${a}"/>`;
  const shadow = (w = 70, y = 172) => `<ellipse cx="100" cy="${y}" rx="${w}" ry="9" fill="#3D3236" opacity=".09"/>`;
  const lg = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const rg = (id, a, b, cx = 0.38, cy = 0.32) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="0.75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;

  // A generic retro handheld game console (deliberately not any brand's design).
  function handheld(x, y, s, rot, body, id) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <defs>${lg(id, body, shade(body, -18))}</defs>
      <path d="M-32 -52 H32 Q36 -52 36 -48 V38 Q36 52 20 54 H-32 Q-36 54 -36 50 V-48 Q-36 -52 -32 -52 Z" fill="url(#${id})" ${o}/>
      <rect x="-26" y="-42" width="52" height="40" rx="5" fill="#6A6577" ${o}/>
      <rect x="-18" y="-35" width="36" height="27" rx="2" fill="#CFDDE0"/>
      <path d="M-14 -16 l8 -8 l6 5 l8 -9 l8 12" fill="none" stroke="#9AB3B9" stroke-width="2"/>
      <path d="M-24 16 h16 M-16 8 v16" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="14" cy="20" r="5" fill="#B07282" ${o}/><circle cx="25" cy="12" r="5" fill="#B07282" ${o}/>
      <path d="M8 40 l6 -6 M14 42 l6 -6 M20 44 l6 -6" stroke="${INK}" stroke-width="1.6" opacity=".6"/>
      ${hi(-22, -10, 4, 22, 0, 0.25)}
    </g>`;
  }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    return "#" + [c(n >> 16), c((n >> 8) & 255), c(n & 255)].map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  function laptop(x, y, s, id) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <defs>${lg(id + "s", "#3B4150", "#22252E")}${lg(id + "b", "#E4E6EA", "#B9BDC5")}</defs>
      <path d="M-58 -62 H58 Q63 -62 63 -57 V18 H-63 V-57 Q-63 -62 -58 -62 Z" fill="#C9CCD2" ${o}/>
      <rect x="-56" y="-55" width="112" height="66" rx="2" fill="url(#${id}s)"/>
      <path d="M-50 -2 C-30 -20 -10 -6 8 -20 C24 -32 40 -18 50 -26 V8 H-50 Z" fill="#7E95C9" opacity=".55"/>
      <path d="M-50 4 C-26 -8 -4 4 18 -8 C32 -14 42 -6 50 -10 V8 H-50 Z" fill="#B07282" opacity=".45"/>
      <path d="M-74 18 H74 L80 30 Q80 34 76 34 H-76 Q-80 34 -80 30 Z" fill="url(#${id}b)" ${o}/>
      <path d="M-14 22 h28" stroke="${INK}" stroke-width="1.6" opacity=".5"/>
      ${hi(-38, -40, 6, 14, 30, 0.18)}
    </g>`;
  }

  const art = {
    20: `<defs>${lg("r20", "#6A6266", "#3E383B", 1, 0)}</defs>${shadow(40)}
      <g transform="rotate(-18 100 100)">
        <rect x="72" y="22" width="56" height="150" rx="20" fill="url(#r20)" ${o}/>
        <circle cx="86" cy="42" r="6" fill="#C2554F" ${o}/>
        <circle cx="100" cy="76" r="15" fill="#8C8487" ${o}/><circle cx="100" cy="76" r="5.5" fill="#CFC8C4"/>
        ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${81 + c * 14}" y="${101 + r * 14}" width="10" height="8" rx="3" fill="${r === 3 ? ["#7FA37A", "#E3C26A", "#7E95C9"][c] : "#D8D2CE"}"/>`).join("")).join("")}
        <rect x="84" y="158" width="32" height="5" rx="2.5" fill="#CFC8C4" opacity=".7"/>
        ${hi(80, 70, 3, 36, 0, 0.18)}
      </g>`,
    21: `${shadow(62)}${handheld(78, 98, 0.95, -9, "#C9D3B8", "g21a")}${handheld(124, 104, 0.95, 7, "#E6CDD3", "g21b")}`,
    22: `<defs>${rg("f22", "#B5734A", "#7A4428")}</defs>${shadow(58)}
      <g transform="rotate(-24 100 100)">
        <ellipse cx="100" cy="100" rx="68" ry="38" fill="url(#f22)" ${o}/>
        <path d="M40 100 Q100 78 160 100" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".5"/>
        <path d="M74 90 H126" stroke="#F7F1E8" stroke-width="4" stroke-linecap="round"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${80 + i * 8} 84 V96" stroke="#F7F1E8" stroke-width="3.2" stroke-linecap="round"/>`).join("")}
        ${hi(78, 80, 16, 5, -8, 0.3)}
      </g>`,
    23: `<defs>${lg("u23", "#A9B7C9", "#6F84A0")}</defs>${shadow(70, 158)}
      <path d="M28 138 Q26 152 40 154 H166 Q182 154 180 138 Z" fill="#F7F3EC" ${o}/>
      <path d="M30 146 H178" stroke="#C99F6E" stroke-width="5"/>
      <path d="M32 138 C30 112 40 100 62 96 L88 66 Q96 58 106 62 L120 70 C132 96 150 104 168 112 Q184 118 180 138 Z" fill="url(#u23)" ${o}/>
      <path d="M106 62 Q114 80 130 92" fill="none" ${o}/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${92 + i * 9} ${72 + i * 6} l12 -6" stroke="#F7F3EC" stroke-width="3" stroke-linecap="round"/>`).join("")}
      <path d="M58 122 C80 108 120 112 150 126" fill="none" stroke="#F7F3EC" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M36 128 Q34 108 52 102" fill="none" stroke="#3D3236" stroke-width="1.5" opacity=".35"/>
      ${hi(70, 104, 14, 5, -20, 0.3)}`,
    24: `<defs>${lg("s24", "#BFD3E6", "#F1D6DC")}</defs>${shadow(52)}
      <g transform="rotate(-8 100 100)">
        <rect x="52" y="22" width="96" height="140" rx="12" fill="#2F2C2E" ${o}/>
        <rect x="59" y="30" width="82" height="124" rx="5" fill="url(#s24)"/>
        <path d="M59 118 C76 108 92 124 110 114 C124 106 134 112 141 108 V154 H59 Z" fill="#7E95C9" opacity=".6"/>
        <path d="M59 132 C78 124 96 138 114 128 C128 121 136 126 141 124 V154 H59 Z" fill="#5C7AAE" opacity=".6"/>
        <rect x="98" y="72" width="8" height="34" fill="#F7F3EC"/><path d="M98 80 h8 M98 90 h8" stroke="#C2554F" stroke-width="5"/>
        <path d="M95 72 h14 l-3 -8 h-8 z" fill="${INK}"/><circle cx="102" cy="61" r="6" fill="#F3D98B" opacity=".8"/>
        <circle cx="100" cy="26" r="1.6" fill="#6A6577"/>
        ${hi(72, 60, 5, 26, 0, 0.22)}
      </g>`,
    25: `<defs>${rg("b25", "#D9A062", "#9A5E2E")}</defs>${shadow(66)}
      <path d="M36 124 C30 88 62 62 100 62 C140 62 172 86 166 124 C162 146 138 154 100 154 C62 154 40 146 36 124 Z" fill="url(#b25)" ${o}/>
      <path d="M62 100 C82 78 122 76 142 96" fill="none" stroke="#F1D5A8" stroke-width="7" stroke-linecap="round"/>
      <path d="M64 104 C84 84 120 82 140 100" fill="none" stroke="#7A4428" stroke-width="2" opacity=".5"/>
      <path d="M58 124 C76 116 92 118 104 126 M108 128 C122 118 138 116 150 122" fill="none" stroke="#7A4428" stroke-width="2" opacity=".45"/>
      ${[[70, 84], [96, 72], [128, 78], [150, 106], [52, 110], [112, 140], [80, 138]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#FBF6EF" opacity=".85"/>`).join("")}
      ${hi(78, 82, 18, 6, -18, 0.25)}`,
    26: `<defs>${lg("k26", "#D6B58A", "#B48C5E")}</defs>${shadow(52)}
      <path d="M58 52 L64 40 H136 L142 52 L150 164 Q150 170 144 170 H56 Q50 170 50 164 Z" fill="url(#k26)" ${o}/>
      <path d="M58 52 H142" ${o}/><path d="M64 40 l6 12 M76 40 l4 12 M124 40 l-4 12 M136 40 l-6 12" stroke="${INK}" stroke-width="1.4" opacity=".45"/>
      <ellipse cx="100" cy="108" rx="34" ry="30" fill="#FBF6EF" ${o}/>
      <path d="M82 104 h36" stroke="#B48C5E" stroke-width="8" stroke-linecap="round"/>
      <circle cx="80" cy="99" r="6" fill="#B48C5E"/><circle cx="80" cy="109" r="6" fill="#B48C5E"/><circle cx="120" cy="99" r="6" fill="#B48C5E"/><circle cx="120" cy="109" r="6" fill="#B48C5E"/>
      <path d="M86 126 h28" stroke="#B07282" stroke-width="3" stroke-linecap="round"/>
      <g transform="rotate(25 160 166)"><path d="M150 166 h20" stroke="#D9B98C" stroke-width="7" stroke-linecap="round"/><circle cx="148" cy="162" r="4.5" fill="#D9B98C"/><circle cx="148" cy="170" r="4.5" fill="#D9B98C"/><circle cx="172" cy="162" r="4.5" fill="#D9B98C"/><circle cx="172" cy="170" r="4.5" fill="#D9B98C"/></g>
      ${hi(66, 90, 4, 28, 0, 0.25)}`,
    27: `<defs>${lg("w27", "#CFE3EC", "#93B9CC")}${lg("v27", "#9FC5D8", "#6F9DB6")}</defs>${shadow(40)}
      <rect x="76" y="20" width="48" height="22" rx="5" fill="#5E6670" ${o}/>
      <path d="M86 20 C86 4 114 4 114 20" fill="none" stroke="#5E6670" stroke-width="5"/>
      <path d="M70 48 Q70 42 76 42 H124 Q130 42 130 48 V160 Q130 170 120 170 H80 Q70 170 70 160 Z" fill="url(#w27)" opacity=".9" ${o}/>
      <path d="M71 80 H129 V160 Q129 169 120 169 H80 Q71 169 71 160 Z" fill="url(#v27)" opacity=".6"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M118 ${96 + i * 14} h8" stroke="${INK}" stroke-width="1.4" opacity=".45"/>`).join("")}
      <circle cx="88" cy="104" r="11" fill="#E3C26A" ${o}/><path d="M88 89 v-4 M88 119 v4 M73 104 h-4 M103 104 h4" stroke="#E3C26A" stroke-width="2.5"/>
      <rect x="84" y="128" width="30" height="16" rx="8" fill="#FBF6EF" ${o}/><path d="M88 138 q4 -6 8 0 t8 0 t8 0" fill="none" stroke="#5C7AAE" stroke-width="2"/>
      <path d="M106 150 c-6 -6 -12 2 0 10 c12 -8 6 -16 0 -10 z" fill="#B07282" ${o}/>
      ${hi(78, 100, 3.5, 40, 0, 0.35)}`,
    28: `${shadow(76, 160)}${laptop(100, 116, 0.92, "l28")}`,
    29: `<defs>${lg("p29", "#FFFFFF", "#DED6CF", 1, 0)}</defs>${shadow(30)}
      <path d="M100 18 C112 18 116 30 114 44 C112 58 104 62 106 72 C110 92 132 110 130 140 C128 160 118 170 100 170 C82 170 72 160 70 140 C68 110 90 92 94 72 C96 62 88 58 86 44 C84 30 88 18 100 18 Z" fill="url(#p29)" ${o}/>
      <path d="M94 56 Q100 59 106 56 M93 64 Q100 67 107 64" fill="none" stroke="#C2554F" stroke-width="4.5" stroke-linecap="round"/>
      ${hi(88, 120, 4, 26, 0, 0.5)}`,
    30: `<defs>${lg("t30", "#C9955C", "#9A6A38")}</defs>${shadow(76, 166)}
      ${[0, 1].map((i) => `<g transform="translate(${i * 54 - 26} ${i * 6 - 4})">
        <path d="M62 60 H108 L110 120 C130 124 150 128 154 144 V152 H56 Z" fill="url(#t30)" ${o}/>
        <path d="M56 152 H154 V162 Q154 166 150 166 H58 Q54 166 54 162 Z" fill="#4A3B40" ${o}/>
        <path d="M62 60 Q86 52 108 60" fill="none" ${o}/>
        ${[0, 1, 2, 3].map((k) => `<path d="M${88} ${72 + k * 12} l16 -4" stroke="#F1D5A8" stroke-width="2.5" stroke-linecap="round"/>`).join("")}
        <path d="M110 120 Q114 108 112 96" fill="none" stroke="${INK}" stroke-width="1.5" opacity=".5"/>
        ${hi(72, 96, 3.5, 22, 0, 0.22)}</g>`).join("")}`,
    31: `<defs>${lg("n31", "#4E6C92", "#2B4566")}</defs>${shadow(70)}
      <g transform="rotate(-14 100 100)">
        <rect x="36" y="74" width="128" height="52" rx="26" fill="url(#n31)" ${o}/>
        ${[0, 1, 2, 3, 4].map((i) => `<path d="M${62 + i * 19} 76 V124" stroke="#6E8BB0" stroke-width="3" opacity=".6"/>`).join("")}
        <circle cx="30" cy="100" r="9" fill="none" stroke="#F1E8D8" stroke-width="5"/><circle cx="170" cy="100" r="9" fill="none" stroke="#F1E8D8" stroke-width="5"/>
        <path d="M24 100 C8 100 6 124 22 132 C34 138 40 150 30 160" fill="none" stroke="#F1E8D8" stroke-width="5" stroke-linecap="round"/>
        <path d="M24 100 C8 100 6 124 22 132 C34 138 40 150 30 160" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="3 4" opacity=".5"/>
        ${hi(80, 86, 34, 5, 0, 0.25)}
      </g>`,
    32: `<defs>${rg("c32", "#E6C79F", "#C69A66")}</defs>${shadow(46)}
      <path d="M70 170 C66 140 74 120 100 118 C126 120 134 140 130 170 Z" fill="url(#c32)" ${o}/>
      <path d="M90 170 C88 150 92 134 100 132 C108 134 112 150 110 170 Z" fill="#F6ECDD"/>
      <path d="M56 40 L74 86 L92 74 Z" fill="url(#c32)" ${o}/><path d="M62 52 L76 80 L86 72 Z" fill="#E8B6B6" opacity=".8"/>
      <path d="M144 40 L126 86 L108 74 Z" fill="url(#c32)" ${o}/><path d="M138 52 L124 80 L114 72 Z" fill="#E8B6B6" opacity=".8"/>
      <ellipse cx="100" cy="100" rx="38" ry="34" fill="url(#c32)" ${o}/>
      <path d="M86 112 Q100 104 114 112 Q116 128 100 132 Q84 128 86 112 Z" fill="#F6ECDD"/>
      <circle cx="85" cy="96" r="8.5" fill="#2E2628"/><circle cx="115" cy="96" r="8.5" fill="#2E2628"/>
      <circle cx="88" cy="93" r="2.6" fill="#fff"/><circle cx="118" cy="93" r="2.6" fill="#fff"/>
      <ellipse cx="100" cy="114" rx="5" ry="3.6" fill="#2E2628"/>
      <path d="M100 118 v4 M94 124 Q100 128 106 124" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M74 84 q6 -6 14 -4 M126 84 q-6 -6 -14 -4" fill="none" stroke="#9A6A38" stroke-width="2" opacity=".6"/>`,
    33: `<defs>${rg("i33", "#5A5456", "#2A2627")}</defs>${shadow(72)}
      <path d="M150 96 L186 84 Q194 82 194 90 Q194 96 188 98 L152 110" fill="#2E2B2C" ${o}/>
      <circle cx="188" cy="90" r="3" fill="#FBF6EF"/>
      <ellipse cx="96" cy="104" rx="66" ry="52" fill="#2E2B2C" ${o}/>
      <ellipse cx="96" cy="100" rx="56" ry="42" fill="url(#i33)"/>
      <path d="M72 96 C60 80 84 66 100 74 C116 66 136 82 124 98 C132 116 108 126 96 118 C80 128 58 114 72 96 Z" fill="#FBF6EF" ${o}/>
      <circle cx="100" cy="96" r="13" fill="#E9B23E" ${o}/>${hi(96, 92, 5, 3, -20, 0.6)}
      ${hi(60, 86, 14, 4, -30, 0.18)}`,
    34: `<defs>${lg("f34", "#F7F1E6", "#E2D6C2")}</defs>${shadow(52)}
      <path d="M60 40 H140 L146 164 Q146 170 140 170 H60 Q54 170 54 164 Z" fill="url(#f34)" ${o}/>
      <path d="M60 40 l10 -10 h60 l10 10" fill="#EDE3D2" ${o}/>
      <path d="M60 58 H140" stroke="#B07282" stroke-width="4"/>
      <path d="M100 82 V146" stroke="#C99F6E" stroke-width="3"/>
      ${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${93}" cy="${90 + i * 10}" rx="4" ry="7" transform="rotate(-30 93 ${90 + i * 10})" fill="#D9B470"/><ellipse cx="${107}" cy="${90 + i * 10}" rx="4" ry="7" transform="rotate(30 107 ${90 + i * 10})" fill="#D9B470"/>`).join("")}
      <text x="100" y="160" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${INK}">5 LB</text>
      ${hi(68, 110, 3.5, 40, 0, 0.35)}`,
    35: `${shadow(82, 160)}${laptop(96, 112, 1.02, "l35")}
      <rect x="148" y="140" width="30" height="20" rx="4" fill="#ECEDEF" ${o}/>
      <path d="M148 150 C128 158 110 168 86 160" fill="none" stroke="#ECEDEF" stroke-width="3.5"/>
      <path d="M148 150 C128 158 110 168 86 160" fill="none" stroke="${INK}" stroke-width="1" opacity=".5"/>`,
    36: `<defs>${rg("m36", "#D98A72", "#9A4A38")}${lg("m36f", "#F6E3CF", "#E8C9AC")}</defs>${shadow(76)}
      <ellipse cx="100" cy="152" rx="82" ry="15" fill="#C9A57A" ${o}/>
      <path d="M30 128 C24 98 54 72 100 70 C146 68 178 94 172 126 C168 146 140 154 100 154 C60 154 34 148 30 128 Z" fill="url(#m36)" ${o}/>
      <path d="M40 104 C56 80 86 72 112 74 C140 76 160 88 166 106 C150 96 128 90 104 90 C78 90 56 96 40 104 Z" fill="url(#m36f)" opacity=".95"/>
      ${[0, 1, 2, 3].map((i) => { const x = 58 + i * 28; return `<path d="M${x} ${78 - (i === 1 || i === 2 ? 6 : 0)} C${x - 7} 104 ${x - 7} 130 ${x} ${152 - (i === 1 || i === 2 ? 0 : 3)}" fill="none" stroke="#F3E7D2" stroke-width="3.4"/><path d="M${x} ${78 - (i === 1 || i === 2 ? 6 : 0)} C${x - 7} 104 ${x - 7} 130 ${x} ${152 - (i === 1 || i === 2 ? 0 : 3)}" fill="none" stroke="${INK}" stroke-width=".9" opacity=".45"/>`; }).join("")}
      <path d="M118 84 C128 74 144 70 156 72" fill="none" stroke="#5E7A4E" stroke-width="2.4" stroke-linecap="round"/>
      ${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${126 + i * 7}" cy="${78 - i * 1.6}" rx="1.8" ry="5" transform="rotate(${-60 + (i % 2) * 120} ${126 + i * 7} ${78 - i * 1.6})" fill="#7A9A62"/>`).join("")}
      ${hi(70, 92, 16, 4, -14, 0.3)}`,
    37: `<defs>${rg("k37", "#B7B1AE", "#857E7B")}</defs>${shadow(70)}
      <path d="M34 140 C30 108 58 92 92 92 C126 92 150 104 156 130 C160 150 140 162 100 162 C60 162 36 156 34 140 Z" fill="url(#k37)" ${o}/>
      <path d="M150 150 C170 150 178 138 170 128" fill="none" stroke="#857E7B" stroke-width="9" stroke-linecap="round"/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${74 + i * 18} 96 q-4 12 2 22" fill="none" stroke="#6E6764" stroke-width="3" opacity=".55" stroke-linecap="round"/>`).join("")}
      <path d="M44 86 L50 58 L66 76 Z M86 76 L102 58 L104 86 Z" fill="#9B9491" ${o}/>
      <path d="M50 66 L56 78 L62 74 Z M100 66 L96 78 L101 80 Z" fill="#E8B6B6"/>
      <ellipse cx="75" cy="98" rx="34" ry="28" fill="url(#k37)" ${o}/>
      <path d="M60 96 q6 4 12 0 M80 96 q6 4 12 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M73 106 l3 3 l3 -3 Z" fill="#C98A93"/><path d="M76 109 q-4 5 -8 3 M76 109 q4 5 8 3" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M52 104 h-14 M52 108 l-13 4 M98 104 h14 M98 108 l13 4" stroke="${INK}" stroke-width="1.2" opacity=".55"/>
      ${hi(118, 110, 18, 5, -10, 0.2)}`,
    38: `<defs>${lg("d38", "#E8C3CC", "#B87C8C")}</defs>${shadow(58)}
      <path d="M58 54 Q58 40 72 40 H120 Q128 40 132 46 L150 76 Q156 86 156 98 V158 Q156 170 144 170 H66 Q54 170 54 158 V64 Z" fill="url(#d38)" ${o}/>
      <path d="M116 52 Q128 52 134 64 L142 78 Q130 82 124 72 Z" fill="#FBF6EF" ${o}/>
      <rect x="66" y="22" width="34" height="20" rx="4" fill="#5C7AAE" ${o}/>
      <rect x="66" y="92" width="78" height="56" rx="10" fill="#FBF6EF" ${o}/>
      <path d="M72 124 q8 -10 16 0 t16 0 t16 0 t16 0" fill="none" stroke="#5C7AAE" stroke-width="4" stroke-linecap="round"/>
      <circle cx="90" cy="108" r="5" fill="#7E95C9" opacity=".6"/><circle cx="102" cy="104" r="3.5" fill="#7E95C9" opacity=".5"/><circle cx="112" cy="110" r="4" fill="#7E95C9" opacity=".55"/>
      ${hi(64, 110, 3.5, 34, 0, 0.35)}`,
    39: `${shadow(80, 150)}
      ${handheld(34, 118, 0.52, -4, "#C9D3B8", "g39a")}${handheld(78, 118, 0.52, 3, "#E6CDD3", "g39b")}${handheld(122, 118, 0.52, -2, "#D4DCE6", "g39c")}
      <g clip-path="url(#h39)">${handheld(166, 118, 0.52, 4, "#EFE3C8", "g39d")}</g>
      <defs><clipPath id="h39"><rect x="140" y="40" width="26" height="140"/></clipPath></defs>
      <path d="M14 166 H176" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 5" opacity=".45"/>
      <path d="M14 160 v12 M176 160 v12" stroke="${INK}" stroke-width="1.4" opacity=".45"/>`,
    40: `<defs>${rg("b40", "#7A6FA8", "#2F2A52")}</defs>${shadow(64)}
      <circle cx="100" cy="98" r="66" fill="url(#b40)" ${o}/>
      <path d="M48 70 C80 92 104 60 150 84 M42 112 C78 126 112 100 160 122" fill="none" stroke="#B07282" stroke-width="7" opacity=".35" stroke-linecap="round"/>
      <ellipse cx="88" cy="66" rx="8" ry="9" fill="#1B1830" ${o}/><ellipse cx="114" cy="64" rx="8" ry="9" fill="#1B1830" ${o}/><ellipse cx="102" cy="92" rx="9" ry="10" fill="#1B1830" ${o}/>
      ${hi(72, 64, 18, 9, -30, 0.32)}`
  };

  const DEFS = `<svg width="0" height="0" class="il-defs" aria-hidden="true" focusable="false"><defs>
    <filter id="ilPaint" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="shape"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="9" result="grain"/>
      <feColorMatrix in="grain" type="saturate" values="0" result="gray"/>
      <feComponentTransfer in="gray" result="soft"><feFuncR type="linear" slope="0.35" intercept="0.72"/><feFuncG type="linear" slope="0.35" intercept="0.72"/><feFuncB type="linear" slope="0.35" intercept="0.72"/></feComponentTransfer>
      <feBlend in="shape" in2="soft" mode="multiply" result="tex"/>
      <feComposite in="tex" in2="shape" operator="in"/>
    </filter></defs></svg>`;

  window.ILLUS = {
    defs: DEFS,
    has: (wk) => !!art[wk],
    svg(wk, label) {
      if (!art[wk]) return "";
      return `<svg viewBox="0 0 200 200" class="illus" role="img" aria-label="${(label || "").replace(/"/g, "&quot;")}"><g filter="url(#ilPaint)">${art[wk]}</g></svg>`;
    }
  };
})();
