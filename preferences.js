'use strict';
const options = {
  theme:['system','light','dark'],size:['standard','compact','large'],
  format:['marks','numbers','plain'],visibility:['always','hidden','reveal'],
  penRate:[1,.5,1.5,2],rate:[1,.5,.75,1.25],compact:[false,true],hotkeys:[true,false],answerSound:[true,false],autoplay:[true,false]
};
function validatePrefs(data) {
  return Object.fromEntries(Object.entries(options).map(([k,values])=>
    [k,values.includes(data?.[k])?data[k]:values[0]]));
}
function loadPrefs() {
  try {
    const get=k=>JSON.parse(localStorage.getItem('hanzi-'+k));
    const data=get('settings')??{theme:get('theme'),compact:get('compact'),autoplay:get('autoplay')};
    return validatePrefs(data);
  } catch {return validatePrefs();}
}
let prefs=loadPrefs();
const darkSystem=matchMedia('(prefers-color-scheme: dark)');
function applyAppearance(){
  const root=document.documentElement;
  const theme=prefs.theme==='system'?(darkSystem.matches?'dark':'light'):prefs.theme;
  root.dataset.theme=theme;
  root.dataset.size=prefs.size;
  root.classList.toggle('compact',prefs.compact);
  document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#151515':'#ffffff';
}
applyAppearance();
darkSystem.addEventListener('change',applyAppearance);
