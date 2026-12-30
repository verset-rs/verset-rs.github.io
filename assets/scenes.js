// Short silent demonstrations, drawn and moved here so they follow the theme,
// stay sharp at any size and need no video files. The website uses this too.
const W=400,H=224;
const box=(x,y,w,h,c='sc-page',r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const text=(x,y,value,c='',anchor='start')=>`<text x="${x}" y="${y}" class="${c}" text-anchor="${anchor}">${value}</text>`;
const line=(x,y,w,c='sc-ink')=>`<rect x="${x}" y="${y}" width="${w}" height="3.4" rx="1.7" class="${c}"/>`;
const lines=(x,y,widths,gap=8,c)=>widths.map((w,i)=>line(x,y+i*gap,w,c)).join('');
const at=(id,body,extra='')=>`<g data-m="${id}"${extra}>${body}</g>`;
const button=(x,y,w,label,c='sc-button')=>box(x,y,w,17,c,5)+text(x+w/2,y+11.8,label,c==='sc-button'?'sc-on sc-small':'sc-small','middle');
const windowed=(x,y,w,h,title)=>box(x,y,w,h,'sc-window',8)+`<path d="M${x} ${y+17}H${x+w}" class="sc-rule"/>`+[0,1,2].map(i=>`<circle cx="${x+9+i*7}" cy="${y+8.6}" r="2" class="sc-dot"/>`).join('')+text(x+w/2+8,y+12,title,'sc-title','middle');
const tick=(x,y)=>`<path d="M${x} ${y}l2.6 2.8 5-6" class="sc-tick"/>`;
const pointer=at('pointer','<path d="M0 0V14.5L3.6 11.3 6 16.6 8.7 15.4 6.3 10.3H11Z" class="sc-pointer"/>');
const picture=(x,y,w,h)=>box(x,y,w,h,'sc-wash',3)+`<path d="M${x+4} ${y+h-4}L${x+w*.34} ${y+h*.42}L${x+w*.54} ${y+h*.7}L${x+w*.7} ${y+h*.34}L${x+w-4} ${y+h-4}Z" class="sc-accent"/>`;
// Keyframes by second: [time, property values]. Anything not listed holds still.
const show=(from,to=99)=>[[0,{opacity:0}],[from,{opacity:0}],[from+.35,{opacity:1}],...(to<99?[[to,{opacity:1}],[to+.3,{opacity:0}]]:[])];
const hide=from=>[[0,{opacity:1}],[from,{opacity:1}],[from+.35,{opacity:0}]];
const rise=(from,distance=6)=>[[0,{opacity:0,transform:`translate(0px,${distance}px)`}],[from,{opacity:0,transform:`translate(0px,${distance}px)`}],[from+.4,{opacity:1,transform:'translate(0px,0px)'}]];
const go=points=>points.map(([time,x,y])=>[time,{transform:`translate(${x}px,${y}px)`}]);
const press=(x,y,...times)=>[[0,{transform:'none',transformOrigin:`${x}px ${y}px`}],...times.flatMap(time=>[[time-.12,{transform:'none',transformOrigin:`${x}px ${y}px`}],[time,{transform:'scale(.92)',transformOrigin:`${x}px ${y}px`}],[time+.16,{transform:'none',transformOrigin:`${x}px ${y}px`}]])];

export const scenes={
 mcp:{title:'Connect your AI app',length:15,
  captions:[[0,'In your project, choose More, then Verset MCP. Copy the link.'],[3,'Paste the link into your AI app.'],[5.6,'Sign in and choose the project it can use.'],[8,'Ask for a change in your own words.'],[11,'The change waits in Verset until you accept it.']],
  art:windowed(8,10,176,204,'Your AI app')+windowed(216,10,176,204,'Verset')
   +at('setup',text(228,44,'Verset MCP','sc-strong')+box(228,54,152,17,'sc-field',4)+text(234,66,'verset…/mcp','sc-small')+at('copy',button(228,78,60,'Copy link'))+at('copied',text(294,90,'Copied','sc-small sc-good')))
   +at('add',text(20,44,'Add a connector','sc-strong')+box(20,54,152,17,'sc-field',4)+at('signin',box(20,80,152,54,'sc-page')+text(30,95,'Choose a project','sc-small')+box(30,102,9,9,'sc-good-fill',2)+tick(31.4,106.4)+text(45,110,'Thesis, chapter two','sc-small')+at('allow',button(118,113,46,'Allow'))))
   +at('link',text(0,0,'verset…/mcp','sc-small sc-good'))
   +at('ask',box(52,44,120,31,'sc-wash',8)+text(61,57,'Make the abstract','sc-small')+text(61,68,'shorter.','sc-small'))
   +at('reply',box(20,86,132,31,'sc-page',8)+text(29,99,'I suggested an edit.','sc-small')+text(29,110,'Review it in Verset.','sc-small'))
   +at('wire','<path d="M184 112H216" class="sc-wire"/>')
   +at('paper',text(228,44,'Abstract','sc-serif')+at('old',lines(228,54,[152,148,152,96],8,'sc-old'))+at('new',lines(228,92,[152,118],8,'sc-new'))+at('choices',at('accept',button(228,116,52,'Accept'))+button(286,116,46,'Reject','sc-plain')))
   +at('done',text(228,44,'Abstract','sc-serif')+lines(228,54,[152,118])+text(228,86,'Change saved','sc-small sc-good'))+pointer,
  moves:{pointer:go([[0,340,180],[1,262,90],[2.6,262,90],[3.4,120,66],[5.4,120,66],[6.3,142,124],[8,142,124],[9,80,190],[11.4,80,190],[12.2,256,128],[15,256,128]]),
   copy:press(258,86,1.3),copied:show(1.5),setup:hide(7),link:[[0,{opacity:0,transform:'translate(234px,66px)'}],[1.9,{opacity:0,transform:'translate(234px,66px)'}],[2.2,{opacity:1,transform:'translate(234px,66px)'}],[3.3,{opacity:1,transform:'translate(26px,66px)'}],[6.9,{opacity:1,transform:'translate(26px,66px)'}],[7.3,{opacity:0,transform:'translate(26px,66px)'}]],
   add:hide(7),signin:rise(4.6),allow:press(141,121,6.6),ask:rise(8),reply:rise(10.6),wire:show(9,11.6),paper:show(7.5,12.8),old:[[0,{opacity:1}],[12.6,{opacity:1}],[12.9,{opacity:0}]],new:rise(10.2,3),choices:show(10.7),accept:press(254,124,12.5),done:show(13)}},
 fix:{title:'Fix problems in one click',length:9,
  captions:[[0,'Open Suggestions to see what Verset found.'],[2.2,'Fix all corrects everything with one safe answer.'],[5.4,'Your PDF is typeset again. Undo brings the text back.']],
  art:windowed(8,10,214,204,'Suggestions')+windowed(236,10,156,204,'Pages')
   +at('all',button(20,36,56,'Fix all 4'))+at('zero',text(86,48,'All clear','sc-small sc-good'))
   +['Load graphicx for a figure','Write 5% as 5\\%','Repeated word “the”','Keep “Fig. 2” on one line'].map((label,i)=>at('r'+i,box(20,64+i*34,190,27,'sc-page')+`<circle cx="32" cy="${77.5+i*34}" r="4" class="${i<2?'sc-bad-fill':'sc-warn-fill'}"/>`+text(43,81+i*34,label,'sc-small'))+at('t'+i,`<circle cx="32" cy="${77.5+i*34}" r="6.4" class="sc-good-fill"/>`+tick(28,78+i*34))).join('')
   +at('wait',text(314,116,'No pages yet','sc-small sc-dim','middle'))+at('page',box(258,34,112,168,'sc-page',3)+line(278,46,72)+lines(268,60,[42,40,42,38,42,30],7)+picture(268,106,42,30)+lines(268,142,[42,40,42,42,34],7)+lines(318,60,[42,42,38,42,42,40,42,42,38,42,42,36,42,42,40,26],7))+pointer,
  moves:{pointer:go([[0,180,190],[1.4,52,48],[3.2,52,48],[4.4,150,200],[9,150,200]]),all:press(48,44,2.4),zero:show(4.6),...Object.fromEntries([0,1,2,3].flatMap(i=>[['t'+i,show(2.7+i*.35)],['r'+i,[[0,{opacity:1}],[2.8+i*.35,{opacity:1}],[3.3+i*.35,{opacity:.45}]]]])),wait:hide(4.9),page:rise(5.2)}},
 word:{title:'LaTeX to Word, layout kept',length:9,
  captions:[[0,'Open Download and choose Word.'],[2.6,'Fonts, columns, tables, equations and figures come along.'],[6,'The equations and headings stay editable in Word.']],
  art:windowed(8,10,176,204,'paper.tex')+windowed(216,10,176,204,'paper.docx')
   +[0,208].map((x,i)=>at('p'+i,box(x+24,34,144,170,'sc-page',2)+at(i?'n0':'',line(x+54,44,84)+line(x+66,51,60))+at(i?'n1':'',lines(x+34,62,[58,54,58,50],7)+lines(x+100,62,[58,58,54,58],7))+at(i?'n2':'',picture(x+34,94,58,40))+at(i?'n3':'',text(x+129,104,'E = mc²','sc-serif','middle'))+at(i?'n4':'',box(x+100,112,58,.8,'sc-ink',0)+lines(x+104,117,[18,14,18],8)+lines(x+136,117,[14,18,14],8)+box(x+100,140,58,.8,'sc-ink',0))+at(i?'n5':'',lines(x+34,142,[58,54,58,58,44],8)+lines(x+100,150,[58,54,58,40],8)))).join('')
   +at('menu',box(92,30,86,40,'sc-window',6)+text(101,45,'Download PDF','sc-small')+at('pick',box(95,50,80,16,'sc-wash',4)+text(101,61.5,'Download Word','sc-small')))+at('wire','<path d="M184 112H216" class="sc-wire"/>')+pointer,
  moves:{pointer:go([[0,60,190],[1.2,166,22],[1.8,166,22],[2.3,140,60],[3.4,140,60],[4.4,196,206],[9,196,206]]),menu:show(1.4,2.8),pick:press(135,58,2.6),wire:show(2.8,5.6),p1:show(2.9),...Object.fromEntries([0,1,2,3,4,5].map(i=>['n'+i,rise(3.3+i*.4)]))}},
 themes:{title:'Choose your look',length:10,
  captions:[[0,'Choose the palette icon at the top.'],[2.2,'Pick a theme. Every tool changes with it.'],[7.2,'Each one has a light and a dark side.']],
  art:[['marginalia','#f3efe0','#2b4a3e','#9e3526','#d9a21f'],['hive','#e8b84a','#3a2410','#7a3e0c','#fbeecb'],['sea','#1d4650','#e8f1ec','#d3573a','#8fd0d6'],['stars','#16203f','#e9e6d4','#e0b04b','#3c55a5']].map(([name,bg,ink,accent,extra],i)=>at('w'+i,`<rect x="8" y="10" width="384" height="204" rx="9" fill="${bg}"/><path d="M8 38C70 ${32+i*2} 130 44 200 38S330 33 392 38" fill="none" stroke="${ink}" stroke-width="${i===1?5:2.4}" ${i===3?'stroke-dasharray="1 6" stroke-linecap="round"':''}/><text x="24" y="29" style="font:600 13px Georgia,serif;fill:${ink}">Library</text>`+[0,1,2].map(n=>{const x=34+n*120,shape=[`M${x} 70q44 -8 92 0v82q-46 -9 -92 0z`,`M${x+22} 62h48l24 42-24 42h-48l-24-42z`,`M${x+6} 74C${x+30} 52 ${x+86} 58 ${x+94} 92S${x+60} 156 ${x+26} 146S${x-10} 100 ${x+6} 74Z`,`M${x+46} 58L${x+92} 104L${x+46} 150L${x} 104Z`][i];return `<path d="${shape}" fill="${n===1?accent:extra}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/><rect x="${x+22}" y="168" width="48" height="4" rx="2" fill="${ink}"/>`;}).join(''))).join('')
   +at('palette',box(262,20,112,86,'sc-window',8)+['Marginalia','The hive','Sea monster','Star hare'].map((label,i)=>`<circle cx="276" cy="${35+i*18}" r="4.4" fill="${['#2b4a3e','#d99a21','#1d4650','#3c55a5'][i]}"/>`+text(287,38.6+i*18,label,'sc-small')).join(''))+pointer,
  moves:{pointer:go([[0,200,190],[1.2,366,26],[2,366,26],[2.6,300,54],[3.9,300,54],[4.4,300,72],[5.7,300,72],[6.2,300,90],[10,300,90]]),palette:show(1.5),w1:show(2.8),w2:show(4.6),w3:show(6.4)}},
 invite:{title:'Invite people',length:8.5,
  captions:[[0,'Open the project and choose the people icon.'],[2.4,'Enter an email address, then choose Can edit or Can view.'],[5.4,'You can now write together in the same document.']],
  art:windowed(8,10,384,204,'Thesis, chapter two')+at('people','<g class="sc-line"><circle cx="352" cy="38" r="3.4"/><path d="M345 48q7 -8 14 0"/><circle cx="361" cy="39.4" r="2.6"/><path d="M362 45q4 0 6 4"/></g>')
   +text(40,64,'Introduction','sc-serif')+lines(40,76,[230,218,226,120])+at('later',lines(40,118,[222,230,96]))+at('caret',`<rect x="138" y="131" width="1.6" height="12" class="sc-accent"/>`+box(140,121,34,11,'sc-accent',3)+text(157,129,'Ama','sc-on sc-tiny','middle'))
   +at('panel',box(196,58,184,92,'sc-window',8)+text(208,76,'Invite people','sc-strong')+box(208,84,108,17,'sc-field',4)+at('email',text(214,96,'ama@example.com','sc-small'))+box(320,84,50,17,'sc-field',4)+text(326,96,'Can edit','sc-small')+at('send',button(208,112,54,'Invite')))
   +at('joined',`<circle cx="332" cy="42" r="8" class="sc-accent"/>`+text(332,45,'A','sc-on sc-tiny','middle'))+pointer,
  moves:{pointer:go([[0,200,196],[1.3,354,44],[2.4,354,44],[3.2,250,95],[4.2,250,95],[4.8,236,122],[6,236,122],[7,300,196],[8.5,300,196]]),people:press(355,44,1.6),panel:show(1.9,5.4),email:show(3.3),send:press(235,120,5),joined:rise(5.7),caret:show(6),later:rise(6.4,2)}},
 alder:{title:'Meet Alder',length:9,
  captions:[[0,'Choose the owl in the left toolbar.'],[2.4,'Ask about your files or request an edit.'],[5,'Alder suggests. You accept or reject.']],
  art:windowed(8,10,384,204,'main.tex')+`<path d="M34 27V214" class="sc-rule"/>`+[42,60].map(y=>box(16,y,10,10,'sc-dot',2)).join('')+at('owl','<g class="sc-line"><path d="M15 82q6 4 12 0v9q0 7 -6 7t-6 -7z"/><circle cx="18.6" cy="88" r="1.6"/><circle cx="23.4" cy="88" r="1.6"/></g>')
   +text(196,50,'Introduction','sc-serif')+at('before',lines(196,62,[176,168,176,90],9))+at('after',lines(196,62,[176,168],9)+lines(196,80,[176,90],9,'sc-new')+at('yes',button(196,104,52,'Accept'))+button(254,104,46,'Reject','sc-plain'))
   +at('chat',box(40,34,140,172,'sc-window',7)+at('q',box(62,46,110,31,'sc-wash',8)+text(70,59,'Review the introduction','sc-tiny')+text(70,69,'for clarity.','sc-tiny'))+at('a',box(48,88,112,31,'sc-page',8)+text(56,101,'The last two lines can','sc-tiny')+text(56,111,'say this more plainly.','sc-tiny'))+box(48,182,124,16,'sc-field',5))+pointer,
  moves:{pointer:go([[0,150,196],[1.2,22,90],[2.4,22,90],[3,90,190],[6,90,190],[7,224,114],[9,224,114]]),owl:press(21,89,1.5),chat:show(1.8),q:rise(3),a:rise(4.7),before:hide(5.5),after:show(5.6),yes:press(222,112,7.6)}},
 review:{title:'You approve every change',length:8,
  captions:[[0,'Choose Review in file to see a suggestion.'],[2.4,'Removed text is red. New text is green.'],[4.8,'Accept saves it. Reject keeps your text.']],
  art:windowed(8,10,384,204,'main.tex')+at('note',box(24,34,352,28,'sc-wash',7)+text(36,52,'1 suggested change','sc-strong')+at('open',button(290,39.5,76,'Review in file')))+text(40,88,'Results','sc-serif')+lines(40,100,[320,300],9)+at('diff',lines(40,120,[312,210],9,'sc-old')+lines(40,140,[250],9,'sc-new')+at('ok',button(40,154,52,'Accept'))+button(98,154,46,'Reject','sc-plain'))+at('plain',lines(40,118,[312,210],9))+at('kept',lines(40,118,[250],9)+text(40,142,'Change saved','sc-small sc-good'))+pointer,
  moves:{pointer:go([[0,180,196],[1.4,330,50],[2.6,330,50],[4,300,196],[5,66,164],[8,66,164]]),open:press(328,48,1.8),plain:hide(2.1),diff:show(2.2,6),ok:press(66,162,5.6),kept:show(6.2)}},
};
const still=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const playIcon='<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',pauseIcon='<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 2.5h3.2v11H3.5zM9.3 2.5h3.2v11H9.3z" fill="currentColor"/></svg>';
export function mountScene(host,name){
 const scene=scenes[name],length=scene.length*1000;
 host.classList.add('scene');host.innerHTML=`<svg class="scene-art" viewBox="0 0 ${W} ${H}" role="img" aria-label="${scene.title}: ${scene.captions.map(item=>item[1]).join(' ')}">${scene.art}</svg><div class="scene-bar"><button type="button" class="scene-play"></button><p class="scene-caption" aria-hidden="true"></p><span class="scene-time"><i></i></span></div>`;
 const moves=Object.entries(scene.moves).flatMap(([id,points])=>{
  const node=host.querySelector(`[data-m="${id}"]`);if(!node||!node.animate)return [];
  const frames=points.map(([time,values])=>({...values,offset:Math.min(1,time/scene.length)}));if(frames.at(-1).offset<1)frames.push({...frames.at(-1),offset:1});
  const move=node.animate(frames,{duration:length+1200,iterations:Infinity,easing:'linear',fill:'both'});
  // The extra time at the end lets the last picture rest before it starts over.
  const share=length/(length+1200);move.effect.setKeyframes([...frames.map(frame=>({...frame,offset:frame.offset*share,easing:'cubic-bezier(.4,0,.2,1)'})),{...frames.at(-1),offset:1}]);
  return [move];
 });
 const play=host.querySelector('.scene-play'),caption=host.querySelector('.scene-caption'),bar=host.querySelector('.scene-time i');let running=true,timer,wanted=true;
 const paint=()=>{const time=(Number(moves[0]?.currentTime)||0)%(length+1200),now=scene.captions.filter(item=>item[0]*1000<=time).at(-1)[1];if(caption.textContent!==now)caption.textContent=now;bar.style.transform=`scaleX(${Math.min(1,time/length)})`;};
 const set=next=>{running=next;for(const move of moves)next?move.play():move.pause();clearInterval(timer);if(next)timer=setInterval(paint,100);paint();play.innerHTML=next?pauseIcon:playIcon;play.setAttribute('aria-label',(next?'Pause: ':'Play: ')+scene.title);};
 play.addEventListener('click',()=>{wanted=!running;if(wanted&&still()&&Number(moves[0]?.currentTime)>=length-1)for(const move of moves)move.currentTime=0;set(wanted);});
 if(still()){wanted=false;for(const move of moves)move.currentTime=length-1;set(false);}else set(true);
 const watch=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>set(wanted&&entries.at(-1).isIntersecting),{threshold:.15}):null;watch?.observe(host);
 return ()=>{watch?.disconnect();clearInterval(timer);for(const move of moves)move.cancel();host.innerHTML='';};
}
