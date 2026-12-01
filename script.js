const modoPrueba = false;
const CLAVE_VISITADAS = "polliSorpresasVisitadas2026";
const CLAVE_RASCAR = "polliRaspaDescubierta2026";
const CLAVE_PLANES = "polliPlanesPendientes2026";
const CLAVE_FINAL = "polliSorpresaFinalAbierta2026";
const CLAVE_ROMPECABEZAS = "polliRompecabezasCompletado2026";

const sorpresas = [
{dia:1,icono:"💌",tipo:"UNA CARTITA",titulo:"Para mi Mejor Amiga, la historia más inesperada",contenido:"<p class='handwritten'>Holaaa, Polli ♡</p><p>Si alguien nos hubiera dicho al principio que algún día íbamos a tener una amistad como esta, probablemente las dos nos habríamos reído. Nos conocimos por una persona en común y, aunque esa historia terminó dejando cosas que dolieron, también nos dejó algo que vale muchísimo: nosotras.</p><p>Preparé estas 24 sorpresas para recordarte que, entre tantas vueltas que da la vida, qué bonito fue que termináramos encontrándonos de verdad.</p>"},
{dia:2,icono:"📸",tipo:"UN RECUERDO",titulo:"De dónde empezó todo…",foto:"recuerdo-01.jpg",pie:"Quién diría que de aquel inicio saldría esta dupla.",contenido:"<p>Al principio nos caíamos super mal. Y míranos ahora: compartiendo días, historias, planes y una confianza que no se construye con cualquiera. La vida tiene un sentido del humor bastante particular, ¿verdad?</p>"},
{dia:3,icono:"📸",tipo:"UNA PRUEBA",titulo:"La que parece seria, pero tiene su corazoncito",foto:"recuerdo-14.jpg",pie:"Tú: fría con el mundo, tierna con quien logra conocerla.",contenido:"<p>Me encanta que seas tan tú: espontánea, auténtica, divertida y sarcástica. Tienes esa forma tan tuya de ser que no se parece a la de nadie. Y aunque a veces tu primera impresión diga «no me hablen», quienes tenemos la suerte de conocerte bien sabemos lo tierna que eres.</p>"},
{dia:4,icono:"📸",tipo:"UN RECUERDO",titulo:"Nuestra amistad no necesita explicación",foto:"recuerdo-02.jpg",pie:"Hay momentos que solo nosotras entendemos.",contenido:"<p>Me gusta que contigo no tengo que fingir ni medir cada palabra. Puedo ser yo, con mis ocurrencias, mis días buenos y mis días raros. Gracias por hacer espacio para que las dos podamos ser auténticas.</p>"},
{dia:5,icono:"🎟️",tipo:"UN CUPÓN",titulo:"Vale por un día cualquiera contigo",contenido:"<p class='handwritten'>Cupón oficial para mi Polli ♡</p><p>Canjeable por un día de hacer cualquier cosa: salir sin un plan perfecto, comer algo rico, resolver pendientes, caminar, platicar o simplemente acompañarnos. Porque contigo hasta lo más cotidiano termina siendo un recuerdo bonito.</p><p><b>Vigencia:</b> todos los días que la vida nos regale.</p>"},
{dia:6,icono:"📸",tipo:"UN RECUERDO",titulo:"Una de mis personas favoritas",foto:"recuerdo-03.jpg",pie:"Dos personalidades, una complicidad muy nuestra.",contenido:"<p>Me gusta pensar que hemos creado un mundo pequeñito que solo nosotras entendemos. A veces basta una mirada, una frase o una tontería para saber exactamente qué está pensando la otra.</p>"},
{dia:7,icono:"🌷",tipo:"SIETE RAZONES",titulo:"Siete cosas que hacen que seas tú",contenido:"<ol><li>Tu espontaneidad, porque nunca sé con qué vas a salir.</li><li>Tu sarcasmo, incluso cuando me toca aguantarlo.</li><li>Tu autenticidad: no intentas ser alguien más.</li><li>Tu lado divertido, que aparece hasta en los días más normales.</li><li>Tu ternura, esa que no todo el mundo conoce.</li><li>Tu fortaleza, incluso cuando las cosas se ponen difíciles.</li><li>La confianza que me das para ser yo misma.</li></ol><p class='handwritten'>Y podría seguir, pero no quiero que se te suba tanto. ♡</p>"},
{dia:8,icono:"📸",tipo:"UN RECUERDO",titulo:"La vida diaria, pero contigo",foto:"recuerdo-04.jpg",pie:"Los momentos sencillos también se vuelven especiales.",contenido:"<p>No siempre necesitamos una gran aventura. A veces estamos haciendo cualquier cosa cotidiana y, sin darnos cuenta, ese momento termina siendo de mis favoritos. Creo que esa es una de las cosas más bonitas de nuestra amistad: hacer magia con días normales.</p>"},
{dia:9,icono:"✨",tipo:"UNA CONFESIÓN",titulo:"Quiero que siempre te sientas segura conmigo",contenido:"<p>Hay algo que quiero que tengas muy presente: me gusta cuidarte. Me importa que te sientas tranquila, escuchada y segura cuando estás conmigo. No tienes que aparentar estar bien, ni tener respuestas para todo, ni ser fuerte a cada momento. Puedes llegar como estés. Quiero que sepas que conmigo tienes un lugar donde puedes ser tú.</p>"},
{dia:10,icono:"📸",tipo:"UN RECUERDO",titulo:"Mi compañera de cosas poco convencionales",foto:"recuerdo-05.jpg",pie:"No somos una amistad de manual, y qué bueno.",contenido:"<p>Hacemos cosas que quizá otras amistades no entenderían, tenemos nuestras formas y nuestros códigos. No necesitamos parecernos a nadie. Lo nuestro es muy nuestro, y eso me encanta.</p>"},
{dia:11,icono:"💗",tipo:"UN RECORDATORIO",titulo:"Para cuando el mundo se sienta pesado",contenido:"<p>Polli, no tienes que poder con todo. También puedes cansarte, pedir ayuda, llorar, enojarte o simplemente tomarte un descanso. Quiero que nunca dudes de lo valiosa que eres. Y si algún día se te olvida, aquí estaré para recordártelo, aunque probablemente lo haga con algún comentario sarcástico para no perder la costumbre.</p>"},
{dia:12,icono:"📸",tipo:"UN RECUERDO",titulo:"Una historia que seguimos escribiendo",foto:"recuerdo-06.jpg",pie:"Ya hemos vivido mucho, y todavía falta muchísimo.",contenido:"<p>Hemos pasado por momentos buenos y otros nada fáciles. Hemos tenido diferencias, discusiones, chismes y problemas, pero también hemos sabido quedarnos, hablar, aprender y seguir construyendo. Me gusta que nuestra amistad no se haya quedado en los días fáciles.</p>"},
{dia:13,icono:"📸",tipo:"UNA POSTAL",titulo:"Dos astronautas y un universo de planes",foto:"ilustracion-16.jpg",pie:"Nuestro próximo destino: todos esos planes que todavía nos faltan.",contenido:"<p>Si nuestra amistad fuera un universo, seguro tendría planetas con nombres de nuestros chistes, constelaciones de recuerdos y un montón de lugares pendientes por visitar. Que nunca nos falten aventuras ni ganas de inventarnos otras nuevas.</p>"},
{dia:14,icono:"📸",tipo:"UN RECUERDO",titulo:"La dupla que no se explica",foto:"recuerdo-07.jpg",pie:"Auténticas, distintas y siempre siendo nosotras.",contenido:"<p>Me gusta que no tengamos que encajar en la idea que otras personas tienen de una amistad. Nosotras sabemos lo que somos y lo que hemos construido. Y aunque no todos lo entiendan, eso no le quita ni un poquito de valor.</p>"},
{dia:15,icono:"🫶",tipo:"UN ABRAZO",titulo:"Un abrazo de esos que dicen aquí estoy",contenido:"<p>Hoy no hay gran discurso. Solo quiero mandarte un abrazo enorme, de esos que duran más de lo normal y te hacen sentir acompañada. Gracias por estar en mi vida, Polli. Yo también quiero estar en la tuya, en las buenas, en las malas, en las peores y en todas las que todavía no conocemos.</p>"},
{dia:16,icono:"📸",tipo:"UN RECUERDO",titulo:"Una amistad que se ha hecho fuerte",foto:"recuerdo-08.jpg",pie:"No perfecta, pero sí real, fuerte e incondicional.",contenido:"<p>Hemos tenido desacuerdos y días complicados. No somos perfectas, pero algo que admiro de nosotras es que hemos sabido cuidar esta amistad incluso cuando las cosas no son sencillas. Gracias por seguir aquí y por permitirme seguir aquí contigo.</p>"},
{dia:17,icono:"🌟",tipo:"UN DESEO",titulo:"Todo lo bonito que quiero para ti",contenido:"<p>Deseo que cumplas tus metas, que te lleguen oportunidades increíbles, que nunca tengas que hacerte pequeña para encajar y que estés rodeada de personas que sepan valorar lo maravillosa que eres. Deseo que sigas siendo espontánea, auténtica, divertida y tierna a tu manera, que sigas siendo tan tú. Y que la vida nos deje celebrar juntas muchas de tus victorias.</p>"},
{dia:18,icono:"📸",tipo:"UN RECUERDO",titulo:"Qué suerte compartir tantos días",foto:"recuerdo-09.jpg",pie:"No hace falta una ocasión especial para crear un recuerdo.",contenido:"<p>Hay amistades que solo aparecen en los grandes acontecimientos. La nuestra también está en los trayectos, las vueltas, las pláticas, los pendientes y esos ratitos que parecen cualquier cosa. Gracias por compartir conmigo la vida en su versión más cotidiana.</p>"},
{dia:19,icono:"🎁",tipo:"UN REGALO INVISIBLE",titulo:"Te regalo un lugar donde ser tú",contenido:"<p>Te regalo la certeza de que no tienes que actuar diferente conmigo. Puedes estar seria, sensible, emocionada, sarcástica, cansada o feliz. No tienes que ganarte mi cariño siendo de una manera específica. Me importa que estés bien y que sepas que puedes contar conmigo.</p>"},
{dia:20,icono:"📸",tipo:"UN RECUERDO",titulo:"Una más para nuestra colección",foto:"recuerdo-10.jpg",pie:"Y pensar que todavía nos faltan tantas fotos.",contenido:"<p>Esta colección no es solo de fotografías. Es una colección de etapas, risas, cambios, aprendizajes y momentos que forman parte de nuestra historia. Quiero que sigamos llenándola de recuerdos.</p>"},
{dia:21,icono:"📸",tipo:"UNA PROMESA",titulo:"Seguimos siendo equipo",foto:"recuerdo-15.jpg",pie:"En las buenas, en las malas y en las inesperadas.",contenido:"<p>Prometo seguir esforzandome en esta amistad, escucharte, celebrar tus alegrías y acompañarte cuando las cosas pesen. No significa que nunca vayamos a discutir o pensar distinto. Significa que quiero que sigamos eligiendo el amor, la sinceridad y el cariño que nos han traído hasta aquí, seguir luchando por ser una amistad más sana y prometo que no voy a huir cuando las cosas se pongan dificiles, porque vales la pena y vale la pena luchar por ti.</p>"},
{dia:22,icono:"📸",tipo:"UN RECUERDO",titulo:"De todas las personas, nos tocó coincidir",foto:"recuerdo-11.jpg",pie:"Y qué bonita casualidad terminó siendo.",contenido:"<p>La vida nos cruzó de una manera bastante inesperada. Lo que empezó con una historia complicada terminó convirtiéndose en una amistad que hoy agradezco muchísimo. Si pudiera volver a ese principio sabiendo lo que sé ahora, me daría mucha risa pensar en lo mal que nos caíamos. Y viviria 1000 veces más lo que he vivido, solo para volver a encontrarte.</p>"},
{dia:23,icono:"📸",tipo:"CASI NAVIDAD",titulo:"Todavía nos quedan muchas historias",foto:"recuerdo-12.jpg",pie:"Esto no es un final: apenas vamos juntando capítulos.",contenido:"<p>Ya casi llegamos al final de este calendario, pero nuestra historia no está ni cerca de terminar. Nos esperan planes, lugares, conversaciones, ocurrencias y muchos días normales que juntas vamos a convertir en algo especial.</p>"},
{dia:24,icono:"🎄",tipo:"LA ÚLTIMA SORPRESA",titulo:"Mi razón favorita: nuestra amistad",foto:"recuerdo-13.jpg",pie:"Feliz Navidad, Polli. Gracias por ser mi persona. ♡",contenido:"<p class='handwritten'>Mi querido Pollito:</p><p>Qué curioso que una historia que comenzó con dos personas que ni se topaban y que me caías un poquito mal jajaja, terminara regalándome una de las amistades más importantes de mi vida.</p><p>Hemos vivido cosas bonitas y otras que nos han puesto a prueba. Hemos tenido discusiones, diferencias, momentos de risa, días complicados y situaciones que probablemente pocas personas entenderían. Pero aquí seguimos, construyendo algo que es nuestro: auténtico, fuerte y muy especial.</p><p>Gracias por dejarme conocerte de verdad, por tu espontaneidad, tu ternura escondida y por permitirme ser yo contigo. Quiero seguir cuidándote, acompañándote y celebrando la persona que eres. Y también quiero que sepas que deseo que siempre te sientas segura y querida a mi lado.</p><p>Tenemos muchos planes por delante y espero que la vida nos permita cumplirlos, inventar otros y seguir llenando nuestra historia de momentos que algún día vamos a recordar muertas de risa. Y me siento super afortunada de poder decir que eres mi mejor amiga, mi persona y mi otra mitad.</p><p class='handwritten'>Te amito millones, Polli. Qué suerte que, después de todo, nos encontramos nosotras. ♡</p>"}
];

