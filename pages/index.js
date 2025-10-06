
import Link from 'next/link';
import { useState } from 'react';
import { generateCard } from '../utils/helpers';

export default function Home(){
  const [selected,setSelected]=useState(null);
  const [card,setCard]=useState(null);
  function pick(n){ setSelected(n); setCard(generateCard()); }
  return (
    <div className="container">
      <header className="header"><div>◀ XO Bingo</div><div>⋮</div></header>
      <div className="info-bar">
        <div className="info-box">Wallet 329.00</div>
        <div className="info-box">Active Game 0</div>
        <div className="info-box">Stake 20</div>
      </div>
      <div className="cartel-grid">{Array.from({length:100},(_,i)=>i+1).map(n=>(<div key={n} onClick={()=>pick(n)} style={{background:selected===n?'#bfa5ff':''}}>{n}</div>))}</div>
      <div className="cartel-preview">{card?card.map((v,i)=>(<div key={i} style={{background:'#fff',color:'#000'}}>{v}</div>)):null}</div>
      <div className="buttons">
        <button className="btn btn-outline-secondary" onClick={()=>{setSelected(null);setCard(null);}}>Refresh</button>
        <Link href="/play"><a className="btn btn-primary">Start game</a></Link>
        <Link href="/admin"><a className="btn btn-dark">Admin</a></Link>
      </div>
    </div>
  );
}
