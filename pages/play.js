
import { useEffect, useRef, useState } from 'react';
import { generateCard, letterFor } from '../utils/helpers';

export default function Play(){
  const [gameId,setGameId]=useState('');
  const [game,setGame]=useState(null);
  const [card] = useState(generateCard());
  const [called,setCalled]=useState([]);
  const [marked,setMarked]=useState(new Set([12]));
  const [current,setCurrent]=useState(null);

  useEffect(()=>{
    let timer;
    if(gameId){
      timer = setInterval(async ()=>{
        const r = await fetch(`/api/game/state?gameId=${encodeURIComponent(gameId)}`);
        if(r.ok){ const j = await r.json(); setGame(j.game); setCalled(j.game?.called||[]); setCurrent(j.game?.called?.slice(-1)[0]||null); }
      },2000);
    }
    return ()=> clearInterval(timer);
  },[gameId]);

  async function createGame(){
    const r = await fetch('/api/game/create',{method:'POST'}); const j = await r.json();
    if(j.ok) setGameId(j.id);
  }
  async function joinGame(){
    if(!gameId) return alert('paste game id');
    const r = await fetch('/api/game/join',{method:'POST',headers:{'Content-Type':'application/json'},body: JSON.stringify({gameId, player:{id:'web-'+Math.random().toString(36).slice(2,6)}})});
    const j = await r.json(); if(j.ok) alert('joined');
  }
  function toggleMark(i){ setMarked(s=>{ const ns=new Set(s); if(ns.has(i) && i!==12) ns.delete(i); else ns.add(i); return ns; }); }
  async function claimBingo(){ const r = await fetch('/api/game/check',{method:'POST',headers:{'Content-Type':'application/json'},body: JSON.stringify({gameId, card, marked: Array.from(marked)})}); const j=await r.json(); if(j.ok && j.win) alert('🎉 Valid Bingo! You win'); else alert('❌ Not a valid bingo'); }

  return (
    <div className="container">
      <header className="header"><div>◀ XO Bingo</div><div>Play</div></header>
      <div className="info-bar">
        <div className="info-box">Game {game?.id||'-'}</div>
        <div className="info-box">Players {game?.players?.length||0}</div>
        <div className="info-box">Bet 20</div>
        <div className="info-box">Derash -</div>
        <div className="info-box">Bonus On</div>
      </div>

      <div style={{display:'flex',gap:20,alignItems:'flex-start'}} className="main-row">
        <div className="big-bingo card">
          {['B','I','N','G','O'].map(h=>(<div key={h} style={{fontWeight:'bold'}}>{h}</div>))}
          {Array.from({length:15},(_,r)=>r+1).map(row=>['B','I','N','G','O'].map((_,c)=>{ const val=row+c*15; const shaded = called.includes(val); return <div key={val} style={shaded?{background:'#6f42c1',color:'#fff'}:{}}>{val}</div>; })).flat()}
        </div>

        <div style={{width:320}}>
          <div className="card">
            <div style={{background:'#c3add0',padding:8,borderRadius:6,textAlign:'center'}}>Current Call<br/><strong>{current? `${letterFor(current)}-${current}` : '-'}</strong></div>
            <div style={{marginTop:10}}>
              <div style={{fontWeight:'bold'}}>Your Cartel</div>
              <div className="player-bingo" style={{marginTop:8}}>
                {card.map((n,i)=>(<button key={i} className={marked.has(i)?'marked':''} onClick={()=>toggleMark(i)} disabled={i===12}>{n}</button>))}
              </div>
            </div>
            <div className="buttons" style={{marginTop:12}}>
              <button className="btn btn-danger" onClick={claimBingo}>BINGO!</button>
              <button className="btn btn-secondary" onClick={()=>window.location.href='/'}>Leave</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{display:'flex',gap:10,justifyContent:'center',marginTop:12}}>
        <button className="btn btn-success" onClick={createGame}>Create Game</button>
        <input style={{padding:8}} value={gameId} onChange={e=>setGameId(e.target.value)} placeholder="Paste game id"/>
        <button className="btn btn-primary" onClick={joinGame}>Join</button>
      </div>
    </div>
  );
}