function diaDisponible(){
  if(modoPrueba) return 24;
  const hoy = new Date();
  if(hoy.getFullYear() !== 2026 || hoy.getMonth() !== 11) return 0;
  return Math.min(hoy.getDate(),24);
}
function visitadas(){
  try { return JSON.parse(localStorage.getItem(CLAVE_VISITADAS) || "[]"); }
  catch(error){ return []; }
}
function guardarVisitada(dia){
  const lista = visitadas();
  if(!lista.includes(dia)){ lista.push(dia); localStorage.setItem(CLAVE_VISITADAS,JSON.stringify(lista)); }
}
function crearCalendario(){
  const contenedor = document.getElementById("calendar-grid");
  const disponible = diaDisponible();
  const abiertas = visitadas();
  contenedor.innerHTML = "";
  sorpresas.forEach(s => {
    const bloqueada = s.dia > disponible;
    const boton = document.createElement("button");
    boton.className = "day-card" + (bloqueada ? " locked" : "") + (abiertas.includes(s.dia) ? " opened" : "") + (s.dia === disponible && !bloqueada ? " today" : "");
    boton.type = "button";
    boton.innerHTML = `<span class="day-number">${String(s.dia).padStart(2,"0")}</span><span class="day-icon">${bloqueada ? "🔒" : (abiertas.includes(s.dia) ? "♡" : s.icono)}</span><span class="day-label">${bloqueada ? "próximamente" : (abiertas.includes(s.dia) ? "volver a ver" : "abrir sorpresa")}</span>`;
    if(!bloqueada) boton.addEventListener("click",()=>abrirSorpresa(s));
    contenedor.appendChild(boton);
  });
  actualizarProgreso();
}

