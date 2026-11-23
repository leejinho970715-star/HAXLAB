import {runRegex} from './toolbox-core.js?v=fcf9709b94b0';
self.onmessage=event=>{try{self.postMessage({ok:true,result:runRegex(event.data)});}catch(error){self.postMessage({ok:false,error:error.message});}};
