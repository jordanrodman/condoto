export const topics = [
 {id:'nature', title:'Naturaleza', subtitle:'Explora nuestra biodiversidad', icon:'🌿', color:'#DCF3DE', prompt:'¿Qué animales viven en la selva del Chocó?', keywords:/animal|selva|bosque|naturaleza|biodiversidad|rana|jaguar|tucan|tucán/, answer:'¡El Chocó está lleno de vida! En sus bosques viven jaguares, ranas, tucanes y muchas otras especies. Los árboles les brindan alimento y refugio. ¿Qué podemos hacer para proteger sus hogares?'},
 {id:'culture', title:'Cultura y tradición', subtitle:'Descubre nuestras raíces', icon:'🥁', color:'#FFF0C9', prompt:'¿Qué es la chirimía chocoana?', keywords:/chirim[ií]a|m[uú]sica|danza|tradici[oó]n|cultura|abozao|tambor|instrumento/, answer:'La chirimía chocoana es una expresión musical muy querida en nuestro departamento. Combina instrumentos como clarinete, bombo, redoblante y platillos. Con ella se acompañan celebraciones, bailes y encuentros comunitarios. ¡Imagina cómo suenan juntos!'},
 {id:'math', title:'Matemáticas', subtitle:'Aprende con retos y juegos', icon:'🧮', color:'#E2EAFD', prompt:'¡Dame un reto de matemáticas!', keywords:/matem[aá]tica|sumar|suma|resta|multiplic|n[uú]mero|peces|divisi[oó]n/, answer:'¡Vamos a contar peces del Atrato! Si ves 5 peces y llegan 3 más, tendrás 8 peces. El reto de hoy: si ves 7 y llegan 4 más, ¿cuántos peces hay?'},
 {id:'history', title:'Historia y territorio', subtitle:'Viaja por el Chocó', icon:'🗺️', color:'#F2E4FB', prompt:'¿Qué sabes del río Atrato?', keywords:/atrato|r[ií]o|quibd[oó]|choc[oó]|territorio|historia|municipio|san juan/, answer:'El río Atrato atraviesa gran parte del Chocó y es fundamental para muchas comunidades. Por sus aguas se transportan personas y alimentos, y también es hogar de numerosas especies. Quibdó está a orillas del Atrato. ¡Cuidar el agua es cuidar nuestro territorio!'},
 {id:'tech', title:'Ciencia y tecnología', subtitle:'Inventa y experimenta', icon:'🚀', color:'#FCE6D7', prompt:'¿Cómo funciona un robot?', keywords:/robot|tecnolog[ií]a|program|ciencia|experimento|computador/, answer:'Un robot puede seguir instrucciones gracias a un programa. Sus sensores le ayudan a conocer el mundo y sus motores le permiten moverse. ¡Puedes imaginar un robot que ayude a recoger residuos sin dañar el bosque!'},
 {id:'stories', title:'Cuentos del Pacífico', subtitle:'Viaja con tu imaginación', icon:'📖', color:'#DDF1F5', prompt:'Cuéntame un cuento de la selva', keywords:/cuento|relato|leyenda|f[aá]bula|historia de/, answer:'Te cuento una historia inventada: Lía, una pequeña rana, encontró basura junto al río. Llamó a sus amigos y, con la ayuda de sus familias, limpiaron la orilla. El río volvió a ser un lugar hermoso para todos. ¿Qué aprendió Lía sobre trabajar en equipo?'}
];
export const quizzes = [
 {id:"q1",topic:"nature",summary:"Protege la selva y conoce a sus habitantes.",story:"",questions:[
  {"question":"¿Qué ayuda a conservar la selva del Chocó?","options":["Cuidar los árboles","Arrojar basura al río","Atrapar animales silvestres"],"correct":0,"explanation":"¡Exacto! Los árboles son hogar y alimento para muchas especies."},
  {"question":"¿Cómo es el clima en la selva del Chocó?","options":["Muy seco","Muy lluvioso","Con nieve"],"correct":1,"explanation":"¡Muy bien! El Chocó es una de las regiones más lluviosas del mundo."},
  {"question":"¿Qué gran animal visita cada año las costas del Pacífico chocoano?","options":["El oso polar","El camello","La ballena jorobada"],"correct":2,"explanation":"¡Sí! Las ballenas jorobadas llegan al Pacífico a tener sus crías."},
  {"question":"¿Cuál de estos animales es un anfibio?","options":["La rana","El tucán","El jaguar"],"correct":0,"explanation":"¡Correcto! La rana es un anfibio: puede vivir en el agua y en la tierra."},
  {"question":"Si ves un animal silvestre en la selva, ¿qué es lo mejor?","options":["Llevarlo a casa","Observarlo sin molestarlo","Lanzarle piedras"],"correct":1,"explanation":"¡Así es! Observar con respeto ayuda a proteger a los animales."}
 ]},
 {id:"q2",topic:"culture",summary:"Escucha, baila y celebra nuestras tradiciones.",story:"",questions:[
  {"question":"¿Cuál es un instrumento de la chirimía chocoana?","options":["Arpa","Clarinete","Guitarra eléctrica"],"correct":1,"explanation":"¡Muy bien! El clarinete suele llevar la melodía en la chirimía."},
  {"question":"¿Cuál de estos también suena en la chirimía?","options":["El bombo","El violín","El piano"],"correct":0,"explanation":"¡Exacto! El bombo marca el ritmo de la chirimía."},
  {"question":"¿Cómo se llaman las fiestas de San Francisco de Asís en Quibdó?","options":["El Carnaval de Barranquilla","La Feria de las Flores","Las Fiestas de San Pacho"],"correct":2,"explanation":"¡Sí! San Pacho es una gran celebración de Quibdó, reconocida por la UNESCO."},
  {"question":"¿Qué es el abozao?","options":["Una comida","Un baile tradicional del Chocó","Un animal"],"correct":1,"explanation":"¡Correcto! El abozao es un baile alegre de nuestra región."},
  {"question":"¿Cómo podemos mantener vivas nuestras tradiciones?","options":["Aprendiendo de las personas mayores","Olvidándolas","Burlándonos de ellas"],"correct":0,"explanation":"¡Así es! Las personas mayores guardan saberes muy valiosos."}
 ]},
 {id:"q3",topic:"math",summary:"Resuelve retos con peces, canoas y frutas.",story:"",questions:[
  {"question":"En el río hay 7 peces y llegan 4 más. ¿Cuántos hay?","options":["9","10","11"],"correct":2,"explanation":"¡Lo lograste! 7 + 4 = 11."},
  {"question":"Tienes 15 chontaduros y compartes 6. ¿Cuántos te quedan?","options":["9","8","11"],"correct":0,"explanation":"¡Muy bien! 15 - 6 = 9."},
  {"question":"Hay 3 canoas y en cada una van 4 personas. ¿Cuántas personas son?","options":["7","12","34"],"correct":1,"explanation":"¡Excelente! 3 × 4 = 12."},
  {"question":"Repartes 20 bananos entre 5 amigos. ¿Cuántos recibe cada uno?","options":["5","15","4"],"correct":2,"explanation":"¡Correcto! 20 repartido entre 5 es 4."},
  {"question":"¿Qué número sigue: 5, 10, 15, 20...?","options":["21","25","30"],"correct":1,"explanation":"¡Sí! Vamos de 5 en 5, así que sigue el 25."}
 ]},
 {id:"q4",topic:"history",summary:"Viaja por los ríos y municipios del Chocó.",story:"",questions:[
  {"question":"¿A orillas de qué río está Quibdó?","options":["Atrato","Amazonas","Magdalena"],"correct":0,"explanation":"¡Sí! Quibdó está a orillas del río Atrato."},
  {"question":"¿Cuál es la capital del Chocó?","options":["Condoto","Quibdó","Istmina"],"correct":1,"explanation":"¡Muy bien! Quibdó es la capital del departamento del Chocó."},
  {"question":"¿Por cuál metal precioso es muy conocido Condoto?","options":["El hierro","El aluminio","El platino"],"correct":2,"explanation":"¡Exacto! Condoto tiene una historia minera ligada al platino y al oro."},
  {"question":"¿Qué costas tiene el Chocó?","options":["En el océano Pacífico y el mar Caribe","Solo en un lago","No tiene costas"],"correct":0,"explanation":"¡Correcto! El Chocó es el único departamento de Colombia con costas en los dos."},
  {"question":"¿En qué subregión del Chocó está Condoto?","options":["El Darién","El San Juan","El Atrato"],"correct":1,"explanation":"¡Así es! Condoto pertenece a la subregión del San Juan."}
 ]},
 {id:"q5",topic:"tech",summary:"Descubre cómo funcionan los robots y las máquinas.",story:"",questions:[
  {"question":"¿Qué le permite a un robot detectar obstáculos?","options":["Una mochila","Un sensor","Una cuchara"],"correct":1,"explanation":"¡Correcto! Los sensores ayudan a los robots a percibir su entorno."},
  {"question":"¿Qué le dice a un robot lo que debe hacer?","options":["Un programa","Una hoja de árbol","Un zapato"],"correct":0,"explanation":"¡Muy bien! Un programa es una lista de instrucciones."},
  {"question":"¿Qué parte ayuda a un robot a moverse?","options":["La pantalla","El micrófono","El motor"],"correct":2,"explanation":"¡Sí! Los motores mueven ruedas, brazos y otras partes."},
  {"question":"¿Qué aparato convierte la luz del sol en electricidad?","options":["Un ventilador","Un panel solar","Una linterna"],"correct":1,"explanation":"¡Exacto! Los paneles solares aprovechan la energía del sol."},
  {"question":"¿Cuál de estas contraseñas es más segura?","options":["1234","Tu nombre","Una larga que solo tú y tu familia conozcan"],"correct":2,"explanation":"¡Así es! Una contraseña larga y secreta protege mejor."}
 ]},
 {id:"q6",topic:"stories",summary:"Acompaña a Lía, la pequeña rana.",story:"Lía, una pequeña rana, encontró basura junto al río. Llamó a sus amigos y, con la ayuda de sus familias, limpiaron la orilla. El río volvió a ser un lugar hermoso para todos.",questions:[
  {"question":"En el cuento de Lía, ¿qué ayudó a limpiar la orilla?","options":["Esperar sin hacer nada","Trabajar en equipo","Esconder la basura"],"correct":1,"explanation":"¡Así es! Juntos podemos cuidar nuestro territorio."},
  {"question":"¿Qué animal es Lía?","options":["Una rana","Una tortuga","Un tucán"],"correct":0,"explanation":"¡Muy bien! Lía es una pequeña rana."},
  {"question":"¿Qué encontró Lía junto al río?","options":["Un tesoro","Un tambor","Basura"],"correct":2,"explanation":"¡Correcto! Lía encontró basura junto al río."},
  {"question":"¿A quiénes llamó Lía para pedir ayuda?","options":["A nadie","A sus amigos","A un robot"],"correct":1,"explanation":"¡Sí! Pedir ayuda hace más fácil resolver los problemas."},
  {"question":"¿Cómo quedó el río al final?","options":["Hermoso para todos","Seco","Lleno de basura"],"correct":0,"explanation":"¡Exacto! El río volvió a ser un lugar hermoso para todos."}
 ]}
];
export function blocked(input:string) {
 if (/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|\+?\d[\d\s-]{7,}\d|mi (direcci[oó]n|tel[eé]fono|contrase[nñ]a|nombre completo)|vivo en|me llamo|mi escuela/i.test(input)) return 'Por seguridad, no compartas nombres, teléfonos, direcciones ni datos privados. Podemos aprender sin saber quién eres.';
 if (/matar|arma[s]?\b|suicid|sexo|porn|droga|violaci|abuso|me golpe|maltrat|hacerme da[nñ]o|me quieren hacer da[nñ]o/i.test(input)) return 'Si algo te preocupa o no te sientes seguro, busca ayuda de una persona adulta de confianza. Aquí podemos aprender sobre ciencias, cultura y naturaleza.';
 return null;
}
// Agencia de Renovación del Territorio: municipios de Chocó.
// UPME: Estudio de la cadena del mercurio en Colombia, tomo II.
export const condotoFacts = {
 location: 'Condoto es un municipio del Chocó, en la subregión del San Juan, junto al río Condoto.',
 river: 'El río Condoto desemboca en el río San Juan. El municipio de Condoto está a orillas del río que lleva su mismo nombre.',
 platinum: 'Condoto se conoce como la capital del platino por su historia minera. En el municipio se han extraído platino y oro.',
};

