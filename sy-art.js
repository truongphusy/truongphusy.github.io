// Sy Truong | Chapman reference v1.0
window.SyArt = (() => {
const pen=(d,w=2.7,f='none')=>'<path d="'+d+'" stroke-width="'+w+'" fill="'+f+'"/>'
const group=(x,y,s,body,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+body+'</g>'
const svg=(w,h,c)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" stroke="#111" fill="none" stroke-linejoin="round" stroke-linecap="round">'+c+'</svg>'
const alphabet={
m:'M1 16V6L1 9Q5 2 5 10V16V9Q10 2 10 10V16',A:'M0 16L5 0Q7 6 10 16M2 11L8 10',B:'M1 16V0C12 -1 11 7 2 7Q15 7 9 14Q7 16 1 16',C:'M10 2C-2 -8 -3 24 10 14',D:'M1 0L1 16C14 16 13 0 1 0',E:'M10 0L1 0L0 16H10M1 8L8 7',F:'M1 16V0H10M2 8L8 7',G:'M10 2C0 -7 -4 19 6 16Q11 15 10 8H6',H:'M0 0L0 16M10 0L9 16M0 8L10 7',I:'M1 0H9M5 0V16M1 16H9',J:'M2 0H10M8 1V12Q6 20 0 13',K:'M1 0L0 16M10 0L1 9L10 16',L:'M1 0L0 16L10 16',M:'M0 16L1 0L5 10L10 0L11 16',N:'M0 16V0L10 16V0',O:'M5 0C-2 0 -2 17 5 16C12 16 12 0 5 0',P:'M1 16V0C13 -2 13 10 1 9',Q:'M5 0C-2 0 -2 17 5 16C12 16 12 0 5 0M6 12L11 17',R:'M1 16V0C14 -1 12 9 1 8L10 16',S:'M10 2C3 -4 -5 5 5 8C16 12 6 20 0 14',T:'M0 0H10M5 1L4 16',U:'M0 0Q-2 17 5 16Q11 17 10 0',V:'M0 0L5 16L10 0',W:'M0 0L2 16L6 6L9 16L11 0',X:'M0 0L10 16M10 0L0 16',Y:'M0 0L5 8L10 0M5 8V16',Z:'M0 0L10 0L0 16H10',
0:'M5 0C-1 0 -1 16 5 16C12 16 11 0 5 0',1:'M1 4L6 0V16M1 16H10',2:'M0 4C3 -5 19 0 0 16H10',3:'M0 2C9 -4 13 6 4 7C15 7 10 20 0 14',4:'M7 0L0 10H10M8 5V16',8:'M5 8C-9 0 18 -5 5 8C-10 19 19 19 5 8','+':'M0 8H10M5 3V13','-':'M1 8L9 8','=':'M0 6H10M0 11H10','/':'M10 0L0 16','·':'M5 8L5 9','?':'M1 3Q4 -2 9 2Q12 6 5 9V11M5 15V16','&':'M10 10Q4 20 1 14C-2 10 12 4 7 1C0 -3 -2 6 11 16'}
function txt(str,x,y,h=16,limit=296){
let s=Math.min(h/16,limit/(str.length*14-4))
return group(x-(str.length*14-4)*s/2,y,s,[...str].map((c,i)=>c==' '?'':group(i*14,Math.sin(i*7)*.48,1,pen(alphabet[c],1.88),Math.cos(i*11)*2.7)).join(''))}
function line(t,h=18){let w=t.length*14+14;return svg(w,26,txt(t,w/2,5,16,w))}
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const hatch=(x,y,n,h,step=3)=>many(n,i=>pen('M'+(x+i*step)+' '+(y+Math.sin(i))+'l'+(-h*.46)+' '+h,1.1))
const arrow=pen('M3 17Q21 14 48 16M36 6L49 16L36 24',3.4)
Object.assign(alphabet,{
"5":"M10 0H2L1 7C13 2 13 21 0 14","6":"M9 1Q1 -2 1 11C1 19 11 17 10 11Q9 5 1 9","7":"M0 0H10L3 16","9":"M9 7C-2 15 -2 -2 6 0Q13 1 6 16",
".":"M5 15V16","'":"M5 0L4 4","%":"M0 16L10 0M2 0C-1 0 -1 5 2 5S5 0 2 0M8 11C5 11 5 16 8 16S11 11 8 11",
"²":"M1 1C7 -6 11 0 1 6H9","ε":"M10 5C1 1 -2 10 6 10C-3 10 0 20 10 15","y":"M0 4L5 15M10 4L3 21","x":"M0 5L10 16M10 5L0 16","b":"M1 0V16M1 9C12 -4 13 23 1 15","c":"M10 6C0 0 -4 21 10 15"})
const shade=(x,y,n)=>hatch(x,y,n,5,4)
const oval=(x,y,w,h,f='white')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" stroke-width="2.1"/>'
const drop=(x,y,s=1)=>group(x,y,s,pen('M0 0C-2 8 -14 17 -7 24C1 33 13 24 7 14Z',2.3,'white')+pen('M-4 17Q-6 21 -2 23',1.4))
function tube(x,y,s,id='',level=57,style=0){
let t=pen('M-19 2L-18 104C-18 132 18 132 18 104L19 2',2.9,'white')+oval(0,1,21,4)+pen('M-12 11L-12 45M13 23L13 56',1.3)
if(level)t+=pen('M-17 '+level+'q15 5 34 0',2)+hatch(-7,level+6,8,14)+pen('M-13 87Q-15 111 -8 114',1.4)
if(style==1)t+=many(7,i=>oval(10*Math.sin(i*4),68+7*i,2+i%3,3,'#333'))
if(style==2)t+=pen('M-16 58q15 4 32 0M-16 61q14 4 32 0M-16 64q15 4 32 0',2.5)
return group(x,y,s,t+txt(id,0,17,18,29))}
const mortar=pen('M53 76Q55 126 111 150L103 163Q148 170 198 163L190 149Q243 126 249 76Z',3,'white')+oval(151,76,98,19)+pen('M71 78Q86 71 94 78L110 70L124 79L139 72L167 83L193 77L226 81Q157 101 71 78Z',2,'white')+pen('M145 89Q144 75 163 66L220 5C240 -8 258 11 242 25L180 80L175 90Q160 94 145 89Z',3,'white')+pen('M179 72L232 24M68 99Q84 133 117 140',1.6)+hatch(200,101,11,23)+shade(104,169,26)+txt('FOOD',146,111,15)
const rack=(labels)=>labels.map((v,i)=>tube(150+(i-(labels.length-1)/2)*Math.min(60,265/labels.length),23,labels.length>5?.81:1.05,v)).join('')+pen('M20 93L280 92V105L20 106ZM24 106L23 158L277 157V105M20 158V166H280V157Z',2.4,'white')+shade(25,170,64)
function bean(x,y,s,k,a){return group(x,y,s,pen('M-16 -4C-12 -16 7 -14 15 -4C23 6 12 18 3 10Q0 5 -6 8C-14 11 -20 3 -16 -4Z',2,k===2?'#171717':'white')+pen('M-6 5Q0 1 5 6',1.4,k==2?'white':'none')+(k===0?hatch(-8,-8,7,10):k===3?pen('M-13 -2l5 -4 2 4 -3 3ZM0 -9l5 1 -2 4ZM7 -2l5 2 -3 4ZM9 7l3 1 -1 2Z',1,'black'):k===2?'<path d="M-11 -4Q-7 -9 0 -8" stroke="white" stroke-width="2"/>':''),a)}
function field(n){return pen('M24 150L79 40L228 39L277 151L24 150',2.4)+many(4,i=>group([24,79,228,277][i],[150,40,39,151][i],1,pen('M-3 8L-4 -21L0 -30L4 -21L3 8Z',2,'white')+pen('M-3 -21H3M1 -20L1 7',1.2)))+many(n,i=>{let y=49+Math.floor(i/10)*13+4*Math.sin(i*213);return bean(150+(i%10-4.5)*(15+(y-40)*.07)+Math.sin(i*51)*3,y,.32,i%4,i*133)})+hatch(36,155,57,5,4)}

const osmosis=pen('M51 19L57 147Q151 163 244 148L251 19L265 10L42 11ZM53 60Q105 53 147 61T248 60',3)+pen('M148 14L150 152M155 14L157 152',1.8)+many(14,i=>oval(74+i%4*19,79+Math.floor(i/4)*19,3,3,'black'))+many(4,i=>oval(184+i%2*35,90+Math.floor(i/2)*36,3,3,'black'))+group(182,56,1.1,arrow,180)+shade(60,157,46)
const plate=pen('M34 34L268 33L285 142L20 143ZM20 143L22 158L283 157L285 142',3,'white')+many(24,i=>oval(53+(i%6)*39,49+Math.floor(i/6)*26,13,9))+hatch(38,147,80,8)+shade(34,162,59)
const leaf=pen('M48 164C116 121 179 66 240 15M80 142Q66 63 148 44Q218 26 248 7Q241 145 80 142Z',3)+many(5,i=>group(98+i*26,128-i*21,[.72,.81,.74,.56,.34][i],pen('M-1 -2Q-2 -26 9 -48M2 0Q33 5 59 -4',2.1),-5))+many(15,i=>pen('M'+(93+i*5)+' '+(128-i*4)+'l-2 -16',1.1))
const yeast=many(5,i=>group([78,139,218,106,188][i],[62,54,73,135,132][i],1,oval(0,0,29,33)+oval(0,1,24,27)+oval(-6,4,9,11)+oval(18,-27,14,15)+oval(19,-27,9,10)+hatch(10,1,4,13),[30,-40,22,-75,90][i]))
const helix=many(2,j=>group(0,0,1,pen('M25 45C75 45 78 137 147 137S221 45 275 45',4),0).replace('translate(0 0) rotate(0) scale(1)',j?'translate(300 182) rotate(180)':'translate(0 0)'))+many(23,i=>{let x=29+11*i,h=44*Math.cos((x-25)*Math.PI/125);return pen('M'+x+' '+(91-h)+'v'+2*h,2.1)})
const gel=pen('M49 16L249 15L253 154L46 155ZM46 155L53 164H257L253 154',3)+many(5,i=>group(62+i*38,28,1,pen('M0 0h22v10H0Z',2)+[0,1,2,3].map(j=>pen('M2 '+(22+j*26+Math.round(9*Math.sin(i*2+j)))+'h18',5)).join('')))+shade(55,167,51)
const dish=oval(150,102,113,62)+oval(150,84,113,62)+oval(150,84,104,54)+many(3,i=>group([100,159,206][i],[81,107,68][i],1,oval(0,0,26-i*3,17-i*2)+oval(0,0,8,5,'#333')))+many(29,i=>oval(150+94*Math.cos(i*.83),84+45*Math.sin(i*.83),1.4,1.4,'black'))+shade(109,166,21)
const cell=oval(150,90,103,77)+oval(150,90,97,71)+many(2,i=>many(3,j=>pen('M'+(70+i*160)+' 90L150 '+(48+42*j),1.5)))+many(3,i=>group(150,48+i*42,1,pen('M-12 -13L12 13M-11 13L11 -13',6),i*14-15))+oval(70,90,5,5,'black')+oval(230,90,5,5,'black')
const talk=pen('M151 134L104 169M150 134L198 169M151 134V169M42 11H259V132H42Z',3,'white')+pen('M34 7H267V18H34ZM37 130H264V139H37Z',3,'white')+group(36,38,.44,dish)+pen('M171 41V110H244M182 108V90H194V109M203 109V53H215V109M225 109V74H237V109',2.7)
const icons=[field(80),mortar,osmosis,rack(['A','B','C']),plate,leaf,yeast,helix,gel,dish,cell,talk]

function tile(art,top,bottom){
  return svg(342,217,group(51,1,.80,art)+txt(top,171,151,15,310)+txt(bottom,171,180,19,319))
}
return {pen,group,svg,alphabet,txt,line,many,hatch,shade,oval,drop,tube,arrow,tile,icons};
})();
