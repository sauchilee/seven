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
  /* ROOTFAM_1229 (RULING 6): the root first */
  if (d) H.push(sec(C, '四、字根家族與形式', '4. Root Family and Forms', `<div class="wsrf" data-rf="${d.s}"><div class="wdsm">${C.W('載入中…', 'Loading…')}</div></div>`, false));
  /* (d) */
  const RW = {r: ['同字根', 'same root'], l: ['七十士譯本對應', 'LXX partner'], d: ['同語義範疇', 'same domain']};
  const rel = x.rel || [];
  H.push(sec(C, '五、相關字詞研究', '5. Related Word Studies', rel.length ? rel.map(([a, k]) => `<div class="wdl">${C.link(a)} <span class="wdk">${k.split('').map(c => C.W(RW[c][0], RW[c][1])).join(' · ')}</span></div>`).join('') : `<div class="wdsm">${C.W('（無）', '(none)')}</div>`, false));
  /* (e) */
  const p3 = x.p3 || [];
  H.push(sec(C, '六、字詞研究與教義研究', '6. Word Study and Doctrine', (p3.length ? p3.map(a => `<div class="wdl">${C.link(a)}<div class="wdcap">${C.W('本研究：字本身（字形、用法、範圍、次數、譯法） · 該檔：教義（全本聖經的教導）', 'This study: the word (forms, use, range, counts, renderings) · that file: the doctrine (the whole counsel of Scripture)')}</div></div>`).join('')
    : `<div class="wdsm">${C.W('尚未配對第三枝的教義檔。', 'No branch-3 doctrine file paired yet.')}</div>`), true));
  return H.join('');
}
/* ROOTFAM_1229 四、字根家族與形式 Root Family and Forms (job wsroot_2026-12-29; data rootfam777.json by tool: d/ws/rfidx.js + d/ws/rf_<root>.js;
   the drawing = the interlinear's own, d/ws/wkdraw.js = window.WKD built from word_kind.SNIPPET + hebrew_grammar_template.html at each sync).
   Every mark drawn has its key line (RF_KEY: mark -> line; wk:<name> = the interlinear's own WK_KEY line, rf:<name> = this box's line). */
const RF_KEY = {noun: 'wk:noun', verb: 'wk:verb', fm_pf: 'wk:form', fm_if: 'wk:form', fm_wc: 'wk:form', fm_im: 'wk:form', fm_in: 'wk:form', fm_pt: 'wk:form', pa: 'wk:passive', pp: 'wk:passive', wb: 'wk:weak', ar: 'wk:ar', ad1: 'wk:let', ad2: 'wk:let', ad3: 'wk:let', gts_pr: 'rf:gts', gts_ip: 'rf:gts', gts_ao: 'rf:gts', gts_pf: 'rf:gts', gts_pl: 'rf:gts', gts_fu: 'rf:gts', ga: 'rf:ga', ge: 'rf:ge', ap: 'rf:ap', pk: 'rf:pk', nm: 'rf:nm'};
const RF_KL = {he: ['noun', 'verb', 'let', 'form', 'passive', 'weak', 'ar'], gk: ['gts', 'ga', 'ge'], all: ['ap', 'pk', 'nm']};
const RF_T = {
  gts: ['希臘文字幹按時態著色（希臘文文法講義的配色）：<span class="gts gts-pr">現在、未完成</span> · <span class="gts gts-ao">不定過去</span> · <span class="gts gts-pf">完成、過去完成</span> · <span class="gts gts-fu">未來</span>',
        'Greek stem coloured by its tense (the Greek grammar sheets’ key): <span class="gts gts-pr">present, imperfect</span> · <span class="gts gts-ao">aorist</span> · <span class="gts gts-pf">perfect, pluperfect</span> · <span class="gts gts-fu">future</span>'],
  ga: ['<span class="ga">綠</span> = 字幹前後加上的部分：增音、重疊、時態記號', '<span class="ga">green</span> = added to the stem: augment, reduplication, tense sign'],
  ge: ['<span class="ge">紅</span> = 字尾（greek_stems 不把連接母音與字尾分開，兩者同為紅色）', '<span class="ge">red</span> = the ending (greek_stems does not split the connecting vowel from the ending: both red)'],
  ap: ['<span class="rfap">Strong’s: apparently</span> = Strong’s 說此字「似乎」出自上一字；仍算家族成員，有待 BDB / Thayer 核對（滑鼠停留 = Strong’s 原文）', '<span class="rfap">Strong’s: apparently</span> = Strong’s says “apparently” from its parent; kept in the family, to be checked against BDB / Thayer (hover = Strong’s own words)'],
  pk: ['<span class="rfpkk">虛線框</span> = 可能的親屬：Strong’s 只說 perhaps / probably / possibly（也許、大概、可能），不算家族成員，不計入字數', '<span class="rfpkk">dashed box</span> = Possible Kin: Strong’s says only perhaps / probably / possibly; not a member, not counted'],
  nm: ['名字（人名、地名、民族名）另列一摺，不計入家族字數；摺線上是它們自己的次數', 'Names (persons, places, peoples) stand in their own fold, out of the family’s counts; their own count is on the fold line']};
