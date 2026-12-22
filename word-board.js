'use strict';
// Slots store bank indices. Identical words remain independent pieces.
function wordBoard(host,{task,bank,initial=[],onChange,frozen=false}){
 const gap=task.type==='gap', tokens=gap?task.tokens:bank.map(()=>({gap:true}));
 const expected=tokens.filter(t=>t.gap), values=expected.map((_,i)=>bank[initial[i]]?initial[i]:-1);
 const root=node('div','wb'),line=node('div','wb-line'),pool=node('div','wb-pool');
 const slots=[],tiles=[];
 const tip=node('p','wb-tip','Перетащите слово на место или нажмите на него');
 root.append(line,tip,pool);host.append(root);
 line.lang=pool.lang='zh-CN';
 let selected=-1;
 function paint(){
   slots.forEach((b,i)=>{
     const value=bank[values[i]];
     b.textContent=value||'';
     b.classList.toggle('filled',!!value);
     b.classList.toggle('target',i===selected);
     b.setAttribute('aria-label','Место '+(i+1)+(value?' · '+value+', вернуть слово':' · выбрать для вставки'));
     if(frozen&&gap)answerFeedback.mark(b,value===expected[i].z)
   });
   tiles.forEach((b,i)=>b.disabled=frozen||values.includes(i));
   if(frozen)return;
   let j=0;
   const answer=values.includes(-1)?'':tokens.map(t=>(t.gap?bank[values[j++]]:t.z)+(t.comma?'，':'')).join('')+(gap?task.end:'');
   onChange(answer,[...values])
 }
 function put(i,from,to){
   if(to<0||to>=values.length)return;
   if(from>=0)values[from]=values[to];
   values[to]=i;selected=-1;paint()
 }
 function tile(parent,cls,index,source,click){
   const b=node('button',cls);b.type='button';parent.append(b);
   if(frozen){b.disabled=true;return b}
   let moved=false;
   b.onclick=e=>{if(!moved||!e.detail)click()};
   b.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return;
     moved=false;
     const i=source?index:values[index];
     if(i<0)return;
     const id=e.pointerId;
     b.setPointerCapture(id);
     let ghost,over;
     function update(p){
       if(p.pointerId!==id)return;
       if(!moved&&Math.hypot(p.clientX-e.clientX,p.clientY-e.clientY)<5)return;
       if(!ghost){
         moved=true;ghost=node('div','wb-ghost',bank[i]);document.body.append(ghost);
         b.classList.add('moving')
       }
       ghost.style.left=p.clientX+'px';ghost.style.top=p.clientY+'px';
       const hit=document.elementFromPoint(p.clientX,p.clientY);
       over?.classList.remove('over');
       over=hit?.closest('.wb-slot')||(!source&&hit?.closest('.wb-pool'));
       if(!root.contains(over||null))over=null;
       over?.classList.add('over')
     }
     function end(p){
       if(p.pointerId!==id)return;
       const dest=over;
       ghost?.remove();dest?.classList.remove('over');b.classList.remove('moving');
       b.onpointermove=b.onpointerup=b.onpointercancel=b.onlostpointercapture=null;
       if(p.type!=='pointerup'||!moved)return;
       if(dest===pool){values[index]=-1;paint()}
       else if(dest)put(i,source?-1:index,slots.indexOf(dest))
     }
     b.onpointermove=update;b.onpointerup=b.onpointercancel=b.onlostpointercapture=end
   };
   return b
 }
 for(const t of tokens){
   if(t.gap){
     const idx=slots.length;
     slots.push(tile(line,'wb-slot',idx,false,()=>{
       if(values[idx]>=0)values[idx]=-1;
       selected=idx;paint();
       if(slots[idx].matches(':focus-visible'))tiles.find(b=>!b.disabled)?.focus()
     }))
   }else line.append(t.z);
   if(t.comma)line.append('，')
 }
 if(gap)line.append(task.end);
 if(frozen){tip.remove();pool.remove()}
 else bank.forEach((s,i)=>{
   const b=tile(pool,'wb-word',i,true,()=>{
     const focus=b.matches(':focus-visible');
     const pos=selected>=0?selected:values.indexOf(-1);
     put(i,-1,pos<0&&slots.length===1?0:pos);
     if(focus)(tiles.find(t=>!t.disabled)||slots[0]).focus({preventScroll:true})
   });b.textContent=s;tiles.push(b)
 });
 paint();
 return {tiles,clear(){values.fill(-1);selected=-1;paint()}}
}