const CLAVE_CUPONES = "polliCuponesCanjeados2026";
const CLAVE_MISIONES = "polliMisionesCompletadas2026";

function leerLista(clave){
  try { return JSON.parse(localStorage.getItem(clave) || "[]"); }
  catch(error){ return []; }
}
function guardarLista(clave, lista){
  localStorage.setItem(clave, JSON.stringify(lista));
}
function botonAccion(texto, accion, extra=""){
  return `<button type="button" class="surprise-action ${extra}" data-action="${accion}">${texto}</button>`;
}
function bloqueInteraccion(s){
  const bloques = {
    3: `<section class="mini-experience scratch-experience">
      <span class="experience-kicker">REVELA EL SECRETO</span>
      <p>Rasca la tarjeta con tu dedo o con el mouse. No se descubre hasta que tú la destapes.</p>
      <div class="scratch-area" data-scratch-area>
        <div class="scratch-under"><strong>EL VERDADERO PREMIO</strong><span>Que entre tantas personas, termináramos encontrándonos nosotras. ♡</span><small>Y que todavía nos falten muchísimas historias.</small></div>
        <canvas class="scratch-canvas" aria-label="Raspa esta superficie para descubrir el mensaje"></canvas>
      </div><p class="scratch-status" data-scratch-status>Desliza sobre la tarjeta para descubrirla.</p>
    </section>`,
    5: `<section class="mini-experience coupon-experience">
      <span class="experience-kicker">CARTILLA DE PLANES REALES</span>
      <p>Elige los que quieras guardar. Después podrás canjearlos conmigo en persona.</p>
      <div class="coupon-list">
        ${["Una salida por algo rico","Una tarde de chisme y actualización","Un plan improvisado","Una tarde para hacer algo nuevo","Un abrazo de emergencia"].map((v,i)=>`<button type="button" class="coupon-ticket" data-coupon="${i}"><span>♡ VALE POR</span><b>${v}</b><small>CANJEABLE CON FERNANDA · SIN CADUCIDAD</small><em>＋ Guardar cupón</em></button>`).join("")}
      </div><p class="saved-coupons" data-coupon-status aria-live="polite"></p>
    </section>`,
    6: `<section class="mini-experience quiz-experience" data-quiz-box>
      <span class="experience-kicker">¿QUÉ TANTO CONOCES NUESTRA HISTORIA?</span>
      <div class="quiz-progress" data-quiz-progress>Pregunta 1 de 3</div>
      <h3 data-quiz-question>¿Cómo empezó nuestra historia?</h3>
      <div class="choice-list" data-quiz-choices>
        <button type="button" class="choice-button" data-answer="1">Nos caíamos super mal.</button>
        <button type="button" class="choice-button" data-answer="0">Éramos mejores amigas desde el primer día.</button>
        <button type="button" class="choice-button" data-answer="0">Nos conocimos en un concurso.</button>
      </div>
      <p class="interaction-result" data-quiz-feedback aria-live="polite"></p>
      <button type="button" class="surprise-action" data-action="quiz-next" disabled>Siguiente pregunta</button>
    </section>`,
    10: `<section class="mini-experience mission-card">
      <span class="experience-kicker">MISIÓN PARA HACER FUERA DE LA PANTALLA</span>
      <h3>Recrear una foto nuestra</h3>
      <p>Elige una fotografía de este calendario y propón que la repitamos cuando nos veamos. La misión cuenta cuando tengamos la nueva versión.</p>
      <label class="mission-check"><input type="checkbox" data-mission="recrear-foto"> <span>Ya cumplimos la misión y tenemos nueva foto.</span></label>
      <p class="tiny-note" data-mission-status aria-live="polite"></p>
    </section>`,
    14: `<section class="mini-experience puzzle-experience">
      <span class="experience-kicker">ROMPECABEZAS DE NUESTRA HISTORIA</span>
      <p>Intercambia dos piezas por turno hasta reconstruir la fotografía. Puedes hacerlo tocando una pieza y luego otra.</p>
      <div class="puzzle-meta"><span>PIEZAS: 9</span><span data-puzzle-moves>MOVIMIENTOS: 0</span></div>
      <div class="photo-puzzle" data-puzzle data-image="img/${s.foto}">
        ${[4,1,8,2,6,0,7,5,3].map((n,i)=>`<button type="button" class="puzzle-tile" draggable="false" data-tile="${n}" style="background-position:${(n%3)*50}% ${Math.floor(n/3)*50}%" aria-label="Pieza ${i+1}"></button>`).join("")}
      </div>
      <p class="puzzle-status" data-puzzle-status aria-live="polite">Selecciona una pieza y después otra para intercambiarlas.</p>
      <button type="button" class="surprise-action" data-action="check-puzzle">Comprobar fotografía</button>
      <figure class="puzzle-reveal" data-puzzle-reveal hidden>
        <img src="img/${s.foto}" alt="Fotografía reconstruida de las dos amigas">
        <figcaption>¡La reconstruiste! Una pieza a la vez, como los recuerdos que hemos ido juntando. ♡</figcaption>
      </figure>
    </section>`,
    15: `<section class="mini-experience hug-coupon">
      <div class="hug-seal">🫂</div><span class="experience-kicker">CUPÓN CANJEABLE EN PERSONA</span>
      <h3>Vale por un abrazo enorme</h3>
      <p>Sin tener que explicar nada y con duración extendida si hace falta.</p>
      ${botonAccion("Guardar mi cupón de abrazo","save-hug")}
      <p class="interaction-result" data-hug-status aria-live="polite"></p>
    </section>`,
    17: `<section class="mini-experience roulette-mini">
      <span class="experience-kicker">RULETA DE PLANES PENDIENTES</span>
      <p>Gira para que la suerte elija una idea de nuestra próxima salida. Si te gusta, guárdala como plan pendiente.</p>
      <div class="roulette-result" data-roulette-result>¿Qué hacemos próximamente?</div>
      ${botonAccion("Girar la ruleta ✦","spin")}
      <button type="button" class="surprise-action secondary-action" data-action="save-plan" disabled>Guardar este plan</button>
      <p class="interaction-result" data-plan-status aria-live="polite"></p>
      <div class="saved-plan-list" data-saved-plans aria-live="polite"></div>
    </section>`,
    24: `<section class="mini-experience finale-box">
      <span class="experience-kicker">CAJA FINAL · 24 DE DICIEMBRE</span>
      <div class="final-burst" data-finale-burst aria-hidden="true"></div>
      <div class="final-gift" aria-hidden="true">🎁</div>
      <button type="button" class="final-box-button" data-action="finale"><b>ABRIR LA ÚLTIMA SORPRESA</b><span>✦</span></button>
      <p class="finale-message" data-finale-message aria-live="polite">Esta sorpresa tiene una parte que no cabe en la pantalla…</p>
    </section>`
  };
  return bloques[s.dia] || "";
}

