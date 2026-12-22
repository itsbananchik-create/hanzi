  function svgElement(tag, attributes = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  let diagramId = 0;


// Unmodified Hanzi Writer Data 2.0.1, © Arphic Technology. See writer-data/ARPHICPL.TXT.
const strokeCache=new Map();
async function strokeData(chars){
 const result={};
 await Promise.all([...new Set(chars)].map(async c=>{
   if(!strokeCache.has(c))strokeCache.set(c,fetch('writer-data/'+c.codePointAt(0)+'.json').then(res=>{
     if(!res.ok)throw Error('Нет данных');return res.json()
   }).catch(e=>{strokeCache.delete(c);throw e}));
   result[c]=await strokeCache.get(c)
 }));
 return result
}
async function setupStrokes(card,word,autoplay) {
    const box=$('.writing',card),svg=$('.stroke-svg',box),counter=$('.step-badge',box);
    const chars=[...word.hanzi];
    const picks=document.createElement('div');
    picks.className='pen-picks';
    box.prepend(picks);
    const tools=$('.pen-tools',box);
    const speed=document.createElement('select');
    speed.setAttribute('aria-label','Скорость написания');
    for(const rate of [.5,1,1.5,2])speed.add(new Option(String(rate).replace('.',',')+'×',rate));
    speed.value=prefs.penRate;
    speed.onchange=()=>updatePrefs({penRate:Number(speed.value)});
    const prev=button('Предыдущая черта','chevron-left',()=>step(-1));
    const next=button('Следующая черта','chevron-right',()=>step(1));
    const reset=button('Сбросить написание','repeat-2',()=>show(0));
    const play=button('Начать написание','play',toggle,'icon pen-play');
    const full=button('Показать целиком','check',()=>show(strokes.length,true));
    tools.append(reset,prev,play,next,full,speed);
    tools.inert=true;
    const dataSet=await strokeData(chars).catch(()=>null);
    if(!card.isConnected)return;
    tools.inert=false;
    let selected=0,current=0,running=false,elapsed=0,last=0,completed=false;
    const prefix = 'stroke-' + (++diagramId);
    const defs = svgElement('defs');
    const paper = svgElement('g', {transform: 'translate(5 5) scale(.087890625 -.087890625) translate(0 -896)'});
    svg.replaceChildren($('.guides', svg), defs, paper);
    let strokes = [];
    let frame = 0;


    function pause(){
      running=false;cancelAnimationFrame(frame);last=0;
      play.innerHTML=icon('play');
      play.title=completed?'Повторить написание':current?'Продолжить написание':'Начать написание';
      play.setAttribute('aria-label',play.title);
    }
    controllers.add({cancel:pause});
    function progress(){
      counter.textContent='Черта '+current+' из '+strokes.length;
      prev.disabled=current===0;
      next.disabled=current===strokes.length;
    }
    function show(n,done=false){
      current=n;completed=done;elapsed=0;
      pause();
      strokes.forEach(({ink,brush},i)=>{
        ink.setAttribute('visibility',i<n?'visible':'hidden');
        ink.setAttribute('fill',!done&&i===n-1?'var(--accent)':'var(--text)');
        brush.setAttribute('visibility','hidden');
      });
      progress();
    }
    function step(by){
      show(Math.max(0,Math.min(strokes.length,current+by)));
    }
    function toggle(){
      if(running)return pause();
      if(completed||(!elapsed&&current===strokes.length))show(0);
      if(!elapsed)current++;
      running=true;
      play.innerHTML=icon('pause');play.title='Пауза';play.setAttribute('aria-label',play.title);
      progress();frame=requestAnimationFrame(tick);
    }
    function tick(now){
      if(!running)return;
      elapsed+=(last?Math.min(now-last,450):1)*prefs.penRate;last=now;
      const {ink,brush,length}=strokes[current-1];
      const duration=240+length*.75;
      const ratio=Math.min(1,elapsed/duration);
      if(current>1)strokes[current-2].ink.setAttribute('fill','var(--text)');
      brush.setAttribute('visibility',ratio<1?'visible':'hidden');
      brush.setAttribute('stroke-dashoffset',length*(1-ratio));
      if(ratio===1){
        ink.setAttribute('visibility','visible');ink.setAttribute('fill','var(--accent)');
      }
      if(elapsed>=duration+150){
        if(current===strokes.length)return show(current,true);
        elapsed=.01;current++;progress();
      }
      frame=requestAnimationFrame(tick);
    }
    function load(index,first=false){
      pause();selected=index;
      Array.from(picks.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
      const character=chars[index],data=dataSet?.[character];
      anatomy($('.anatomy',box),character);
      const available=!!data?.strokes?.length&&data.strokes.every((d,i)=>d&&data.medians?.[i]?.length>=2);
      $('.board',box).hidden=tools.hidden=!available;
      $('.stroke-count',box).textContent=character+' · '+(characterInfo[character]?.count||'')+' черт';
      counter.textContent='';
      if(!available){counter.textContent='Написание недоступно';return;}
      defs.replaceChildren();
      paper.replaceChildren();
      const guide = svgElement('g', {fill: 'var(--ghost)', stroke: 'none'});
      const ink = svgElement('g', {fill: 'var(--text)', stroke: 'none'});
      paper.append(guide, ink);
      strokes = data.strokes.map((outline, n) => {
        const id = prefix + '-' + n;
        const clip = svgElement('clipPath', {id, clipPathUnits: 'userSpaceOnUse'});
        clip.append(svgElement('path', {d: outline}));
        defs.append(clip);
        guide.append(svgElement('path', {d: outline}));
        const complete = svgElement('path', {d: outline});
        const median = data.medians[n];
        const [[x,y],[nx,ny]] = median;
        const unit = Math.hypot(nx-x, ny-y) || 1;
        const lead = 110;
        const start = [x - lead*(nx-x)/unit, y - lead*(ny-y)/unit];
        const path = 'M' + [start,...median].map(point => point.join(' ')).join(' L');
        const brush = svgElement('path', {
          d: path, 'clip-path': 'url(#' + id + ')', fill: 'none',
          stroke: 'var(--accent)', 'stroke-width': 220, 'stroke-linecap': 'round',
          'stroke-linejoin': 'round', visibility: 'hidden'
        });
        ink.append(complete, brush);
        const length = brush.getTotalLength();
        brush.setAttribute('stroke-dasharray', length + ' ' + (length + 250));
        return {ink: complete, brush, length};
      });

      const total = strokes.length;
      $('.stroke-count',card).textContent = character + ' · ' + total + ' ' + (total === 1 ? 'черта' : total < 5 ? 'черты' : 'черт');
      svg.setAttribute('aria-label','Порядок написания ' + character);

      show(total,true);
      if(first&&autoplay&&!matchMedia('(prefers-reduced-motion: reduce)').matches)toggle();
    }
    if(chars.length>1)chars.forEach((c,i)=>{
      const b=document.createElement('button');
      b.lang='zh';b.textContent=c;b.setAttribute('aria-label','Написание '+c+' · '+(i+1));b.onclick=()=>load(i);picks.append(b);
    });
    load(0,true);
}
