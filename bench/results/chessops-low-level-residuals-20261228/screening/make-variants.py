from pathlib import Path
import re, shutil
base=Path('base-dist/chessops/squareSet.js').read_text()
variants={}
def rewrite(name, old, new):
 assert old in base,(name,old)
 variants[name]=base.replace(old,new)
size='    size() { return popcountParts(this.lo, this.hi); }'
for name,body in {
 'size-fused-int32':'''let l=this.lo,h=this.hi;
 l=(l-((l>>>1)&0x55555555))|0; h=(h-((h>>>1)&0x55555555))|0;
 l=(l&0x33333333)+((l>>>2)&0x33333333); h=(h&0x33333333)+((h>>>2)&0x33333333);
 return Math.imul(((l+(l>>>4))&0x0f0f0f0f)+((h+(h>>>4))&0x0f0f0f0f),0x01010101)>>>24;''',
 'size-fused-add':'''let l=this.lo,h=this.hi;
 l=(l-((l>>>1)&0x55555555))|0; h=(h-((h>>>1)&0x55555555))|0;
 l=(l&0x33333333)+((l>>>2)&0x33333333); h=(h&0x33333333)+((h>>>2)&0x33333333);
 let x=((l+(l>>>4))&0x0f0f0f0f)+((h+(h>>>4))&0x0f0f0f0f);
 x+=x>>>8; x+=x>>>16; return x&255;''',
 'size-two-int32':'''let l=this.lo,h=this.hi;
 l=(l-((l>>>1)&0x55555555))|0; h=(h-((h>>>1)&0x55555555))|0;
 l=(l&0x33333333)+((l>>>2)&0x33333333); h=(h&0x33333333)+((h>>>2)&0x33333333);
 return (Math.imul((l+(l>>>4))&0x0f0f0f0f,0x01010101)>>>24)+(Math.imul((h+(h>>>4))&0x0f0f0f0f,0x01010101)>>>24);''',
}.items():
 rewrite(name,size,'    size() { '+body+' }')
# Small precomputed immutable-by-module convention table: independent arithmetic generation
table='const BYTE_COUNT=new Uint8Array(256); for(let i=1;i<256;i++) BYTE_COUNT[i]=BYTE_COUNT[i>>>1]+(i&1);\n'
variants['size-byte-table']=table+base.replace(size,'''    size(){const l=this.lo,h=this.hi;return BYTE_COUNT[l&255]+BYTE_COUNT[(l>>>8)&255]+BYTE_COUNT[(l>>>16)&255]+BYTE_COUNT[l>>>24]+BYTE_COUNT[h&255]+BYTE_COUNT[(h>>>8)&255]+BYTE_COUNT[(h>>>16)&255]+BYTE_COUNT[h>>>24];}''')
old_reverse=re.search(r'function reverse32\(v\) \{[\s\S]*?\n\}',base).group(0)
rewrite('rbit-mask-before',old_reverse,'''function reverse32(v){
 v=((v&0xaaaaaaaa)>>>1)|((v&0x55555555)<<1);
 v=((v&0xcccccccc)>>>2)|((v&0x33333333)<<2);
 v=((v&0xf0f0f0f0)>>>4)|((v&0x0f0f0f0f)<<4);
 v=((v&0xff00ff00)>>>8)|((v&0x00ff00ff)<<8);
 return (v>>>16)|(v<<16);
}''')
rewrite('rbit-xor-swap',old_reverse,'''function reverse32(v){
 let t=(v^(v>>>1))&0x55555555;v^=t^(t<<1);
 t=(v^(v>>>2))&0x33333333;v^=t^(t<<2);
 t=(v^(v>>>4))&0x0f0f0f0f;v^=t^(t<<4);
 t=(v^(v>>>8))&0x00ff00ff;v^=t^(t<<8);
 return (v>>>16)|(v<<16);
}''')
rewrite('rbit-byte-swap',old_reverse,'''function reverse32(v){
 v=((v>>>1)&0x55555555)|((v&0x55555555)<<1);
 v=((v>>>2)&0x33333333)|((v&0x33333333)<<2);
 v=((v>>>4)&0x0f0f0f0f)|((v&0x0f0f0f0f)<<4);
 return (v>>>24)|((v>>>8)&0xff00)|((v<<8)&0xff0000)|(v<<24);
}''')
old_rbit=re.search(r'    rbit64\(\) \{[\s\S]*?\n    \}',base).group(0)
rewrite('rbit-parallel',old_rbit,'''    rbit64(){
 let l=this.lo,h=this.hi;
 l=((l>>>1)&0x55555555)|((l&0x55555555)<<1);h=((h>>>1)&0x55555555)|((h&0x55555555)<<1);
 l=((l>>>2)&0x33333333)|((l&0x33333333)<<2);h=((h>>>2)&0x33333333)|((h&0x33333333)<<2);
 l=((l>>>4)&0x0f0f0f0f)|((l&0x0f0f0f0f)<<4);h=((h>>>4)&0x0f0f0f0f)|((h&0x0f0f0f0f)<<4);
 l=((l>>>8)&0x00ff00ff)|((l&0x00ff00ff)<<8);h=((h>>>8)&0x00ff00ff)|((h&0x00ff00ff)<<8);
 return new SquareSet((h>>>16)|(h<<16),(l>>>16)|(l<<16));
}''')
old_minus=re.search(r'    minus64\(other\) \{[\s\S]*?\n    \}',base).group(0)
rewrite('minus-signed-result',old_minus,'''    minus64(other){
 const l=this.lo,r=other.lo;
 return new SquareSet((l-r)|0,(this.hi-other.hi-((l>>>0)<(r>>>0)?1:0))|0);
}''')
rewrite('minus-signflip',old_minus,'''    minus64(other){
 const l=this.lo,r=other.lo;
 return new SquareSet((l-r)|0,(this.hi-other.hi-((l^0x80000000)<(r^0x80000000)?1:0))|0);
}''')
rewrite('minus-borrow',old_minus,'''    minus64(other){
 const l=this.lo,r=other.lo,lo=(l-r)|0;
 return new SquareSet(lo,(this.hi-other.hi-(((~l&r)|((~l|r)&lo))>>>31))|0);
}''')
old_rev=re.search(r'    \*reversed\(\) \{[\s\S]*?\n    \}',base).group(0)
rewrite('reversed-clear-first',old_rev,'''    *reversed(){
 let hi=this.hi,lo=this.lo;
 while(hi){const sq=31-Math.clz32(hi);hi^=1<<sq;yield 32+sq;}
 while(lo){const sq=31-Math.clz32(lo);lo^=1<<sq;yield sq;}
}''')
rewrite('reversed-clear-first-clz',old_rev,'''    *reversed(){
 let hi=this.hi,lo=this.lo;
 while(hi){const c=Math.clz32(hi);hi^=0x80000000>>>c;yield 63-c;}
 while(lo){const c=Math.clz32(lo);lo^=0x80000000>>>c;yield 31-c;}
}''')
for name,src in variants.items():
 d=Path('variants')/name/'chessops';d.mkdir(parents=True,exist_ok=True)
 (d/'squareSet.js').write_text(src)
 shutil.copyfile('base-dist/squareSet.js',d.parent/'squareSet.js')
print(*variants)
