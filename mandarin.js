'use strict';
// No user text is sent to a speech service. The two banks have fixed URLs.
const mandarin=(()=>{
  let ctx,clips,syllables;
  const fileKey=(s,suffix='')=>[...s].map(c=>c.codePointAt(0)).join('-')+suffix;
  async function load(url){
    const res=await fetch(url,{cache:'force-cache'});
    if(!res.ok)throw Error('Voice bank unavailable');
    return res.arrayBuffer();
  }
  function voice(){
    const voices=window.speechSynthesis?.getVoices()||[];
    const score=v=>/CN|Hans/i.test(v.lang)*4+(/enhanced|premium|natural|neural|高品质/i.test(v.name)?2:0);
    return voices.filter(v=>v.localService&&/^(?:zh(?:[-_](?:CN|Hans|SG|TW|Hant))*|cmn(?:[-_](?:CN|Hans|SG|TW|Hant))*)$/i.test(v.lang)&&!/canton|yue|粤|粵/i.test(v.name))
      .sort((a,b)=>score(b)-score(a))[0];
  }
  async function spell(text){
    const py=pinyinPro.pinyin(text,{type:'array',toneType:'num'}).map(s=>s.replace('ü','v').replace(/0$/,'5'));
    const parts=py.map((s,i)=>{
      if(s.endsWith('3')&&py[i+1]?.endsWith('3')&&syllableOffsets[s.slice(0,-1)+'2'])s=s.slice(0,-1)+'2';
      if(syllableOffsets[s])return syllableOffsets[s];
      if(/^[a-zv]+[1-5]$|\p{Script=Han}/u.test(s))throw Error('Missing syllable');
      return [-1,1700];
    });
    if(!parts.some(([start])=>start>=0))throw Error('No Chinese');
    syllables??=load('mandarin.pcm').catch(e=>{syllables=null;throw e});
    const source=new Int8Array(await syllables);
    const buffer=ctx.createBuffer(1,parts.reduce((sum,p)=>sum+p[1],0),11025);
    const output=buffer.getChannelData(0);
    let index=0;
    for(const [start,n] of parts){
      if(start<0){index+=n;continue}
      for(const x of source.subarray(start,start+n))output[index++]=Math.sign(x)*(256**(Math.abs(x)/127)-1)/320;
    }
    return buffer;
  }
  async function clip(offset){
    clips??=load('mandarin-v2.bin').catch(e=>{clips=null;throw e});
    const [start,n]=offset;
    return ctx.decodeAudioData((await clips).slice(start,start+n));
  }
  function start(button,lines,paint,opts={},highlight=()=>{}){
    const same=playback?.button===button;
    stopAudio();if(same)return;
    const state=playback={button,restore(){paint(false);highlight(null)}};
    const active=()=>playback===state;
    const rate=opts.slow?Math.max(.4,prefs.rate*.65):prefs.rate;
    const queue=lines.flatMap(line=>(line.raw.match(/.{1,100}/gu)||[]).map(text=>({id:line.id,text})));
    paint(true);
    try{
      ctx??=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
    }catch{}
    function next(){
      if(!active())return;
      if(!queue.length)return stopAudio();
      const {text,id}=queue.shift();
      highlight(id);
      const key=fileKey(text,opts.suffix);
      const recording=clipOffsets[key];
      const pinned=!!opts.suffix||!!otherReadings[text]||text==='两';
      const speaker=voice();
      let triedVoice=false,triedClip=false;
      function speak(){
        triedVoice=true;
        const u=state.voice=new SpeechSynthesisUtterance(text);
        Object.assign(u,{voice:speaker,rate,lang:speaker.lang,onend:next,onerror:attempt});
        window.speechSynthesis.speak(u);
      }
      async function attempt(){
        if(!active())return;
        const useVoice=speaker&&window.SpeechSynthesisUtterance&&!triedVoice&&!pinned;
        const useClip=recording&&!triedClip;
        if(useVoice){
          try{return speak()}catch{}
        }
        try{
          triedClip=true;
          if(!ctx||ctx.state==='closed')throw Error('Audio unavailable');
          const buffer=await (useClip?clip(recording):spell(text));
          if(!active())return;
          if(ctx.state!=='running')await ctx.resume();
          if(!active())return;

          // Preserve lexical pitch when adjusting playback speed.
          if(rate!==1&&window.Audio&&'preservesPitch' in Audio.prototype){
            const url=state.url=URL.createObjectURL(wave(buffer));
            const a=state.media=new Audio(url);
            a.preservesPitch=true;a.playbackRate=rate;
            a.onended=()=>{URL.revokeObjectURL(url);state.url=null;next()};
            await a.play();return;
          }
          const source=state.source=ctx.createBufferSource();
          source.buffer=buffer;source.connect(ctx.destination);source.onended=next;source.start();
        }catch{
          if(!active())return;
          if(useClip)return attempt();
          stopAudio();notify('Не удалось озвучить текст. Проверьте загрузку звука и китайский голос на устройстве.');opts.onFail?.();
        }
      }
      attempt();
    }
    next();
  }
  function wave(buffer){
    const samples=buffer.getChannelData(0),size=samples.length*2;
    const out=new DataView(new ArrayBuffer(44+size));
    const str=(pos,s)=>[...s].forEach((c,i)=>out.setUint8(pos+i,c.charCodeAt(0)));
    const u32=(pos,v)=>out.setUint32(pos,v,true);
    str(0,'RIFF');u32(4,size+36);str(8,'WAVEfmt ');u32(16,16);
    u32(20,65537);u32(24,buffer.sampleRate);u32(28,buffer.sampleRate*2);
    u32(32,1048578);str(36,'data');u32(40,size);
    samples.forEach((v,i)=>out.setInt16(44+i*2,Math.max(-1,Math.min(1,v))*32767,true));
    return new Blob([out],{type:'audio/wav'});
  }
  return {start};
})();
