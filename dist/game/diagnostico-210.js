/* Short-lived 2.1.0 diagnostic preview. No logging off-device. */
(() => {
 'use strict';
 const seen=new Set();
 const entries=[];
 let active=false, instance;
 const report=(kind,value)=>{
   if(entries.length>=40)return;
   const details=String(value?.message??value).replace(/blob:[^\s)]+/g,'[blob]').replace(/https?:\/\/[^\s)]+/g,'[url]').slice(0,500);
   if (!details || seen.has(kind+details))return;
   seen.add(kind+details);
   entries.push(kind+': '+details);
 };
 for(const kind of ['error','warn','log']){
   const previous=console[kind];
   console[kind]=function(...args){
     const text=args.map(x=>x?.message??String(x)).join(' ');
     if(kind!=='log'||/exception|abort|invalid[_ ]|error|shader|framebuffer/i.test(text))report(kind,text);
     return previous.apply(this,args);
   };
 }
 window.addEventListener('error',e=>{if(e.message)report('browser',e.message)});
 window.addEventListener('unhandledrejection',e=>report('promise',e.reason));
 const glp=window.WebGL2RenderingContext?.prototype;
 function probe(method, measure){
   if(!glp || typeof glp[method]!=='function')return;
   const original=glp[method];
   glp[method]=function(...args){
     try {
       const result=original.apply(this,args);
       if(active)measure.call(this,result,args);
       return result;
     } catch(e){report(method,e);throw e}
   };
 }
 probe('checkFramebufferStatus',function(result){
   if(result!==this.FRAMEBUFFER_COMPLETE)report('framebuffer status','0x'+result.toString(16));
 });
 probe('getError',function(result){
   if(result!==this.NO_ERROR)report('WebGL error','0x'+result.toString(16));
 });
 probe('getShaderParameter',function(result,[shader,parameter]){
   if(parameter===this.COMPILE_STATUS && !result)report('shader compile',this.getShaderInfoLog(shader));
 });
 probe('getProgramParameter',function(result,[program,parameter]){
   if(parameter===this.LINK_STATUS && !result)report('shader link',this.getProgramInfoLog(program));
 });
 const canvas=document.querySelector('canvas');
 canvas?.addEventListener('webglcontextlost',()=>report('context','WebGL context lost'));
 canvas?.addEventListener('webglcontextrestored',()=>report('context','WebGL context restored'));
 const panel=document.createElement('div');
 panel.id='diagnostico-210';
 panel.style.cssText='position:fixed;z-index:2147483647;top:max(env(safe-area-inset-top),0px);right:0;display:flex;flex-wrap:wrap;justify-content:flex-end;max-width:98vw;padding:3px;gap:3px;font:13px system-ui;color:#fff';
 const button=(name,fn)=>{
   const b=document.createElement('button');
   b.type='button';b.textContent=name;
   b.style.cssText='border:1px solid #c8add4;border-radius:6px;background:#2d173f;color:white;padding:5px 8px;min-height:30px;font:inherit';
   b.addEventListener('click',fn);panel.append(b);return b;
 };
 const go=button('Testar fase 24',()=>{
   if(!instance)return;
   entries.splice(0);seen.clear();active=true;
   try{instance.SendMessage('Vialchemy Game','BeginLevelLoad',23);report('teste','fase 24 chamada')}
   catch(e){report('teste',e)}
 });
 go.disabled=true;
 const output=document.createElement('textarea');
 output.readOnly=true;output.hidden=true;output.rows=7;
 output.setAttribute('aria-label','Diagnostico do jogo');
 output.style.cssText='width:min(94vw,460px);margin:0;background:#23132f;color:white;font:12px monospace;display:none';
 const logs=button('Ver relato',()=>{
   output.value=['Vialchemy 2.1.0 | fase 24',...entries,(entries.length<=1?'Nenhum erro tecnico registrado.':'')].filter(Boolean).join('\n');
   const visible=output.style.display!=='none';
   output.hidden=visible;
   output.style.display=visible?'none':'block';
   if(!visible){output.focus();output.select()}
   logs.textContent=visible?'Ver relato':'Fechar relato';
 });
 panel.append(output);
 document.body.append(panel);
 window.vialchemyDiagnosticReady=i=>{instance=i;go.disabled=false;active=true};
})();
