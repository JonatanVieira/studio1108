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
 const experiment=new URLSearchParams(location.search).get("liquido")==="1";
 if(experiment&&glp){
   const old=glp.shaderSource;
   glp.shaderSource=function(shader,code){
     if(code.includes("_LiquidColors")&&code.includes("_Surfaces")){
       const normalized=code.replace(/\r\n/g,"\n");
       const lamp="u_xlati7 = 0;\n            while(true){\n                u_xlatb21 = u_xlati7>=16;\n                if(u_xlatb21){break;}\n                u_xlatb21 = u_xlati7>=u_xlati31;\n                if(u_xlatb21){\n                    break;\n                }\n                u_xlatb21 = 0.00100000005<_Amounts[u_xlati7];\n                u_xlatb49 = _Surfaces[u_xlati7]>=u_xlat4.x;\n                u_xlatb21 = u_xlatb49 && u_xlatb21;\n                if(u_xlatb21){\n                    u_xlat6.xyz = _LiquidColors[u_xlati7].xyz;\n                    u_xlat46 = 1.0;\n                    u_xlat48 = _Surfaces[u_xlati7];\n                    break;\n                }\n                u_xlati7 = u_xlati7 + 1;\n                u_xlat46 = 0.0;\n                u_xlat6.x = float(0.0);\n                u_xlat6.y = float(0.0);\n                u_xlat6.z = float(0.0);\n                u_xlat48 = float(-2.0);\n            }", glass="u_xlati22 = 0;\n    while(true){\n        u_xlatb36 = u_xlati22>=16;\n        if(u_xlatb36){break;}\n        u_xlatb36 = u_xlati22>=u_xlati19;\n        if(u_xlatb36){\n            break;\n        }\n        u_xlatb36 = 0.00100000005<_Amounts[u_xlati22];\n        u_xlatb50 = _Surfaces[u_xlati22]>=u_xlat4.x;\n        u_xlatb36 = u_xlatb50 && u_xlatb36;\n        if(u_xlatb36){\n            u_xlatb36 = 0<u_xlati22;\n            if(u_xlatb36){\n                u_xlati36 = u_xlati22 + int(0xFFFFFFFFu);\n                u_xlat36.x = _Surfaces[u_xlati36];\n            } else {\n                u_xlat36.x = u_xlat8.x;\n            }\n            u_xlat7.xyz = _LiquidColors[u_xlati22].xyz;\n            u_xlat33.x = 1.0;\n            u_xlat48 = _Surfaces[u_xlati22];\n            u_xlat8.x = u_xlat36.x;\n            break;\n        }\n        u_xlati22 = u_xlati22 + 1;\n        u_xlat7.x = float(0.0);\n        u_xlat7.y = float(0.0);\n        u_xlat7.z = float(0.0);\n        u_xlat33.x = 0.0;\n        u_xlat48 = -3.0;\n    }";
       if(normalized.includes(lamp)&&normalized.includes(glass)){
         code=normalized.replace(lamp,"if (15<u_xlati31 && 0.00100000005<_Amounts[15] && _Surfaces[15]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[15].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[15]; }\nif (14<u_xlati31 && 0.00100000005<_Amounts[14] && _Surfaces[14]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[14].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[14]; }\nif (13<u_xlati31 && 0.00100000005<_Amounts[13] && _Surfaces[13]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[13].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[13]; }\nif (12<u_xlati31 && 0.00100000005<_Amounts[12] && _Surfaces[12]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[12].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[12]; }\nif (11<u_xlati31 && 0.00100000005<_Amounts[11] && _Surfaces[11]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[11].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[11]; }\nif (10<u_xlati31 && 0.00100000005<_Amounts[10] && _Surfaces[10]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[10].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[10]; }\nif (9<u_xlati31 && 0.00100000005<_Amounts[9] && _Surfaces[9]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[9].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[9]; }\nif (8<u_xlati31 && 0.00100000005<_Amounts[8] && _Surfaces[8]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[8].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[8]; }\nif (7<u_xlati31 && 0.00100000005<_Amounts[7] && _Surfaces[7]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[7].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[7]; }\nif (6<u_xlati31 && 0.00100000005<_Amounts[6] && _Surfaces[6]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[6].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[6]; }\nif (5<u_xlati31 && 0.00100000005<_Amounts[5] && _Surfaces[5]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[5].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[5]; }\nif (4<u_xlati31 && 0.00100000005<_Amounts[4] && _Surfaces[4]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[4].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[4]; }\nif (3<u_xlati31 && 0.00100000005<_Amounts[3] && _Surfaces[3]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[3].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[3]; }\nif (2<u_xlati31 && 0.00100000005<_Amounts[2] && _Surfaces[2]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[2].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[2]; }\nif (1<u_xlati31 && 0.00100000005<_Amounts[1] && _Surfaces[1]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[1].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[1]; }\nif (0<u_xlati31 && 0.00100000005<_Amounts[0] && _Surfaces[0]>=u_xlat4.x) { u_xlat6.xyz=_LiquidColors[0].xyz; u_xlat46=1.0; u_xlat48=_Surfaces[0]; }").replace(glass,"if (15<u_xlati19 && 0.00100000005<_Amounts[15] && _Surfaces[15]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[15].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[15]; u_xlat8.x=_Surfaces[14]; }\nif (14<u_xlati19 && 0.00100000005<_Amounts[14] && _Surfaces[14]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[14].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[14]; u_xlat8.x=_Surfaces[13]; }\nif (13<u_xlati19 && 0.00100000005<_Amounts[13] && _Surfaces[13]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[13].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[13]; u_xlat8.x=_Surfaces[12]; }\nif (12<u_xlati19 && 0.00100000005<_Amounts[12] && _Surfaces[12]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[12].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[12]; u_xlat8.x=_Surfaces[11]; }\nif (11<u_xlati19 && 0.00100000005<_Amounts[11] && _Surfaces[11]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[11].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[11]; u_xlat8.x=_Surfaces[10]; }\nif (10<u_xlati19 && 0.00100000005<_Amounts[10] && _Surfaces[10]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[10].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[10]; u_xlat8.x=_Surfaces[9]; }\nif (9<u_xlati19 && 0.00100000005<_Amounts[9] && _Surfaces[9]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[9].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[9]; u_xlat8.x=_Surfaces[8]; }\nif (8<u_xlati19 && 0.00100000005<_Amounts[8] && _Surfaces[8]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[8].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[8]; u_xlat8.x=_Surfaces[7]; }\nif (7<u_xlati19 && 0.00100000005<_Amounts[7] && _Surfaces[7]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[7].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[7]; u_xlat8.x=_Surfaces[6]; }\nif (6<u_xlati19 && 0.00100000005<_Amounts[6] && _Surfaces[6]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[6].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[6]; u_xlat8.x=_Surfaces[5]; }\nif (5<u_xlati19 && 0.00100000005<_Amounts[5] && _Surfaces[5]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[5].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[5]; u_xlat8.x=_Surfaces[4]; }\nif (4<u_xlati19 && 0.00100000005<_Amounts[4] && _Surfaces[4]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[4].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[4]; u_xlat8.x=_Surfaces[3]; }\nif (3<u_xlati19 && 0.00100000005<_Amounts[3] && _Surfaces[3]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[3].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[3]; u_xlat8.x=_Surfaces[2]; }\nif (2<u_xlati19 && 0.00100000005<_Amounts[2] && _Surfaces[2]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[2].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[2]; u_xlat8.x=_Surfaces[1]; }\nif (1<u_xlati19 && 0.00100000005<_Amounts[1] && _Surfaces[1]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[1].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[1]; u_xlat8.x=_Surfaces[0]; }\nif (0<u_xlati19 && 0.00100000005<_Amounts[0] && _Surfaces[0]>=u_xlat4.x) { u_xlat7.xyz=_LiquidColors[0].xyz; u_xlat33.x=1.0; u_xlat48=_Surfaces[0]; u_xlat8.x=_Geometry.y; }");
         report("liquido","teste aplicado ao shader original");
       } else report("liquido","shader nao corresponde; mantido original");
     }
     return old.call(this,shader,code);
   };
 }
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
   active=true;
   try{instance.SendMessage('Vialchemy Game','BeginLevelLoad',23);report('teste','fase 24 chamada')}
   catch(e){report('teste',e)}
 });
 go.disabled=true;
 const intro=button('Testar fase 1',()=>{if(instance){active=true;instance.SendMessage('Vialchemy Game','BeginLevelLoad',0);report('teste','fase 1 chamada')}});
 intro.disabled=true;
 const output=document.createElement('textarea');
 output.readOnly=true;output.hidden=true;output.rows=7;
 output.setAttribute('aria-label','Diagnostico do jogo');
 output.style.cssText='width:min(94vw,460px);margin:0;background:#23132f;color:white;font:12px monospace;display:none';
 const logs=button('Ver relato',()=>{
   output.value=['Vialchemy 2.1.0 | '+(experiment?'teste de liquidos':'original')+'',...entries,(entries.length<=1?'Nenhum erro tecnico registrado.':'')].filter(Boolean).join('\n');
   const visible=output.style.display!=='none';
   output.hidden=visible;
   output.style.display=visible?'none':'block';
   if(!visible){output.focus();output.select()}
   logs.textContent=visible?'Ver relato':'Fechar relato';
 });
 panel.append(output);
 document.body.append(panel);
 window.vialchemyDiagnosticReady=i=>{instance=i;go.disabled=false;intro.disabled=false;active=true};
})();
