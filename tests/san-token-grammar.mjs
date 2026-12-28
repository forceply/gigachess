// Exact historical native SAN spelling grammar, independently projected
// over ordered legal moves rather than parser reverse attack candidates.
import assert from 'node:assert/strict';
import {Board96,ensureMagicTablesLoaded,ensureZobristLoaded} from '../dist/index.js';
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
function oracle(b,list,source,strict){
 const t=source.trim().replace(/0/g,'O').replace(/[!?+#]+$/,'');
 if(t==='--'||t==='ZO')return b.isLegal(65535)?[65535]:[];
 if(t==='O-O'||t==='O-O-O'){
  const rook=b.castleRookSquare((b.turn?0:2)+(t==='O-O-O'?1:0));
  const word=rook===undefined?-1:b.kingSquare(b.turn)|(rook<<6);
  return word>=0&&b.isLegal(word)?[word]:[];
 }
 const m=/^([NBRQK])?([a-h])?([1-8])?(x)?([a-h])([1-8])(?:=?([NBRQ]))?$/.exec(t);
 if(!m)return [];
 const [,piece,file,rank,capture,dFile,dRank,prom]=m,role=piece?'PNBRQK'.indexOf(piece):0,promo=prom?' NBRQ'.indexOf(prom):0;
 if(role!==0&&promo||role===0&&rank||role===0&&!!file!==!!capture)return [];
 const to=(+dRank-1)*8+dFile.charCodeAt(0)-97;
 const actual=b.colorAt(to)===1-b.turn||role===0&&to===b.epSquare&&!!file;
 if(strict&&!!capture!==actual)return [];
 return list.filter(w=>{
  const from=w&63;
  return b.roleAt(from)===role&&(role!==5||Math.max(Math.abs((from&7)-(to&7)),Math.abs((from>>>3)-(to>>>3)))===1)&&((w>>>6)&63)===to&&(w>>>12)===promo&&(!file||(from&7)===file.charCodeAt(0)-97)&&(!rank||(from>>>3)===+rank-1);
 }).sort((x,y)=>(x&63)-(y&63));
}
const fens=[undefined,'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','4k3/8/8/8/8/8/4N3/1N2K3 w - - 0 1','4k3/P7/8/3pP3/8/8/8/4K3 w - d6 17 42','k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/8/8/p7/4K3 b - - 0 1','r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1'];
const boards=fens.map(f=>Board96.fromFen(f));
boards.push(Board96.fromFenWithVariant('rkr5/8/8/8/8/8/8/RKR5 w ACac - 0 1','chess960'));
const special=['','--','ZO','Z0','0-O','O-0','0-0-0','O-0-O','O-O-O','O-O','O–O','o-o','O-O-O-O','Z00','\t\u00a0--?!\r\n','--\u00a0+','0-0!?+#','Z0+#','++++','San','N', 'Nxe4=K','e4\u0000',' Nbd2 #','a1\u{1f600}','Qz9','e9','i4','a0','a1==Q','a1=q','b1d2','Ng1f3!','Nc3','N1c3','Nb1c3','Nbc3','Qa8#','Nxe2','dxe4','abcd','PPP','7x','PAN','1. e4','e4 e5','e4\n+','Nc3 #'];
let queries=0;
for(const b of boards){const list=[...b.legalMoves()];const check=(source,strict)=>{
 const wanted=oracle(b,list,source,strict),got=[...b.parseSanCandidates(source,strict)];
 assert.deepEqual(got,wanted,JSON.stringify({fen:b.toFen(),source,strict}));
 assert.equal(b.parseSan(source,strict),wanted.length===1?wanted[0]:null);
 if(strict){const d=b.parseSanResult(source);assert.deepEqual(d,wanted.length===1?{ok:true,moveWord:wanted[0]}:{ok:false,code:wanted.length?'san/ambiguous':'san/noLegalMove',candidates:Uint16Array.from(wanted)});}
 queries++;
 };
 for(const token of special)for(const strict of [true,false])check(token,strict);
 for(const word of list){const token=b.toSan(word);for(const s of [token,token+'!?',`\t${token}++\n`,token.replace(/O/g,'0')])for(const strict of [true,false])check(s,strict);}
 for(const piece of ['','N','B','R','Q','K','P','n'])for(const hint of ['','a','b','e','h','1','2','8','b1','e2','h8','1b','aa'])for(const capture of ['','x'])for(const file of 'abcdefgh')for(const rank of '12345678')for(const promo of ['','Q','=N','=q']){
  const token=piece+hint+capture+file+rank+promo;
  for(const strict of [true,false])check(token,strict);
 }
}
console.log({boards:boards.length,queries,grammar:'ordered candidate, unique resolution and diagnostic parity'});