function configurarInteracciones(contenedor, s){
  const quiz = [
    {q:"¿Cómo empezó nuestra historia?",a:["Nos caíamos super mal.","Éramos mejores amigas desde el primer día.","Nos conocimos en un concurso."],correcta:0,ok:"¡Correcto! De caernos mal a convertirnos en un equipazo. 😂",bad:"Jajaja, vuelve a intentarlo: recuerda cómo nos llevábamos al principio."},
    {q:"¿Qué hace especiales nuestros días juntas?",a:["Que siempre hacemos algo extraordinario.","Que hasta lo más cotidiano termina siendo especial.","Que nunca tenemos planes."],correcta:1,ok:"Exacto. No necesitamos un gran plan para pasarla bien. ♡",bad:"Pista: muchas veces basta con compartir un día cualquiera."},
    {q:"¿Qué define mejor nuestra amistad?",a:["Ser iguales en todo.","No tener nunca desacuerdos.","Poder ser nosotras mismas y seguir eligiéndonos."],correcta:2,ok:"¡Tres de tres! Con diferencias y todo, aquí seguimos. ♡",bad:"Pista: no somos perfectas, pero sí auténticas y nos cuidamos."}
  ];
  let preguntaActual=0, puntuacion=0, respondida=false, planElegido="";
  const renderPregunta=()=>{
    const q=quiz[preguntaActual];
    const titulo=contenedor.querySelector("[data-quiz-question]");
    if(!titulo) return;
    titulo.textContent=q.q;
    contenedor.querySelector("[data-quiz-progress]").textContent=`Pregunta ${preguntaActual+1} de ${quiz.length}`;
    const choices=contenedor.querySelector("[data-quiz-choices]");
    choices.innerHTML=q.a.map((v,i)=>`<button type="button" class="choice-button" data-quiz-answer="${i}">${v}</button>`).join("");
    contenedor.querySelector("[data-quiz-feedback]").textContent="";
    const next=contenedor.querySelector('[data-action="quiz-next"]');
    next.disabled=true; next.textContent=preguntaActual===2?"Ver resultado":"Siguiente pregunta";
    respondida=false;
  };
  const area=contenedor.querySelector("[data-scratch-area]");
  if(area){
    const canvas=area.querySelector("canvas"), ctx=canvas.getContext("2d");
    const status=contenedor.querySelector("[data-scratch-status]");
    let dibujando=false, ultimoChequeo=0, ultimoPunto=null;

    const iniciar=()=>{
      const rect=canvas.getBoundingClientRect();
      const ratio=window.devicePixelRatio||1;
      if(!rect.width || !rect.height){ requestAnimationFrame(iniciar); return; }
      canvas.width=Math.round(rect.width*ratio);
      canvas.height=Math.round(rect.height*ratio);
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.globalCompositeOperation="source-over";
      ctx.fillStyle="#b9a9a0";
      ctx.fillRect(0,0,rect.width,rect.height);
      ctx.fillStyle="#fff8f0";
      ctx.font="700 13px DM Sans";
      ctx.textAlign="center";
      ctx.fillText("RASCA AQUÍ ✦",rect.width/2,rect.height/2);
      ctx.globalCompositeOperation="destination-out";
    };

    const revisarRevelado=()=>{
      const w=canvas.width, h=canvas.height;
      const datos=ctx.getImageData(0,0,w,h).data;
      const paso=Math.max(4,Math.floor(Math.min(w,h)/45));
      let total=0, transparentes=0;
      for(let y=0;y<h;y+=paso){
        for(let x=0;x<w;x+=paso){
          total++;
          if(datos[(y*w+x)*4+3]<80) transparentes++;
        }
      }
      return total>0 && transparentes/total>=0.48;
    };

    if(localStorage.getItem(CLAVE_RASCAR)==="si"){
      canvas.classList.add("scratch-done");
      status.textContent="¡Ya descubriste el secreto! ♡";
    }else{
      iniciar();
      const punto=e=>{
        const r=canvas.getBoundingClientRect();
        return {x:e.clientX-r.left,y:e.clientY-r.top};
      };
      const raspar=p=>{
        ctx.beginPath();
        ctx.arc(p.x,p.y,20,0,Math.PI*2);
        ctx.fill();
      };
      canvas.addEventListener("pointerdown",e=>{
        dibujando=true;
        canvas.setPointerCapture(e.pointerId);
        ultimoPunto=punto(e);
        raspar(ultimoPunto);
      });
      canvas.addEventListener("pointermove",e=>{
        if(!dibujando)return;
        const p=punto(e);
        if(ultimoPunto){
          const dx=p.x-ultimoPunto.x, dy=p.y-ultimoPunto.y;
          const distancia=Math.hypot(dx,dy);
          const pasos=Math.max(1,Math.ceil(distancia/10));
          for(let i=1;i<=pasos;i++){
            raspar({x:ultimoPunto.x+dx*i/pasos,y:ultimoPunto.y+dy*i/pasos});
          }
        }else raspar(p);
        ultimoPunto=p;
        const ahora=Date.now();
        if(ahora-ultimoChequeo>350){
          ultimoChequeo=ahora;
          if(revisarRevelado()){
            canvas.classList.add("scratch-done");
            localStorage.setItem(CLAVE_RASCAR,"si");
            status.textContent="¡Se reveló! Guarda este secreto. ♡";
            dibujando=false;
          }else status.textContent="¡Vas muy bien! Sigue descubriendo la tarjeta. ♡";
        }
      });
      ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>{
        canvas.addEventListener(ev,()=>{dibujando=false;ultimoPunto=null;});
      });
    }
  }
  const mission=contenedor.querySelector("[data-mission]");
  if(mission){
    const completadas=leerLista(CLAVE_MISIONES);
    mission.checked=completadas.includes(mission.dataset.mission);
    const status=contenedor.querySelector("[data-mission-status]");
    if(mission.checked && status)status.textContent="¡Misión cumplida! Esa foto ya tiene una nueva versión. ♡";
    mission.addEventListener("change",()=>{
      const lista=leerLista(CLAVE_MISIONES), id=mission.dataset.mission, i=lista.indexOf(id);
      if(mission.checked && i<0)lista.push(id);
      if(!mission.checked && i>=0)lista.splice(i,1);
      guardarLista(CLAVE_MISIONES,lista);
      if(status)status.textContent=mission.checked?"¡Misión cumplida! Esa foto ya tiene una nueva versión. ♡":"La misión vuelve a quedar pendiente.";
    });
  }
  const coupons=leerLista(CLAVE_CUPONES);
  contenedor.querySelectorAll("[data-coupon]").forEach(b=>{
    if(coupons.includes(b.dataset.coupon)){b.classList.add("coupon-saved");b.querySelector("em").textContent="✓ Cupón guardado";}
  });
  const couponStatus=contenedor.querySelector("[data-coupon-status]");
  const totalCoupons=coupons.filter(id=>id!=="abrazo").length;
  if(couponStatus && totalCoupons) couponStatus.textContent=`Tienes ${totalCoupons} cupón(es) guardado(s). ¡A canjearlos! ♡`;
  const savedPlansBox=contenedor.querySelector("[data-saved-plans]");
  if(savedPlansBox){
    const savedPlans=leerLista(CLAVE_PLANES);
    savedPlansBox.innerHTML=savedPlans.length?`<strong>PLANES QUE YA GUARDAMOS</strong><ul>${savedPlans.map(plan=>`<li>${plan}</li>`).join("")}</ul>`:"";
  }
  const finaleButton=contenedor.querySelector('[data-action="finale"]');
  if(finaleButton && localStorage.getItem(CLAVE_FINAL)==="si"){
    finaleButton.classList.add("opened");
    finaleButton.disabled=true;
    finaleButton.querySelector("b").textContent="✦ SORPRESA DESBLOQUEADA ✦";
    const gift=contenedor.querySelector(".final-gift");if(gift){gift.classList.add("gift-revealed");gift.textContent="🎀";}
    const burst=contenedor.querySelector("[data-finale-burst]");if(burst){burst.innerHTML=Array.from({length:18},(_,i)=>`<span style="--i:${i}">${["✦","♡","✧","❀"][i%4]}</span>`).join("");burst.classList.add("burst-active");}
    contenedor.querySelector("[data-finale-message]").textContent="¡Sorpresa! Busca el regalo físico que preparé para ti. No voy a revelar qué es: esta última parte tienes que descubrirla en persona. Gracias por estos días, Polli. Te amito muchísimo. ♡";
  }
  const quizBox=contenedor.querySelector("[data-quiz-box]");
  if(quizBox)renderPregunta();
  const puzzle=contenedor.querySelector("[data-puzzle]");
  if(puzzle){
    let selected=null, movimientos=0;
    const tiles=[...puzzle.querySelectorAll(".puzzle-tile")];
    const movesLabel=contenedor.querySelector("[data-puzzle-moves]");
    const status=contenedor.querySelector("[data-puzzle-status]");
    const reveal=contenedor.querySelector("[data-puzzle-reveal]");
    tiles.forEach(tile=>tile.style.backgroundImage=`url("${puzzle.dataset.image}")`);
    const mostrarFotoCompleta=()=>{
      puzzle.classList.add("puzzle-complete");
      tiles.forEach((tile,i)=>{
        tile.dataset.tile=String(i);
        tile.style.backgroundPosition=`${(i%3)*50}% ${Math.floor(i/3)*50}%`;
        tile.disabled=true;
        tile.classList.remove("selected-tile");
      });
      if(reveal) reveal.hidden=false;
      const check=contenedor.querySelector('[data-action="check-puzzle"]');
      if(check){check.disabled=true;check.textContent="✓ Fotografía reconstruida";}
      status.textContent="¡Lo lograste! Reconstruiste nuestra foto. ♡";
    };
    if(localStorage.getItem(CLAVE_ROMPECABEZAS)==="si"){
      mostrarFotoCompleta();
      movesLabel.textContent="COMPLETADO";
    }else{
      puzzle.addEventListener("click",e=>{
        const tile=e.target.closest(".puzzle-tile");
        if(!tile || tile.disabled)return;
        if(!selected){selected=tile;tile.classList.add("selected-tile");status.textContent="Ahora elige la pieza con la que quieres intercambiarla.";return;}
        if(selected===tile){tile.classList.remove("selected-tile");selected=null;status.textContent="Selecciona una pieza para continuar.";return;}
        const a=selected.dataset.tile,b=tile.dataset.tile;
        selected.dataset.tile=b;tile.dataset.tile=a;
        const setPos=el=>{const n=Number(el.dataset.tile);el.style.backgroundPosition=`${(n%3)*50}% ${Math.floor(n/3)*50}%`;};
        setPos(selected);setPos(tile);selected.classList.remove("selected-tile");selected=null;
        movimientos++;movesLabel.textContent=`MOVIMIENTOS: ${movimientos}`;
        status.textContent=`Intercambio ${movimientos}. ¡Vas armando nuestra foto!`;
      });
    }
  }
  contenedor.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;
    const action=b.dataset.action;
    if(b.dataset.coupon!==undefined){
      const id=b.dataset.coupon,list=leerLista(CLAVE_CUPONES);
      if(!list.includes(id))list.push(id);
      guardarLista(CLAVE_CUPONES,list);b.classList.add("coupon-saved");
      b.querySelector("em").textContent="✓ Cupón guardado";
      contenedor.querySelector("[data-coupon-status]").textContent=`Tienes ${list.filter(id=>id!=="abrazo").length} cupón(es) guardado(s). ¡A canjearlos! ♡`;
    }
    if(b.dataset.quizAnswer!==undefined && !respondida){
      const q=quiz[preguntaActual],correcta=Number(b.dataset.quizAnswer)===q.correcta;
      respondida=true;if(correcta)puntuacion++;
      contenedor.querySelectorAll("[data-quiz-answer]").forEach(x=>{x.disabled=true;if(Number(x.dataset.quizAnswer)===q.correcta)x.classList.add("correct-choice");else if(x===b)x.classList.add("wrong-choice");});
      contenedor.querySelector("[data-quiz-feedback]").textContent=correcta?q.ok:q.bad;
      contenedor.querySelector('[data-action="quiz-next"]').disabled=false;
    }
    if(action==="quiz-next"){
      if(!respondida)return;
      if(preguntaActual<2){preguntaActual++;renderPregunta();}
      else{
        const box=contenedor.querySelector("[data-quiz-box]");
        box.innerHTML=`<span class="experience-kicker">RESULTADO DEL EXAMEN</span><div class="quiz-score">${puntuacion}/3</div><h3>${puntuacion===3?"¡Matrícula de honor!":"¡Examen aprobado por ser parte de esta historia!"}</h3><p>${puntuacion===3?"Conoces perfectamente nuestra historia. Aunque claro, material de estudio no nos falta. 😂":"Lo importante es que conocemos el camino que hemos recorrido y todo lo que todavía nos falta."}</p><button type="button" class="surprise-action" data-action="quiz-restart">Volver a jugar</button>`;
      }
    }
    if(action==="quiz-restart"){preguntaActual=0;puntuacion=0;respondida=false;const box=contenedor.querySelector("[data-quiz-box]");box.innerHTML=`<span class="experience-kicker">¿QUÉ TANTO CONOCES NUESTRA HISTORIA?</span><div class="quiz-progress" data-quiz-progress></div><h3 data-quiz-question></h3><div class="choice-list" data-quiz-choices></div><p class="interaction-result" data-quiz-feedback></p><button type="button" class="surprise-action" data-action="quiz-next" disabled></button>`;renderPregunta();}
    if(action==="check-puzzle"){
      const ok=[...puzzle.querySelectorAll(".puzzle-tile")].every((el,i)=>Number(el.dataset.tile)===i);
      const status=contenedor.querySelector("[data-puzzle-status]");
      if(ok){
        localStorage.setItem(CLAVE_ROMPECABEZAS,"si");
        puzzle.classList.add("puzzle-complete");
        puzzle.querySelectorAll(".puzzle-tile").forEach((tile,i)=>{tile.dataset.tile=String(i);tile.style.backgroundPosition=`${(i%3)*50}% ${Math.floor(i/3)*50}%`;tile.disabled=true;});
        const reveal=contenedor.querySelector("[data-puzzle-reveal]");if(reveal)reveal.hidden=false;
        const moves=contenedor.querySelector("[data-puzzle-moves]");if(moves)moves.textContent="COMPLETADO";
        b.disabled=true;b.textContent="✓ Fotografía reconstruida";
        status.textContent="¡Lo lograste! Reconstruiste nuestra foto. ♡";
      }else status.textContent="Todavía hay piezas fuera de lugar. Intercambia las que necesites y vuelve a comprobar.";
    }
    if(action==="save-hug"){
      const list=leerLista(CLAVE_CUPONES);if(!list.includes("abrazo"))list.push("abrazo");guardarLista(CLAVE_CUPONES,list);
      contenedor.querySelector("[data-hug-status]").textContent="Cupón guardado. Ya tienes un abrazo pendiente conmigo. ♡";
      b.textContent="✓ Cupón guardado";
    }
    if(action==="spin"){
      const plans=["Ir por algo rico y probar un lugar nuevo 🍓","Una tarde de chisme, café y actualización ☕","Salir a descubrir un lugar que no conozcamos ✨","Hacer un plan improvisado y ver qué pasa 🛵","Una tarde juntas sin prisas ni pendientes 🫶", "Ver una peli comiendo algo rico", "Hacer un picnic"];
      planElegido=plans[Math.floor(Math.random()*plans.length)];
      contenedor.querySelector("[data-roulette-result]").textContent=planElegido;
      contenedor.querySelector('[data-action="save-plan"]').disabled=false;
      contenedor.querySelector("[data-plan-status]").textContent="";
    }
    if(action==="save-plan" && planElegido){
      const list=leerLista(CLAVE_PLANES);if(!list.includes(planElegido))list.push(planElegido);
      guardarLista(CLAVE_PLANES,list);
      const savedBox=contenedor.querySelector("[data-saved-plans]");
      if(savedBox)savedBox.innerHTML=`<strong>PLANES QUE YA GUARDAMOS</strong><ul>${list.map(plan=>`<li>${plan}</li>`).join("")}</ul>`;
      contenedor.querySelector("[data-plan-status]").textContent="Plan guardado en esta lista de ideas pendientes. ¡Ahora toca hacerlo realidad! ♡";
      b.textContent="✓ Plan guardado";b.disabled=true;
    }
    if(action==="finale"){
      const msg=contenedor.querySelector("[data-finale-message]");
      const gift=contenedor.querySelector(".final-gift");
      msg.innerHTML="¡Sorpresa! Busca el regalo físico que preparé para ti. No voy a revelar qué es: esta última parte tienes que descubrirla en persona. Gracias por estos días, Polli. Te quiero muchísimo. ♡";
      b.classList.add("opened");b.disabled=true;b.querySelector("b").textContent="✦ SORPRESA DESBLOQUEADA ✦";
      if(gift){gift.classList.add("gift-revealed");gift.textContent="🎀";}
      const burst=contenedor.querySelector("[data-finale-burst]");
      if(burst){burst.innerHTML=Array.from({length:18},(_,i)=>`<span style="--i:${i}">${["✦","♡","✧","❀"][i%4]}</span>`).join("");burst.classList.add("burst-active");}
      localStorage.setItem(CLAVE_FINAL,"si");
    }
  });
}

