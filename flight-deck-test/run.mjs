// Usage: node run.mjs /path/to/north-ventures-flight-deck/lib/email-intake.js
const { parseEmail } = await import(process.argv[2]);
import { corpus } from './corpus.mjs';
const norm = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
const tally = { expected:0, rightHigh:0, rightFlagged:0, wrongFlagged:0, wrongSilent:0, missed:0, phantomFlagged:0, phantomSilent:0 };
const rows = [];
for (const c of corpus) {
  const t0 = performance.now(); const p = parseEmail(c.text); const ms = performance.now() - t0;
  const used = new Set(); const detail = [];
  for (const e of c.expect) {
    tally.expected++;
    const i = p.lines.findIndex((l, k) => !used.has(k) && norm(l.pn) === norm(e.pn));
    if (i < 0) { tally.missed++; detail.push(`MISSED ${e.pn}`); continue; }
    used.add(i); const l = p.lines[i];
    const qtyOk = e.ambiguous ? false : l.qty === e.qty;  // ambiguous lines have no single right answer: must be flagged
    const ok = qtyOk && l.condition === e.cond;
    const flagged = l.confidence === 'review';
    const k = ok ? (flagged ? 'rightFlagged' : 'rightHigh') : (flagged ? 'wrongFlagged' : 'wrongSilent');
    tally[k]++;
    detail.push(`${k} ${l.pn} qty=${l.qty} cond=${l.condition} [${l.issues.join('; ')}] want qty=${e.qty} cond=${e.cond}`);
  }
  p.lines.forEach((l, k) => { if (!used.has(k)) { const f = l.confidence === 'review'; tally[f?'phantomFlagged':'phantomSilent']++; detail.push(`PHANTOM${f?'(flagged)':'(silent)'} ${l.pn} qty=${l.qty} cond=${l.condition} raw="${l.raw}"`); } });
  rows.push({ id: c.id, label: c.label, ms: ms.toFixed(2), urgency: p.request.urgency, dest: p.request.destination, detail });
}
for (const r of rows) { console.log(`\n${r.id} ${r.label}  (${r.ms} ms, ${r.urgency}, ship-to "${r.dest}")`); r.detail.forEach(d => console.log('   ' + d)); }
console.log('\n', tally);
