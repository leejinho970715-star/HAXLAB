import {runRegex} from './toolbox-core.js?v=7002026319cb';
self.onmessage=event=>{try{self.postMessage({ok:true,result:runRegex(event.data)});}catch(error){self.postMessage({ok:false,error:error.message});}};