function abrirSorpresa(s){
  guardarVisitada(s.dia);
  document.getElementById("modal-day").textContent = `DÍA ${String(s.dia).padStart(2,"0")}`;
  document.getElementById("modal-icon").textContent = s.icono;
  document.getElementById("modal-type").textContent = s.tipo;
  document.getElementById("modal-title").textContent = s.titulo;
  let contenido = s.contenido || "";
  if(s.foto && s.dia !== 14){
    const esIlustracion = s.foto.startsWith("ilustracion");
    contenido = `<figure class="photo-frame ${esIlustracion ? "illustration-frame" : ""}"><img src="img/${s.foto}" alt="${esIlustracion ? "Ilustración de las dos amigas como astronautas" : "Fotografía de Polli y su amiga"}"><figcaption class="photo-caption">${s.pie || ""}</figcaption></figure>` + contenido;
  }
  contenido = bloqueInteraccion(s) + contenido;
  const modalContent = document.getElementById("modal-content");
  modalContent.innerHTML = contenido;
  const modal = document.getElementById("modal-overlay");
  modal.classList.add("show");
  modal.setAttribute("aria-hidden","false");
  // El modal debe estar visible antes de medir el canvas de la tarjeta para rascar.
  configurarInteracciones(modalContent, s);
  document.getElementById("modal-close").focus();
  crearCalendario();
}
function cerrarSorpresa(){
  const modal = document.getElementById("modal-overlay");
  modal.classList.remove("show"); modal.setAttribute("aria-hidden","true");
}
function actualizarProgreso(){
  const total = visitadas().length;
  document.getElementById("progress-text").textContent = `${total} / 24`;
  document.getElementById("progress-fill").style.width = `${total/24*100}%`;
  document.getElementById("progress-note").textContent = total === 24 ? "¡Colección completa! Que nunca nos falten razones para sonreír. ♡" : total === 0 ? "Tu colección de sonrisas está por comenzar." : `Ya guardaste ${total} ${total===1?"sorpresa":"sorpresas"}. ¡Vamos poquito a poquito!`;
}
document.getElementById("open-envelope").addEventListener("click",()=>{
  const screen = document.getElementById("envelope-screen");
  screen.classList.add("opening");
  setTimeout(()=>{
    screen.classList.add("hide");
    document.getElementById("main-container").classList.add("visible");
  },850);
});
document.getElementById("modal-close").addEventListener("click",cerrarSorpresa);
document.getElementById("modal-overlay").addEventListener("click",e=>{if(e.target.id==="modal-overlay") cerrarSorpresa();});
document.addEventListener("keydown",e=>{if(e.key==="Escape") cerrarSorpresa();});
crearCalendario();
