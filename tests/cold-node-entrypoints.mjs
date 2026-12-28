import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
// User-facing resolution in a fresh process. Root/core and adapter subpaths
// must preserve one live engine (except the previously independent /fast).
const root=await import('gigachess'),core=await import('gigachess/core');
const js=await import('gigachess/chessjs'),ops=await import('gigachess/chessops'),opsSub=await import('gigachess/chessops/chess');
const sets=await import('gigachess/chessops/squareSet'),tree=await import('gigachess/chesstree'),pgn=await import('gigachess/pgn');
assert.match(import.meta.resolve('gigachess'), /\/dist\/node\/index\.js$/);
assert.equal(root.Board,core.Board);assert.equal(ops.Chess,opsSub.Chess);assert.equal(ops.SquareSet,sets.SquareSet);
assert.equal(root.parsePgn,pgn.parsePgn);assert.equal(root.buildTree,tree.buildTree);
assert.equal(root.magicTablesLoaded(),false);assert.equal(core.zobristTablesLoaded(),false);
assert.equal(root.Board.fromFen().legalMoves().length,20);assert.equal(new js.Chess().moves().length,20);assert.equal(ops.Chess.default().dests(12).size(),2);
// The engine's compressed local tables do not require HTTP/fetch/Response.
Object.defineProperty(globalThis,'Response',{configurable:true,get(){throw Error('unexpected fetch stack access');}});
const magic=root.ensureMagicTablesLoaded(),hash=core.ensureZobristLoaded();assert.equal(magic,core.ensureMagicTablesLoaded());assert.equal(hash,root.ensureZobristLoaded());
await Promise.all([magic,hash]);assert.equal(core.magicTablesLoaded(),true);assert.equal(root.zobristTablesLoaded(),true);
const b=root.Board.fromFen();assert.equal(b.perft(3),8902);assert.equal(b.toBinary().byteLength,96);assert.equal(b.zobristHex(),'463b96181691fc9c');
const chess=new js.Chess();chess.move('e4');assert.deepEqual(chess.history(),['e4']);const c=ops.Chess.default();c.play({from:12,to:28});assert.equal(c.board.get(28).role,'pawn');
const fast=await import('gigachess/fast');assert.equal(fast.magicTablesLoaded(),false);await Promise.all([fast.ensureMagicTablesLoaded(),fast.ensureZobristLoaded()]);assert.equal(fast.Board.fromFen().perft(3),8902);
console.log('Packed Node entry identity, initial and ready Board96, adapters, shared idempotent lazy tables and /fast PASS');
