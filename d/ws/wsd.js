/* WSVIEW_1223 字詞數據 Word Data: one renderer for every word study (toc777 file view; any page that loads it). Numbers by tool only:
   wsview_2026-12-23/wsview_data.py (ol_core: BHSA, OpenGNT, BTB LXX, OpenHebrewBible CUV; eBible KJV, BSB, ASV tags). Data per Strong's, lazily: d/ws/<S>.js */
(function(){
const BK = [["Gen", "創世記"], ["Exod", "出埃及記"], ["Lev", "利未記"], ["Num", "民數記"], ["Deut", "申命記"], ["Josh", "約書亞記"], ["Judg", "士師記"], ["Ruth", "路得記"], ["1 Sam", "撒母耳記上"], ["2 Sam", "撒母耳記下"], ["1 Kgs", "列王紀上"], ["2 Kgs", "列王紀下"], ["1 Chr", "歷代志上"], ["2 Chr", "歷代志下"], ["Ezra", "以斯拉記"], ["Neh", "尼希米記"], ["Esth", "以斯帖記"], ["Job", "約伯記"], ["Ps", "詩篇"], ["Prov", "箴言"], ["Eccl", "傳道書"], ["Song", "雅歌"], ["Isa", "以賽亞書"], ["Jer", "耶利米書"], ["Lam", "耶利米哀歌"], ["Ezek", "以西結書"], ["Dan", "但以理書"], ["Hos", "何西阿書"], ["Joel", "約珥書"], ["Amos", "阿摩司書"], ["Obad", "俄巴底亞書"], ["Jonah", "約拿書"], ["Mic", "彌迦書"], ["Nah", "那鴻書"], ["Hab", "哈巴谷書"], ["Zeph", "西番雅書"], ["Hag", "哈該書"], ["Zech", "撒迦利亞書"], ["Mal", "瑪拉基書"], ["Matt", "馬太福音"], ["Mark", "馬可福音"], ["Luke", "路加福音"], ["John", "約翰福音"], ["Acts", "使徒行傳"], ["Rom", "羅馬書"], ["1 Cor", "哥林多前書"], ["2 Cor", "哥林多後書"], ["Gal", "加拉太書"], ["Eph", "以弗所書"], ["Phil", "腓立比書"], ["Col", "歌羅西書"], ["1 Thess", "帖撒羅尼迦前書"], ["2 Thess", "帖撒羅尼迦後書"], ["1 Tim", "提摩太前書"], ["2 Tim", "提摩太後書"], ["Titus", "提多書"], ["Phlm", "腓利門書"], ["Heb", "希伯來書"], ["Jas", "雅各書"], ["1 Pet", "彼得前書"], ["2 Pet", "彼得後書"], ["1 John", "約翰一書"], ["2 John", "約翰二書"], ["3 John", "約翰三書"], ["Jude", "猶大書"], ["Rev", "啟示錄"]];
const CSS = '.wsdbox{border:2.5px solid #2f6f6a;box-shadow:inset 0 0 0 1.5px #fff,inset 0 0 0 2.6px #2f6f6a;background:#f2f8f7;border-radius:12px;padding:.9rem 1.2rem 1rem;margin:.2rem var(--bxi,0) 1.3rem;font-size:.93em;line-height:1.55;color:#223;box-sizing:border-box;max-width:calc(100% - 2 * var(--bxi,0px));clear:both;overflow:hidden}'
 + '.wsdbox .wdt{font-weight:700;color:#1f5550;letter-spacing:.04em;display:flex;gap:.6em;align-items:center;flex-wrap:wrap}.wsdbox .wdt .wdr{margin-left:auto}'
 + '.wsdbox button{font:inherit;font-size:.85em;border:1px solid #8fb3ae;background:#fff;border-radius:6px;padding:.05em .55em;cursor:pointer;color:#1f5550}.wsdbox button.on{background:#2f6f6a;color:#fff}'
 + '.wsdbox .wdchips{display:flex;flex-wrap:wrap;gap:.35em;margin:.45rem 0}.wsdbox .wdchips button{padding:.1em .5em}'
 + '.wsdbox details{margin:.45rem 0;border-top:1px solid #cfe1de;padding-top:.35rem}.wsdbox summary{cursor:pointer;font-weight:700;color:#1f5550}'
 + '.wsdbox .wdcap{font-size:.86em;color:#445;margin:.2rem 0}.wsdbox .wdsrc{font-size:.78em;color:#777}.wsdbox .wdhead{margin:.2rem 0 .3rem}'
 + '.wsdbox svg{display:block;max-width:100%;height:auto}.wsdbox .wdbar rect.b{cursor:pointer}.wsdbox .wdbar rect.b:hover{stroke:#000;stroke-width:1}'
 + '.wsdbox .wdtw{overflow-x:auto;max-width:100%}.wsdbox table.wdtb{border-collapse:collapse;font-size:.84em;margin:.3rem 0}.wsdbox .wdtb th,.wsdbox .wdtb td{border:1px solid #cfe1de;padding:.08rem .4rem;text-align:left;white-space:nowrap}.wsdbox .wdtb th{background:#e3f0ee}'
 + '.wsdbox .wdtb tr.ck{cursor:pointer}.wsdbox .wdtb tr.ck:hover{background:#fff7d6}.wsdbox .wdv{font-size:.84em;background:#fff;border:1px dashed #b9cfcb;border-radius:6px;padding:.3rem .55rem;margin:.3rem 0;max-height:12em;overflow:auto}'
 + '.wsdbox .wdst{color:#c0392b;font-weight:700}.wsdbox .wdsm{color:#888;font-style:italic}.wsdbox a.wdplan{border-bottom:1px dashed currentColor;text-decoration:none;opacity:.85}'
 + '.wsdbox .wdl{padding:.15rem 0}.wsdbox .wdl+.wdl{border-top:1px dotted #cfe1de}.wsdbox .wdk{color:#667;font-size:.88em;margin-right:.35em}'
 + '.wsdbox .ohe{font-family:"SBL Hebrew","Ezra SIL",HebSq,serif;color:var(--he,#a0522d);font-size:1.25em}.wsdbox .ogk{font-family:"Times New Roman",Times,serif;color:#d22b1f;font-size:1.3em;-webkit-text-stroke:.4px currentColor}.wsdbox .otr{font-stretch:75%;font-weight:500;color:#5a4a2a;margin-left:.25em}'
 + '@media (max-width:600px){.wsdbox{padding:.7rem .6rem .8rem}.wsdbox .wdtb{font-size:.78em}}';
const VN = {zh: ['和合本', 'CUV (Chinese Union)'], kjv: ['欽定本 KJV', 'KJV 1769'], bsb: ['伯里亞標準譯本 BSB', 'BSB'], asv: ['美國標準譯本 ASV（機器對齊）', 'ASV 1901 (machine-aligned)'],
  gk: ['七十士譯本希臘文', 'LXX Greek'], he: ['德里慈希伯來文新約', 'Delitzsch Hebrew NT']};
const VC = {zh: '#b5651d', kjv: '#2a4b8d', bsb: '#2f7d4a', asv: '#7a6a9a', gk: '#d22b1f', he: '#a0522d'};
const SRC = {OT: 'BHSA (ETCBC, OpenHebrewBible)', NT: 'OpenGNT 3.3', zh: 'OpenHebrewBible CUV / OpenGNT CUVtc', kjv: 'eBible KJV 1769 (Strong’s tags)', bsb: 'eBible BSB (Strong’s tags, public domain)',
  asv: 'eBible ASV 1901 (machine-aligned tags)', gk: 'BTB LXX (ABP Strong’s), ol_core.links', he: 'Delitzsch 1892 (hebrew_nt_align)'};
const D = {}, WAIT = {};
const WSDR = window.WSDR = {
  got(s, d){ D[s] = d; (WAIT[s] || []).forEach(f => f()); delete WAIT[s]; },
  load(base, s, f){ if (D[s]) return f(); (WAIT[s] = WAIT[s] || []).push(f); if (WAIT[s].length > 1) return;
    const sc = document.createElement('script'); sc.src = base + s + '.js'; sc.onerror = () => { D[s] = {err: 1, s}; (WAIT[s] || []).forEach(g => g()); delete WAIT[s]; }; document.head.appendChild(sc); },
  mount(box, C){ box.classList.add('wsdbox'); box.dataset.wsd = C.a; const st = {i: 0, sc: 'raw'}; box._st = st;
    const draw = () => { try { box.innerHTML = '<style>' + CSS + '</style>' + view(C, st); wire(box, C, st, draw); if (C.after) C.after(box); } catch (e) { console.warn('WSVIEW', e); } };
    const ws = C.x.w || []; if (!ws.length) { draw(); return; } let left = ws.length; ws.forEach(s => WSDR.load(C.base, s, () => { if (--left === 0) draw(); })); }
};
const e = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const he = s => /[֐-׿]/.test(s || '');
function OP(w, tr){ if (!w) return ''; const h = he(w); return `<span class="${h ? 'ohe' : 'ogk'}" lang="${h ? 'he' : 'grc'}"${h ? ' dir="rtl"' : ''}>${e(w)}</span>` + (tr ? `<span class="otr">${e(tr)}</span>` : ''); }
function ref(v){ const b = Math.floor(v / 1e6), c = Math.floor(v / 1000) % 1000, x = v % 1000, n = BK[b - 1] || ['?', '?']; return `${n[0]} ${c}:${x}`; }
function bname(b, C){ const n = BK[b - 1] || ['?', '?']; return C.W(n[1], n[0]); }
function sv(x, sc){ return sc === 'sqrt' ? Math.sqrt(x) : sc === 'log' ? Math.log10(1 + x) : x; }
function blue(x){ const t = Math.max(0, Math.min(1, Math.log2(Math.max(x, 1)) / 3)); const L = Math.round(78 - t * 46); return `hsl(214,62%,${L}%)`; }
function stars(n){ return n ? '<tspan class="wdst" fill="#c0392b" font-weight="700"> ' + '*'.repeat(n) + '</tspan>' : ''; }
function bars(rows, C, st, opt){   /* rows: [{l, n, t (hover), fill, s (stars), k (click key)}] */
  if (!rows.length) return `<div class="wdsm">${C.W('（無）', '(none)')}</div>`;
  const W0 = 560, lw = opt.lw || 150, rh = 17, H = rows.length * rh + 6, mx = Math.max(...rows.map(r => sv(r.n, st.sc))) || 1;
  return `<svg class="wdbar" viewBox="0 0 ${W0} ${H}" width="${W0}" role="img" aria-label="${e(opt.aria || '')}">` + rows.map((r, i) => { const y = i * rh + 3, w = Math.max(1, (W0 - lw - 120) * sv(r.n, st.sc) / mx);
    return `<g><title>${e(r.t)}</title><text x="${lw - 6}" y="${y + 12}" text-anchor="end" font-size="11.5">${e(r.l)}</text><rect class="b" data-k="${e(r.k || '')}" x="${lw}" y="${y + 1}" width="${w.toFixed(1)}" height="${rh - 4}" rx="2" fill="${r.fill || '#9bb'}"/>`
      + `<text x="${lw + w + 5}" y="${y + 12}" font-size="11">${e(r.n)}${r.x ? ' · ×' + r.x : ''}${stars(r.s)}</text></g>`; }).join('') + '</svg>'; }
function fold(C, head, rows){ return `<details class="wdfold"><summary>${C.W('數字', 'The numbers')}</summary><div class="wdtw"><table class="wdtb"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div></details>`; }
function sec(C, z, en, body, open){ return `<details${open ? ' open' : ''}><summary>${C.W(z, en)}</summary>${body}</details>`; }
function cap(C, z, en, src){ return `<div class="wdcap">${C.W(z, en)}</div>${src ? `<div class="wdsrc">${C.W('資料：', 'Source: ')}${e(src)}</div>` : ''}`; }
function view(C, st){
  const x = C.x || {}, ws = (x.w || []).filter(s => D[s] && !D[s].err), H = [];
  H.push(`<div class="wdt">${C.W('字詞數據', 'Word Data')}<span class="wdr"><span class="wdk">${C.W('比例', 'Scale')}</span>${['raw', 'sqrt', 'log'].map(k => `<button data-sc="${k}" class="${st.sc === k ? 'on' : ''}">${C.W({raw: '原數', sqrt: '√', log: 'log'}[k], {raw: 'raw', sqrt: '√', log: 'log'}[k])}</button>`).join(' ')} <button data-reset="1">${C.W('重設', 'Reset')}</button></span></div>`);
  if (x.k === 'rel') H.push(`<div class="wdcap">${C.W('本研究的字以相關字列出；各字的完整數據在它本身的研究。', 'This study lists its words as related words; each word’s full data stands at its own study.')}</div>`);
  if (!ws.length) H.push(`<div class="wdsm">${C.W('本研究沒有立定的原文字號；見下方的教義與相關研究。', 'No Strong’s number stands for this study; see the doctrine and related studies below.')}</div>`);
  else H.push('<div class="wdchips">' + ws.map((s, i) => { const d = D[s]; return `<button data-wi="${i}" class="${i === st.i ? 'on' : ''}" title="${e(s + ' · ' + d.gloss + ' · ' + d.n)}">${OP(d.lemma, d.tr)} <span class="wdk">${s} · ${d.n}</span></button>`; }).join('') + '</div>');
  const d = ws.length ? D[ws[Math.min(st.i, ws.length - 1)]] : null;
  if (d) {
    const T = d.T, lang = d.lang || {}, la = Object.entries(lang).map(([k, n]) => C.W({Hebrew: '希伯來文', Aramaic: '亞蘭文', Greek: '希臘文'}[k] || k, k) + ' ' + n).join(' · ');
    H.push(`<div class="wdhead">${OP(d.lemma, d.tr)} <b>${d.s}</b> “${e(d.gloss)}” · ${C.W('出現', 'occurs')} ${d.n} ${C.W('次', 'times')} · ${d.nv} ${C.W('節', 'verses')} · ${d.nbooks || 0} ${C.W('卷', 'books')} · ${la}${d.rank ? ' · ' + C.W('頻率排名 ', 'frequency rank ') + d.rank + '/' + d.nlemmas : ''}</div>`);
    /* (a) */
    const top = d.sections.filter(r => r[5]).sort((a, b) => b[2] / Math.max(b[3], .1) - a[2] / Math.max(a[3], .1))[0];
    const srows = d.sections.map(r => ({l: C.W(r[0], r[1]), n: r[2], x: r[3] ? +(r[2] / r[3]).toFixed(2) : 0, s: r[6], fill: r[5] ? blue(r[2] / Math.max(r[3], .1)) : '#c9cdd2',
      t: `${r[1]}: ${r[2]} · expected ${r[3]} · ×${r[3] ? (r[2] / r[3]).toFixed(2) : 0} · G² ${r[4]}${r[6] ? ' ' + '*'.repeat(r[6]) : ''}`}));
    const b0 = T === 'OT' ? 1 : 40, brows = d.books.map((r, i) => [i + b0, r]).filter(([b, r]) => r[0] > 0).map(([b, r]) => ({l: bname(b, C), n: r[0], x: r[1] ? +(r[0] / r[1]).toFixed(2) : 0, s: r[4],
      fill: r[3] ? blue(r[0] / Math.max(r[1], .1)) : '#c9cdd2', t: `${(BK[b - 1] || [''])[0]}: ${r[0]} · expected ${r[1]} · ×${r[1] ? (r[0] / r[1]).toFixed(2) : 0} · G² ${r[2]}${r[4] ? ' ' + '*'.repeat(r[4]) : ''}`}));
    let A = cap(C, `按書卷組：藍色越深＝高於預期越多（只標高出者）；紅星＝p 值（*** p<0.001）。${top ? '最突出：' + top[0] + '（×' + (top[2] / top[3]).toFixed(1) + '）。' : ''}`,
      `By book group: the deeper the blue, the more above expectation (over-represented only); red stars = p of G² (*** p<0.001).${top ? ' Most marked: ' + top[1] + ' (×' + (top[2] / top[3]).toFixed(1) + ').' : ''}`, SRC[T])
      + bars(srows, C, st, {lw: 170, aria: 'by section'}) + fold(C, [C.W('書卷組', 'Group'), C.W('次數', 'Count'), C.W('預期', 'Expected'), '×', 'G²', 'p'], d.sections.map(r => [e(C.W(r[0], r[1])), r[2], r[3], r[3] ? (r[2] / r[3]).toFixed(2) : '', r[4], r[6] ? '*'.repeat(r[6]) : '']))
      + cap(C, `按書卷（只列出現的書卷，${brows.length} 卷）。`, `By book (books where it stands, ${brows.length}).`, '') + bars(brows, C, st, {lw: 120, aria: 'by book'})
      + fold(C, [C.W('書卷', 'Book'), C.W('次數', 'Count'), C.W('預期', 'Expected'), 'G²', 'p'], d.books.map((r, i) => [i + b0, r]).filter(([b, r]) => r[0]).map(([b, r]) => [e(bname(b, C)), r[0], r[1], r[2], r[4] ? '*'.repeat(r[4]) : '']));
    if (d.aram_books) { const ar = Object.entries(d.aram_books).map(([b, n]) => ({l: bname(+b, C), n, fill: '#8a6d3b', t: `${(BK[b - 1] || [''])[0]} (Aramaic): ${n}`}));
      A += cap(C, '亞蘭文部分（BHSA 標為亞蘭文的字），另列；只列次數。', 'The Aramaic portions (words BHSA marks Aramaic), apart; counts only.', 'BHSA') + bars(ar, C, st, {lw: 120, aria: 'Aramaic'}); }
    H.push(sec(C, `一、原文分佈（${T === 'OT' ? '舊約希伯來文／亞蘭文' : '新約希臘文'}）`, `1. The Word in the ${T === 'OT' ? 'Hebrew Bible (Hebrew / Aramaic)' : 'New Testament (Greek)'}`, A, true));
    /* (b) */
    const br = d.bridge || {}, bt = br.top || [];
    let B = cap(C, T === 'OT' ? `希伯來文 → 七十士譯本的希臘文：同節出現的希臘字；「逐字對上」＝連結法配對的節數（可能的譯法）。在 ${br.n || 0} 對經節中。點一行看經節。` : `希臘文 → 七十士譯本背後的希伯來文：同節出現的希伯來字；「逐字對上」＝連結法配對的節數。在 ${br.n || 0} 對經節中。點一行看經節。`,
      T === 'OT' ? `Hebrew → the Greek of the Septuagint: Greek words in the paired verse; “matched” = verses where word linking pairs the two (the probable rendering). In ${br.n || 0} verse pairs. Click a row for verses.` : `Greek → the Hebrew behind the Septuagint: Hebrew words in the paired verse; “matched” = verses where word linking pairs the two. In ${br.n || 0} verse pairs. Click a row for verses.`, 'BTB LXX + ' + SRC[T])
      + `<div class="wdtw"><table class="wdtb"><tr><th>${C.W('對應字', 'Partner')}</th><th>${C.W('字義', 'Gloss')}</th><th>${C.W('同節', 'Together')}</th><th>${C.W('倍於機率', '× chance')}</th><th>G²</th><th>${C.W('逐字對上', 'Matched')}</th></tr>`
      + bt.map((r, i) => `<tr class="ck" data-br="${i}" title="${e(r[0] + ': ' + r[3] + ' verses together, ×' + r[4] + ' chance, G² ' + r[5] + ', matched ' + r[7])}"><td>${OP(r[1])} <span class="wdk">${r[0]}</span></td><td>${e(r[2])}</td><td>${r[3]}</td><td>${r[4]}${r[6] ? ' <span class="wdst">*</span>' : ''}</td><td>${r[5]}</td><td>${r[7]}</td></tr>`).join('') + '</table></div><div class="wdv" data-out="br" hidden></div>';
    const lx = T === 'OT' ? 'gk' : 'he', lr = (d.ver[lx] || []).slice(0, 10);
    B += cap(C, T === 'OT' ? '七十士譯本怎樣譯這個字（每節一次，可能的譯法）。' : '德里慈希伯來文新約怎樣譯這個字。', T === 'OT' ? 'How the Septuagint renders the word (once per verse, the probable rendering).' : 'How Delitzsch’s Hebrew New Testament renders the word.', SRC[lx])
      + bars(lr.map((r, i) => ({l: r[0], n: r[1], fill: VC[lx], k: lx + ':' + i, t: `${r[0]}: ${r[1]}`})), C, st, {lw: 150, aria: lx});
    H.push(sec(C, '二、七十士譯本的橋樑', '2. The Septuagint Bridge', B, false));
    /* (c) */
    const vs = ['zh', 'kjv', 'bsb', 'asv'], cs = d.cons || {};
    let Cc = cap(C, '各譯本的譯法與次數（點一條看經節）。一致度＝1 − 標準化熵：1 = 只用一個譯法，0 = 平均分散。', 'Each version’s renderings with counts (click a bar for verses). Consistency = 1 − normalized entropy: 1 = one rendering only, 0 = spread evenly.', '');
    vs.forEach(v => { const L = (d.ver[v] || []).slice(0, 8), c = cs[v] || {}; if (!L.length) return;
      Cc += `<div class="wdl"><b style="color:${VC[v]}">${C.W(VN[v][0], VN[v][1])}</b> <span class="wdk">${C.W('譯法', 'renderings')} ${c.k} · ${C.W('首位佔', 'top share')} ${c.top_share != null ? Math.round(c.top_share * 100) + '%' : '-'} · ${C.W('一致度', 'consistency')} ${c.cons != null ? c.cons : '-'}${d.ver[v + '_none'] ? ' · ' + C.W('未對上 ', 'not tied ') + d.ver[v + '_none'] : ''}</span>`
        + bars(L.map((r, i) => ({l: r[0], n: r[1], fill: VC[v], k: v + ':' + i, t: `${r[0]}: ${r[1]}${r[3] ? ' (' + r[3].join('、') + ')' : ''}`})), C, st, {lw: 150, aria: v}) + `<div class="wdsrc">${C.W('資料：', 'Source: ')}${e(SRC[v])}</div></div>`; });
    Cc += '<div class="wdv" data-out="ver" hidden></div>';
    const PN = {'zh~kjv': ['和合本～欽定本', 'CUV ~ KJV'], 'zh~bsb': ['和合本～BSB', 'CUV ~ BSB'], 'kjv~bsb': ['欽定本～BSB', 'KJV ~ BSB'], 'zh~asv': ['和合本～ASV', 'CUV ~ ASV'], 'kjv~asv': ['欽定本～ASV', 'KJV ~ ASV'], 'bsb~asv': ['BSB～ASV', 'BSB ~ ASV']};
    Cc += cap(C, `對照（${d.units} 節：原文只出現一次、兩譯本各有一個譯法）。一致率＝兩譯本譯法群一對一最佳配對所佔的比例；V＝Cramér’s V（0 無關，1 完全對應）；n 小於 30 或表格稀疏＝不標星。點一行看交叉表。`,
      `Agreement (${d.units} verses where the word stands once and both versions give one rendering). Agreement = the share on the best one-to-one pairing of rendering groups; V = Cramér’s V (0 none, 1 full correspondence); n under 30 or a sparse table = no star. Click a row for the cross-table.`, 'wsview_data.py')
      + `<div class="wdtw"><table class="wdtb"><tr><th>${C.W('譯本對', 'Pair')}</th><th>n</th><th>${C.W('一致率', 'Agreement')}</th><th>${C.W('同字', 'Same words')}</th><th>V</th><th>p</th><th>${C.W('備註', 'Note')}</th></tr>`
      + Object.keys(PN).map(k => { const q = (d.pairs || {})[k] || {}; return `<tr class="ck" data-pr="${k}" title="${e(PN[k][1] + ': n ' + q.n + ', agreement ' + q.agree + ', V ' + q.V + ', p ' + q.p)}"><td>${C.W(PN[k][0], PN[k][1])}</td><td>${q.n || 0}</td><td>${q.agree != null ? Math.round(q.agree * 100) + '%' : '-'}</td><td>${q.same != null ? Math.round(q.same * 100) + '%' : ''}</td><td>${q.V != null ? q.V : '-'}${q.stars ? ' <span class="wdst">' + '*'.repeat(q.stars) + '</span>' : ''}</td><td>${q.p != null ? q.p : ''}</td><td class="wdsm">${q.small ? C.W(q.small.includes('small') ? 'n 小，不標星' : '表格稀疏，不標星', q.small.trim() + ', no star') : q.note ? C.W('一方只有一個譯法群', 'one group only') : ''}</td></tr>`; }).join('') + '</table></div><div class="wdv" data-out="pr" hidden></div>';
    Cc += cap(C, '流向圖：原文字流向和合本、欽定本、BSB 各譯法群（各取前五，其餘併為「其他」）。', 'Sankey: the original word flowing to the rendering groups of the CUV, the KJV and the BSB (top five each, the rest as “other”).', SRC.zh + '; ' + SRC.kjv + '; ' + SRC.bsb) + sankey(d, C);
    H.push(sec(C, '三、譯本光譜', '3. Translation Spectrum', Cc, false));
  }
  /* (d) */
  const RW = {r: ['同字根', 'same root'], l: ['七十士譯本對應', 'LXX partner'], d: ['同語義範疇', 'same domain']};
  const rel = x.rel || [];
  H.push(sec(C, '四、相關字詞研究', '4. Related Word Studies', rel.length ? rel.map(([a, k]) => `<div class="wdl">${C.link(a)} <span class="wdk">${k.split('').map(c => C.W(RW[c][0], RW[c][1])).join(' · ')}</span></div>`).join('') : `<div class="wdsm">${C.W('（無）', '(none)')}</div>`, false));
  /* (e) */
  const p3 = x.p3 || [];
  H.push(sec(C, '五、字詞研究與教義研究', '5. Word Study and Doctrine', (p3.length ? p3.map(a => `<div class="wdl">${C.link(a)}<div class="wdcap">${C.W('本研究：字本身（字形、用法、範圍、次數、譯法） · 該檔：教義（全本聖經的教導）', 'This study: the word (forms, use, range, counts, renderings) · that file: the doctrine (the whole counsel of Scripture)')}</div></div>`).join('')
    : `<div class="wdsm">${C.W('尚未配對第三枝的教義檔。', 'No branch-3 doctrine file paired yet.')}</div>`), true));
  return H.join('');
}
function sankey(d, C){
  const V = ['zh', 'kjv', 'bsb'], cols = V.map(v => { const L = (v === 'zh' ? d.ver.zh.map(r => [r[0], r[1]]) : (d.ver[v] || []).map(r => [r[0], r[1]])); const t = L.slice(0, 5), o = L.slice(5).reduce((s, r) => s + r[1], 0); if (o) t.push([C.W('其他', 'other'), o]); return t; });
  const tot = cols.map(c => c.reduce((s, r) => s + r[1], 0)), all = tot.reduce((a, b) => a + b, 0); if (!all) return '';
  const Wd = 600, gap = 14, inner = 8, Hh = 300, k = (Hh - gap * 2 - inner * 15) / all; let y = 0, sy = 10, h = '';
  const sh = all * k + gap * 2; h += `<rect x="10" y="10" width="16" height="${sh.toFixed(1)}" fill="#556"/><text x="30" y="${10 + sh / 2}" font-size="11" fill="#333">${e(d.lemma)} ${d.s}</text>`;
  cols.forEach((c, ci) => { const v = V[ci]; c.forEach(([l, n]) => { const hh = Math.max(1, n * k), ty = y + 10;
      h += `<path d="M26,${(sy + hh / 2).toFixed(1)} C230,${(sy + hh / 2).toFixed(1)} 300,${(ty + hh / 2).toFixed(1)} 420,${(ty + hh / 2).toFixed(1)}" stroke="${VC[v]}" stroke-opacity=".35" stroke-width="${hh.toFixed(1)}" fill="none"><title>${e(VN[v][1] + ': ' + l + ' ' + n)}</title></path>`
        + `<rect x="420" y="${ty.toFixed(1)}" width="10" height="${hh.toFixed(1)}" fill="${VC[v]}"><title>${e(VN[v][1] + ': ' + l + ' ' + n)}</title></rect><text x="434" y="${(ty + hh / 2 + 4).toFixed(1)}" font-size="10.5">${e(l)} ${n}</text>`;
      y += hh + inner; sy += hh; });
    h += `<text x="560" y="${(y - inner + 10 - 2).toFixed(1)}" font-size="10" fill="${VC[v]}" text-anchor="end">${e(VN[v][1])}</text>`; y += gap; sy += gap; });
  return `<svg viewBox="0 0 ${Wd} ${(y + 20).toFixed(0)}" width="${Wd}" role="img" aria-label="sankey">${h}</svg>`;
}
function vlist(C, vv, n){ const s = (vv || []).map(ref); return s.length ? s.map(e).join('; ') + (n > s.length ? ` … ${C.W('共', 'in all')} ${n}` : '') : C.W('（無經節）', '(no verses)'); }
function wire(box, C, st, draw){
  box.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { st.sc = b.dataset.sc; draw(); });
  box.querySelectorAll('[data-reset]').forEach(b => b.onclick = () => { st.sc = 'raw'; st.i = 0; draw(); });
  box.querySelectorAll('[data-wi]').forEach(b => b.onclick = () => { st.i = +b.dataset.wi; draw(); });
  const ws = (C.x.w || []).filter(s => D[s] && !D[s].err), d = ws.length ? D[ws[Math.min(st.i, ws.length - 1)]] : null; if (!d) return;
  const show = (k, html) => { const o = box.querySelector(`[data-out="${k}"]`); if (!o) return; o.hidden = false; o.innerHTML = html; if (C.verses) C.verses(o); };
  box.querySelectorAll('rect.b[data-k]').forEach(r => r.onclick = () => { const [v, i] = (r.dataset.k || '').split(':'); if (!v) return; const row = (d.ver[v] || [])[+i]; if (!row) return;
    show(v === 'gk' || v === 'he' ? 'br' : 'ver', `<b>${e(VN[v] ? C.W(VN[v][0], VN[v][1]) : v)} · ${e(row[0])} (${row[1]})</b><br>${vlist(C, row[2], row[1])}`); });
  box.querySelectorAll('tr[data-br]').forEach(t => t.onclick = () => { const r = d.bridge.top[+t.dataset.br]; show('br', `<b>${OP(r[1])} ${r[0]}</b><br>${vlist(C, r[8], r[8].length)}`); });
  box.querySelectorAll('tr[data-pr]').forEach(t => t.onclick = () => { const q = d.pairs[t.dataset.pr] || {}; if (!q.rows || !q.n) return show('pr', C.W('（無共同經節）', '(no shared verses)'));
    show('pr', `<div class="wdtw"><table class="wdtb"><tr><th></th>${q.cols.map(c => `<th>${e(c)}</th>`).join('')}</tr>${q.rows.map((r, i) => `<tr><th>${e(r)}</th>${q.m[i].map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>n ${q.n}${q.chi2 != null ? ' · χ² ' + q.chi2 + ' (df ' + q.df + ')' : ''}`); });
}
})();
