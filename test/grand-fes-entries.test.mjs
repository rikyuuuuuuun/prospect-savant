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
