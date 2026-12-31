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
const simulations=new Set()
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
  const page=info.page
  if(page!==undefined){
   if(!/^[a-z0-9-]+\.html$/.test(page)||page==='index.html'||!fs.existsSync(page))throw Error('Check page in '+path)
   simulations.add(page)
  }else visit(path,child,id,name,art[1])
  children.push({child,name,order:info.order,art:art[1],page})
 }
 children.sort((a,b)=>a.order-b.order||a.child.localeCompare(b.child))
 const links=children.map(c=>'<a href="'+(c.page||'#'+c.child)+'" aria-label="'+esc(c.name)+'">'+tile(c.art,'',c.name)+'</a>').join('')
 const body=parent&&fs.existsSync(dir+'/index.html')?read(dir+'/index.html').replace(/<p>([^<>]+)<\/p>/g,(_,s)=>'<p aria-label="'+esc(label(s))+'">'+line(label(s))+'</p>').replace(/<a href="(https:\/\/[^"<> ]+)">([^<>]+)<\/a>/g,(_,url,text)=>{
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
const counter='<script data-goatcounter="https://truongphusy.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>'
const menuTracking=`<script>
window.goatcounter={path:()=>current.id==='home'?'/':'/#'+current.id}
window.addEventListener('hashchange',()=>window.goatcounter?.count?.())
</script>`
function publish(name,html,extra=''){
 const end=html.lastIndexOf('</html>')
 const at=end<0?html.length:end
 fs.writeFileSync('_site/'+name,html.slice(0,at)+extra+counter+html.slice(at))
}
publish('index.html',result,menuTracking)
for(const page of simulations)publish(page,read(page))
