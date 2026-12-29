// Own public API only; no external chess implementation.
const start="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const fens=[start,"r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1","8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1","4k3/P7/8/8/8/8/7p/4K3 w - - 0 1","4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1","4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1"];
const san=["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6"];
export const names=["default","clone","default-dest-count","clone-play","default-play","fen","legal-list","moves-san","replay","perft-d2","binary-export","binary-import","binary-unaligned","copyInto-mutation"];
export async function workflows(N){
 await Promise.all([N.ensureMagicTablesLoaded(),N.ensureZobristLoaded()]);
 const B=N.Board96,ps=fens.map(f=>B.fromFen(f)),bytes=ps.map(p=>p.toBinary()),padded=bytes.map(x=>{const a=new Uint8Array(97);a.set(x,1);return a.subarray(1)}),target=B.fromFen();
 const ob=p=>[p.turn,N.size(p.occupiedMask())],fen=p=>p.toFenWithLegalEp(),m=N.packMove(12,28),must=(p,w)=>{if(!p.play(w))throw Error("legal move");};
 const f={
  default:()=>ob(B.fromFen()),
  clone:i=>ob(ps[i%ps.length].clone()),
  "default-dest-count":()=>N.size(N.legalDestinations(B.fromFen(),12)),
  "clone-play":()=>{const p=ps[0].clone();must(p,m);return [fen(p),fen(ps[0])]},
  "default-play":()=>{const p=B.fromFen();must(p,m);return fen(p)},
  fen:i=>fen(B.fromFen(fens[i%fens.length])),
  "legal-list":i=>Array.from(ps[i%ps.length].legalMoves()),
  "moves-san":i=>{const p=ps[i%ps.length];return Array.from(p.legalMoves(),w=>p.toSan(w))},
  replay:()=>{const p=B.fromFen();for(const s of san){const w=p.parseSan(s);if(w===null)throw Error("SAN");p.playTrusted(w)}return fen(p)},
  "perft-d2":i=>ps[i%ps.length].perft(2),
  "binary-export":i=>ps[i%ps.length].toBinary(),
  "binary-import":i=>B.fromBinary(bytes[i%bytes.length]).zobristHex(),
  "binary-unaligned":i=>{const p=B.fromBinary(padded[i%padded.length]),x=new Uint8Array(97).subarray(1);p.encodeInto(x);return x},
  "copyInto-mutation":()=>{ps[0].copyInto(target);must(target,m);return [fen(target),fen(ps[0])]},
 };
 return f;
}
export const normalize=x=>ArrayBuffer.isView(x)?Array.from(x):x;
export function time(fn,n){let last,sink=0;const t=performance.now();for(let i=0;i<n;i++){last=fn(i);sink+=typeof last==="number"?last:typeof last==="string"||Array.isArray(last)||ArrayBuffer.isView(last)?last.length:1;}return {ms:performance.now()-t,sink,last:JSON.stringify(normalize(last))};}

