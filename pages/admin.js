
import useSWR from 'swr';
import { useState } from 'react';
const fetcher = url=> fetch(url).then(r=>r.json());

export default function AdminPage(){
  const {data:stats} = useSWR('/api/admin/stats', fetcher);
  const {data:players} = useSWR('/api/admin/players', fetcher);
  const [pass,setPass]=useState('');
  const [authed,setAuthed]=useState(false);
  const [gameIdToForce,setGameIdToForce]=useState('');
  async function login(){ const res=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pass})}); const j=await res.json(); if(j.ok) setAuthed(true); else alert('Wrong'); }
  async function add10(id){ await fetch('/api/admin/player/update',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,delta:10})}); location.reload(); }
  async function ban(id){ await fetch('/api/admin/player/update',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,banned:true})}); location.reload(); }
  async function forceStart(){ if(!gameIdToForce) return alert('game id'); const r=await fetch('/api/admin/force_start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({gameId:gameIdToForce})}); const j=await r.json(); if(j.ok) alert('forced'); else alert('error'); }
  return (
    <div className="container">
      <header className="header"><div>◀ XO Bingo</div><div>Admin</div></header>
      {!authed && <div style={{marginTop:12}}><input value={pass} onChange={e=>setPass(e.target.value)} placeholder="admin password"/><button className="btn btn-primary ms-2" onClick={login}>Login</button></div>}
      {authed && <div style={{marginTop:12}}>
        <h3>Overview</h3>
        <div style={{display:'flex',gap:12}}><div className="info-box">Players: {stats?.players||0}</div><div className="info-box">Balance: {stats?.totalBalance||0}</div><div className="info-box">Deposits: {stats?.deposits||0}</div></div>
        <h4 style={{marginTop:12}}>Players</h4>
        <table className="table"><thead><tr><th>ID</th><th>Username</th><th>Balance</th><th>Action</th></tr></thead><tbody>{players?.players?.map(p=>(<tr key={p.id}><td>{p.id}</td><td>{p.username}</td><td>{p.balance}</td><td><button className="btn btn-sm btn-success" onClick={()=>add10(p.id)}>+10</button> <button className="btn btn-sm btn-danger" onClick={()=>ban(p.id)}>Ban</button></td></tr>))}</tbody></table>
        <h4>Force-start game</h4>
        <div style={{display:'flex',gap:8,alignItems:'center'}}><input value={gameIdToForce} onChange={e=>setGameIdToForce(e.target.value)} placeholder="game id to force"/><button className="btn btn-warning" onClick={forceStart}>Force Start</button></div>
      </div>}
    </div>
  );
}
