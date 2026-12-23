'use strict';
importScripts('vendor/opencc.js','vendor/pinyin.js','reader-core.js?v=28');
onmessage=({data})=>postMessage(parseHanziText(data));
