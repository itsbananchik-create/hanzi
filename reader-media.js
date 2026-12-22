'use strict';
// Translation stays on the device. A model download may require a user gesture.
const readerMedia=(()=>{
  const pair={sourceLanguage:'zh',targetLanguage:'ru'};
  async function available(){
    try{return await window.Translator.availability(pair);}catch{return 'unavailable';}
  }
  async function translate(lines,signal,onLine){
    const engine=await window.Translator.create({...pair,signal});
    try{
      const seen=new Map();
      for(const line of lines){
        signal.throwIfAborted();
        if(!seen.has(line.raw))seen.set(line.raw,await engine.translate(line.raw,{signal}));
        signal.throwIfAborted();onLine(line,seen.get(line.raw));
      }
    }finally{engine.destroy();}
  }
  function listen(lines,label,highlight){
    const b=button(label,'volume-2',()=>{
      const same=playback?.button===b;stopAudio();if(same)return;
      const synth=window.speechSynthesis;
      const voice=localMandarin(synth);
      if(!voice||!window.SpeechSynthesisUtterance)return notify('Для чтения текста нужен установленный голос китайского языка zh-CN.');
      const chunks=lines.flatMap(s=>(s.raw.match(/.{1,140}/gu)||[]).map(text=>({text,id:s.id})));
      const current=playback={button:b,restore:()=>{paint(false);highlight(null);}};
      paint(true);
      let i=0;
      function fail(){if(playback===current){stopAudio();notify('Голос недоступен. Проверьте настройки устройства.');}}
      function next(){
        if(playback!==current)return;
        if(i===chunks.length)return stopAudio();
        const {text,id}=chunks[i++];
        const u=current.voice=new SpeechSynthesisUtterance(text);
        Object.assign(u,{voice,rate:prefs.rate,lang:'zh-CN',onstart:()=>{if(playback===current)highlight(id);},onend:next,onerror:fail});
        try{synth.speak(u);}catch{fail();}
      }
      next();
    },'rd-act');
    function paint(on){
      b.innerHTML=icon(on?'stop':'volume-2');b.append(on?'Стоп':label);
      b.setAttribute('aria-pressed',on);b.title=on?'Остановить':label;b.setAttribute('aria-label',b.title);
    }
    paint(false);return b;
  }
  return {listen,available,translate};
})();
