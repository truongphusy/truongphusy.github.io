const fs=require('node:fs')
global.window=global
require('./sy-art.js')
const {line,tile,alphabet,svg,txt,group,arrow}=SyArt
const read=f=>fs.readFileSync(f,'utf8')
function label(text){
 const t=text.toUpperCase()
 if(!t.trim()||[...t].some(c=>c!==' '&&!Object.hasOwn(alphabet,c)))throw Error('Check lettering for '+text)
 return t
}
const esc=t=>t.replaceAll('&','&amp;')
let pages=[]
function visit(dir,id,parent,title,icon){
 const children=[]
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(!entry.isDirectory())continue
  const path=dir+'/'+entry.name
  if(!fs.existsSync(path+'/info.json'))continue
  if(!/^[a-z0-9-]+$/.test(entry.name))throw Error('Use lowercase letters, numbers and hyphens in '+path)
  const info=JSON.parse(read(path+'/info.json'))
  const art=read(path+'/icon.svg').trim().match(/^<svg\b[^>]*>([\s\S]+)<\/svg>$/)
  if(!art||!Number.isFinite(info.order))throw Error('Check icon or order in '+path)
  const child=id+'_'+entry.name
  const name=label(info.title)
  children.push({child,name,order:info.order,art:art[1]})
  visit(path,child,id,name,art[1])
 }
 if(id==='home'){
  const child='home_cryptocurrency', name=label('Cryptocurrency Education')
  const art=SyArt.pen('M73 88C75 44 161 34 191 62L217 45L212 78L225 95L246 96V122L222 123Q216 133 201 137L198 157H174L170 145Q142 151 116 143L110 157H87L89 133Q65 118 73 88ZM72 92C37 93 49 61 61 75S42 99 35 79M114 60Q133 54 158 60M229 98V122M237 106V112M203 93v3M115 23a19 19 0 1 0 38 0a19 19 0 1 0 -38 0M134 11v24M140 16c-11 -6 -16 4 -6 7s5 13 -6 7')+SyArt.hatch(107,129,23,9)+SyArt.hatch(88,113,5,10)
  children.push({child,name,order:1000,art})
  pages.push('<section hidden id="'+child+'" data-parent="home"><header><h1 tabindex="-1" aria-label="'+name+'">'+line(name)+'</h1></header><nav aria-label="'+name+'" style="max-width:360px;margin:auto;grid-template-columns:1fr"><a href="inflation.html" aria-label="Inflation">'+tile(art,'','INFLATION')+'</a></nav></section>')
 }
 children.sort((a,b)=>a.order-b.order||a.child.localeCompare(b.child))
 const links=children.map(c=>'<a href="#'+c.child+'" aria-label="'+esc(c.name)+'">'+tile(c.art,'',c.name)+'</a>').join('')
 const body=parent?read(dir+'/index.html').replace(/<p>([^<>]+)<\/p>/g,(_,s)=>'<p aria-label="'+esc(label(s))+'">'+line(label(s))+'</p>').replace(/<a href="(https:\/\/[^"<> ]+)">([^<>]+)<\/a>/g,(_,url,text)=>{
  const name=label(text)
  const w=name.length*14+38
  const mark=svg(w,30,txt(name,w/2-12,7,16,w)+group(w-24,8,.42,arrow))
  return '<a href="'+esc(url)+'" aria-label="'+esc(name)+'" style="max-width:'+w*1.18+'px">'+mark+'</a>'
 }):''
 const illustration=links?'':SyArt.svg(300,185,icon)
 pages.push('<section hidden id="'+id+'" data-parent="'+parent+'"><header><h1 tabindex="-1" style="max-width:'+Math.min(700,title.length*40)+'px" aria-label="'+esc(title)+'">'+line(title)+'</h1></header><article>'+illustration+body+'</article>'+(links?'<nav aria-label="'+esc(title)+'">'+links+'</nav>':'')+'</section>')
 console.log(dir,children.map(c=>c.name).join(', '))
}
visit('content','home','','SY TRUONG','')
const result=read('template.html').replace('/*GRID*/',()=>read('sy.css')).replace('/*ART*/',()=>read('sy-art.js')).replace('<!--PAGES-->',()=>pages.join('\n'))
fs.mkdirSync('_site',{recursive:true})
fs.writeFileSync('_site/index.html',result)
fs.copyFileSync('inflation.html','_site/inflation.html')
fs.copyFileSync('digital-money.html','_site/digital-money.html')
