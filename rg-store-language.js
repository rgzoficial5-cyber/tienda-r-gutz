/* R-GUTZ — independent presentation layer; no order, price, stock or API mutation. */
(() => {
  'use strict';
  const dictionary = new Map(Object.entries({
    'Tienda de lencería y ropa interior':'Men’s underwear & intimates',
    'Carrito (':'Bag (', 'Inicio':'Home', 'Tienda':'Shop', 'Promociones':'Offers','Regalos':'Rewards','Sublimación':'Custom printing','Nuestro taller':'Our workshop','Nuestra historia':'Our story','Tallas':'Size guide','Envíos':'Delivery','Compra protegida':'Protected purchase','Contacto':'Contact',
    '← Atrás':'← Back','Adelante →':'Forward →','DISEÑO Y CONFECCIÓN · EL SALVADOR':'DESIGNED & MADE IN EL SALVADOR',
    'No naciste para encajar. Naciste para ser vos.':'You were made to stand out.',
    'Tu cuerpo. Tu estilo. Tu libertad.':'Your body. Your style. Your freedom.',
    'Explorá la colección':'Shop the collection','Creá tu diseño':'Create your design',
    '¿Cómo funciona R-GUTZ?':'How R-GUTZ works','Aprendé a comprar y a crear tu propia prenda en segundos.':'Learn how to shop and create your own garment.',
    'VIDEO GUÍA · 29 s':'VIDEO GUIDE · 29 s','VIDEO GUÍA · 27 s':'VIDEO GUIDE · 27 s','Cómo comprar':'How to shop','Cómo crear tu prenda':'How to create your garment',
    'Elegí, agregá al carrito y registrá tu pedido.':'Choose, add to your bag and place your order.','Personalizá tu diseño en R-GUTZ LAB.':'Customize your design in R-GUTZ LAB.',
    'Tu estilo. Tus reglas. Tu libertad.':'Your style. Your rules. Your freedom.','Prendas con identidad propia, para cuerpos reales.':'Distinctive designs for real bodies.',
    'Conocé nuestro taller →':'Explore our workshop →','Comprá con confianza':'Shop with confidence','¿Ya pagaste o necesitás recuperar tu pedido? Te ayudamos a revisarlo sin repetir el pago.':'Already paid or need to recover an order? We can help without a duplicate payment.','Compra protegida →':'Protected purchase →',
    'Encontrá tu estilo':'Find your style','Buscar prendas':'Search styles','Categoría':'Category','Colección temática':'Collection','Todas las categorías':'All categories','Todas las colecciones':'All collections','Colecciones temáticas':'Collections','Categorías':'Shop by category',
    'Cargando catálogo…':'Loading collection…','No hay prendas disponibles.':'No styles available.','No pudimos cargar el catálogo. Reintentá o consultanos por WhatsApp.':'Could not load the collection. Try again or contact us on WhatsApp.',
    '← Ver categorías':'← All categories','Resultados de búsqueda':'Search results','No encontramos prendas con esa búsqueda.':'No matching styles found.','No encontramos prendas aprobadas en esta colección.':'No approved styles found in this collection.','Todavía no hay prendas aprobadas en esta colección.':'No approved styles in this collection yet.',
    'Reintentar carga':'Retry','Consultar por WhatsApp':'Contact on WhatsApp','R-GUTZ | Modelos reales':'R-GUTZ | Real models','Cargando galería…':'Loading gallery…','Fotografía ampliada':'Enlarged photo','Fotografía anterior':'Previous photo','Fotografía siguiente':'Next photo',
    'Bóxers':'Boxers','Hilos':'Thongs','Trajes de baño':'Swimwear','Bañadores':'Swimwear','Trusas':'Briefs','Arneses':'Harnesses','Camisas':'Shirts','Sin categoría':'Uncategorized',
    'BOXER':'BOXERS','BRIEF':'BRIEFS','HILO':'THONGS','TRUSA':'BRIEFS','TRUZA':'BRIEFS','BAÑADOR':'SWIMWEAR','SWIM':'SWIMWEAR','ARNES':'HARNESSES','ARNESES':'HARNESSES','CAMISA':'SHIRTS','CAMISAS':'SHIRTS','ZUNGA':'SWIM BRIEFS','SHORT':'SHORTS','SHORTS':'SHORTS',
    'Talla':'Size','Disponible':'Available','No disponible':'Unavailable','Por confirmar':'To be confirmed','Agregar al carrito':'Add to bag','Ver prendas':'Shop styles','Ver prendas →':'Shop styles →','Consultar promoción →':'Ask about offer →',
    'PROMOCIÓN DESTACADA':'FEATURED OFFER','3 prendas por $25':'3 for $25','Combiná 3 prendas de ropa interior participantes de $12. El descuento se calcula en el carrito y se confirma al registrar el pedido.':'Mix 3 eligible $12 underwear styles. Your discount is calculated in the bag and confirmed when you place the order.',
    'Ropa interior: 3 prendas participantes de $12 por solo $25. Podés combinar modelos, colores y tallas disponibles. El importe definitivo se confirma al registrar el pedido.':'Underwear: choose 3 eligible $12 pieces for $25. Mix available styles, colors and sizes. The final amount is confirmed when you place your order.',
    'Regalos y recompensas':'Gifts & rewards','Próximamente. Las recompensas aún no están habilitadas.':'Coming soon. Rewards are not enabled yet.',
    'Personalizá tu prenda':'Customize your garment','Sublimación personalizada en tallas estándar. Precio y plazo por cotizar.':'Custom sublimation printing in standard sizes. Ask for pricing and lead time.','Prenda':'Garment','Cantidad':'Quantity','Diseño':'Design','Solicitar cotización':'Request a quote',
    'De la idea a la prenda. Conocé cómo diseñamos, cortamos, confeccionamos y sublimamos nuestras creaciones en El Salvador.':'From idea to garment. Discover how we design, cut, sew and print our creations in El Salvador.',
    'Todos':'All','Corte':'Cutting','Confección':'Sewing','Preparando la galería del taller…':'Loading workshop gallery…',
    'Todo comienza con una semilla.':'Every idea starts somewhere.','R-GUTZ nace en El Salvador como una expresión de creatividad, independencia y pasión por la confección. Creemos en las diferencias y en la belleza de lo auténtico.':'R-GUTZ was born in El Salvador as an expression of creativity, independence and a passion for making clothes. We celebrate individuality and authenticity.',
    'Misión':'Mission','Visión':'Vision','Propósito':'Purpose','Valores':'Values','Vestir personas, no estereotipos.':'Dress people, not stereotypes.',
    'Crear prendas que permitan a cada persona expresar su identidad con libertad, comodidad y confianza, ofreciendo diseños originales, accesibles e inclusivos, sin imponer estereotipos físicos, sociales ni generacionales.':'Create accessible, inclusive and original clothing that lets everyone express their identity with freedom, comfort and confidence.',
    'Consolidarnos como una marca salvadoreña reconocida por su creatividad, autenticidad e inclusión, trascendiendo fronteras y demostrando que la moda no tiene que imponer reglas para tener identidad.':'Build a Salvadoran brand recognized for creativity, authenticity and inclusion, showing that fashion does not need rules to have identity.',
    'Autenticidad · Inclusión · Libertad · Creatividad · Humildad · Compromiso':'Authenticity · Inclusion · Freedom · Creativity · Humility · Commitment',
    'Guía de tallas':'Size guide','Elegí tu talla R-GUTZ según la talla de pantalón que usás habitualmente.':'Choose your R-GUTZ size based on your usual trouser size.','Talla R-GUTZ':'R-GUTZ size','Talla de pantalón':'Trouser size','De arriba hacia abajo:':'From top to bottom:','cadera alta, cadera baja y muslo.':'high hip, low hip and thigh.','Tomá cada medida rodeando el cuerpo con una cinta métrica flexible, sin apretarla.':'Measure around your body with a flexible tape, without pulling it tight.','Las equivalencias corresponden a tallas de pantalón, no a centímetros corporales. Si dudás entre dos tallas o querés un ajuste personalizado, consultanos con tus medidas antes de confirmar.':'These are trouser-size equivalents, not body measurements in centimeters. If between sizes or requesting a custom fit, contact us with your measurements before ordering.',
    'Envíos y entregas':'Shipping & delivery','Entrega gratuita en Metrocentro San Salvador. Otros destinos: costo y plazo por confirmar. Coordinamos el pago directamente, sin pasarelas.':'Free delivery at Metrocentro San Salvador. Contact us to confirm cost and timing for other destinations. Payments are arranged directly.',
    'Hablemos':'Let’s talk','Consultas y cambios':'Questions & exchanges','Consultá condiciones de cambios, entregas y confección antes de confirmar tu pedido.':'Ask about exchange, delivery and production terms before confirming your order.','Datos del pedido':'Order details','El nombre, teléfono y dirección se registran para gestionar tu solicitud y coordinar la entrega.':'We record your name, phone and address to manage your order and arrange delivery.',
    'R-GUTZ — La libertad de ser vos.':'R-GUTZ — The freedom to be yourself.','Foto de la prenda':'Product photo','Cerrar ×':'Close ×','Cerrar':'Close','Ajustar':'Fit',
    '← Seguir agregando prendas':'← Continue shopping','Tu pedido':'Your order','Consultar disponibilidad de la tienda…':'Checking store availability…','Consultando disponibilidad de la tienda…':'Checking store availability…','Reintentar conexión':'Retry connection','Eliminar':'Remove','Precio por cotizar':'Price on request',
    'Nombre':'Name','Dirección o punto de entrega':'Address or delivery location','Forma de pago':'Payment method','Transferencia bancaria':'Bank transfer','Depósito bancario':'Bank deposit','Contra entrega':'Cash on delivery','Coordinar con R-GUTZ':'Arrange with R-GUTZ',
    'Código de recompensa (opcional)':'Reward code (optional)','Ingresá tu código':'Enter your code','Ej. 7000 0000':'e.g. 7000 0000',
    'Registrar y enviar pedido por WhatsApp':'Place order & send via WhatsApp','Necesito ayuda':'I need help','Reintentar verificación':'Retry verification','Borrar datos recordados':'Clear saved details',
    'Registro pendiente de verificar':'Pending order verification','Recuperar pedido pendiente':'Recover pending order','Empezar otro pedido':'Start another order','Último pedido registrado en esta pestaña':'Last order placed in this tab','Descargar comprobante de pedido (PDF)':'Download order confirmation (PDF)','Abrir WhatsApp sin registrar otra vez':'Open WhatsApp without duplicating order','Reabrir WhatsApp (sin registrar de nuevo)':'Reopen WhatsApp (without duplicating order)',
    'Recordar mis datos en este dispositivo durante 30 días (opcional).':'Remember my details on this device for 30 days (optional).','Acepto enviar mis datos para gestionar esta solicitud.':'I agree to submit my details to process this order.',
    'Usamos tus datos para gestionar el pedido y coordinar la entrega. No solicitamos claves bancarias ni datos de tarjeta.':'We use your details to process the order and arrange delivery. We do not request banking passwords or card details.',
    'Comprobante de transferencia o depósito':'Bank transfer or deposit receipt',
    'Si algo falla durante la compra o después de pagar, te ayudamos a revisar y recuperar tu pedido.':'If something goes wrong during checkout or after payment, we can help review and recover your order.',
    '¿Ya transferiste y la tienda dejó de responder?':'Already transferred money and the store stopped responding?',
    'No volvás a pagar ni registrés otra compra sin consultar primero. Conservá tu comprobante bancario y, si lo tenés, tu código de pedido. R-GUTZ verificará el pago antes de solicitar cualquier nuevo abono.':'Do not pay again or place another order before contacting us. Keep your bank receipt and order code, if available. R-GUTZ will verify payment before asking for any further payment.',
    'Reportar un problema con mi pago':'Report a payment issue','Recuperá tu pedido':'Recover your order','Abrir carrito y recuperar':'Open bag to recover order','Si ya no tenés esa pestaña, contactanos.':'If you no longer have that tab, contact us.','Solicitar recuperación':'Request order recovery','Consultá el estado de tu compra':'Check order status','Consultar mi pedido':'Check my order','Solicitá tu recibo de pago':'Request your payment receipt','Solicitar mi recibo':'Request my receipt','Protegé tus datos':'Protect your details','Contactar con R-GUTZ':'Contact R-GUTZ',
    'Si conservás la misma pestaña, abrí el carrito y buscá el registro pendiente o el último pedido. Podés reintentar con el mismo código o recuperar el comprobante de pedido; la recuperación local es temporal.':'If you still have the same tab, open your bag and find the pending or last order. Retry with the same code or recover your confirmation; local recovery is temporary.',
    'Consultá con R-GUTZ si tu pedido quedó registrado, si el pago fue verificado o si la entrega está en proceso. La consulta y la verificación del titular se realizan por el canal oficial.':'Ask R-GUTZ whether your order was recorded, payment verified or delivery is in progress. Status checks and identity verification take place through the official channel.',
    'El comprobante de pedido no acredita una transferencia recibida. Cuando R-GUTZ haya verificado el pago, podés solicitar una copia del recibo. Los documentos privados no se publican en la tienda.':'An order confirmation is not proof that a transfer was received. Once payment is verified, you can request a copy of your receipt. Private documents are not published in the store.',
    'Confirmá importe, disponibilidad y datos bancarios por nuestro canal oficial antes de pagar. Nunca compartás contraseñas, PIN, códigos de seguridad ni datos de tarjeta. Si adjuntás un comprobante, ocultá datos bancarios que no sean necesarios para verificar el pago.':'Confirm the amount, availability and bank details through our official channel before paying. Never share passwords, PINs, security codes or card details. If attaching a receipt, hide bank information not required for verification.',
    'Si ya lo registraste, reintentá el mismo código, no creés otro pedido.':'If the order has already been placed, retry using the same code; do not create a duplicate.',
    'El comprobante acredita el registro de la solicitud, no un pago recibido ni una factura electrónica.':'The confirmation proves the order was recorded, not that payment was received or an electronic invoice was issued.',
    'Si ya realizaste la transferencia o depósito, adjuntá la foto del comprobante en ese chat con el código de pedido. No hace falta registrar otra vez.':'If you have already transferred or deposited money, attach the receipt in that chat with your order code. Do not order again.',
    'Primero registrá tu pedido y coordiná el importe y los datos bancarios con R-GUTZ. Una vez realizado el pago, adjuntá la foto o captura del comprobante en el mismo chat de WhatsApp, junto con tu código de pedido.':'First place your order and confirm the amount and bank details with R-GUTZ. After paying, attach a photo or screenshot of the receipt in the same WhatsApp chat with your order code.',
    'El pago queda sujeto a verificación. No compartás claves, códigos de seguridad ni datos de tarjeta.':'Payment is subject to verification. Do not share passwords, security codes or card details.',
    'No marques esta opción si usás un dispositivo compartido. Podés borrar los datos en cualquier momento.':'Do not select this option on a shared device. You can clear saved details at any time.',
    'Si se interrumpe el registro, esta pestaña conservará temporalmente la solicitud para poder reintentar sin duplicarla.':'If the process is interrupted, this tab temporarily keeps the order so you can retry without duplicating it.',
    'El servidor verifica tu recompensa y confirma el total final. No se acumula con promociones.':'The server verifies your reward and confirms the final total. Rewards cannot be combined with offers.',
    'Cada compra nueva tiene su propio código, aunque ya hayas comprado antes. Tras registrar el pedido se generará un comprobante PDF y se abrirá WhatsApp con un aviso breve; presioná Enviar allí. Si no se descarga, podés recuperarlo desde el carrito en esta misma pestaña. El detalle completo queda en el sistema de pedidos.':'Each new order has its own code, even if you have ordered before. After registration, a PDF confirmation is generated and WhatsApp opens with a short message; press Send there. If it does not download, recover it from your bag in this tab. Full details remain in the order system.',
    'Si ya pagaste y tenés un inconveniente, no volvás a transferir sin verificarlo.':'If you already paid and have a problem, do not transfer again without verification.','Contactá a R-GUTZ por WhatsApp':'Contact R-GUTZ on WhatsApp',
    'R-GUTZ TERRACOTA':'R-GUTZ TERRACOTTA','HILO R-GUTZ TERRACOTA':'Terracotta Thong',
    'Jockstrap negro con tiras turquesa':'Black & Turquoise Strap Jockstrap','tipo hilo blonda azul negro':'Navy Lace Thong','bañador de conchas':'Seashell Swimwear','HILO BLONDA':'Lace Thong','truza camuflajeada verde beige':'Green & Beige Camo Brief','truzas medio luto con circulos blanco y negro yb truza rayada':'Monochrome Print Briefs','truzas mandala y truza medioluto':'Mandala & Monochrome Briefs','truza con diseño de cintas hacia el frente':'Front Strap Brief','jockstraps elásticos dorados':'Gold Elastic Jockstrap','hilo con la frase suck':'Slogan Thong','jockstrap negro conm verde musgo':'Black & Moss Green Jockstrap','boxer con aplicación de cinta':'Ribbon Detail Boxer','cachetero de blonda rojo y negro':'Red & Black Lace Short','DISEÑOMARINO':'Marine Print Swim Brief','HILO con detalle de argolla':'Ring Detail Thong','BAÑADOR ASPEADO':'Patterned Swimwear','BOXER BANDERA DE BRASIL':'Brazil Colors Boxer','BAÑADOR AZULNEGRO COMBINADO CON ROJO':'Navy & Red Swimwear','BAÑADOR TIPO DISEÑO DE ZEBRA':'Zebra Print Swimwear','BAÑADOR CON ESTRELLAS NEGRAS':'Black Star Swimwear','BAÑADOR GRIS COMBINADO CON LATERALES ROJO':'Grey & Red Side Swimwear','BAÑADOR VERDE MUSGO COMBINADO CON NEGRO':'Moss Green & Black Swimwear','TIPO CACHETERO TURQUEZA CON DETALLE DE LEVANTA CADERA':'Turquoise Sculpted Brief','TIPO BRIEF CON COSTADOS ELASTICOS SUBLIMADOS':'Printed Side-Strap Brief','TIPO JOCKTRAP BANDERA USA':'USA Colors Jockstrap','JOCKSTRAP HILO ROJO':'Red Jock Thong','BOXER TIPO CACHETERO DE ALGODON':'Cotton Short Boxer','JOCKSTRAP HILO AZUL BANDERA':'Blue Jock Thong','ILO ROJO METALICO Y HILO RAYADO AZUL CON ROJP PRECIO INDIVIDUAL':'Metallic Red & Striped Blue Thongs',
    'Licra negra con tiras elásticas turquesa.':'Black stretch fabric with turquoise elastic straps.','Hilo de blonda azul marino con elásticos verde menta, aros metálicos y hebillas ajustables.':'Navy lace thong with mint-green elastic, metal rings and adjustable buckles.','Bañador estampado de conchas marinas, cintura amarilla y panel posterior verde.':'Seashell print swimwear with a yellow waistband and green back panel.','hilo de blonda con elasticos':'Lace thong with elastic straps.','truza sublimada camuflage verde':'Green camouflage print brief.','ELASTICOS DORADOS':'Gold elastic straps.','TELA TIPO LICRA SUAVE':'Soft stretch fabric.','MICROFIBRA FRESCA ANATOMICO':'Lightweight microfiber with an anatomical fit.','TELA TIPO CUERI BRILLANTE':'Glossy leather-look fabric.'
  }));
  const normalize = s=>s.trim().replace(/\s+/g,' ').toLocaleLowerCase('es');
  const lookup = new Map([...dictionary].map(([k,v])=>[normalize(k),v]));
  const roots = 'header,#nav,#routeNav,#inicio,#tienda,#promos,#regalos,#custom,#procesos,#historia,#tallas,#envios,#compra-protegida,#contacto,footer,#cart,#rgutzPhotoViewer';
  const exclusions='script,style,textarea,input,option,#rg-language,#result,#securityStatus,#pedidoTurnstile,#pendingText,#lastOrderText,#lines,#rgutzPhotoStatus,[contenteditable]';
  const originals=new WeakMap(), attrs=new WeakMap(), optionLabels=new WeakMap();
  let language='en',scheduled=false;
  try{if(['es','en'].includes(localStorage.getItem('rgutz.store.language')))language=localStorage.getItem('rgutz.store.language')}catch{}
  function translate(s){
    const k=normalize(s), hit=lookup.get(k);
    if(hit)return hit;
    let m=s.trim().match(/^(\d+)\s+modelos?\s*›$/u);if(m)return m[1]+(m[1]==='1'?' style':' styles')+' ›';
    if(k==='próximamente ›')return 'Coming soon ›';
    if(s.includes(' · ')){const parts=s.split(' · ');const out=parts.map(p=>lookup.get(normalize(p))||p);if(out.join(' · ')!==s)return out.join(' · ')}
    return s;
  }
  window.rgStoreEnglish=translate;
  function textNode(n){
    const parent=n.parentElement;if(!parent||parent.closest(exclusions))return;
    const v=n.nodeValue;if(!v.trim())return;
    const saved=originals.get(n);
    const src=saved&&v===saved.last?saved.source:v;
    const trim=src.trim(), out=language==='en'?translate(trim):trim;
    const next=src.replace(trim,out);
    originals.set(n,{source:src,last:next});if(v!==next)n.nodeValue=next;
  }
  function attribute(e,k){
    if(e.closest(exclusions))return;
    const value=e.getAttribute(k);if(value===null)return;
    const state=attrs.get(e)||{};const saved=state[k];const source=saved&&value===saved.last?saved.source:value;const next=language==='en'?translate(source):source;
    state[k]={source,last:next};attrs.set(e,state);if(value!==next)e.setAttribute(k,next);
  }
  function apply(){
    scheduled=false;
    for(const root of document.querySelectorAll(roots)){
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      let n;while(n=walker.nextNode())textNode(n);
      for(const e of root.querySelectorAll('[placeholder],[aria-label],[title]'))for(const k of ['placeholder','aria-label','title'])attribute(e,k);
    }
    // An option's label may change, but its underlying text and form value stay exactly the same.
    for(const o of document.querySelectorAll('#category option,#catalogCollection option,#checkout select[name="metodoPago"] option,#products select option')){
      if(!optionLabels.has(o))optionLabels.set(o,o.getAttribute('label'));const original=optionLabels.get(o);const translated=translate(original??o.textContent);if(language==='en'&&translated!==(original??o.textContent))o.label=translated;else if(original===null)o.removeAttribute('label');else o.setAttribute('label',original);
    }
    document.documentElement.lang=language;
    document.documentElement.dataset.rgStoreLanguage=language;
    for(const btn of document.querySelectorAll('#rg-language button'))btn.setAttribute('aria-pressed',String(btn.dataset.lang===language));
    document.title=language==='en'?'R-GUTZ — Alma Libre | Men’s Underwear':'R-GUTZ — Alma Libre | Tienda de lencería y ropa interior';
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(apply)}}
  const header=document.querySelector('header');
  if(!header)return;
  const control=document.createElement('div');control.id='rg-language';control.setAttribute('role','group');control.setAttribute('aria-label','Language / Idioma');
  for(const lang of ['en','es']){const b=document.createElement('button');b.type='button';b.dataset.lang=lang;b.textContent=lang.toUpperCase();b.onclick=()=>{language=lang;try{localStorage.setItem('rgutz.store.language',lang)}catch{}apply()};control.append(b)}
  const cart=document.getElementById('openCart');header.insertBefore(control,cart);
  const notice=document.createElement('p');notice.id='rg-english-note';notice.className='note';notice.textContent='Some order, support and designer messages remain in Spanish. The checkout and payment process are unchanged.';document.querySelector('#cart h2')?.after(notice);
  // Only observe text/child changes; never intercept purchases, clicks, routes or form submissions.
  const observer=new MutationObserver(schedule);
  for(const root of document.querySelectorAll(roots))observer.observe(root,{subtree:true,childList:true,characterData:true});
  apply();
})();
