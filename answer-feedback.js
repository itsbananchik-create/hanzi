'use strict';
const answerFeedback=(()=>{
  let ctx,playing=[];
  // Short locally generated cues. Never play during restoration or repaint.
  function sound(ok){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!prefs.answerSound||!Audio)return;
    try{
      if(!ctx||ctx.state==='closed')ctx=new Audio();
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      const now=ctx.currentTime;
      for(const voice of playing)voice.stop(now);
      playing=[];
      (ok?[587.33,880]:[349.23,293.66]).forEach((pitch,i)=>{
        const oscillator=ctx.createOscillator(),gain=ctx.createGain();
        const start=now+i*.086,end=start+(i?.21:.15);
        oscillator.frequency.value=pitch;
        gain.gain.setValueAtTime(0,start);
        gain.gain.linearRampToValueAtTime(i?.065:.052,start+.012);
        gain.gain.exponentialRampToValueAtTime(.0001,end);
        oscillator.connect(gain);gain.connect(ctx.destination);
        oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();playing=playing.filter(o=>o!==oscillator)};
        playing.push(oscillator);oscillator.start(start);oscillator.stop(end+.01);
      })
    }catch{} // Feedback remains visible when sound is unavailable.
  }
  function mark(target,ok){
    target.dataset.result=ok?'correct':'incorrect';
    return target
  }
  function panel(box,ok,label,detail){
    const result=mark(node('div','answer-result'),ok);
    result.setAttribute('role','status');
    result.append(node('strong','',(ok?'✓  ':'×  ')+label));
    if(detail)result.append(node('p','',theory.annotate(detail)));
    box.append(result)
  }
  function choices(box,q){
    const py=q.mode==='pyPick',chinese=['spell','zh'].includes(q.dir);
    const list=node('div',py?'tr-actions':'tr-options');
    (py?q.bank:q.options).forEach((k,i)=>{
      const w=training.keys.get(k);
      const b=node('button','tr-btn',py?w.pinyin:(i+1)+'   '+(chinese?w.hanzi:w.translation));
      b.disabled=true;
      if(k===q.k||k===q.answer){
        mark(b,k===q.k);
        b.setAttribute('aria-label',b.textContent+(k===q.k?' — правильный ответ':' — ваш ответ, ошибка'))
      }
      list.append(b)
    });
    box.append(list)
  }
  function explain(t,value){
    if(t.type==='gap'){
      const needed=t.tokens.filter(x=>x.gap).map(x=>x.z);
      return (needed.length===1?'В пропуске нужно '+needed[0]:'Пропуски по порядку — '+needed.join('、'))+'. '+t.explain
    }
    if(t.type==='order'||t.type==='fix'){
      const clean=s=>[...s.replace(/[\s。！？，,.?!]/g,'')];
      const expected=clean(t.answers[0]),given=clean(value);
      const i=expected.findIndex((x,j)=>x!==given[j]);
      if(i>=0)return (i?'В образце после «'+expected.slice(0,i).join('')+'» идёт «'+expected[i]+'». ':'Образец начинается с «'+expected[0]+'». ')+t.explain
    }
    if(t.type==='choice'){
      const other=grammarData.flatMap(r=>r.examples).find(e=>e.ru===value);
      if(other)return 'Вы выбрали перевод фразы «'+other.text+'». '+t.explain
    }
    return t.explain
  }
  return {mark,panel,choices,explain,sound}
})();
