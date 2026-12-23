'use strict';
// Translation stays on the device. A model download may require a user gesture.
const readerMedia=(()=>{
  const direct={sourceLanguage:'zh',targetLanguage:'ru'};
  const bridge=[{sourceLanguage:'zh',targetLanguage:'en'},{sourceLanguage:'en',targetLanguage:'ru'}];
  let route=[direct];
  async function available(){
    const check=async pair=>{
      try{return await Promise.race([window.Translator.availability(pair),new Promise(resolve=>setTimeout(()=>resolve('unavailable'),1200))])||'unavailable'}catch{return 'unavailable'}
    };
    const first=await check(direct);
    route=[direct];
    if(first==='available')return first;
    const states=await Promise.all(bridge.map(check));
    if(states.every(x=>x==='available')){
      route=bridge;
      return states.find(x=>x!=='available')||'available'
    }
    route=[];return 'available'
  }
  async function translate(lines,signal,onLine){
    const local=async pending=>(await import('./local-translate.js')).runLocal(pending,signal,onLine);
    if(!route.length)return local(lines);
    const engines=[];
    try{
      const loaded=await Promise.allSettled(route.map(pair=>window.Translator.create({...pair,signal})));
      for(const item of loaded)if(item.status==='fulfilled')engines.push(item.value);
      const failed=loaded.find(item=>item.status==='rejected');
      if(failed)throw failed.reason;
      const seen=new Map();
      for(const line of lines){
        signal.throwIfAborted();
        if(!seen.has(line.raw)){
          let text=line.raw;
          for(const engine of engines)text=await engine.translate(text,{signal});
          if(!/[а-яё]/i.test(text))throw Error('No translation');
          seen.set(line.raw,text);
        }
        signal.throwIfAborted();onLine(line,seen.get(line.raw));
      }
    }catch(error){
      signal.throwIfAborted();route=[];
      await local(lines.filter(s=>!s.ru));
    }finally{for(const engine of engines)engine.destroy()}
  }
  function listen(lines,label,highlight){
    const b=button(label,'volume-2',()=>{
      mandarin.start(b,lines,paint,{},highlight);
    },'rd-act');
    function paint(on){
      b.innerHTML=icon(on?'stop':'volume-2');b.append(on?'Стоп':label);
      b.setAttribute('aria-pressed',on);b.title=on?'Остановить':label;b.setAttribute('aria-label',b.title);
    }
    paint(false);return b;
  }
  return {listen,available,translate,usesModel:()=>!route.length};
})();
