/* Forge des Héros — Forme sauvage du druide (règles 2024 / SRD 5.2)
   Formes connues : 4 (niv. 2), 6 (niv. 4), 8 (niv. 8). FP max : 1/4, 1/2 (niv. 4), 1 (niv. 8) ; vol au niv. 8.
   Durée : niveau ÷ 2 heures. PV temporaires : niveau de druide. Cercle de la Lune (niv. 3) : FP max niveau ÷ 3,
   CA au moins 13 + Sagesse, PV temporaires 3 × niveau. */

function crTxt(n) { return n === 0.125 ? "1/8" : n === 0.25 ? "1/4" : n === 0.5 ? "1/2" : String(n); }
function isMoon(b) { return b.cls === "druide" && b.level >= 3 && b.subHb === "hb_phb_druide_lune"; }
/* p.wsHouse = { on, cr } : règle maison du MJ, toutes les créatures jusqu’au FP choisi */
const WS_HOUSE_CR = [0.25, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function wildRules(b, p) {
  if (b.cls !== "druide" || b.level < 2) return null;
  const L = b.level, moon = isMoon(b);
  const base = L >= 8 ? 1 : L >= 4 ? 0.5 : 0.25;
  const std = moon ? Math.max(base, Math.floor(L / 3)) : base;
  const house = p && p.wsHouse && p.wsHouse.on ? p.wsHouse : null;
  return {
    house: !!house, any: !!house, std,
    known: L >= 8 ? 8 : L >= 4 ? 6 : 4,
    cr: house ? (+house.cr || std) : std,
    fly: L >= 8,
    hours: Math.floor(L / 2),
    thp: moon ? 3 * L : L,
    moon,
    spells: L >= 18,
  };
}
const flies = (m) => /\b(vol|fly)\b/i.test(m.sp || "");
const isBeast = (m) => /^(bête|beast)$/i.test(m.ty);
const wildOk = (m, r) => (r.any || isBeast(m)) && crNum(m.cr) <= r.cr && (r.fly || !flies(m));
function wildEligible(b, p) {
  const r = wildRules(b, p);
  if (!r || typeof MONSTERS === "undefined") return [];
  return Object.entries(MONSTERS).filter(([, m]) => wildOk(m, r))
    .sort((x, y) => crNum(y[1].cr) - crNum(x[1].cr) || x[1].n.localeCompare(y[1].n, "fr"));
}
/* Force, Dextérité, Constitution de la bête ; sauvegarde : le meilleur bonus */
function wildAbil(s, m, a) {
  const i = ABK.indexOf(a), v = mod(m.ab[i]), sv = s.saves.find((x) => x.k === a);
  return { v, score: m.ab[i], pr: sv.pr, sv: Math.max(sv.v, v + (sv.pr ? s.pb : 0)) };
}
/* PV temporaires d’une forme : règle maison par forme (p.formHp), sinon la règle normale */
function formHp(p, r, k) { const v = p.formHp && p.formHp[k]; return v != null && v !== "" && !isNaN(+v) ? +v : r.thp; }
function wildAC(ch, s, m) { return wildRules(ch.b, ch.p).moon ? Math.max(m.ac, 13 + s.m.sag) : m.ac; }

/* bloc de la bête : caractéristiques physiques de la bête, mentales du druide */
function wildCard(ch, s, m, k) {
  const mods = m.ab.map((v) => mod(v));
  const abil = ABK.map((a, i) => {
    const mine = i >= 3, v = mine ? s.m[a] : mods[i], score = mine ? s.ab[a] : m.ab[i];
    const sv = s.saves.find((x) => x.k === a), svb = Math.max(sv.v, mine ? sv.v : mods[i] + (sv.pr ? s.pb : 0));
    return `<div class="${mine ? "mine" : "beast"}"><span class="lbl">${ABIL[a].s}</span><button class="sb-roll" data-a="r20" data-l="${esc(m.n)} — ${ABIL[a].n}" data-m="${v}">${sg(v)}</button><small>${score} · JS <button class="sb-roll" data-a="r20" data-l="${esc(m.n)} — sauvegarde de ${ABIL[a].n}" data-m="${svb}">${sg(svb)}</button></small></div>`;
  }).join("");
  const sec = (title, arr) => (arr && arr.length ? `<h4 class="sb-h">${title}</h4>${arr.map(([n, d]) => `<p class="sb-p"><b>${esc(n)}.</b> ${sbText(d, m.n + " — " + n.replace(/ \(.*$/, ""))}</p>`).join("")}` : "");
  const r = wildRules(ch.b, ch.p);
  return `<div class="wild-card">
    <div class="wild-head"><span class="wild-ic">${ICON.paw}</span><div><span class="eyebrow">Forme sauvage · FP ${esc(m.cr)}</span><h3>${esc(m.n)}</h3></div><button class="btn small ghost" data-a="wsEnd">Reprendre ma forme</button></div>
    <div class="sb-vit"><div><span class="lbl">CA</span><b>${wildAC(ch, s, m)}</b>${r.moon && wildAC(ch, s, m) > m.ac ? "<small>Lune</small>" : ""}</div>
      <div><span class="lbl">PV temp.</span><b>${ch.p.temp || 0}</b><small>sur ${formHp(ch.p, r, k)}</small></div>
      <div><span class="lbl">Taille</span><b class="sm">${esc(m.sz)}</b></div></div>
    <p class="sb-speed"><span class="lbl">Vitesse</span> ${esc(distTxt(m.sp))}${m.sen ? ` · <span class="lbl">Sens</span> ${esc(distTxt(m.sen))}` : ""}</p>
    <div class="ro-abil wild-abil">${abil}</div>
    ${m.sk ? `<p class="small"><span class="lbl">Compétences de la bête</span> ${m.sk.map(([sk, v]) => `${SKILLS[sk].n} <button class="sb-roll" data-a="r20" data-l="${esc(m.n)} — ${SKILLS[sk].n}" data-m="${v}">${sg(v)}</button>`).join(", ")}</p>` : ""}
    ${sec("Actions", m.act)}${sec("Actions bonus", m.ba)}${sec("Traits", m.tr)}
    <details class="wild-rules"><summary>Règles sous forme sauvage</summary><ul class="small">
      <li>Vous gardez vos points de vie et vos dés de vie, votre Intelligence, Sagesse et Charisme, vos aptitudes de classe, vos langues et vos dons. Les PV temporaires (${formHp(ch.p, r, k)}) s’absorbent en premier.</li>
      <li>Force, Dextérité et Constitution sont celles de la bête. Pour un jet de sauvegarde ou de compétence, prenez le meilleur bonus entre le vôtre et celui de la bête.</li>
      <li>${r.spells ? "Vous pouvez lancer des sorts (sauf composante matérielle coûteuse)." : "Vous ne pouvez pas lancer de sorts, mais la concentration en cours continue."}</li>
      <li>La forme dure ${r.hours} heure${r.hours > 1 ? "s" : ""}. Vous la quittez par une action bonus, à 0 PV, si vous êtes neutralisé ou en reprenant une Forme sauvage.</li>
    </ul></details>
  </div>`;
}

/* panneau complet : utilisations, formes connues, ou la bête si transformé */
function wildPanel(ch, s, cls) {
  const b = ch.b, p = ch.p, r = wildRules(b, p);
  if (!r) return "";
  if (typeof srdLoad === "function") srdLoad();
  const res = s.resources.find((x) => x.k === "ws"), left = res ? res.max - (p.res.ws || 0) : 0;
  const ready = typeof MONSTERS !== "undefined";
  const cur = p.wild && ready && MONSTERS[p.wild.k];
  if (cur) return `<section class="panel wild-panel on ${cls || ""}">${wildCard(ch, s, cur, p.wild.k)}</section>`;
  const forms = (p.forms || []).filter((k) => !ready || MONSTERS[k]);
  const row = (k) => { const m = MONSTERS[k], ok = wildOk(m, r), hp = formHp(p, r, k), custom = p.formHp && p.formHp[k] != null; return `<div class="wild-form ${ok ? "" : "off"}"><div><b>${esc(m.n)}</b><span class="mute small">FP ${esc(m.cr)} · CA ${wildAC(ch, s, m)} · ${esc(distTxt(m.sp))}${ok ? "" : " · hors de portée"}</span>
      <label class="ws-hp ${custom ? "custom" : ""}"><span>PV temporaires</span><input type="number" inputmode="numeric" min="0" max="999" data-ws-hp="${k}" value="${hp}" aria-label="PV temporaires sous forme de ${esc(m.n)}">${custom ? `<button class="mini" data-a="wsHpReset" data-k="${k}" title="Revenir à la règle normale (${r.thp})">↺</button>` : ""}</label></div><button class="btn small primary" data-a="wsGo" data-k="${k}" ${left > 0 && ok ? "" : "disabled"}>Se transformer</button></div>`; };
  return `<section class="panel wild-panel ${cls || ""}">
    <div class="adv-head"><h3 class="ph">${ICON.paw}Forme sauvage</h3><span class="pill">${left}/${res ? res.max : 0}</span></div>
    <p class="mute small">Action bonus · ${r.house ? `<b class="ws-house-tag">Règle maison</b> créature` : "bête"} de FP ${crTxt(r.cr)} maximum${r.fly ? "" : ", sans vitesse de vol"} · ${r.hours} h · ${r.thp} PV temporaires${r.moon ? " · Cercle de la Lune" : ""}</p>
    ${!ready ? srdWait("des bêtes") : forms.length ? forms.map(row).join("") : `<p class="mute small">Choisissez d’abord les bêtes que vous connaissez (${r.known} maximum).</p>`}
    <div class="row-btns"><button class="btn small ghost" data-a="wsForms">Mes formes connues (${forms.length}/${r.known})</button></div>
  </section>`;
}

/* choix des formes connues */
function wildModal(ch, m) {
  const b = ch.b, p = ch.p, r = wildRules(b, p);
  if (!r) return "";
  const forms = p.forms || [];
  return `<h3>Formes connues</h3>
    <p class="mute">Vous connaissez ${r.known} formes ${r.house ? "de créature" : "de bête"} (FP ${crTxt(r.cr)} maximum${r.fly ? "" : ", sans vol"}). Vous pouvez en changer une à chaque repos long. ${forms.length}/${r.known} choisies.</p>
    <div class="ws-house ${r.house ? "on" : ""}">
      <label class="ws-house-sw"><input type="checkbox" id="wsHouseOn" ${r.house ? "checked" : ""}><span><b>Règle maison du MJ</b><small>Autoriser toutes les créatures du bestiaire (ours-hibou…), pas seulement les bêtes. À activer seulement avec l’accord du MJ.</small></span></label>
      ${r.house ? `<label class="field"><span>FP maximum fixé par le MJ</span><select id="wsHouseCr">${WS_HOUSE_CR.map((c) => `<option value="${c}" ${c === r.cr ? "selected" : ""}>${crTxt(c)}${c === r.std ? " (règle normale)" : ""}</option>`).join("")}</select></label>` : ""}
    </div>
    <label class="field"><span>Rechercher</span><input id="wsQ" value="${esc(S.wsQ || "")}" placeholder="Loup, ours, araignée…" autocomplete="off"></label>
    <div class="mi-list" id="wsList">${wildRows(ch)}</div>`;
}
function wildRows(ch) {
  if (typeof MONSTERS === "undefined") return srdWait("des bêtes");
  const forms = ch.p.forms || [], q = normQ(S.wsQ);
  const list = wildEligible(ch.b, ch.p).filter(([, x]) => !q || normQ(x.n).includes(q) || (x.en && normQ(x.en).includes(q)));
  return list.slice(0, 80).map(([k, x]) => { const on = forms.includes(k); return `<button class="mi-row wild-pick ${on ? "on" : ""}" data-a="wsToggle" data-k="${k}" aria-pressed="${on}"><b>${esc(x.n)}</b><span class="mute small">${isBeast(x) ? "" : esc(x.ty) + " · "}FP ${esc(x.cr)} · CA ${x.ac} · ${x.hp} PV · ${esc(distTxt(x.sp))}</span><span class="mi-plus">${on ? ICON.check : ICON.plus}</span></button>`; }).join("") || '<p class="mute small">Aucune créature ne correspond.</p>';
}

function wildAct(a, d, ch) {
  if (!ch) return false;
  const p = ch.p, r = wildRules(ch.b, ch.p);
  switch (a) {
    case "wsForms": S.wsQ = ""; S.modal = { k: "wsForms" }; return true;
    case "wsToggle": {
      p.forms = p.forms || [];
      if (p.forms.includes(d.k)) p.forms = p.forms.filter((k) => k !== d.k);
      else if (p.forms.length >= r.known) { toast(`Vous connaissez déjà ${r.known} formes : retirez-en une d’abord.`); return true; }
      else p.forms.push(d.k);
      saveSoon(ch); return true;
    }
    case "wsGo": {
      const s = compute(ch.b, p), res = s.resources.find((x) => x.k === "ws");
      if (!res || res.max - (p.res.ws || 0) <= 0) { toast("Plus d’utilisation de Forme sauvage : un repos court en rend une."); return true; }
      p.res.ws = (p.res.ws || 0) + 1;
      p.wild = { k: d.k };
      const hp = formHp(p, r, d.k);
      p.temp = Math.max(p.temp || 0, hp);
      S.modal = null; saveSoon(ch);
      toast(`Vous prenez la forme : ${MONSTERS[d.k].n}. +${hp} PV temporaires.`);
      return true;
    }
    case "wsHpReset": if (p.formHp) delete p.formHp[d.k]; saveSoon(ch); toast(`PV temporaires : règle normale (${r.thp}).`); return true;
    case "wsEnd": p.wild = null; saveSoon(ch); toast("Vous reprenez votre forme normale."); return true;
  }
  return false;
}
document.addEventListener("input", (e) => {
  if (e.target.id !== "wsQ") return;
  S.wsQ = e.target.value;
  const ch = typeof curChar === "function" && curChar(), l = $("#wsList");
  if (ch && l) l.innerHTML = wildRows(ch);
});

document.addEventListener("change", (e) => {
  const id = e.target.id;
  if (id !== "wsHouseOn" && id !== "wsHouseCr") return;
  const ch = typeof curChar === "function" && curChar();
  if (!ch) return;
  const p = ch.p, std = wildRules(ch.b).std;
  p.wsHouse = p.wsHouse || { on: false, cr: std };
  if (id === "wsHouseOn") { p.wsHouse.on = e.target.checked; if (!p.wsHouse.cr) p.wsHouse.cr = std; toast(p.wsHouse.on ? "Règle maison activée : toutes les créatures sont proposées." : "Règle normale : seulement les bêtes."); }
  else p.wsHouse.cr = +e.target.value;
  saveSoon(ch); render();
});

/* Attaques de la bête, lues dans son bloc : « Jet d’attaque au corps à corps : +7, allonge 1,5 m. Touché : 14 (2d8 + 5) dégâts tranchants. » */
function wildAttacks(m) {
  const out = [];
  (m.act || []).concat(m.ba || []).forEach(([n, d]) => {
    const a = /(?:Jet d[’']attaque|Attack Roll)[^:]*:\s*([+−-]\s*\d+)(?:\s*\([^)]*\))?\s*,\s*(.+?)\.?\s*(?:Touché|Hit)\s*:\s*(.*)$/i.exec(d || "");
    if (!a) return;
    const hit = +a[1].replace(/\s/g, "").replace("−", "-");
    const dmg = [];
    const rx = /(?:\d+\s*\((\d+d\d+(?:\s*[+−–-]\s*\d+)?)\)|\b(\d+))\s*(?:dégâts?\s+(?:de\s+|d[’'])?([A-Za-zÀ-ÿ]+)|([A-Za-z]+)\s+damage)/gi;
    let mm;
    while ((mm = rx.exec(a[3]))) dmg.push({ e: (mm[1] || mm[2]).replace(/\s/g, "").replace(/[−–]/, "-"), ty: (mm[3] || mm[4] || "").toLowerCase() });
    const firstEnd = a[3].search(/\.\s/);
    const note = firstEnd > 0 ? a[3].slice(firstEnd + 1).trim() : "";
    out.push({ n: n.replace(/\s*\(.*\)$/, ""), hit, reach: a[2].trim(), dmg, note, bonus: (m.ba || []).some((x) => x[0] === n) });
  });
  const multi = (m.act || []).find(([n]) => /^(Attaques multiples|Multiattack)/i.test(n));
  return { list: out, multi: multi ? multi[1] : "" };
}
function wildAtkRows(ch, m) {
  const { list, multi } = wildAttacks(m);
  const rows = list.map((x) => `<div class="atk wild-atk">
    <div class="atk-name"><b>${ICON.paw}${esc(x.n)}</b><span class="mute small">${esc(distTxt(x.reach))}${x.bonus ? " · action bonus" : ""}${x.note ? " · " + esc(x.note.length > 90 ? x.note.slice(0, 88) + "…" : x.note) : ""}</span></div>
    <button class="rb hit" data-a="r20" data-l="${esc(m.n)} — ${esc(x.n)}" data-m="${x.hit}">${sg(x.hit)}</button>
    ${x.dmg.map((g, i) => `<button class="rb dmg ${i ? "alt" : ""}" data-a="rDmg" data-l="${esc(m.n)} — ${esc(x.n)}${g.ty ? " (" + esc(g.ty) + ")" : ""}" data-e="${esc(g.e)}">${esc(g.e)}<small>${esc(g.ty)}</small></button>`).join("")}
  </div>`).join("");
  return (multi ? `<p class="chipline wild-multi">${ICON.paw}${esc(multi)}</p>` : "") + rows;
}

/* PV temporaires propres à une forme (règle de table) */
document.addEventListener("change", (e) => {
  const k = e.target.dataset && e.target.dataset.wsHp;
  if (!k) return;
  const ch = typeof curChar === "function" && curChar();
  if (!ch) return;
  const v = Math.max(0, Math.min(999, parseInt(e.target.value, 10) || 0));
  ch.p.formHp = ch.p.formHp || {};
  ch.p.formHp[k] = v;
  saveSoon(ch); render();
  toast(`${MONSTERS[k] ? MONSTERS[k].n : "Forme"} : ${v} PV temporaires à la transformation.`);
});
