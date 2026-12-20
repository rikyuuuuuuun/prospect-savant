// L26:P32 of the existing event readback. No source labels or arbitrary cells
// are exported. This view is separate from scored attendance and repeat visits.
const date = '2027-01-31';
const teams = ['A','B','C','D','E'];
const rate = (n,d) => Math.round(1000*n/d)/10;

function readAttendance(history,range,asOf) {
  const rows = range.slice(34,42).map(row=>row?.slice(11,16) || []);
  const members = history.grandFesMembers;
  if (rows[0]?.[0]!=='GF2027実参加' || rows[6]?.[4]!=='確定' ||
      rows[7]?.[4]!=='確認済' || members?.length!==5) return false;
  const entries = teams.map((id,i)=>[id,rows[i+1]?.[1],members[i]]);
  if (entries.some(([id,count,size],i)=>rows[i+1]?.[0]!==id+'チーム' ||
      !Number.isSafeInteger(count) || count<0 || !Number.isSafeInteger(size) ||
      size<1 || count>size)) return false;
  const sum = entries.reduce((n,row)=>n+row[1],0);
  if (!sum || rows[6][1]!==sum || rows[7][1]!==sum || rows[6][3]!==0) return false;
  if (JSON.stringify(history.grandFesAttendance?.entries)!==JSON.stringify(entries))
    history.grandFesAttendance={asOf,entries};
  return true;
}

export function updateGrandFes(history, range, asOf) {
  const prior = history.grandFesAttendance || history.grandFesEntries;
  if (history.asOf && history.asOf < asOf) {
    delete history.previousFestival;
    if (prior) history.previousFestival = {publication:history.asOf,entries:prior.entries};
  }
  if (asOf < '2026-12-20' ||
      history.events.some(e => e.startDate === date && /グランドフェス|GRAND\s*FES/i.test(e.name))) {
    delete history.grandFesEntries;
    delete history.grandFesAttendance;
    delete history.previousFestival;
    delete history.grandFesMembers;
    return;
  }
  if (asOf > date) {
    // Preserve the tournament denominator, never the registration numerator.
    if (!history.grandFesMembers && history.grandFesEntries)
      history.grandFesMembers = history.grandFesEntries.entries.map(row=>row[2]);
    delete history.grandFesEntries;
    return readAttendance(history,range,asOf);
  }
  delete history.grandFesAttendance;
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
  if (asOf===date) history.grandFesMembers=entries.map(row=>row[2]);
  return true;
}
