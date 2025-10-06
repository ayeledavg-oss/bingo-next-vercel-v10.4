
export function range(a,b){ return Array.from({length:b-a+1},(_,i)=>a+i); }
export function shuffle(a){ return [...a].sort(()=>Math.random()-0.5); }
export function generateCard(){
  const cols = {
    B: shuffle(range(1,15)).slice(0,5),
    I: shuffle(range(16,30)).slice(0,5),
    N: shuffle(range(31,45)).slice(0,5),
    G: shuffle(range(46,60)).slice(0,5),
    O: shuffle(range(61,75)).slice(0,5),
  };
  cols.N[2] = '*';
  const card = [];
  for(let r=0;r<5;r++){ card.push(cols.B[r], cols.I[r], cols.N[r], cols.G[r], cols.O[r]); }
  return card;
}
export function letterFor(n){ if(n<=15) return 'B'; if(n<=30) return 'I'; if(n<=45) return 'N'; if(n<=60) return 'G'; return 'O'; }
export function isWinning(card, calledSet, markedSet){
  const idxLines = [
    [0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24],
    [0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24],
    [0,6,12,18,24],[4,8,12,16,20]
  ];
  return idxLines.some(line=>line.every(i=>{
    if(i===12) return true;
    const v = card[i];
    return calledSet.has(v) && markedSet.has(i);
  }));
}