const RFK = {v: ['動詞', 'Verbs'], n: ['名詞', 'Nouns'], a: ['形容詞', 'Adjectives'], d: ['副詞', 'Adverbs'], p: ['介系詞', 'Prepositions'], m: ['名字', 'Names'], o: ['其他', 'Others']};
const RFS = {qal: 'Qal', pasq: 'Qal passive', nif: 'Niphal', piel: 'Piel', pual: 'Pual', hif: 'Hiphil', hof: 'Hophal', hit: 'Hithpael', htpo: 'Hithpolel', pole: 'Polel', poal: 'Polal', poel: 'Poel',
  pilp: 'Pilpel', polp: 'Polpal', hsht: 'Hishtaphel', hotp: 'Hothpaal', nit: 'Nithpael', tif: 'Tiphil', peal: 'Peal', peil: 'Peil', pael: 'Pael', haf: 'Haphel', afel: 'Aphel', shaf: 'Shaphel',
  htpe: 'Hithpeel', htpa: 'Hithpaal', etpe: 'Ethpeel', etpa: 'Ethpaal'};
const RFF = {perf: ['完成式', 'perfect'], impf: ['未完成式', 'imperfect'], wayq: ['連續未完成式', 'wayyiqtol'], impv: ['命令式', 'imperative'], infc: ['不定詞附屬形', 'infinitive construct'],
  infa: ['不定詞獨立形', 'infinitive absolute'], ptca: ['主動分詞', 'participle active'], ptcp: ['被動分詞', 'participle passive']};
const RFFO = ['perf', 'impf', 'wayq', 'impv', 'infc', 'infa', 'ptca', 'ptcp'];
const RFG = [{P: ['現在', 'present'], I: ['未完成', 'imperfect'], F: ['未來', 'future'], A: ['不定過去', 'aorist'], R: ['完成', 'perfect'], L: ['過去完成', 'pluperfect']},
  {A: ['主動', 'active'], M: ['關身', 'middle'], P: ['被動', 'passive'], E: ['關身或被動', 'middle or passive'], D: ['關身（異態）', 'middle deponent'], O: ['被動（異態）', 'passive deponent'], N: ['關身或被動（異態）', 'middle or passive deponent']},
  {I: ['直說語氣', 'indicative'], S: ['假設語氣', 'subjunctive'], O: ['祈願語氣', 'optative'], M: ['命令語氣', 'imperative'], N: ['不定詞', 'infinitive'], P: ['分詞', 'participle']}];
const RF_CSS = '.wsrf .rfg{margin:.4rem 0}.wsrf .rfgh{font-weight:700;color:#1f5550;font-size:.92em;margin:.15rem 0}.wsrf details{border-top:none;margin:.12rem 0;padding-top:0}'
 + '.wsrf details.rfmem{margin-left:.3rem}.wsrf details.rfmem>summary{font-weight:400;color:#223}.wsrf details.rfmore>summary,.wsrf details.rfnm>summary,.wsrf details.rfpk>summary,.wsrf details.rfkey>summary{font-weight:600;font-size:.9em}'
 + '.wsrf .rfb{margin:.2rem 0 .5rem 1.1rem}.wsrf .rfap{font-size:.72em;border:1px solid #b9a36a;border-radius:4px;padding:0 .3em;color:#6a5a2a;cursor:help}.wsrf .rfown{font-size:.72em;background:#e3f0ee;border-radius:4px;padding:0 .3em}'
 + '.wsrf .rfpkr{border:1px dashed #8a9a98;border-radius:6px;padding:.15rem .45rem;margin:.25rem 0}.wsrf .rfpkk{border:1px dashed #8a9a98;border-radius:4px;padding:0 .3em}.wsrf .rfkl{font-size:.84em;margin:.15rem 0}'
 + '.wsrf .kw{display:inline-block;vertical-align:middle}.wsrf .rfrow{margin:.15rem 0}.wsrf td .kw{margin:.1rem 0}.wsrf .rfroot{font-size:1.05em}';
