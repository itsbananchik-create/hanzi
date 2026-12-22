'use strict';
const penPractice=(()=>{
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function sample(a){
   let len=0;
   const path=a.map((p,i)=>len+=i?dist(p,a[i-1]):0);
   return Array.from({length:17},(_,i)=>{
     const t=i*len/16,j=Math.max(1,path.findIndex(v=>v>=t)),f=(t-path[j-1])/(path[j]-path[j-1]||1);
     return a[j].map((x,l)=>a[j-1][l]+f*(x-a[j-1][l]))
   })
 }
 function test(raw,medians,index){
   if(raw.length<2)return 'Проведите черту одним движением.';
   const a=sample(raw),b=sample(medians[index]);
   const error=s=>a.reduce((v,p,i)=>v+dist(p,s[i]),0)/17;
   const radius=Math.min(99,52+dist(b[0],b[16])*.09);
   const e=error(b),rev=error([...b].reverse()),other=medians.some((m,i)=>i!==index&&error(sample(m))+32<Math.min(e,90));
   if(other)return 'Проверьте порядок черт.';
   if(rev+18<e&&rev<radius)return 'Попробуйте провести черту в обратном направлении.';
   if(e>radius||dist(a[0],b[0])>145||dist(a[16],b[16])>145||a.some((p,i)=>dist(p,b[i])>168))return 'Сверьте положение и форму черты с образцом.';
   return ''
 }
 async function mount(box,q,w,btn,finish,redraw){
   const p=q.pen??={idx:0,lines:[],errors:0};
   let data;
   try{data=await strokeData(w.hanzi)}catch{}
   if(!box.isConnected)return;
   const chars=[...w.hanzi],d=data?.[chars[p.idx]];
   if(!d?.medians){box.append('Нет данных о чертах. ',btn('Повторить загрузку',redraw));return}
   const i=p.lines.length,done=i===d.strokes.length;
   const canvas=node('canvas','tr-canvas');canvas.width=canvas.height=1024;canvas.setAttribute('aria-label','Поле для написания');
   const c=canvas.getContext('2d'),style=getComputedStyle(box),color=k=>style.getPropertyValue('--'+k).trim();
   const msg=node('p','tr-note',p.message||'');msg.role='status';
   function paint(line=[],demo=-1){
     c.resetTransform();c.clearRect(0,0,1024,1024);
     c.strokeStyle=color('guide');c.lineWidth=3;c.setLineDash([14,11]);
     for(const [x,y] of [[0,0],[0,512],[512,0],[0,1024]]){c.beginPath();c.moveTo(x,y);c.lineTo(1024-x,1024-y);c.stroke()}
     c.setLineDash([]);c.translate(0,900);c.scale(1,-1);
     d.strokes.forEach((s,j)=>{
       if(demo>=0&&j<=demo||demo<0&&j<i||q.dir!=='memory'||p.show||j===i&&p.hint){
         c.fillStyle=demo>=0?color(j===demo?'accent':j<demo?'text':'guide'):color(j<i?'text':j===i&&(p.hint||q.dir==='guide')?'accent':'guide');
         c.fill(new Path2D(s))
       }
     });
     c.lineCap=c.lineJoin='round';c.lineWidth=48;c.strokeStyle=color('accent');c.beginPath();for(const [x,y] of line)c.lineTo(x,y);c.stroke();
   }
   paint();
   let line=[],pointer,timer;
   function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*1024/r.width,900-(e.clientY-r.top)*1024/r.height]}
   canvas.onpointerdown=e=>{if(done||pointer!=null||e.button!==0)return;clearInterval(timer);pointer=e.pointerId;canvas.setPointerCapture(pointer);line=[point(e)]};
   canvas.onpointermove=e=>{if(pointer===e.pointerId){line.push(point(e));paint(line)}};
   canvas.onpointercancel=()=>{pointer=null;paint()};
   canvas.onpointerup=e=>{
     if(pointer!==e.pointerId)return;pointer=null;line.push(point(e));
     const error=test(line,d.medians,i);
     if(error){answerFeedback.mark(msg,false);answerFeedback.sound(false);p.errors++;msg.textContent=p.message=error;paint();training.save();return}
     p.message='';p.lines.push(true);p.hint=false;training.save();redraw()
   };
   function assist(type){
     q.hints.push(type);
     if(type==='Образец')p.show=true;
     if(type==='Черта')p.hint=true;
     clearInterval(timer);paint();
     if(type==='Анимация'){
       let j=0;paint([],0);
       timer=setInterval(()=>{if(!canvas.isConnected||++j>=d.strokes.length){clearInterval(timer);paint()}else paint([],j)},600/prefs.penRate)
     }
     training.save()
   }
   if(q.dir==='guide'&&p.auto!==p.idx&&!i&&!matchMedia('(prefers-reduced-motion: reduce)').matches){p.auto=p.idx;assist('Анимация')}
   const bar=node('div','tr-actions');
   bar.append(btn('Очистить',()=>{p.lines=[];p.message='';redraw()}),btn('Сначала',()=>{q.pen=null;redraw()}),btn('Образец',()=>assist('Образец')),btn('Анимация',()=>assist('Анимация')));
   if(!done)bar.append(btn('Следующая черта',()=>assist('Черта')));
   box.append(node('p','tr-note','Знак '+(p.idx+1)+' из '+chars.length+' · Черты '+i+' / '+d.strokes.length),canvas,msg,bar);
   if(done)box.append(btn(p.idx+1<chars.length?'Следующий знак':'Завершить слово',()=>{
     if(p.idx+1<chars.length){p.idx++;p.lines=[];p.show=false;redraw();return}
     q.answer='Все знаки · неточных черт '+p.errors;finish(!p.errors,p.errors?'Все знаки дописаны. Повторите трудные черты.':'Порядок и форма черт приняты.')
   },'main'));
   else box.append(btn('Не помню',()=>{q.answer='Не завершено';finish(false,'Просмотрите анимацию в карточке слова.')}))
 }
 return {test,mount}
})();
