/* R-GUTZ LAB — isolated configurator, reuses the store's verified checkout */
(() => {
'use strict';
const root = document.getElementById('labRoot');
if (!root) return;
const types = {
 boxer:{label:'Bóxer',fabrics:['algodon','micro','lycra'],cut:'interior'},
 brief:{label:'Brief',fabrics:['algodon','micro','lycra'],cut:'interior'},
 trusa:{label:'Trusa',fabrics:['algodon','micro','lycra'],cut:'interior',waist:'ribete'},
 hilo:{label:'Hilo',fabrics:['micro','lycra','algodon','bano'],cut:'interior'},
 jock:{label:'Jockstrap',fabrics:['micro','lycra','algodon'],cut:'interior'},
 short:{label:'Short deportivo',fabrics:['micro','lycra'],cut:'short'},
 mini:{label:'Mini short',fabrics:['micro','lycra'],cut:'short'},
 sunga:{label:'Zunga / bañador',fabrics:['bano'],cut:'interior'},
 camisa:{label:'Camiseta',fabrics:['algodon','micro','lycra'],cut:'top'}
};

// Cada versión es una silueta independiente. No son patrones de corte a escala.
const versions={
 boxer:[
 ['boxer-base','Clásico','M150 164 Q350 184 550 164 L580 472 Q490 505 385 476 L350 359 L315 476 Q210 505 120 472 Z'],
 ['boxer-corto','Pierna corta','M150 164 Q350 184 550 164 L572 365 Q490 391 389 366 L350 300 L311 366 Q210 391 128 365 Z'],
 ['boxer-largo','Pierna larga','M150 164 Q350 184 550 164 L570 533 Q480 556 378 534 L350 370 L322 534 Q220 556 130 533 Z']],
 brief:[
 ['brief-base','Clásico','M150 164 Q350 184 550 164 L565 260 Q466 294 414 385 Q350 440 286 385 Q234 294 135 260 Z'],
 ['brief-alto','Pierna de corte alto','M150 164 Q350 184 550 164 L555 222 C485 234 442 288 405 383 Q350 441 295 383 C258 288 215 234 145 222 Z'],
 ['brief-cobertura','Mayor cobertura','M150 164 Q350 184 550 164 L575 297 Q475 318 423 421 Q350 469 277 421 Q225 318 125 297 Z']],
 trusa:[
 ['trusa-base','Cintura baja R-GUTZ','M145 170 C210 191 270 222 350 226 C430 222 490 191 555 170 L560 204 C506 219 462 254 428 306 C401 348 392 398 376 437 Q350 451 324 437 C308 398 299 348 272 306 C238 254 194 219 140 204 Z'],
 ['trusa-fina','Laterales más finos','M145 170 C210 190 270 234 350 239 C430 234 490 190 555 170 L559 191 C501 208 453 253 421 320 C398 364 389 410 372 437 Q350 449 328 437 C311 410 302 364 279 320 C247 253 199 208 141 191 Z'],
 ['trusa-media','Cobertura media','M145 170 C210 184 270 211 350 215 C430 211 490 184 555 170 L566 230 C505 241 462 276 435 323 Q407 408 383 448 Q350 461 317 448 Q293 408 265 323 C238 276 195 241 134 230 Z']],
 hilo:[
 ['hilo-base','Clásico','M150 164 Q350 184 550 164 L550 205 Q445 236 394 382 Q350 432 306 382 Q255 236 150 205 Z'],
 ['hilo-fino','Laterales estrechos','M150 164 Q350 184 550 164 L552 187 C450 209 405 284 379 388 Q350 416 321 388 C295 284 250 209 148 187 Z'],
 ['hilo-cobertura','Frente amplio','M150 164 Q350 184 550 164 L552 222 Q465 248 418 400 Q350 452 282 400 Q235 248 148 222 Z']],
 jock:[
 ['jock-base','Clásico','M150 164 Q350 184 550 164 L545 214 Q456 237 403 360 Q350 414 297 360 Q244 237 155 214 Z'],
 ['jock-doble','Doble tira de soporte','M150 164 Q350 184 550 164 L548 204 C449 225 420 278 395 368 Q350 418 305 368 C280 278 251 225 152 204 Z'],
 ['jock-amplio','Panel frontal amplio','M150 164 Q350 184 550 164 L552 237 Q466 258 425 392 Q350 438 275 392 Q234 258 148 237 Z']],
 short:[
 ['short-base','Deportivo clásico','M140 164 Q350 184 560 164 L605 510 Q495 532 380 510 L350 362 L320 510 Q205 532 95 510 Z'],
 ['short-corto','Corto','M140 164 Q350 184 560 164 L600 427 Q493 447 384 427 L350 323 L316 427 Q207 447 100 427 Z'],
 ['short-largo','Por encima de la rodilla','M140 164 Q350 184 560 164 L602 548 Q490 568 382 548 L350 393 L318 548 Q210 568 98 548 Z']],
 mini:[
 ['mini-base','Clásico','M140 164 Q350 184 560 164 L590 422 Q495 445 380 423 L350 319 L320 423 Q205 445 110 422 Z'],
 ['mini-alto','Abertura lateral alta','M140 164 Q350 184 560 164 L580 290 Q561 354 531 387 Q456 411 380 402 L350 307 L320 402 Q244 411 169 387 Q139 354 120 290 Z'],
 ['mini-ajustado','Ajustado','M150 164 Q350 184 550 164 L552 400 Q476 419 382 401 L350 315 L318 401 Q224 419 148 400 Z']],
 sunga:[
 ['sunga-base','Clásica','M140 164 Q350 184 560 164 L575 270 Q480 290 410 382 Q350 426 290 382 Q220 290 125 270 Z'],
 ['sunga-alta','Pierna alta','M140 164 Q350 184 560 164 L566 218 Q474 236 406 369 Q350 410 294 369 Q226 236 134 218 Z'],
 ['sunga-media','Mayor cobertura','M140 164 Q350 184 560 164 L582 305 Q485 318 423 420 Q350 462 277 420 Q215 318 118 305 Z']],
 camisa:[
 ['camisa-base','Manga corta','M247 128 Q350 199 453 128 L570 180 L616 288 L526 326 L505 259 L505 510 Q350 536 195 510 L195 259 L174 326 L84 288 L130 180 Z'],
 ['camisa-centro','Sin mangas','M282 128 Q350 215 418 128 L476 146 Q452 260 505 312 L505 510 Q350 536 195 510 L195 312 Q248 260 224 146 Z'],
 ['camisa-larga','Manga larga','M247 128 Q350 199 453 128 L545 160 L630 468 L556 488 L505 295 L505 510 Q350 536 195 510 L195 295 L144 488 L70 468 L155 160 Z']]
};
const waistOptions=t=>t==='camisa'?[]:t==='trusa'?[['fina','Ribete fino cosido']]:['hilo','sunga'].includes(t)?[['fina','Elástico fino'],['forrada','Cintura forrada']]:[['ancha','Pretina ancha'],['fina','Elástico estrecho'],['forrada','Cintura forrada']];
const panelOptions=t=>t==='trusa'||t==='hilo'||t==='jock'?[['base','Sin panel adicional'],['central','Panel central']]:[['base','Sin panel adicional'],['central','Panel central'],['laterales','Paneles laterales']];
const selectedVersion=()=>versions[state.type].find(v=>v[0]===state.version)||versions[state.type][0];
const selectedLabel=(entries,key)=>entries.find(x=>x[0]===key)?.[1]||'';

const fabrics={algodon:{label:'Algodón elástico',detail:'Suave, para uso diario'},micro:{label:'Microfibra elástica',detail:'Ligera, para movimiento'},lycra:{label:'Tejido elástico tipo lycra',detail:'Ajuste flexible'},bano:{label:'Tejido elástico para baño',detail:'Requiere confirmación de resistencia al agua y cloro'}};
const colors=[['Negro','#202125'],['Blanco','#f4f2ea'],['Rojo','#b92a37'],['Azul eléctrico','#2454ad'],['Azul marino','#1b2848'],['Esmeralda','#20765b'],['Fucsia','#bb397d'],['Gris','#9a9c9f'],['Morado','#69448d'],['Beige','#b89e80'],['Salmón','#e59a81']];
const bands=[['Negro','#17171b'],['Rojo','#a92233'],['Plata','#7d828a'],['Azul','#244ac1'],['Dorado','#b18c46'],['Al tono','']];
const modes={inspire:'Inspirame',catalog:'Modificá una prenda',idea:'Contanos tu idea',free:'Creá desde cero'};
const palettes=[{name:'Nocturno',style:'Elegante',color:0,band:4,accent:7,pattern:'liso'},{name:'Pulso',style:'Deportivo',color:3,band:0,accent:1,pattern:'contraste'},{name:'Esencial',style:'Minimalista',color:1,band:0,accent:7,pattern:'liso'},{name:'Indomable',style:'Atrevido',color:8,band:1,accent:6,pattern:'contraste'},{name:'Marea',style:'Deportivo',color:4,band:3,accent:1,pattern:'contraste'}];
const state={mode:'inspire',type:'boxer',version:'boxer-base',waist:'ancha',panel:'base',fabric:'algodon',color:0,band:4,accent:7,pattern:'liso',size:'M',quantity:1,accessory:'ninguno',base:'',style:'Elegante',occasion:'Diario',outfit:false};
const prefix='rgutz-lab-draft-v1';
const $l=id=>root.querySelector('#'+id);
const opt=(value,label)=>{const o=document.createElement('option');o.value=value;o.textContent=label;return o};
const fill=(node,entries,value)=>{node.replaceChildren(...entries.map(([v,l])=>opt(v,l)));if(entries.some(([v])=>v===value))node.value=value};
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const categoryType=s=>{s=normalize(s);if(/jock|suspensor/.test(s))return 'jock';if(/hilo|thong|tanga/.test(s))return 'hilo';if(/banador|sunga|swim/.test(s))return 'sunga';if(/brief/.test(s))return 'brief';if(/trusa|truza/.test(s))return 'trusa';if(/boxer/.test(s))return 'boxer';if(/mini.?short/.test(s))return 'mini';if(/short|bermuda/.test(s))return 'short';if(/camiseta|centro/.test(s))return 'camisa';return ''};
const modelType=p=>/^(swim|swimwear)$/.test(normalize(p.categoria).trim())&&/hilo|thong|tanga/.test(normalize(p.nombre))?'hilo':categoryType(p.categoria);
const accessories=t=>t==='trusa'?[['ninguno','Sin accesorios']]:types[t].cut==='top'?[['ninguno','Sin accesorios'],['contraste','Ribete al contraste']]:t==='sunga'?[['ninguno','Sin accesorios'],['cordon','Cordón (por revisar)']]:types[t].cut==='short'?[['ninguno','Sin accesorios'],['cordon','Cordón'],['contraste','Ribete al contraste']]:[['ninguno','Sin accesorios'],['contraste','Ribete al contraste'],['laterales','Tiras laterales (por revisar)']];
function constrain(){if(!types[state.type])state.type='boxer';if(!versions[state.type].some(v=>v[0]===state.version))state.version=versions[state.type][0][0];const w=waistOptions(state.type);if(!w.some(v=>v[0]===state.waist))state.waist=w[0]?.[0]||'';if(!panelOptions(state.type).some(v=>v[0]===state.panel))state.panel='base';if(!types[state.type].fabrics.includes(state.fabric))state.fabric=types[state.type].fabrics[0];if(state.pattern==='sublimado'&&state.fabric==='algodon')state.pattern='liso';if(!accessories(state.type).some(x=>x[0]===state.accessory))state.accessory='ninguno'}
function changeType(t){if(!types[t]||state.type===t)return;state.type=t;state.version=versions[t][0][0];state.waist=waistOptions(t)[0]?.[0]||'';state.panel='base';}
const css=document.createElement('style');
css.textContent=`
#labRoot{--lab-dark:#191b18;--lab-paper:#fffaf1;--lab-line:#d9cbb8;--lab-green:#626d4d}#labRoot *{box-sizing:border-box}#labRoot .lab-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:20px}#labRoot .lab-head h2{font:clamp(38px,6vw,64px)/1 Georgia,serif;margin:0 0 8px}#labRoot .lab-head p{margin:0;color:#535a43}#labRoot .lab-modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:18px 0}#labRoot .lab-mode{background:var(--lab-paper);border:1px solid var(--lab-line);color:var(--lab-dark);text-align:left;padding:14px;min-height:84px}#labRoot .lab-mode strong{display:block}#labRoot .lab-mode small{display:block;font-size:12px;line-height:1.4;margin-top:4px}#labRoot .lab-mode[aria-pressed=true]{background:var(--lab-dark);color:#fff;border-color:var(--lab-dark)}#labRoot .lab-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;align-items:start}#labRoot .lab-preview{background:#20221e;color:#f1eade;border-radius:4px 52px 4px 4px;padding:20px;position:sticky;top:14px}#labRoot .lab-preview canvas{display:block;width:100%;height:auto;aspect-ratio:1.12;max-height:460px;object-fit:contain}#labRoot .lab-preview h3{font:28px Georgia,serif;margin:6px 0}#labRoot .lab-preview p{margin:4px 0;color:#d5cbb9;font-size:14px}#labRoot .lab-preview small{display:block;color:#c6b8a1}#labRoot .lab-card{padding:18px;background:var(--lab-paper);border:1px solid var(--lab-line);margin-bottom:14px}#labRoot .lab-card h3{margin:0 0 10px;font-size:20px}#labRoot .lab-card label{font-size:14px;font-weight:600}#labRoot .lab-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}#labRoot .lab-swatches{display:flex;flex-wrap:wrap;gap:7px;margin:6px 0 15px}#labRoot .lab-swatch{background:transparent;color:var(--lab-dark);padding:4px;min-width:58px;border:1px solid transparent;border-radius:4px;font-size:11px}#labRoot .lab-swatch i{display:block;width:34px;height:34px;border-radius:50%;margin:0 auto 4px;border:1px solid #999}#labRoot .lab-swatch[aria-pressed=true]{border-color:var(--lab-dark);background:#eee6d9;font-weight:700}#labRoot .lab-palette{display:flex;gap:8px;flex-wrap:wrap}#labRoot .lab-palette button{border:1px solid var(--lab-line);color:#191b18;background:#fffaf1;flex:1;min-width:115px;text-align:left}#labRoot .lab-palette i{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:3px;border:1px solid #999}#labRoot .lab-actions{display:flex;flex-wrap:wrap;gap:8px}#labRoot .lab-actions button:first-child{flex:1;background:#a14e40}#labRoot .lab-note{font-size:13px;color:#535a43}#labRoot .lab-base-img{max-width:100%;height:130px;object-fit:contain;border-radius:4px}#labRoot .lab-error{color:#a14e40;font-weight:600}#labRoot .lab-outfit{display:flex;gap:8px;align-items:flex-start}#labRoot .lab-outfit input{width:auto;margin-top:5px}#labRoot .lab-outfit label{margin:0}#labRoot .lab-summary{white-space:pre-line;font-size:14px}#labRoot .lab-finish{background:#eeeadf;border-left:4px solid #626d4d;padding:12px;margin:10px 0}#labRoot .lab-finish p{margin:4px 0}@media(max-width:750px){#labRoot .lab-layout{grid-template-columns:1fr;gap:12px}#labRoot .lab-preview{position:static;padding:14px}#labRoot .lab-preview canvas{max-height:300px}#labRoot .lab-modes{grid-template-columns:1fr 1fr}#labRoot .lab-mode{min-height:76px}#labRoot .lab-card{padding:14px}}@media(max-width:360px){#labRoot .lab-two{grid-template-columns:1fr}}
`;
css.textContent+=`#labRoot .lab-versions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 14px}#labRoot .lab-version{display:flex;flex-direction:column;align-items:center;gap:4px;background:#fffaf1;color:#191b18;border:1px solid #d9cbb8;padding:7px 4px;font-size:12px;line-height:1.25;min-height:90px;text-align:center}#labRoot .lab-version[aria-pressed=true]{border:2px solid #626d4d;background:#eeeadf;font-weight:700}#labRoot .lab-version canvas{width:100%;height:60px;object-fit:contain}#labRoot .lab-version span{white-space:normal}#labRoot #labWaistGroup[hidden]{display:none}`;
document.head.append(css);
root.innerHTML=`
<div class="lab-head"><div><h2>R-GUTZ LAB</h2><p>Tu imaginación. Nuestra confección.</p></div><button type="button" id="labRestore" hidden>Recuperar diseño guardado</button></div>
<div class="lab-modes" role="group" aria-label="Cómo querés crear">
<button type="button" class="lab-mode" data-lab-mode="inspire"><strong>Inspirame</strong><small>Ideas según tus gustos</small></button>
<button type="button" class="lab-mode" data-lab-mode="catalog"><strong>Modificá una prenda</strong><small>Partí del catálogo</small></button>
<button type="button" class="lab-mode" data-lab-mode="idea"><strong>Contanos tu idea</strong><small>Con tus propias palabras</small></button>
<button type="button" class="lab-mode" data-lab-mode="free"><strong>Creá desde cero</strong><small>Elegí cada detalle</small></button></div>
<div class="lab-layout"><div class="lab-preview"><canvas id="labCanvas" width="700" height="620" role="img" aria-label="Ilustración orientativa de la prenda"></canvas><h3 id="labPreviewName"></h3><p id="labPreviewDetail"></p><small>Vista ilustrativa; el acabado real depende de la tela y confección.</small><div id="labOutfitPreview" hidden></div></div>
<form id="labForm">
<div class="lab-card" id="labInspire"><h3>Encontrá tu estilo</h3><div class="lab-two"><label>¿Qué te gusta?<select id="labStyle"><option>Elegante</option><option>Deportivo</option><option>Minimalista</option><option>Atrevido</option><option>Sorprendeme</option></select></label><label>¿Para qué ocasión?<select id="labOccasion"><option>Diario</option><option>Deporte</option><option>Especial</option><option>Playa y piscina</option></select></label></div><div class="lab-palette" id="labPalettes"></div><p class="lab-note">Elegí una combinación y ajustala si querés.</p></div>
<div class="lab-card" id="labCatalog" hidden><h3>Elegí una prenda del catálogo</h3><label>Modelo<select id="labBase"></select></label><img id="labBaseImage" class="lab-base-img" alt="Modelo de referencia" hidden><p class="lab-note" id="labBaseNote"></p></div>
<div class="lab-card" id="labIdea" hidden><h3>¿Qué estás imaginando?</h3><p class="lab-note">No hace falta saber de moda. Podemos ayudarte a encontrar una combinación.</p><label>Tu idea<textarea id="labIdeaText" maxlength="400" placeholder="Quiero algo azul oscuro con detalles plateados…"></textarea></label><label>Enlace de referencia (opcional)<input id="labReference" type="url" maxlength="250" placeholder="https://…"></label><p class="lab-note">También podés enviar una imagen por WhatsApp cuando registres tu solicitud. No subas fotos privadas.</p><button id="labSuggest" type="button">Sugerirme una combinación</button></div>
<div class="lab-card"><h3>1. Modelo</h3><label>Tipo de prenda<select id="labType"></select></label></div>
<div class="lab-card"><h3>2. Estructura</h3><label>Versión del corte</label><div id="labVersions" class="lab-versions" role="group" aria-label="Versiones del corte"></div><div class="lab-two"><label id="labWaistGroup">Cintura<select id="labWaist"></select></label><label>Paneles / costuras<select id="labPanel"></select></label></div></div>
<div class="lab-card"><h3>3. Acabados</h3><label>Preferencia de tela<select id="labFabric"></select></label><p class="lab-note" id="labFabricNote"></p><label>Color principal</label><div id="labColors" class="lab-swatches" role="group" aria-label="Color principal"></div><div id="labBandGroup"><label id="labBandLabel">Color de elástico</label><div id="labBands" class="lab-swatches" role="group" aria-label="Color de elástico"></div></div><div class="lab-two"><label>Acabado<select id="labPattern"><option value="liso">Liso</option><option value="contraste">Panel / detalle en contraste</option><option value="sublimado">Motivo sublimado por definir</option></select></label><label>Accesorios<select id="labAccessory"></select></label></div><div id="labAccentGroup"><label>Color de detalle</label><div id="labAccents" class="lab-swatches" role="group" aria-label="Color de detalle"></div></div><p id="labCompatibility" class="lab-note"></p></div>
<div class="lab-card"><h3>Prepará tu solicitud</h3><div class="lab-two"><label>Talla<select id="labSize"></select></label><label>Cantidad<input id="labQuantity" type="number" min="1" max="30" value="1" required></label></div><label>Nombre de tu diseño (opcional)<input id="labName" maxlength="60" placeholder="Mi colección"></label><label>Detalles adicionales (opcional)<textarea id="labNotes" maxlength="300" placeholder="Contanos si querés algún ajuste especial"></textarea></label><div class="lab-outfit"><input type="checkbox" id="labOutfit"><label for="labOutfit">Quiero una propuesta de outfit que combine con esta prenda</label></div><div class="lab-finish"><strong>Precio y disponibilidad por confirmar</strong><p class="lab-note">Revisamos existencias, compatibilidad exacta, precio y plazo antes de confeccionar. No se realiza ningún cobro aquí.</p></div><div class="lab-actions"><button type="submit">Solicitar cotización</button><button type="button" id="labSave">Guardar diseño</button></div><p id="labStatus" role="status" aria-live="polite"></p></div>
</form></div>`;
fill($l('labType'),Object.entries(types).map(([k,v])=>[k,v.label]),state.type);
fill($l('labSize'),sizes.map(s=>[s,s]),state.size);
function swatches(id,options,field){const box=$l(id);box.replaceChildren();options.forEach(([name,color],i)=>{const b=document.createElement('button');b.type='button';b.className='lab-swatch';b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',state[field]===i);const sw=document.createElement('i');sw.style.background=color||colors[state.color][1];b.append(sw,document.createTextNode(name));b.onclick=()=>{state[field]=i;sync()};box.append(b)})}
function renderVersions(){
 const box=$l('labVersions');box.replaceChildren();
 for(const v of versions[state.type]){const b=document.createElement('button');b.type='button';b.className='lab-version';b.setAttribute('aria-pressed',v[0]===state.version);b.setAttribute('aria-label',v[1]);const cv=document.createElement('canvas');cv.width=140;cv.height=124;cv.setAttribute('aria-hidden','true');const c=cv.getContext('2d');if(c){c.scale(.2,.2);c.fillStyle='#707a59';c.fill(new Path2D(v[2]));c.strokeStyle='#31392d';c.lineWidth=5;c.stroke(new Path2D(v[2]));}const label=document.createElement('span');label.textContent=v[1];b.append(cv,label);b.onclick=()=>{state.version=v[0];sync();$l('labVersions').querySelector('[aria-pressed=true]')?.focus()};box.append(b)}
}
function sync(){
 constrain();$l('labType').value=state.type;$l('labSize').value=state.size;$l('labPattern').value=state.pattern;$l('labPattern').querySelector('[value=sublimado]').disabled=state.fabric==='algodon';$l('labStyle').value=state.style;$l('labOccasion').value=state.occasion;$l('labOutfit').checked=state.outfit;
 renderVersions();const waist=waistOptions(state.type);$l('labWaistGroup').hidden=!waist.length;fill($l('labWaist'),waist,state.waist);fill($l('labPanel'),panelOptions(state.type),state.panel);
 fill($l('labFabric'),types[state.type].fabrics.map(k=>[k,fabrics[k].label]),state.fabric);
 fill($l('labAccessory'),accessories(state.type),state.accessory);
 $l('labFabricNote').textContent=fabrics[state.fabric].detail+' · disponibilidad por confirmar.';
 $l('labBandGroup').hidden=types[state.type].cut==='top';
 const trim=types[state.type].waist==='ribete';$l('labBandGroup').hidden=types[state.type].cut==='top'||state.waist==='forrada';$l('labBandLabel').textContent=trim?'Color del ribete elástico fino':state.waist==='fina'?'Color del elástico estrecho':'Color de elástico';$l('labBands').setAttribute('aria-label',$l('labBandLabel').textContent);
 $l('labAccentGroup').hidden=state.pattern==='liso'&&state.accessory==='ninguno';
 swatches('labColors',colors,'color');swatches('labBands',bands,'band');swatches('labAccents',colors,'accent');
 $l('labPreviewName').textContent=types[state.type].label+' · '+selectedVersion()[1];
 $l('labPreviewDetail').textContent=colors[state.color][0]+' · '+fabrics[state.fabric].label+' · Talla '+state.size+(trim?' · Ribete fino':'');
 let notice='Combinaciones orientativas de tejidos elásticos adecuados para este corte.';if(state.fabric==='algodon')notice+=' Para sublimación directa, elegí una tela compatible de base poliéster; verificaremos su composición.';
 if(trim)notice='Trusa R-GUTZ: cintura baja, laterales finos y ribete elástico cosido, sin pretina ancha. '+notice;
 if(state.pattern==='sublimado')notice+=' El sublimado requiere confirmar composición apta y color base; podemos recomendar una alternativa.';
 if(state.accessory==='laterales'||state.type==='sunga')notice+=' Este detalle requiere revisión técnica antes de aprobar.';
 $l('labCompatibility').textContent=notice;
 $l('labOutfitPreview').hidden=!state.outfit;$l('labOutfitPreview').textContent=state.outfit?'Propuesta de conjunto: '+(types[state.type].cut==='top'?'short a juego y ropa interior':'camiseta y '+(types[state.type].cut==='short'?'ropa interior':'short')+' a juego')+'. Se cotiza aparte.':'';
 draw();
}
function choosePalette(p){Object.assign(state,{color:p.color,band:p.band,accent:p.accent,pattern:p.pattern});sync()}
function renderPalettes(){
 const box=$l('labPalettes');box.replaceChildren();const sorted=[...palettes].sort((a,b)=>Number(b.style===state.style)-Number(a.style===state.style));
 for(const p of sorted.slice(0,3)){const b=document.createElement('button');b.type='button';for(const c of [colors[p.color][1],bands[p.band][1],colors[p.accent][1]]){const i=document.createElement('i');i.style.background=c;b.append(i)}b.append(document.createElement('br'),document.createTextNode(p.name));b.onclick=()=>choosePalette(p);box.append(b)}
}
function suggest(){if(state.occasion==='Playa y piscina'){changeType('sunga');choosePalette(palettes[4])}else if(state.occasion==='Deporte'){changeType('short');choosePalette(palettes[1])}else{choosePalette(palettes.find(p=>p.style===state.style)||palettes[Math.floor(Math.random()*palettes.length)])}renderPalettes()}
function catalog(){
 const select=$l('labBase');const list=products.filter(p=>modelType(p));fill(select,[['','Seleccioná un modelo'],...list.map(p=>[String(p.id),p.nombre+' · '+p.categoria])],state.base);
 $l('labBaseNote').textContent=list.length?'El diseño se toma como referencia; podés cambiar cada detalle.':'No hay modelos compatibles cargados todavía. Podés crear desde cero o volver a intentar.';
 const base=list.find(p=>String(p.id)===state.base);const img=$l('labBaseImage');img.hidden=!base||!/^https:\/\//i.test(base.imagen||'');if(!img.hidden)img.src=base.imagen;else img.removeAttribute('src')
}
function mode(m){state.mode=m;for(const b of root.querySelectorAll('[data-lab-mode]'))b.setAttribute('aria-pressed',b.dataset.labMode===m);$l('labInspire').hidden=m!=='inspire';$l('labCatalog').hidden=m!=='catalog';$l('labIdea').hidden=m!=='idea';$l('labIdeaText').required=m==='idea';$l('labReference').disabled=m!=='idea';if(m==='catalog')catalog();sync()}
function draw(){
 const canvas=$l('labCanvas'),ctx=canvas.getContext('2d');if(!ctx)return;
 const W=700,H=620;ctx.clearRect(0,0,W,H);
 const body=colors[state.color][1],band=bands[state.band][1]||body,accent=colors[state.accent][1];
 const shape=new Path2D(selectedVersion()[2]);ctx.save();ctx.shadowColor='#0009';ctx.shadowBlur=32;ctx.shadowOffsetY=18;ctx.fillStyle=body;ctx.fill(shape);ctx.restore();
 ctx.save();ctx.clip(shape);ctx.fillStyle=body;ctx.fillRect(0,0,W,H);
 if(state.pattern==='contraste'){ctx.fillStyle=accent;if(state.panel==='central'||types[state.type].waist==='ribete'){ctx.fill(new Path2D('M300 130 Q350 145 400 130 L415 490 Q350 520 285 490 Z'))}else{ctx.fillRect(95,125,100,445);ctx.fillRect(505,125,100,445)}}
 // El tejido se representa de forma esquemática, no como muestra fotográfica.
 if(state.fabric==='algodon'||state.fabric==='micro'){ctx.save();ctx.globalAlpha=state.fabric==='algodon'?.065:.10;ctx.strokeStyle='#fff';ctx.lineWidth=1;for(let j=100;j<570;j+=state.fabric==='algodon'?8:13){ctx.beginPath();ctx.moveTo(80,j);ctx.lineTo(620,j);ctx.stroke()}ctx.restore()}
 if(state.panel!=='base'){ctx.strokeStyle='#0006';ctx.lineWidth=4;ctx.setLineDash([5,4]);const seams=state.panel==='central'?'M292 165 Q265 300 312 490 M408 165 Q435 300 388 490':'M190 164 Q215 300 205 550 M510 164 Q485 300 495 550';ctx.stroke(new Path2D(seams));ctx.strokeStyle='#fff9';ctx.lineWidth=1;ctx.stroke(new Path2D(seams));ctx.setLineDash([])}
 if(state.pattern==='sublimado'){ctx.globalAlpha=.18;ctx.strokeStyle=accent;ctx.lineWidth=12;for(let x=-300;x<800;x+=52){ctx.beginPath();ctx.moveTo(x,520);ctx.lineTo(x+350,130);ctx.stroke()}ctx.globalAlpha=1}
 const g=ctx.createLinearGradient(120,0,580,0);g.addColorStop(0,'#0006');g.addColorStop(.22,'#fff2');g.addColorStop(.5,'#0001');g.addColorStop(.73,'#fff1');g.addColorStop(1,'#0007');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#ffffff30';ctx.lineWidth=3;ctx.stroke(shape);ctx.restore();
 if(types[state.type].waist==='ribete'){
  // Trusa R-GUTZ: contorno con elástico estrecho integrado, sin banda superior.
  ctx.save();ctx.clip(shape);ctx.strokeStyle=band;ctx.lineWidth=15;ctx.lineJoin='round';ctx.stroke(shape);
  ctx.strokeStyle='#ffffff38';ctx.lineWidth=1.6;ctx.setLineDash([3,5]);ctx.stroke(shape);ctx.restore();
  // Costura del panel frontal, sutil, sin añadir otra pieza ni pretina.
  ctx.save();ctx.clip(shape);ctx.strokeStyle='#0003';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(350,230);ctx.bezierCurveTo(371,280,370,360,350,438);ctx.stroke();ctx.strokeStyle='#fff3';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(347,230);ctx.bezierCurveTo(367,280,366,360,347,438);ctx.stroke();ctx.restore();
 }else if(types[state.type].cut!=='top'){
 const height=state.waist==='fina'?184:state.waist==='forrada'?192:214;
 const waistband=new Path2D('M130 164 Q350 184 570 164 L580 '+height+' Q350 '+(height+20)+' 120 '+height+' Z');
 ctx.save();ctx.clip(shape);ctx.fillStyle=state.waist==='forrada'?body:band;ctx.fill(waistband);ctx.strokeStyle='#ffffff65';ctx.lineWidth=2;ctx.stroke(waistband);
 if(state.waist==='ancha'){ctx.font='bold 34px system-ui';ctx.textAlign='center';ctx.fillStyle=state.band===4||state.band===2?'#111':'#fff';ctx.fillText('R-GUTZ',350,207)}ctx.restore()
 }
 if(types[state.type].cut==='top'){ctx.fillStyle=accent;ctx.font='bold 24px system-ui';ctx.textAlign='center';ctx.fillText('R-GUTZ',350,254)}
 if(state.type==='jock'){ctx.strokeStyle=body;ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(164,214);ctx.quadraticCurveTo(190,372,320,390);ctx.moveTo(536,214);ctx.quadraticCurveTo(510,372,380,390);ctx.stroke();if(state.version==='jock-doble'){ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(174,222);ctx.quadraticCurveTo(210,399,320,408);ctx.moveTo(526,222);ctx.quadraticCurveTo(490,399,380,408);ctx.stroke()}}
 if(state.accessory==='cordon'){ctx.strokeStyle=accent;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(350,221);ctx.quadraticCurveTo(315,245,345,267);ctx.moveTo(350,221);ctx.quadraticCurveTo(385,245,355,267);ctx.stroke()}
 if(state.accessory==='laterales'){ctx.strokeStyle=accent;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(156,222);ctx.lineTo(196,280);ctx.moveTo(544,222);ctx.lineTo(504,280);ctx.stroke()}
 if(state.accessory==='contraste'){ctx.strokeStyle=accent;ctx.lineWidth=8;ctx.stroke(shape)}
 ctx.fillStyle='#e6dcc9';ctx.font='16px system-ui';ctx.textAlign='center';ctx.fillText('VISTA FRONTAL · ILUSTRACIÓN',350,580);
 canvas.setAttribute('aria-label','Vista orientativa de '+types[state.type].label+' · '+selectedVersion()[1]+' · '+colors[state.color][0]);
}
for(const b of root.querySelectorAll('[data-lab-mode]'))b.onclick=()=>mode(b.dataset.labMode);
$l('labType').onchange=e=>{changeType(e.target.value);sync()};
$l('labWaist').onchange=e=>{state.waist=e.target.value;sync()};
$l('labPanel').onchange=e=>{state.panel=e.target.value;sync()};
$l('labFabric').onchange=e=>{state.fabric=e.target.value;sync()};
$l('labAccessory').onchange=e=>{state.accessory=e.target.value;sync()};
$l('labPattern').onchange=e=>{state.pattern=e.target.value;sync()};
$l('labSize').onchange=e=>{state.size=e.target.value;sync()};
$l('labStyle').onchange=e=>{state.style=e.target.value;suggest()};
$l('labOccasion').onchange=e=>{state.occasion=e.target.value;suggest()};
$l('labOutfit').onchange=e=>{state.outfit=e.target.checked;sync()};
$l('labBase').onchange=e=>{state.base=e.target.value;const p=products.find(p=>String(p.id)===state.base);if(p){changeType(modelType(p)||state.type);if(/swim|banador/.test(normalize(p.categoria))&&types[state.type].fabrics.includes('bano'))state.fabric='bano';const c=colors.findIndex(([n])=>normalize(n)===normalize(p.colores?.[0]));if(c>=0)state.color=c;}catalog();sync()};
$l('labSuggest').onclick=()=>{const t=normalize($l('labIdeaText').value);const type=Object.keys(types).find(k=>t.includes(normalize(types[k].label)));if(type)changeType(type);const mentions=colors.map(([n],i)=>({index:i,at:t.indexOf(normalize(n))})).filter(x=>x.at>=0).sort((a,b)=>a.at-b.at);if(mentions.length){state.color=mentions[0].index;if(mentions.length>1){state.accent=mentions[1].index;state.pattern='contraste'}}if(/plata|platead/.test(t))state.band=2;if(/oro|dorad/.test(t))state.band=4;if(/deport/.test(t)&&!type)changeType('short');if(/playa|piscina|banador/.test(t)&&!type)changeType('sunga');if(/algodon/.test(t))state.fabric='algodon';if(/microfibra/.test(t))state.fabric='micro';if(/lycra/.test(t))state.fabric='lycra';sync();$l('labStatus').textContent='Te proponemos esta combinación; ajustala como prefirás.'};
function readText(){return {name:$l('labName').value.trim(),idea:$l('labIdeaText').value.trim(),reference:$l('labReference').value.trim(),notes:$l('labNotes').value.trim(),quantity:Number($l('labQuantity').value)}}
function message(txt){$l('labStatus').textContent=txt}
$l('labSave').onclick=()=>{try{localStorage.setItem(prefix,JSON.stringify({state:{...state},text:readText()}));$l('labRestore').hidden=false;message('Diseño guardado en este dispositivo.')}catch(e){message('No se pudo guardar en este dispositivo.')}};
$l('labRestore').onclick=()=>{try{const d=JSON.parse(localStorage.getItem(prefix));if(!d?.state||!types[d.state.type])throw Error();const s=d.state;for(const field of ['color','accent','band']){const max=field==='band'?bands.length:colors.length;if(!Number.isInteger(s[field])||s[field]<0||s[field]>=max)throw Error()}Object.assign(state,s);for(const [id,key] of [['labName','name'],['labIdeaText','idea'],['labReference','reference'],['labNotes','notes'],['labQuantity','quantity']])$l(id).value=d.text?.[key]||'';mode(modes[state.mode]?state.mode:'free');renderPalettes();message('Diseño recuperado.')}catch(e){message('No se pudo recuperar el diseño.')}};
try{$l('labRestore').hidden=!localStorage.getItem(prefix)}catch(e){}
function makeCustom(){
 const t=readText(),base=state.mode==='catalog'?products.find(p=>String(p.id)===state.base):null;
 const detail=['R-GUTZ LAB | '+modes[state.mode],t.name?'Nombre: '+t.name:'','Prenda: '+types[state.type].label,'Versión: '+selectedVersion()[1],waistOptions(state.type).length?'Cintura: '+selectedLabel(waistOptions(state.type),state.waist):'','Paneles: '+selectedLabel(panelOptions(state.type),state.panel),'Tela solicitada: '+fabrics[state.fabric].label,'Color: '+colors[state.color][0],types[state.type].cut==='top'||state.waist==='forrada'?'':types[state.type].waist==='ribete'?'Ribete elástico fino cosido: '+bands[state.band][0]+' (sin pretina ancha)':'Elástico: '+bands[state.band][0],'Acabado: '+$l('labPattern').selectedOptions[0].textContent,'Detalle: '+colors[state.accent][0],'Accesorios: '+$l('labAccessory').selectedOptions[0].textContent,base?'Base de catálogo: '+String(base.id).slice(0,70)+' / '+String(base.nombre).slice(0,100):'',state.mode==='idea'&&t.idea?'Idea: '+t.idea:'',state.mode==='idea'&&t.reference?'Referencia: '+t.reference:'',t.notes?'Notas: '+t.notes:'',state.outfit?'Solicita propuesta de outfit adicional (cotizar aparte).':'','Sujeto a revisión de disponibilidad, factibilidad, precio y plazo.'].filter(Boolean).join('\n');
 return {prenda:'LAB - '+types[state.type].label,talla:state.size,cantidad:t.quantity,diseno:detail}
}
$l('labForm').onsubmit=e=>{e.preventDefault();if(busy||validandoApertura)return;const t=readText();if(state.mode==='catalog'&&!products.some(p=>String(p.id)===state.base)){message('Seleccioná un modelo del catálogo o elegí otro modo.');return}if(state.mode==='idea'&&t.reference&&!/^https:\/\//i.test(t.reference)){message('El enlace de referencia debe comenzar con https://.');return}if(!Number.isInteger(t.quantity)||t.quantity<1||t.quantity>30){message('Elegí entre 1 y 30 prendas.');return}const data=makeCustom();if(data.diseno.length>1500){message('Acortá los detalles para que podamos enviar la ficha completa.');return}
 custom=data;$('result').textContent='';$('wa').hidden=true;refresh();$('cart').showModal();void cargarApertura();
 message('Revisá tus datos en el formulario de solicitud. No se envía hasta confirmar.')
};
document.addEventListener('click',e=>{if(e.target.closest('[data-page="lab"]')&&state.mode==='catalog')catalog()});
document.addEventListener('rgutz:catalog-loaded',()=>{if(state.mode==='catalog')catalog()});renderPalettes();mode('inspire');
})();
