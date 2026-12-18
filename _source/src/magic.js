/* Forge des Héros — effets des objets magiques lus dans leur description :
   bonus aux attaques de sorts, au DD, aux sauvegardes, à la CA (bâtons), résistances, charges et sorts lancés grâce à l’objet.
   Chaque effet garde le nom de l’objet qui l’accorde, pour l’afficher partout où il compte. */

function magicOf(i) {
  if (!i || !i.ref) return null;
  if (i.ref.startsWith("mi:")) { const x = typeof MAGIC_ITEMS !== "undefined" && MAGIC_ITEMS[i.ref.slice(3)]; return x ? { n: x.n, d: x.d || "", h: x.h || "", at: x.at } : null; }
  if (i.ref.startsWith("hb:")) { const x = typeof HBITEMS !== "undefined" && HBITEMS[i.ref.slice(3)]; return x ? { n: x.n, d: x.d || "", h: x.kind || "", at: x.at } : null; }
  return null;
}
const rxEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
let SPELL_BY_NAME = null;
function spellByName() {
  if (SPELL_BY_NAME) return SPELL_BY_NAME;
  SPELL_BY_NAME = Object.entries(SPELLS).map(([id, s]) => [gNorm(s.n), id, s.n]).sort((a, b) => b[0].length - a[0].length);
  return SPELL_BY_NAME;
}
/* sorts lancés grâce à l’objet : table « Sorts et coût en charges : Peau d’écorce 2 · … », ou « lancer Boule de feu (sauvegarde DD 15) grâce à elle » */
function itemSpells(d) {
  const out = [];
  const tbl = /(?:coût en charges\s*:|Charge\s*Cost)([^\n]*)/i.exec(d);
  if (tbl) {
    let rest = gNorm(tbl[1]);
    spellByName().forEach(([nn, id]) => {
      const mt = new RegExp(rxEsc(nn) + "\\s*(\\d+)").exec(rest);
      if (mt) { out.push({ id, cost: +mt[1] }); rest = rest.replace(mt[0], " "); }
    });
  }
  const one = /(?:lancer|cast)\s+(?:le sort\s+)?([^(.,]+?)\s*(?:\((?:sauvegarde\s+)?(?:DD|save DC)\s*(\d+)\)\s*)?(?:grâce à|from it)/i.exec(d);
  if (one) {
    const nn = gNorm(one[1]), hit = spellByName().find(([n]) => n === nn);
    if (hit && !out.some((x) => x.id === hit[1])) {
      const max = /(?:jusqu[’']à|no more than)\s+(\d+)\s+charges/i.exec(d);
      out.push({ id: hit[1], cost: 1, dc: one[2] ? +one[2] : null, upTo: max ? +max[1] : null });
    }
  }
  return out;
}
function itemFx(i) {
  const x = magicOf(i);
  if (!x || !x.d) return null;
  const d = x.d, g = gearOf(i);
  const fx = { uid: i.uid, n: itemName(i), at: !!i.at, att: !!i.att, eq: !!i.eq, base: g.base, spellAtk: 0, spellDc: 0, saves: 0, ac: 0, res: [], charges: 0, regain: "", spells: [] };
  // phrase par phrase : un bonus « +N » et ce sur quoi il porte
  d.split(/(?<=[.!?])\s+|\n/).forEach((t) => {
    const mt = /\+(\d)/.exec(t);
    if (!mt) return;
    const v = +mt[1];
    if (/attaque de sorts|spell attack/i.test(t)) fx.spellAtk = Math.max(fx.spellAtk, v);
    if (/DD de sauvegarde des sorts|spell save DC/i.test(t) && !/avec votre DD|using your spell save DC/i.test(t)) fx.spellDc = Math.max(fx.spellDc, v);
    // CA et sauvegardes des objets portés (cape, anneau) : déjà comptés par l’équipement ; ici, ceux d’une arme ou d’un bâton tenu
    if (g.base) {
      if (/jets de sauvegarde|saving throws/i.test(t) && !/contre|against/i.test(t)) fx.saves = Math.max(fx.saves, v);
      if (/classe d[’']armure|Armor Class/i.test(t)) fx.ac = Math.max(fx.ac, v);
    }
  });
  let mt; const rr = /résistance aux dégâts (?:de |d[’'])?([A-Za-zÀ-ÿ]+)|Resistance to ([A-Za-z]+) damage/gi;
  while ((mt = rr.exec(d))) { const r = (mt[1] || mt[2]).toLowerCase(); if (!fx.res.includes(r)) fx.res.push(r); }
  const ch = /(\d+)\s+charges/i.exec(d);
  if (ch) fx.charges = +ch[1];
  const rg = /(?:regagne|regains)\D*?(\d+d\d+(?:\s*\+\s*\d+)?)/i.exec(d);
  if (rg) fx.regain = rg[1].replace(/\s/g, "");
  fx.spells = itemSpells(d).sort((x, y) => x.cost - y.cost || SPELLS[x.id].n.localeCompare(SPELLS[y.id].n, "fr"));
  // actif : harmonisé s’il le faut ; une arme ou un bâton doit être en main (équipé)
  fx.active = (!i.at || !!i.att) && (!g.base || !!i.eq);
  fx.why = i.at && !i.att ? "à harmoniser" : g.base && !i.eq ? "à prendre en main (équiper)" : "";
  const any = fx.spellAtk || fx.spellDc || fx.saves || fx.ac || fx.res.length || fx.charges || fx.spells.length;
  return any ? fx : null;
}
function itemFxAll(inv) { return (inv || []).map(itemFx).filter(Boolean); }
function chargesLeft(p, f) { return Math.max(0, f.charges - ((p.ich || {})[f.uid] || 0)); }

/* résumé court des effets, pour l’inventaire */
function fxChips(f) {
  const c = [];
  if (f.spellAtk) c.push(`+${f.spellAtk} attaque des sorts`);
  if (f.spellDc) c.push(`+${f.spellDc} DD des sorts`);
  if (f.ac) c.push(`+${f.ac} CA`);
  if (f.saves) c.push(`+${f.saves} ${LANG === "en" ? K("saving throws") : K("sauvegardes")}`);
  f.res.forEach((r) => c.push(`résistance ${r}`));
  if (f.spells.length) c.push(`${f.spells.length} ${LANG === "en" ? (f.spells.length > 1 ? K("spells") : K("spell")) : f.spells.length > 1 ? K("sorts") : K("sort")}`);
  return c;
}

/* panneau « Objets magiques » : bonus avec leur source, charges, sorts à lancer */
function magicPanel(ch, s, cls) {
  const list = s.itemFx || [];
  if (!list.length) return "";
  const p = ch.p;
  const card = (f) => {
    const left = chargesLeft(p, f);
    const pips = f.charges ? `<div class="ich"><span class="lbl">Charges</span><span class="pips">${Array.from({ length: f.charges }, (_, k) => `<i class="${k < left ? "on" : ""}"></i>`).join("")}</span><b>${left}/${f.charges}</b>
      <button class="mini" data-a="ichUse" data-u="${f.uid}" data-d="1" aria-label="Dépenser une charge" ${left ? "" : "disabled"}>−</button><button class="mini" data-a="ichUse" data-u="${f.uid}" data-d="-1" aria-label="Rendre une charge" ${left < f.charges ? "" : "disabled"}>+</button></div>
      ${f.regain ? `<p class="mute small">Regagne ${esc(f.regain)} charges à l’aube (appliqué au repos long).</p>` : ""}` : "";
    const sp = s.itemSpells.filter((x) => x.uid === f.uid).map((x) => `<div class="cb-row spell isp">
      <button class="cb-name lnk" data-a="spInfo" data-v="${x.id}" data-u="${f.uid}"><b>${esc(x.n)}</b><span class="mute small">${x.l ? "Niv. " + x.l : "Tour de magie"} · ${esc(distTxt(x.p))} · ${x.cost} charge${x.cost > 1 ? "s" : ""}${x.upTo ? " (jusqu’à " + x.upTo + ")" : ""}</span></button>
      <div class="cb-acts">${x.sv || /sauvegarde|saving/i.test(x.d || "") ? `<span class="rb dc">DD ${x.dc}</span>` : ""}${x.atk ? `<button class="rb hit" data-a="r20" data-l="${esc(x.n)} — attaque" data-m="${x.atk}">${sg(x.atk)}</button>` : ""}
        <button class="rb cast" data-a="itemCast" data-u="${f.uid}" data-v="${x.id}" data-c="${x.cost}" ${f.active && left >= x.cost ? "" : "disabled"}>${T_CAST}</button></div></div>`).join("");
    const chips = fxChips(f).filter((c) => !/^\d+ (sorts?|spells?)$/.test(c));
    return `<div class="mg-item ${f.active ? "" : "off"}">
      <div class="mg-head"><button class="lnk" data-a="itemEdit" data-u="${f.uid}"><b>${esc(f.n)}</b></button>${f.active ? `<span class="pill ok">${LANG === "en" ? K("active") : K("actif")}</span>` : `<span class="pill">${esc(f.why)}</span>`}</div>
      ${chips.length ? `<div class="mg-chips">${chips.map((c) => `<span class="chipline">${esc(c)}</span>`).join("")}</div>` : ""}
      ${pips}${sp ? `<p class="lvl-sep">Sorts grâce à l’objet</p>${sp}` : ""}
    </div>`;
  };
  return `<section class="panel magic-panel ${cls || ""}"><h3 class="ph">${ICON.spark}Objets magiques</h3>${list.map(card).join("")}</section>`;
}

/* explication d’un total : « dont +2 Bâton des forêts » */
function fxWhy(list) { return list && list.length ? `<small class="fx-why">${LANG === "en" ? K("incl.") : K("dont")} ${list.map((w) => `+${w.v} ${esc(w.n)}`).join(", ")}</small>` : ""; }

function magicAct(a, d, ch) {
  if (!ch) return false;
  const p = ch.p;
  switch (a) {
    case "ichUse": {
      const s = compute(ch.b, p), f = (s.itemFx || []).find((x) => x.uid === d.u);
      if (!f) return true;
      p.ich = p.ich || {};
      p.ich[f.uid] = Math.min(f.charges, Math.max(0, (p.ich[f.uid] || 0) + +d.d));
      saveSoon(ch); return true;
    }
    case "itemCast": {
      const s = compute(ch.b, p), f = (s.itemFx || []).find((x) => x.uid === d.u), sp = SPELLS[d.v];
      if (!f || !sp) return true;
      const cost = +d.c || 1, left = chargesLeft(p, f);
      if (!f.active) { toast(f.n + " : " + f.why + "."); return true; }
      if (left < cost) { toast(`Pas assez de charges (${left}/${cost}).`); return true; }
      p.ich = p.ich || {};
      p.ich[f.uid] = (p.ich[f.uid] || 0) + cost;
      if (sp.co) p.conc = d.v;
      S.modal = null; saveSoon(ch);
      toast(`${sp.n} lancé grâce à ${f.n} : −${cost} charge${cost > 1 ? "s" : ""} (${left - cost} restante${left - cost > 1 ? "s" : ""}).`);
      return true;
    }
  }
  return false;
}
/* au repos long : chaque objet regagne ses charges (jet indiqué par l’objet) */
function magicRest(ch) {
  const s = compute(ch.b, ch.p), msgs = [];
  (s.itemFx || []).forEach((f) => {
    const used = (ch.p.ich || {})[f.uid] || 0;
    if (!f.charges || !used) return;
    const r = f.regain && typeof rollExpr === "function" ? rollExpr(f.regain) : null;
    const back = r && typeof r.total === "number" ? r.total : used;
    ch.p.ich[f.uid] = Math.max(0, used - back);
    msgs.push(`${f.n} : +${Math.min(back, used)} charge${back > 1 ? "s" : ""}`);
  });
  return msgs;
}