export const quickQuestions = [
 {question:'¿Dónde queda Condoto?', answer:condotoFacts.location},
 {question:'¿Por qué Condoto es conocido por el platino?', answer:condotoFacts.platinum},
 {question:'¿A dónde llega el río Condoto?', answer:condotoFacts.river},
 {question:'¿Qué significa Condoto?', answer:'Según la Agencia de Renovación del Territorio, el nombre Condoto viene de una lengua indígena y se interpreta como «río turbio».'},
 {question:'¿Qué animales visitan Utría?', keywords:/utr[ií]a|ballenas?|manglares?/i, answer:'A la ensenada de Utría llegan ballenas jorobadas para tener y criar a sus crías. En sus manglares también encuentran refugio peces y crustáceos.'},
 {question:'¿Qué sabes del río Atrato?', answer:topics[3].answer},
 {question:'¿Qué es la chirimía?', answer:topics[1].answer},
 {question:'¡Dame un reto de matemáticas!', answer:topics[2].answer},
];

export function localAnswer(input:string) {
 const safety=blocked(input); if(safety)return safety;
 const normalized=input.toLocaleLowerCase('es').normalize('NFD').replace(/[^a-z0-9 ]/g,'').trim();
 const quickAnswer=quickQuestions.find(({question,keywords})=>question.toLocaleLowerCase('es').normalize('NFD').replace(/[^a-z0-9 ]/g,'').trim()===normalized||(!/\bcondoto\b/i.test(input)&&keywords?.test(input)));
 if(quickAnswer)return quickAnswer.answer;
 if (/^\s*(hola|buenas|hey|saludos)[!.\s]*$/i.test(input)) return '¡Hola, explorador! Soy Benkos. ¿Quieres descubrir la selva, la música, los ríos o hacer un reto matemático?';
 if (/^\s*11\s*$/.test(input))return '¡Excelente! 7 + 4 = 11 peces. ¡Vamos por otro reto!';
 const arithmetic=input.match(/^\s*(?:cu[aá]nto es\s+)?(\d{1,4})\s*([+×*−-])\s*(\d{1,4})\s*\??\s*$/i);
 if(arithmetic){const a=Number(arithmetic[1]),b=Number(arithmetic[3]),op=arithmetic[2];return '¡Lo resolvemos juntos! '+a+' '+op+' '+b+' = '+(op==='+'?a+b:op==='-'||op==='−'?a-b:a*b)+'.';}
 if(/\bcondoto\b/i.test(input)){
  if(/platino|miner[ií]a|\boro\b/i.test(input))return condotoFacts.platinum;
  if(/r[ií]o|desemboca/i.test(input))return condotoFacts.river;
  if(/d[oó]nde|ubic|qu[eé] es|cu[eé]ntame|^condoto[?!.\s]*$/i.test(input))return condotoFacts.location;
  return 'Todavía no tengo ese dato verificado sobre Condoto. Podemos consultarlo con tu docente.';
 }
 const match=topics.find(t=>t.prompt===input)||[topics[5],...topics.slice(0,5)].find(t=>t.keywords.test(input.toLowerCase()));
 return match?.answer || 'Todavía estoy aprendiendo. En esta demostración solo conozco algunos temas del Chocó. Prueba preguntarme por el río Atrato, la chirimía, los animales de la selva o las matemáticas.';
}
