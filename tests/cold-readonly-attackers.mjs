import assert from 'node:assert/strict';
import {Chess} from '../dist/chessops/chess.js';
import {parseFen} from '../dist/chessops/fen.js';
import {SquareSet} from '../dist/chessops/squareSet.js';
import {boardToEngine} from '../dist/chessops/convert.js';
import {attackersTo} from '../dist/attacks.js';
const fens=['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/8/8/8/RK5R w HA - 0 1'];
let n=0;
for(const fen of fens){const p=Chess.fromSetup(parseFen(fen).unwrap()).unwrap();for(let step=0;step<12;step++){
 const snapshot=p.board._b,copy=structuredClone(snapshot);
 for(let sq=0;sq<64;sq++)for(const color of ['white','black'])for(const occ of [p.board.occupied,SquareSet.empty(),p.board.occupied.without(sq)]){
  const expected=attackersTo(boardToEngine(p.board),sq,color==='white'?0:1,{lo:occ.lo>>>0,hi:occ.hi>>>0});
  const actual=p.kingAttackers(sq,color,occ);assert.deepEqual([actual.lo>>>0,actual.hi>>>0],[expected.lo>>>0,expected.hi>>>0]);n++;
 }
 const ctx=p.ctx();assert.equal(ctx.king,p.board.kingOf(p.turn));if(ctx.king!==undefined){const x=attackersTo(boardToEngine(p.board),ctx.king,p.turn==='white'?1:0,p.board._b.occupied);assert.deepEqual([ctx.checkers.lo>>>0,ctx.checkers.hi>>>0],[x.lo>>>0,x.hi>>>0]);}
 assert.equal(p.board._b,snapshot);assert.deepEqual(p.board._b,copy);
 const move=[...p.allDests()].filter(([,s])=>s.size())[0];if(!move)break;let to=[...move[1]][0];const piece=p.board.get(move[0]);p.play({from:move[0],to,...(piece?.role==='pawn'&&[0,7].includes(to>>>3)?{promotion:'queen'}:{})});
}}
console.log('Exact read-only attacker comparisons',n);