function rfNeed(fam){     /* every mark this family's data can draw (the key lists exactly these; wsroot_test.py KEYCOVER checks the same) */
  const n = new Set(), he = [], gk = [];
  for (const m of fam.m.concat(fam.nm || [])) {
    const hb = m.s[0] === 'H'; (hb ? he : gk).push(m);
    if (hb) { (m.red || []).forEach(k => n.add('ad' + (Math.floor(k / 10000) + 1))); if (m.k === 'n') n.add('noun'); if (m.vf && m.vf.length) n.add('verb');
      for (const x of (m.vf || []).map(r => r[4]).concat(m.ex ? [m.ex] : [])) { if (x.fm) n.add('fm_' + x.fm); ['pa', 'pp', 'wb', 'ar'].forEach(k => { if (x[k]) n.add(k); });
        (x.red || []).forEach(k => n.add('ad' + (Math.floor(k / 10000) + 1))); if (x.wk) n.add('noun'); } }
    else for (const r of m.vf || []) { const x = r[2]; if (x.k && x.r && x.r.length) n.add('gts_' + x.k); if (x.pre || x.fo) n.add('ga'); if (x.r && x.r.length) n.add('ge'); }
    if (m.ap) n.add('ap');
  }
  if ((fam.nm || []).length) n.add('nm'); if ((fam.pk || []).length) n.add('pk');
  return {n, he: he.length, gk: gk.length};
}
function rfHC(K, x){     /* a Hebrew / Aramaic card, the template's own (swH): frame, WC, passive arrows, weak bars, Aramaic band, add-on letters */
  const fm = x.fm || '', ar = x.ar || 0;
  return `<span class="kw${K.wkBox(x.wk || 0)}${K.wkFrame(fm)}${K.wkArC(ar, x.pp)}"${x.v ? ` title="${e(ref(x.v))}"` : ''}>${K.wkWC(fm)}${K.wkPP(x.pp)}${K.wkAr(ar)}<span class="heb${x.pa || x.wb ? ' wkpaw' : ''}"${K.wkMk(x.pa, x.wb)}>${K.wordH(x.h, x.red || [])}</span></span>`;
}
function rfGC(x){     /* a Greek form: tense stem in the sheets' tense colour, augment / reduplication / tense sign green, the ending red */
  const a = Array.from(x.f || ''); if (!x.r || !x.r.length || !x.k) return `<span class="ogk">${e(x.f)}</span>`;
  const inR = i => x.r.some(([s, t]) => i >= s && i < t), s0 = Math.min(...x.r.map(z => z[0])), s1 = Math.max(...x.r.map(z => z[1]));
  const pre = Array.from(x.pre || ''), fo = Array.from(x.fo || ''); let o = '', i = 0;
  const run = (t, cl) => { o += cl ? `<span class="${cl}">${e(t)}</span>` : e(t); };
  let lead = a.slice(0, s0).join(''), pi = lead.length - pre.join('').length;
  if (pre.length && lead.endsWith(pre.join(''))) { run(lead.slice(0, pi), ''); run(pre.join(''), 'ga'); } else run(lead, '');
  for (i = s0; i < s1; i++) run(a[i], inR(i) ? 'gts gts-' + x.k : '');
  let tail = a.slice(s1).join('');
  if (fo.length && tail.startsWith(fo.join(''))) { run(fo.join(''), 'ga'); tail = tail.slice(fo.join('').length); }
  run(tail, 'ge');
  return `<span class="ogk"${x.v ? ` title="${e(ref(x.v) + (x.c ? ' · ' + x.c : ''))}"` : ''}>${o}</span>`;
}
function rfChip(C, K, m, own){
  const hb = m.s[0] === 'H';
  const w = hb ? `<span class="kw${K.wkBox(m.k === 'n' ? 1 : 0)}"><span class="heb">${K.wordH(m.h || m.l, m.red || [])}</span></span>` : `<span class="ogk">${e(m.l)}</span>`;
  return `${w} <b>${m.s}</b>${m.tr ? ` <span class="otr">${e(m.tr)}</span>` : ''} “${e(m.g)}” · ${m.n} ${C.W('次', 'tokens')}${m.a ? ' · ' + C.link(m.a) : ''}`
    + (m.ap ? ` <span class="rfap" title="${e('Strong’s: ' + m.ap)}">Strong’s: apparently</span>` : '') + (own ? ` <span class="rfown">${C.W('本研究的字', 'this study’s word')}</span>` : '');
}
function rfBody(C, K, m, byS){
  const H = [], hb = m.s[0] === 'H', nm = s => byS[s] ? `${hb ? OP(byS[s].l) : OP(byS[s].l)} ${s}` : s;
  if (m.up && m.up.length) H.push(`<div class="rfrow"><span class="wdk">${C.W('出自（Strong’s）', 'From (Strong’s)')}</span> ${m.up.filter(p => !(m.pre || []).includes(p)).map(nm).join(' · ') || '—'}`
    + ((m.pre || []).length ? ` · <span class="wdk">${C.W('介系詞字首', 'prepositional prefix')}</span> ${(m.pl || []).map((l, i) => OP(l) + ' ' + m.pre[i]).join(' · ')}` : '') + '</div>');
  if (m.gs && m.gs.length > 1) H.push(`<div class="rfrow"><span class="wdk">${C.W('BHSA 把這個 Strong’s 字號分成不同字義（Strong’s 只算一個字號）：', 'BHSA splits this one Strong’s number by gloss (Strong’s counts one number):')}</span><div class="wdtw"><table class="wdtb"><tr><th>${C.W('BHSA 字義', 'BHSA gloss')}</th><th>${C.W('次數', 'count')}</th></tr>${m.gs.map(([g, n]) => `<tr><td>${e(g)}</td><td>${n}</td></tr>`).join('')}</table></div></div>`);
  const vf = m.vf || [];
  if (vf.length && hb) {
    const fs = RFFO.filter(f => vf.some(r => r[1] === f)).concat([...new Set(vf.map(r => r[1]))].filter(f => !RFFO.includes(f))), st = [...new Set(vf.map(r => r[0]))];
    H.push(`<div class="rfrow"><span class="wdk">${C.W('字幹 × 形式（BHSA；每格：次數與最常見的一個字形）', 'Stem × form (BHSA; each cell: the count and the commonest form)')}</span></div><div class="wdtw"><table class="wdtb"><tr><th>${C.W('字幹', 'Stem')}</th>${fs.map(f => `<th>${RFF[f] ? C.W(RFF[f][0], RFF[f][1]) : e(f)}</th>`).join('')}</tr>`
      + st.map(s => { const rs = vf.filter(r => r[0] === s), g = rs[0][3]; return `<tr><th>${K.wkVerb(e(RFS[s] || s), g)} <span class="wdk">${rs.reduce((a, r) => a + r[2], 0)}</span></th>${fs.map(f => { const r = rs.find(z => z[1] === f); return `<td>${r ? r[2] + '<br>' + rfHC(K, r[4]) : ''}</td>`; }).join('')}</tr>`; }).join('') + '</table></div>');
  } else if (vf.length) {
    H.push(`<div class="rfrow"><span class="wdk">${C.W('時態 · 語態 · 語氣（OpenGNT；每列：次數與最常見的一個字形）', 'Tense · voice · mood (OpenGNT; each row: the count and the commonest form)')}</span></div><div class="wdtw"><table class="wdtb"><tr><th>${C.W('形式', 'Form')}</th><th>${C.W('次數', 'count')}</th><th>${C.W('例', 'example')}</th><th></th></tr>`
      + vf.map(r => `<tr><td>${r[0].split('').map((c, i) => RFG[i] && RFG[i][c] ? C.W(RFG[i][c][0], RFG[i][c][1]) : e(c)).join(' · ')}</td><td>${r[1]}</td><td>${rfGC(r[2])}</td><td class="wdk">${r[2].v ? e(ref(r[2].v)) : ''}</td></tr>`).join('') + '</table></div>');
  } else if (m.ex) H.push(`<div class="rfrow"><span class="wdk">${C.W('最常見的字形', 'Commonest form')}</span> ${hb ? rfHC(K, m.ex) : rfGC(m.ex)} <span class="wdk">${m.ex.v ? e(ref(m.ex.v)) : ''}</span></div>`);
  if (m.lx && m.lx.length) H.push(`<div class="rfrow"><span class="wdk">${hb ? C.W('七十士譯本用來翻譯此字的希臘文（次數 · Dice）', 'Greek words the LXX uses for this word (count · Dice)') : C.W('七十士譯本中此字背後的希伯來文（次數 · Dice）', 'Hebrew words behind this word in the LXX (count · Dice)')}</span> `
    + m.lx.map(q => `${OP(q[1])} ${q[0]} <span class="wdk">${q[2]} · ${q[3]}</span>`).join(' · ') + '</div>');
  if (m.cg && m.cg.length) H.push(`<div class="rfrow"><span class="wdk">${C.W('對應字（Strong’s「corresponding to」）', 'Cognate (Strong’s “corresponding to”)')}</span> ${m.cg.map(c => OP(c[1]) + ' ' + c[0]).join(' · ')}</div>`);
  return H.join('') || `<div class="wdsm">${C.W('（沒有更多資料）', '(nothing more)')}</div>`;
}
function rfKey(C, K, nd){
  const line = k => { const v = RF_KEY[k] || ''; const [src, nm] = v.split(':'); return src === 'wk' ? C.W(K.WK_KEY.zh[nm] || '', K.WK_KEY.en[nm] || '') : RF_T[nm] ? C.W(RF_T[nm][0], RF_T[nm][1]) : ''; };
  const has = nm => [...nd.n].some(k => (RF_KEY[k] || '').split(':')[1] === nm), G = [];
  const grp = (zh, en, list, cls) => { const L = list.filter(has); if (L.length) G.push(`<div class="rfkl${cls ? ' ' + cls : ''}"><b>${C.W(zh, en)}</b></div>` + L.map(nm => `<div class="rfkl${cls ? ' ' + cls : ''}">${line(Object.keys(RF_KEY).find(k => RF_KEY[k].split(':')[1] === nm))}</div>`).join('')); };
  grp('希伯來文、亞蘭文（與逐字對照聖經同一圖例）', 'Hebrew, Aramaic (the interlinear’s own key)', RF_KL.he, '');
  grp('希臘文（希臘文文法講義的圖例）', 'Greek (the Greek grammar sheets’ key)', RF_KL.gk, 'rfgk');
  grp('本框', 'This box', RF_KL.all, '');
  return G.length ? `<details class="rfkey"><summary>${C.W('圖例', 'Key')}</summary>${G.join('')}</details>` : '';
}
/* WSCORE_1229 (BILIT_1229): the two-letter core, a memory aid (a hypothesis, not agreed): groups only from a named held source; 候選 = a candidate
   shown only where a lexicon gloss holds the source's own sense word (wsroot_2026-12-29/tools/wscore_data.py; fam.bc from wscore_site.fam_bc) */
