
import { getAdminDb } from './_firebase';
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end();
  const db = getAdminDb();
  if(!db) return res.json({ok:true,demo:true});
  const sref = db.collection('settings').doc('global');
  const snap = await sref.get();
  if(!snap.exists) await sref.set({CBE_ACCOUNT:process.env.CBE_ACCOUNT||'1000226649879',TELEBIRR_NUMBER:process.env.TELEBIRR_NUMBER||'0904629281',STAKE_OPTIONS:(process.env.STAKE_OPTIONS||'10,20,50,100').split(',').map(x=>parseInt(x)),DRAW_INTERVAL_SEC:parseInt(process.env.DRAW_INTERVAL_SEC||'15'),MIN_PLAYERS:parseInt(process.env.MIN_PLAYERS||'2'),ADMIN_TAX_PERCENT:parseInt(process.env.ADMIN_TAX_PERCENT||'20')});
  const adminDoc = db.collection('admins').doc('admin'); if(!(await adminDoc.get()).exists) await adminDoc.set({username:'admin',password:process.env.ADMIN_PASS||'admin123'});
  const p = db.collection('players').doc('demo-user'); if(!(await p.get()).exists) await p.set({id:'demo-user',username:'demo',balance:50,banned:false});
  await db.collection('logs').add({t:Date.now(),m:'Seed run'});
  res.json({ok:true});
}
