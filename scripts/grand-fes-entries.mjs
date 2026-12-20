// L26:P32 of the existing event readback. No source labels or arbitrary cells
// are exported. This view is separate from scored attendance and repeat visits.
const date = '2027-01-31';
const teams = ['A','B','C','D','E'];
const rate = (n,d) => Math.round(1000*n/d)/10;

export function updateGrandFes(history, range, asOf) {
  if (asOf < '2026-12-20' || asOf > date ||
      history.events.some(e => e.startDate === date && /グランドフェス/.test(e.name))) {
    delete history.grandFesEntries;
    return;
  }
  const rows = range.slice(25,32).map(row => row?.slice(11,16) || []);
  const entries = [];
  let total=0, members=0;
  const invalid = () => {
    // Preserve the last checked count with its original date.
    console.warn('GRAND_FES_ENTRIES_NOT_REFRESHED');
    return false;
  };
  if (rows[0]?.[0] !== 'GF2027') return invalid();
  for (const [i,id] of teams.entries()) {
    const [name,count,size,percent,check] = rows[i+1] || [];
    if (name !== id+'チーム' || !Number.isSafeInteger(count) || count<0 ||
        !Number.isSafeInteger(size) || size<1 || count>size ||
        rate(count,size)!==percent || percent!==check) return invalid();
    entries.push([id,count,size]);
    total+=count;
    members+=size;
  }
  const [name,count,size,percent,check] = rows[6] || [];
  if (name!=='全体' || total===0 || count!==total || check!==total ||
      size!==members || percent!==rate(total,members)) return invalid();
  history.grandFesEntries = {asOf,entries};
  return true;
}