const RFBC_CSS = '.wsrf details.rfbc{margin:.5rem 0;border:1.5px dashed #8a6d3b;border-radius:8px;padding:.25rem .6rem;background:#fffaf0}.wsrf details.rfbc>summary{font-weight:600;color:#6b4f1d;cursor:pointer}.wsrf .rfbcg{margin:.4rem 0;padding:.3rem 0;border-top:1px solid #ead9b8}.wsrf .rfbch{font-weight:700;color:#6b4f1d}.wsrf .rfbcr{margin:.12rem 0 .12rem .6rem}.wsrf .rfbcc{display:inline-block;border:1px solid #b07a1a;color:#8a5a00;border-radius:4px;padding:0 .25rem;font-size:.82em;margin-right:.25rem}.wsrf .rfbcq{font-size:.86em;color:#554;margin:.1rem 0 .1rem .6rem}.wsrf .rfbcin{font-weight:700}';
function rfCore(C, fam){
  const B = fam.bc, inF = new Set(fam.m.concat(fam.nm || []).map(z => z.s).concat([fam.r]));
  const who = m => `${OP(m.l)} <b>${m.s}</b>${m.tr ? ` <span class="otr">${e(m.tr)}</span>` : ''} “${e(m.g)}” · ${m.n} ${C.W('次', 'tokens')}${inF.has(m.s) ? ` · <span class="rfbcin">${C.W('本家族', 'this family')}</span>` : ''} · ${m.a ? C.link(m.a) : `<a class="wdk rfq" href="#q=${e(m.s)}" title="${e('搜尋全部 Search everything: ' + m.s)}">${C.W('尚無研究', 'no study yet')} · Strong’s ${m.s}</a>`/* RFQ_1229 */}`;
  const sn = k => { const s = B.src[k] || [k, k]; return C.W(s[0], s[1]); };
  const H = [`<div class="wdcap">${C.W('這是幫助記憶的方法，不是字源推導。各文法書都同意聖經希伯來文的動詞是三個字母的字根；「兩個字母的核心」是歷史上的一個假說，學界未有共識。下面每一組都出自一本具名的書；組員是書中列出、並在 BHSA 中找到的字根。', 'A memory aid, not a derivation. The grammars agree that the Biblical Hebrew verb is triliteral; the two-letter core is a historical hypothesis, not agreed. Each group below comes from a named book; its members are the roots that book lists, found in BHSA.')}</div>`];
  for (const c of B.c) {
    const sense = c.srcs.map(s => s.sense).filter(Boolean)[0];
    H.push(`<div class="rfbcg" data-core="${e(c.id)}"><div class="rfbch">${C.W('核心', 'Core')} ${OP(c.core)} · ${sense ? C.W(c.zh || e(sense), e(sense)) : C.W('來源未說明共同意思', 'the source names no shared sense')}</div>`
      + c.m.map(m => `<div class="rfbcr">${who(m)}</div>`).join('')
      + c.cand.map(m => `<div class="rfbcr rfbccand"><span class="rfbcc">候選 candidate</span>${who(m)} <span class="wdk">${C.W('字典釋義含來源的意思詞：', 'lexicon gloss holds the source’s sense word: ')}${e((m.why || []).join(', '))}</span></div>`).join('')
      + c.srcs.map(s => `<div class="rfbcq rfbcsrc">${C.W('來源', 'Source')}: ${sn(s.src)} · ${e(s.loc)} · “${e(s.quote)}”</div>`).join('') + '</div>');
  }
  H.push((B.caution || []).map(q => `<div class="rfbcq">${C.W('文法家的提醒', 'The grammarians’ caution')} (${e(q.loc)}): “${e(q.quote)}”</div>`).join(''));
  return `<style>${RFBC_CSS}</style><details class="rfbc"><summary>${C.W('兩字母核心：記憶法（假說，學界未有共識）', 'Two-Letter Core: a Memory Aid (a hypothesis, not agreed)')} (${B.c.length})</summary>${H.join('')}</details>`;
}
/* /WSCORE_1229 */
function rfView(C, K, s, fam, src){
  const byS = {}, own = new Set(C.x.w || []); fam.m.concat(fam.nm || []).forEach(z => byS[z.s] = z);
  const nd = rfNeed(fam), H = [], root = byS[fam.r], me = byS[s];
  const mem = (z, open) => `<details class="rfmem${z.s[0] === 'G' ? ' rfgk' : ''}" data-s="${z.s}"${open ? ' open' : ''}><summary>${rfChip(C, K, z, own.has(z.s))}</summary><div class="rfb"></div></details>`;
  const path = []; let cur = me;
  while (cur && path.length < 8) { path.push(cur.s); const up = (cur.up || []).filter(p => byS[p] && !path.includes(p) && !(cur.pre || []).includes(p)); cur = up.length ? byS[up[0]] : null; }
  H.push(`<div class="wdcap"><b>${C.W('字根', 'Root')}</b> → <b>${C.W('字幹', 'Stem')}</b> → <b>${C.W('形式', 'Form')}</b>: ${s[0] === 'H' ? C.W('希伯來文、亞蘭文：字根（多為三個字母）→ 建在字根上的字幹（動詞的 binyan：Qal、Niphal、Piel、Pual、Hiphil、Hophal、Hithpael；亞蘭文 Peal、Pael、Haphel 等）→ 各個形式。', 'Hebrew, Aramaic: the root (usually three letters) → the stems built on it (the verb’s binyanim: Qal, Niphal, Piel, Pual, Hiphil, Hophal, Hithpael; Aramaic Peal, Pael, Haphel …) → the forms.')
    : C.W('希臘文：字根（家族的源頭字，依 Strong’s）→ 字幹（時態字幹、名詞字幹；加上字尾或介系詞字首成字）→ 各個形式。更深的字根只依標準文法與字典。', 'Greek: the root (the family’s source word, by Strong’s) → the stems (tense stems, noun stems; with word-making suffixes and prepositional prefixes) → the forms. A deeper root only from a standard grammar or lexicon.')}</div>`);
  H.push(`<div class="rfrow rfroot"><span class="wdk">${C.W('字根', 'Root')}</span> ${root ? rfChip(C, K, root, own.has(root.s)) : e(fam.r)}${root && root.rt ? ` · <span class="wdk">${C.W('字根字母', 'root letters')}</span> ${OP(root.rt)}` : ''}</div>`);
  if (path.length > 1) H.push(`<div class="rfrow"><span class="wdk">${C.W('本研究的字到字根', 'This study’s word to its root')}</span> ${path.map(p => OP(byS[p].l) + ' ' + p).join(' ← ')}</div>`);
  H.push(`<div class="wdcap">${C.W('家族', 'Family')}: ${fam.m.length} ${C.W('個字', 'words')} · ${fam.n} ${C.W('次', 'tokens')}${(fam.nm || []).length ? ' · ' + C.W('另有名字 ', 'and names ') + fam.nm.length : ''}${(fam.pk || []).length ? ' · ' + C.W('可能的親屬 ', 'possible kin ') + fam.pk.length : ''}</div>`);
  for (const [k, list, shown, tok] of fam.gr) {
    const ord = list.filter(x => own.has(x)).concat(list.filter(x => !own.has(x))), n0 = Math.max(shown, list.filter(x => own.has(x)).length);
    const a = ord.slice(0, n0), b = ord.slice(n0);
    H.push(`<div class="rfg"><div class="rfgh">${C.W(RFK[k][0], RFK[k][1])} (${list.length} · ${tok} ${C.W('次', 'tokens')})</div>${a.map(x => mem(byS[x], x === s)).join('')}`
      + (b.length ? `<details class="rfmore"><summary>${C.W('更多', 'More')} (${b.length} · ${b.reduce((t, x) => t + byS[x].n, 0)} ${C.W('次', 'tokens')})</summary>${b.map(x => mem(byS[x], false)).join('')}</details>` : '') + '</div>');
  }
  if (!fam.m.length) H.push(`<div class="wdsm">${C.W('（家族中沒有名字以外的字）', '(no words in the family besides names)')}</div>`);
  if ((fam.nm || []).length) H.push(`<details class="rfnm"${fam.nm.some(z => own.has(z.s)) ? ' open' : ''}><summary>${C.W('名字', 'Names')} (${fam.nm.length} · ${fam.nn} ${C.W('次', 'tokens')})</summary>${fam.nm.map(z => mem(z, z.s === s)).join('')}</details>`);
  if ((fam.pk || []).length) H.push(`<details class="rfpk"><summary>${C.W('可能的親屬', 'Possible Kin')} (${fam.pk.length})</summary>${fam.pk.map(q => `<div class="rfpkr${q.s[0] === 'G' ? ' rfgk' : ''}">${OP(q.l)} <b>${q.s}</b> “${e(q.g)}” · ${q.n} ${C.W('次', 'tokens')} · `
    + (q.d === 'up' ? `${C.W('成員', 'member')} ${q.via} ${C.W('或許出自此字', 'perhaps comes from this word')}` : `${C.W('此字或許出自成員', 'this word perhaps comes from member')} ${q.via}`) + ` <span class="wdk">Strong’s: ${e(q.txt)}</span>${q.a ? ' · ' + C.link(q.a) : ''}</div>`).join('')}</details>`);
  if (fam.bc && (fam.bc.c || []).length) H.push(rfCore(C, fam));   /* WSCORE_1229 */
  H.push(rfKey(C, K, nd));
  H.push(`<div class="wdsrc">${C.W('資料：', 'Source: ')}${e(src || '')}</div>`);
  return {html: H.join(''), byS};
}
function rfFonts(C, K){ if (document.getElementById('wsrffonts')) return; const st = document.createElement('style'); st.id = 'wsrffonts';
  st.textContent = K.fonts.map(f => f.replace(/url\("fonts\//g, 'url("' + C.base + 'wk/')).join(''); document.head.appendChild(st); }
function rfWire(box, C, d){
  const o = box.querySelector('[data-rf]'); if (!o) return; const s = o.dataset.rf;
  const none = () => { o.innerHTML = `<div class="wdsm">${C.W('（這個字還沒有字根家族資料。）', '(No root-family data for this word yet.)')}</div>`; };
  const go = () => { const idx = D.rfidx, K = window.WKD, r = idx && !idx.err ? idx[s] : null; if (!r || !K) return none();
    WSDR.load(C.base, 'rf_' + r, () => { const fam = D['rf_' + r]; if (!fam || fam.err) return none();
      rfFonts(C, K); const v = rfView(C, K, s, fam, (D.rfidx && D.rfidx._src) || 'rootfam777.json (BTB lexicon, Strong’s derivations; BHSA; OpenGNT 3.3; lemma_stats lxx_top: BTB LXX, ABP Strong’s, Daniel = Theodotion)');
      o.innerHTML = '<style>' + K.css + K.gcss + RF_CSS + '</style>' + v.html; o.dataset.ok = r;
      const arrows = el => { try { K.wkArrows(el); } catch (x) {} };
      const fill = dt => { const b = dt.querySelector(':scope > .rfb'); if (b && !b.dataset.ok) { b.dataset.ok = 1; b.innerHTML = rfBody(C, K, v.byS[dt.dataset.s], v.byS); } arrows(dt); };
      o.querySelectorAll('details').forEach(dt => dt.addEventListener('toggle', () => { if (!dt.open) return; if (dt.classList.contains('rfmem')) fill(dt); else arrows(dt); }));
      o.querySelectorAll('details.rfmem[open]').forEach(fill);
      const sd = o.closest('details'); if (sd) sd.addEventListener('toggle', () => { if (sd.open) arrows(o); });
    }); };
  let left = 2; const one = () => { if (--left === 0) go(); };
  WSDR.load(C.base, 'rfidx', one); WSDR.load(C.base, 'wkdraw', one);
}
/* /ROOTFAM_1229 */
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
  try { rfWire(box, C, d); } catch (z) { console.warn('WSROOT', z); }   /* ROOTFAM_1229 */
  const show = (k, html) => { const o = box.querySelector(`[data-out="${k}"]`); if (!o) return; o.hidden = false; o.innerHTML = html; if (C.verses) C.verses(o); };
  box.querySelectorAll('rect.b[data-k]').forEach(r => r.onclick = () => { const [v, i] = (r.dataset.k || '').split(':'); if (!v) return; const row = (d.ver[v] || [])[+i]; if (!row) return;
    show(v === 'gk' || v === 'he' ? 'br' : 'ver', `<b>${e(VN[v] ? C.W(VN[v][0], VN[v][1]) : v)} · ${e(row[0])} (${row[1]})</b><br>${vlist(C, row[2], row[1])}`); });
  box.querySelectorAll('tr[data-br]').forEach(t => t.onclick = () => { const r = d.bridge.top[+t.dataset.br]; show('br', `<b>${OP(r[1])} ${r[0]}</b><br>${vlist(C, r[8], r[8].length)}`); });
  box.querySelectorAll('tr[data-pr]').forEach(t => t.onclick = () => { const q = d.pairs[t.dataset.pr] || {}; if (!q.rows || !q.n) return show('pr', C.W('（無共同經節）', '(no shared verses)'));
    show('pr', `<div class="wdtw"><table class="wdtb"><tr><th></th>${q.cols.map(c => `<th>${e(c)}</th>`).join('')}</tr>${q.rows.map((r, i) => `<tr><th>${e(r)}</th>${q.m[i].map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>n ${q.n}${q.chi2 != null ? ' · χ² ' + q.chi2 + ' (df ' + q.df + ')' : ''}`); });
}
})();
