from pathlib import Path
import re, shutil
base=Path('base-dist/chessops/squareSet.js').read_text()
def save(name,src):
 d=Path('variants')/name/'chessops';d.mkdir(parents=True,exist_ok=True)
 (d/'squareSet.js').write_text(src);shutil.copyfile('base-dist/squareSet.js',d.parent/'squareSet.js')
size='    size() { return popcountParts(this.lo, this.hi); }'
for origin in ['size-two-int32','size-fused-int32']:
 src=(Path('variants')/origin/'chessops/squareSet.js').read_text()
 body=src.split('    size() { ',1)[1].split('    isEmpty()',1)[0].strip().removesuffix('}').strip()
 helper='function adapterCount(l,h){'+body.replace('let l=this.lo,h=this.hi;','')+'}\n'
 save(origin+'-helper',base.replace(size,'    size() { return adapterCount(this.lo,this.hi); }')+'\n'+helper)
old_rev=re.search(r'    \*reversed\(\) \{[\s\S]*?\n    \}',base).group(0)
variants={
'reversed-mask-first':'''    *reversed(){
 let hi=this.hi,lo=this.lo;
 while(hi){const c=Math.clz32(hi);hi&=0x7fffffff>>>c;yield 63-c;}
 while(lo){const c=Math.clz32(lo);lo&=0x7fffffff>>>c;yield 31-c;}
}''',
'reversed-reverse-once':'''    *reversed(){
 let hi=reverse32(this.hi),lo=reverse32(this.lo);
 while(hi){const sq=Math.clz32(hi&-hi);hi&=hi-1;yield sq+32;}
 while(lo){const sq=Math.clz32(lo&-lo);lo&=lo-1;yield sq;}
}''',
'reversed-reverse-lowbit':'''    *reversed(){
 let hi=reverse32(this.hi),lo=reverse32(this.lo);
 while(hi){const bit=hi&-hi;hi^=bit;yield Math.clz32(bit)+32;}
 while(lo){const bit=lo&-lo;lo^=bit;yield Math.clz32(bit);}
}''',
'reversed-scan':'''    *reversed(){
 const hi=this.hi,lo=this.lo;
 if(hi)for(let sq=31;sq>=0;sq--)if(hi&(1<<sq))yield sq+32;
 if(lo)for(let sq=31;sq>=0;sq--)if(lo&(1<<sq))yield sq;
}''',
}
for name,body in variants.items():save(name,base.replace(old_rev,body))
