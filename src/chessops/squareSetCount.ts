// MIT GigaChess. Adapter-only combined split32 population count.
// Each combined byte holds <=16; one exact int32 multiplication
// horizontally sums to <=64. Keep SquareSet class body and native
// popcount unchanged to avoid changing unrelated JIT compilation sites.
export function popcountParts(lo:number,hi:number):number {
  let l=lo,h=hi;
  l-=((l>>>1)&0x55555555);h-=((h>>>1)&0x55555555);
  l=(l&0x33333333)+((l>>>2)&0x33333333);h=(h&0x33333333)+((h>>>2)&0x33333333);
  return Math.imul(((l+(l>>>4))&0x0f0f0f0f)+((h+(h>>>4))&0x0f0f0f0f),0x01010101)>>>24;
}
