import test from 'node:test';
import assert from 'node:assert/strict';
import {updateGrandFes} from '../scripts/grand-fes-entries.mjs';
const fixture = () => [...Array(25),...[
 ['GF2027'],['Aチーム',10,100,10,10],['Bチーム',10,100,10,10],
 ['Cチーム',10,100,10,10],['Dチーム',10,100,10,10],['Eチーム',0,100,0,0],
 ['全体',40,500,8,40]
].map(row=>[...Array(11),...row,'private'])];
test('entries update on new registrations including E without touching event scores',()=>{
 const h={events:[],teams:{A:{score:50}}},rows=fixture();
 assert.ok(updateGrandFes(h,rows,'2026-12-20'));
 assert.equal(h.grandFesEntries.entries[4][1],0);
 rows[30].splice(12,4,1,100,1,1);
 rows[31].splice(12,4,41,500,8.2,41);
 assert.ok(updateGrandFes(h,rows,'2026-12-21'));
 assert.deepEqual(h.grandFesEntries.entries[4],['E',1,100]);
 assert.ok(!JSON.stringify(h).includes('private'));
 assert.equal(h.teams.A.score,50);
 assert.deepEqual(h.events,[]);
});
test('inconsistent input retains dated last valid counts, expiry removes them',()=>{
 const h={events:[]};updateGrandFes(h,fixture(),'2026-12-20');
 const prior=structuredClone(h);
 for(const [i,j,v] of [[26,12,'#REF!'],[27,13,0],[30,11,'Aチーム'],[31,12,41],[29,15,1]]) {
   const r=fixture();r[i][j]=v;
   assert.equal(updateGrandFes(h,r,'2026-12-21'),false);
   assert.deepEqual(h,prior);
 }
 assert.ok(updateGrandFes(h,fixture(),'2027-01-31'));
 updateGrandFes(h,fixture(),'2027-02-01');
 assert.ok(!h.grandFesEntries);
 h.events.push({startDate:'2027-01-31',name:'第3回グランドフェス'});
 updateGrandFes(h,fixture(),'2027-01-31');
 assert.ok(!h.grandFesEntries);
});
test('checked actuals replace entries, freeze the day denominator and survive retries',()=>{
 const h={events:[],asOf:'2027-01-30'},r=fixture();
 updateGrandFes(h,r,'2027-01-31');h.asOf='2027-01-31';
 const actual=[['GF2027実参加'],...Array.from('ABCDE',id=>[id+'チーム',4]),['受付合計',20,null,0,'未確定'],['チーム計',20,null,null,'確認済']];
 actual.forEach((row,i)=>r[34+i]=[...Array(11),...row]);
 updateGrandFes(h,r,'2027-02-01');
 assert.equal(h.grandFesEntries,undefined);assert.equal(h.grandFesAttendance,undefined);
 assert.equal(h.previousFestival.entries[0][1],10);
 h.asOf='2027-02-01';
 r[40][15]='確定';r[40][12]=21;
 assert.equal(updateGrandFes(h,r,'2027-02-01'),false);
 r[40][12]=20;r[26][13]=123;
 assert.ok(updateGrandFes(h,r,'2027-02-01'));
 assert.deepEqual(h.grandFesAttendance.entries[0],['A',4,100]);
 const prior=structuredClone(h);updateGrandFes(h,r,'2027-02-01');assert.deepEqual(h,prior);
 h.events.push({startDate:'2027-01-31',name:'第3回グランドフェス'});
 updateGrandFes(h,r,'2027-02-02');assert.equal(h.grandFesAttendance,undefined);
});

test('A72:I78 counts are checked, dated and retained across the attendance switch',()=>{
 const r=fixture(),h={asOf:'2027-01-30',events:[]};
 r[71]=['GF2027リピート'];
 for(const [i,id] of Array.from('ABCDE').entries()) {
   r[72+i]=i===4?['Eチーム',0,0,0,'',0,0,'',0]:[id+'チーム',10,9,4,4/9,25,8,8/25,0,'private'];
 }
 r[77]=['全体',40,36,16,16/36,100,32,0.32,0];
 assert.ok(updateGrandFes(h,r,'2027-01-31'));
 for(const [offset,title] of [[79,'GF2027大会限定'],[87,'GF2027全イベント']]){
   r[offset]=[title];
   for(let j=1;j<=6;j++)r[offset+j]=structuredClone(r[71+j]);
 }
 assert.ok(updateGrandFes(h,r,'2027-01-31'));
 assert.equal(h.grandFesEntries.comparisons.cup.A.returning,4);
 const invalid=structuredClone(r);invalid[88][8]=1;
 const isolated=structuredClone(h);
 assert.ok(updateGrandFes(isolated,invalid,'2027-01-31'));
 assert.equal(isolated.grandFesEntries.comparisons,undefined);
 assert.deepEqual(isolated.grandFesEntries.repeat,h.grandFesEntries.repeat);
 assert.equal(h.grandFesEntries.repeat.A.unique,9);
 assert.equal(h.grandFesEntries.repeat.all.returning,16);
 assert.ok(!JSON.stringify(h).includes('private'));
 const saved=structuredClone(h);
 for (const [i,col] of [[72,8],[73,3],[74,6],[77,1]]) {
   const bad=structuredClone(r);bad[i][col]++;
   assert.equal(updateGrandFes(h,bad,'2027-01-31'),false);
   assert.deepEqual(h,saved);
 }
 h.asOf='2027-01-31';
 const actual=[['GF2027実参加'],...Array.from('ABCDE',(id,i)=>[id+'チーム',i===4?0:10]),['全体',40,null,0,'確定'],['チーム計',40,null,null,'確認済']];
 actual.forEach((a,i)=>r[i+34]=[...Array(11),...a]);
 assert.ok(updateGrandFes(h,r,'2027-02-01'));
 assert.ok(!h.grandFesEntries);
 assert.equal(h.grandFesAttendance.comparisons.combined.all.total,100);
 assert.deepEqual(h.grandFesAttendance.repeat,h.previousFestival.repeat);
});
