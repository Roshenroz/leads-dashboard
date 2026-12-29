/* What this dashboard can export: only what the person who signed in already sees. The window and the files are made by export.js */
/* o = {leads: all the leads, shown: the leads on the screen now, opps: the opportunities or null, rem: lead => its next open reminder, ymd: time => YYYY-MM-DD}.
   The ID number and the activity log of an opportunity are never exported. */
function exportSets(o){
  const d=t=>t?o.ymd(t):'',lead=(name,rows)=>({name,cols:[['תאריך כניסה','d'],['מזהה','t'],['שם','t'],['טלפון','t'],['דוא"ל','t'],['עיר','t'],['סטטוס','t'],['סוג ליד','t'],['סוג פרויקט','t'],['שלב בפרויקט','t'],['מקור','t'],['קמפיין','t'],['סוג אירוע','t'],['תאריך אירוע','d'],['משתתפים','i'],['אשת קשר','t'],['סיבה לא רלוונטי','t'],['הערה אחרונה','t'],['תזכורת','d'],['הועבר להזדמנויות','t']],when:0,dims:[6,7,8,10,5,12,15],sum:[14],hide:[1,4,11,13,15,16,18,19],
    rows:rows.map(l=>[d(l.created),l.id,l.name,l.phone,l.email,l.city,l.status,l.type,l.project,l.projStatus,l.src,l.campaign,l.evType,d(l.evDate),l.pax===''||isNaN(l.pax)?null:+l.pax,l.contact,l.reason,l.notes.length?l.notes[0].x:l.remarks,d(o.rem(l)?.date),l.toOdoo==='כן'?'כן':'לא'])});
  const S={shown:lead('לידים, לפי הסינון במסך',o.shown),leads:lead('כל הלידים',o.leads)};
  if(o.opps)S.opps={name:'הזדמנויות',cols:[['תאריך פתיחה','d'],['מזהה','t'],['שם ההזדמנות','t'],['איש קשר','t'],['טלפון','t'],['דוא"ל','t'],['יישוב','t'],['משפך','t'],['שלב','t'],['בשלב מאז','d'],['אחראי/ת','t'],['סוג פרויקט','t'],['מקור','t'],['סיבה או איפה עומד','t'],['סיבת הפסד','t'],['מספר באודו','t'],['הערות','t']],when:0,dims:[7,8,10,12,13,14],sum:[],hide:[1,3,5,12,15,16],
    rows:[...o.opps].sort((a,b)=>b.opened-a.opened).map(p=>[d(p.opened),p.id,p.name,p.contact,p.phone,p.email,p.town,p.funnel,p.stage,d(p.since),p.who,p.proj,p.src,p.reason,p.lostWhy,p.odoo,p.notes])};
  return S}
if(typeof module!=='undefined')module.exports=exportSets;
