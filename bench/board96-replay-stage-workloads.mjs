// Exact native public workflow components and complete outputs, same immutable CC0 tokens.
// Stage timing is explanatory; only full replay/convert workflows are headline.
export const names=["real-parse-from-prepared-positions","real-word-play-loop","real-moves2-checked","real-moves2-trusted","real-final-fen-render","real-san-replay-endpoint","real-san-legacy-endpoint","real-san-compile-and-checked-replay","real-san-convert-and-checked-replay","real-san-history-variation"];
export async function create(N,games){
 await Promise.all([N.ensureMagicTablesLoaded(),N.ensureZobristLoaded()]);
 const B=N.Board96,prepared=games.map(sans=>{const p=B.fromFen(),prior=[],words=[];for(const san of sans){prior.push(p.clone());const w=p.parseSan(san);if(w===null)throw Error("invalid corpus SAN");words.push(w);p.playTrusted(w);}return {prior,words:Uint16Array.from(words),end:p,sans};});
 const fen=p=>p.toFenWithLegalEp(),rec=i=>prepared[i%prepared.length],parse=(p,s)=>{const w=p.parseSan(s);if(w===null)throw Error("invalid SAN");return w;},list=p=>(N.legalSanMoves?N.legalSanMoves(p):Array.from(p.legalMoves(),w=>p.toSan(w))).sort();
 return {
 "real-parse-from-prepared-positions":i=>{const r=rec(i);return r.sans.map((s,j)=>parse(r.prior[j],s));},
 "real-word-play-loop":i=>{const r=rec(i),p=B.fromFen();for(const w of r.words)p.playTrusted(w);return p.zobristHex();},
 "real-moves2-checked":i=>B.fromMoves2Checked(rec(i).words).zobristHex(),
 "real-moves2-trusted":i=>B.fromMoves2Trusted(rec(i).words).zobristHex(),
 "real-final-fen-render":i=>fen(rec(i).end),
 "real-san-replay-endpoint":i=>{const tokens=rec(i).sans;if(B.fromSanMoves)return fen(B.fromSanMoves(tokens));const p=B.fromFen();for(const s of tokens)p.playTrusted(parse(p,s));return fen(p);},
 "real-san-legacy-endpoint":i=>{const p=B.fromFen();for(const s of rec(i).sans)p.playTrusted(parse(p,s));return fen(p);},
 "real-san-compile-and-checked-replay":i=>{const tokens=rec(i).sans;if(B.compileSanMoves){const {board,words}=B.compileSanMoves(tokens);return [fen(board),fen(B.fromMoves2Checked(words)),words.length];}const p=B.fromFen(),words=new Uint16Array(tokens.length);for(let j=0;j<words.length;j++){words[j]=parse(p,tokens[j]);p.playTrusted(words[j]);}return [fen(p),fen(B.fromMoves2Checked(words)),words.length];},
 "real-san-convert-and-checked-replay":i=>{const p=B.fromFen(),w=new Uint16Array(rec(i).sans.length),sans=[];for(let j=0;j<w.length;j++){w[j]=parse(p,rec(i).sans[j]);sans.push(p.playWithSanTrusted(w[j]));}return [sans,fen(p),fen(B.fromMoves2Checked(w))];},
 "real-san-history-variation":i=>{const p=B.fromFen(),history=[p.clone()];for(const s of rec(i).sans){p.playTrusted(parse(p,s));history.push(p.clone());}const final=fen(p),out=[];for(const j of [history.length-1,Math.floor(history.length/2),0,Math.floor(history.length/4)]){const q=history[j].clone(),before=fen(q),moves=list(q),san=moves.length?q.playWithSanTrusted(parse(q,moves[0])):null;out.push([before,moves,san,fen(q),fen(history[j])]);}return [final,out,fen(p)];}
 };
}
export function measure(fn,n){let sink=0;const out=[],t=performance.now();for(let i=0;i<n;i++){const x=fn(i);out.push(x);sink+=x.length;}const ms=performance.now()-t;return {ms,sink,output:JSON.stringify(out)};}

