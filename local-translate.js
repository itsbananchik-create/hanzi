import {TranslatorBacking} from './vendor/mt/translator.js';

const models=[{from:'zh',to:'en'},{from:'en',to:'ru'}];
class LocalBacking extends TranslatorBacking {
  async loadModelRegistery(){return models}
}
async function binary(name,count,signal){
  const parts=await Promise.all(Array.from({length:count},async (_,i)=>{
    const url=new URL('./vendor/mt/'+name+'.0'+i,import.meta.url);
    const response=await fetch(url,{signal,cache:'force-cache'});
    if(!response.ok)throw Error('Model unavailable');
    return response.arrayBuffer();
  }));
  return parts.length===1?parts[0]:new Blob(parts).arrayBuffer();
}
let engine,idle;
function release(){
  clearTimeout(idle);
  engine?.worker.terminate();
  engine=null;
}
async function load(signal){
  if(engine)return engine.exports;
  const backing=new LocalBacking();
  const instance=await backing.loadWorker();
  if(signal.aborted){instance.worker.terminate();signal.throwIfAborted()}
  engine=instance;
  for(const pair of models){
    const lang=pair.from+pair.to;
    const [model,shortlist,vocab]=await Promise.all([
      binary('model.'+lang+'.intgemm.alphas.bin',lang==='zhen'?4:3,signal),
      binary('lex.50.50.'+lang+'.s2t.bin',1,signal),
      binary('vocab.'+lang+'.spm',1,signal)
    ]);
    signal.throwIfAborted();
    await instance.exports.loadTranslationModel(pair,{model,shortlist,vocabs:[vocab],config:{}});
  }
  return instance.exports;
}
export async function runLocal(lines,signal,onLine){
  signal.throwIfAborted();
  clearTimeout(idle);
  const work=async()=>{
    const worker=await load(signal),seen=new Map();
    for(const line of lines){
      signal.throwIfAborted();
      if(!seen.has(line.raw)){
        const [answer]=await worker.translate({models,texts:[{text:line.raw,html:false,qualityScores:false}]});
        const ru=answer.target.text.trim();
        if(!/[а-яё]/i.test(ru))throw Error('No Russian translation');
        seen.set(line.raw,ru);
      }
      signal.throwIfAborted();
      onLine(line,seen.get(line.raw));
    }
  };
  let cancel;
  try{
    await Promise.race([work(),new Promise((_,reject)=>{
      cancel=()=>reject(signal.reason);
      signal.addEventListener('abort',cancel,{once:true});
    })]);
    idle=setTimeout(release,90000);
  }catch(e){release();throw e}
  finally{signal.removeEventListener('abort',cancel)}
}
