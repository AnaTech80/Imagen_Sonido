const V_CONT="95";
// Contenido de las unidades. Criterios: textos del currículo de Imagen y Sonido (Decreto 108/2022).
// La asignación de criterios a cada unidad y los textos de contenido y actividades son propuesta pendiente de revisión.
const CONTENIDO={
1:{
 criterios:[["5.1.5","Reconocer la terminología conceptual de la materia y utilizarla correctamente en actividades orales y escritas del ámbito personal, académico, social o profesional."]],
 secciones:[
  ["La función comunicativa",["Toda imagen o pieza audiovisual persigue un objetivo: informar, persuadir, entretener, expresar una idea o documentar la realidad.","Analizar una pieza consiste en identificar ese objetivo y valorar si lo consigue."]],
  ["Denotación y connotación","La denotación es lo que la imagen muestra de forma objetiva. La connotación es lo que sugiere: emociones, valores o ideas que dependen del contexto y de quien mira."],
  ["Composición fotográfica",["Regla de los tercios: se colocan los elementos importantes en las líneas o puntos de cruce que dividen el encuadre en tercios.","Líneas, equilibrio y simetría guían la mirada y transmiten estabilidad o tensión.","Punto de vista y profundidad de campo deciden qué se ve y qué importa."]],
  ["Géneros y tipos de producciones","Documental, ficción, informativo, publicidad y videoclip tienen códigos propios. Reconocerlos ayuda a entender qué espera el público de cada uno."],
  ["Ética y sentido crítico","Quien crea una imagen toma decisiones que influyen en cómo se interpreta. Quien la recibe debe preguntarse quién la hizo, para qué y qué deja fuera."]
 ],
 vocab:["denotación","connotación","composición","encuadre","punto de vista","función comunicativa","género"],
 actividades:["Analiza una fotografía publicitaria: función, composición y connotaciones.","Fotografía un mismo objeto de tres maneras distintas aplicando la regla de los tercios, la simetría y un punto de vista inusual.","Debate en clase: ¿hasta dónde es lícito retocar una imagen informativa?"]
},
2:{
 criterios:[
  ["5.1.4","Distinguir las técnicas y elementos del lenguaje audiovisual, a partir de escenas cinematográficas concretas de diversos géneros, para garantizar la continuidad narrativa, perceptiva, formal, de movimiento, de acción y de dirección de diferentes productos fílmicos."],
  ["5.2.3","Argumentar el tratamiento del tiempo, espacio e idea o contenido de un producto audiovisual para determinar el montaje del producto final, teniendo en cuenta las diferentes teorías de montajes desarrolladas a lo largo de la historia."]
 ],
 secciones:[
  ["Tamaños de plano","Gran plano general, plano general, plano entero, plano americano, plano medio, primer plano, primerísimo primer plano y plano detalle. Cuanto más cerca, más peso emocional y menos contexto."],
  ["Ángulos de cámara","Normal, picado, contrapicado, cenital, nadir y ladeado. El ángulo cambia cómo percibimos al personaje: más débil, más poderoso o desorientado."],
  ["Movimientos de cámara","Panorámica (la cámara gira sobre su eje), travelling (la cámara se desplaza), zoom (cambia la focal sin mover la cámara), grúa y cámara en mano."],
  ["Continuidad y raccord",["El raccord mantiene la coherencia entre planos: de movimiento, de acción, de dirección y de posición.","La regla de los 180 grados exige no cruzar el eje imaginario que une a los personajes, para no desorientar al espectador."]],
  ["Teorías del montaje",["Griffith: montaje paralelo para contar dos acciones a la vez.","Kuleshov: el significado nace de la unión de planos.","Eisenstein: el choque entre planos genera ideas.","Montaje clásico o invisible: pasa desapercibido para no distraer del relato.","Bazin: defiende el plano secuencia y el respeto al tiempo real."]]
 ],
 vocab:["plano","ángulo","panorámica","travelling","raccord","eje de acción","montaje","elipsis","plano secuencia"],
 actividades:["Graba o fotografía los ocho tamaños de plano con el mismo sujeto.","Analiza una escena de dos minutos: anota planos, ángulos, movimientos de cámara y cortes.","Repite el experimento de Kuleshov: une un mismo primer plano con tres imágenes distintas y compara qué sugiere cada montaje.","Graba una conversación entre dos personas respetando la regla de los 180 grados y el raccord."]
},
3:{
 criterios:[
  ["5.1.1","Analizar proyectos audiovisuales, tanto dramáticos como de ficción, para definir su idea temática, storyboard, estructura narrativa y guion técnico."],
  ["5.2.1","Discernir entre un guion audiovisual y un guion de audiodescripción para iniciar la creación de una producción audiovisual."],
  ["5.2.2","Establecer imagen, sonido y música, teniendo en cuenta sus posibilidades expresivas para elaborar guiones audiovisuales coherentes, identificando las diferentes fases estandarizadas."],
  ["5.2.4","Relacionar los procesos y fases con los recursos humanos necesarios para elaborar una producción audiovisual."]
 ],
 secciones:[
  ["Fases del guion","Idea, documentación, argumento o sinopsis, tratamiento, guion literario, guion técnico y storyboard. Cada fase concreta más la anterior."],
  ["Estructura narrativa","Planteamiento, nudo y desenlace. Un buen relato tiene personajes con un objetivo, un conflicto que lo dificulta y un cambio al final."],
  ["Tipos de guion",["Guion literario: escenas, acciones y diálogos, sin indicaciones técnicas.","Guion técnico: añade planos, ángulos, movimientos, sonido y música.","Guion de audiodescripción: describe con palabras lo visual (acciones, gestos, espacios) en los huecos del diálogo, para personas ciegas o con baja visión."]],
  ["Formato de escena","Cabecera con interior o exterior, lugar y momento del día; después la acción en presente y, por último, el nombre del personaje y su diálogo."],
  ["Equipo humano",["Personal artístico: guionista, director o directora, actores y actrices.","Personal técnico: producción, dirección de fotografía, sonido, montaje y ayudantes.","Cada fase del guion y de la producción necesita personas con funciones concretas."]]
 ],
 vocab:["sinopsis","tratamiento","escaleta","storyboard","guion literario","guion técnico","audiodescripción","secuencia","escena"],
 actividades:["Escribe una idea y una sinopsis de cinco líneas para un corto de tres minutos.","Redacta una escena de una página en formato de guion literario.","Convierte esa escena en guion técnico y dibuja un storyboard de seis viñetas.","Escribe el guion de audiodescripción de una escena sin diálogo.","Asigna a cada miembro del grupo un puesto del equipo y explica qué hace en cada fase."]
}
};

const COMP=[
 "Analizar producciones audiovisuales y los recursos de imagen, audio y vídeo que incorporan, identificando los objetivos que persiguen y su grado de consecución.",
 "Diseñar y crear producciones audiovisuales multidisciplinares y colaborativas utilizando el equipamiento técnico y los recursos de forma efectiva, con actitud emprendedora, criterio estético y sensibilidad artística.",
 "Captar, editar y modificar digitalmente imágenes, audio y vídeo, e incorporar los elementos necesarios para producir un montaje audiovisual completo y apto para personas con discapacidades auditivas o visuales.",
 "Seleccionar y configurar los dispositivos, herramientas y aplicaciones digitales adecuadas para realizar productos audiovisuales y multimedia utilizando la técnica idónea y el soporte más apropiado para los objetivos perseguidos."
];
// Planos: [nombre, [x,y,ancho,alto] del encuadre sobre la figura, descripción]
const PLANOS=[
 ["Gran plano general",[0,0,400,440],"La figura humana es irreconocible y lo que interesa es el escenario. Necesita tiempo de lectura y tiene valor descriptivo y dramático."],
 ["Plano general",[40,60,320,320],"El personaje y su entorno: la figura humana ocupa entre un tercio y tres cuartos de la altura. Interesa la acción y dónde están los personajes."],
 ["Plano de conjunto",[90,115,220,260],"Un grupo de personas, unas 7 u 8, de cuerpo entero. Importan más los individuos que el entorno; se distinguen rasgos y expresiones y se ve su relación con el medio."],
 ["Plano entero",[140,130,120,240],"El cuerpo de la cabeza a los pies. La figura humana pasa a ser más importante que el entorno. Describe acciones físicas y tiene valor narrativo."],
 ["Plano americano",[135,140,130,160],"De la cabeza hasta las rodillas, o un poco más abajo. Refleja acciones e insinúa el escenario; tiene valor narrativo y dramático."],
 ["Plano medio",[145,145,110,115],"Plano de retrato, de la cabeza a la cintura o la cadera. Da más importancia a las emociones y el fondo desenfocado gana peso. Suele durar poco."],
 ["Primer plano",[158,146,84,64],"El rostro y parte de los hombros. Enfatiza los gestos, pierde la acción completa y busca provocar sensaciones en el espectador."],
 ["Gran primer plano",[172,148,56,44],"El rostro con la cabeza completa. Se ve la expresividad de la boca y los ojos; provoca emociones y se lee rápido."],
 ["Primerísimo primer plano",[182,155,36,26],"Solo una parte del rostro. La lectura es muy fugaz; produce agobio e impacto visual."],
 ["Plano detalle",[190,163,20,12],"Una parte pequeña de la figura humana o de un objeto. Destaca el interés de un aspecto concreto de la acción."]
];
CONTENIDO[2].rico=[
 ["h","¿Qué es el lenguaje audiovisual?"],
 ["p","El lenguaje audiovisual es el conjunto de recursos con los que imagen, sonido y montaje se combinan para contar algo. Igual que un texto usa palabras, frases y párrafos, una pieza audiovisual usa planos, escenas y secuencias. Conocer este lenguaje sirve para hacer mejores piezas y, sobre todo, para entender cómo nos influyen las que vemos cada día."],
 ["def","Encuadre","Porción del espacio real que la cámara delimita y registra dentro del marco de la imagen. Encuadrar es decidir qué entra y qué queda fuera."],
 ["def","Toma","Registro ininterrumpido de imagen y sonido desde que se pone en marcha la cámara hasta que se detiene. Un mismo plano puede grabarse en varias tomas y de ellas se elige la mejor para el montaje."],
 ["def","Plano","Unidad básica del montaje: fragmento de imagen continuo comprendido entre dos cortes en la película ya montada. Por extensión, el término designa también la escala (plano general, primer plano...), que indica cuánto del sujeto aparece en el encuadre."],
 ["def","Escena","Conjunto de planos que transcurren en un mismo espacio y en un mismo tiempo continuo."],
 ["def","Secuencia","Conjunto de escenas que forman una unidad narrativa con principio y final propios."],
 ["esquema"],
 ["clave","La palabra plano tiene dos sentidos. Plano como encuadre o escala (plano medio, primer plano) indica cuánto se ve en la imagen. Plano como unidad de montaje es el fragmento continuo entre dos cortes. Por eso un plano puede ser un primer plano y durar cuatro segundos: lo primero habla del encuadre y lo segundo, del montaje. Además, la toma pertenece al rodaje y el plano de montaje es el que queda en la versión final."],
 ["p","Lo que vemos en pantalla se describe con tres decisiones: la escala (cuánto se ve), la angulación (desde dónde se ve) y el movimiento de la cámara (si se mueve o no)."],
 ["h","La escala del plano"],
 ["p","La escala o tamaño de plano indica cuánto del sujeto entra en el encuadre, tomando como referencia la figura humana. Depende de la distancia entre la cámara y el sujeto y de la focal del objetivo. Pulsa cada escala en la simulación para ver el encuadre y su uso."],
 ["planos"],
 ["clave","Como regla práctica, los planos largos informan (dónde estamos, quién está con quién) y los planos cortos emocionan (qué siente el personaje). Una escena suele alternar ambos: se abre con un plano general que sitúa y se acerca al detalle que importa."],
 ["h","El ángulo de cámara"],
 ["p","El ángulo es la posición de la cámara respecto al sujeto: su altura y su inclinación. No es un adorno, porque cambia lo que sentimos hacia lo que vemos."],
 ["ul",["Normal, a la altura de los ojos: es neutro y no condiciona la mirada.","Picado: la cámara está por encima del sujeto, mirando hacia abajo. Personajes y objetos parecen inferiores, pequeños o vulnerables. En los planos generales da visión de pájaro y, en acciones con movimiento, reduce la sensación de velocidad.","Contrapicado: la cámara está por debajo del sujeto, mirando hacia arriba. Engrandece al personaje y le da poderío e importancia; en acciones con movimiento aumenta la sensación de velocidad.","Cenital: la cámara está justo encima, mirando en vertical. Da sensación de distancia y de observación casi científica.","Nadir: la cámara está debajo, mirando en vertical hacia arriba. Es poco frecuente y muy forzado.","Ladeado u holandés: la cámara se inclina sobre su eje y el horizonte queda torcido. Transmite inestabilidad, tensión o desorden."]],
 ["angulos"],
 ["h","La angulación horizontal"],
 ["p","Además de la altura, la cámara puede girar alrededor del sujeto. Esa posición, medida sobre un plano horizontal, es la angulación horizontal."],
 ["ul",["Frontal: la cámara está delante y el sujeto mira hacia ella. Transmite franqueza y cercanía.","Frontal 3/4: la cámara está delante, a unos 45 grados. Da volumen al sujeto y es la posición más natural.","Perfil: la cámara está a 90 grados. Marca la silueta y el contorno, y puede sugerir distancia o dramatismo.","Escorzo 3/4: la cámara está detrás, a unos 45 grados. Vemos al sujeto en parte de espaldas, lo que sugiere misterio o mirada subjetiva.","Contra: la cámara está justo detrás. Vemos lo mismo que el personaje o lo vemos sin rostro, lo que crea intriga."]],
 ["fotos",[["img/picado.jpg","Ejemplo de angulación en picado"],["img/contrapicado.jpg","Ejemplo de angulación en contrapicado"]]],
 ["video","0qf1svMgbrw","Vídeo seleccionado por el profesorado, a partir del minuto 5:43.",343],
 ["video","iN0rf5vUfxc","Vídeo seleccionado por el profesorado.",0],
 ["buscar","Vídeos de ejemplo","ángulos de cámara en el cine lenguaje audiovisual","Busca en YouTube ejemplos de ángulos en películas y compártelos con la clase."],
 ["h","Los movimientos de cámara"],
 ["p","En unos movimientos la cámara gira sobre su eje y en otros se desplaza. Cada uno tiene una intención narrativa."],
 ["ul",["Panorámica horizontal: la cámara gira a izquierda o derecha sin cambiar de sitio. Sigue a un personaje o descubre un espacio.","Panorámica vertical o tilt: la cámara gira hacia arriba o hacia abajo. Sirve para revelar algo poco a poco.","Travelling: la cámara se desplaza físicamente, hacia delante, hacia atrás o en lateral. Acompaña al personaje o nos acerca a él.","Zoom: la cámara no se mueve, el objetivo cambia de focal y la imagen se acerca o se aleja. Se distingue del travelling porque en el travelling los objetos cambian de posición unos respecto a otros y en el zoom no.","Grúa: la cámara sube o baja sobre un brazo. Permite pasar de un plano general a uno cercano en un solo movimiento.","Cámara en mano y estabilizador: dan sensación de documental, urgencia o fluidez según se usen.","Plano fijo: la cámara no se mueve. Da estabilidad y obliga a mirar lo que ocurre dentro del encuadre."]],
 ["nota","Para practicar un travelling con pocos medios, camina despacio con el móvil sujeto con las dos manos o siéntate en una silla con ruedas y pide que te empujen."],
 ["h","La continuidad y el raccord"],
 ["p","Para que el espectador no note los cortes, los planos deben encajar entre sí. Esa coherencia se llama continuidad y se cuida con el raccord."],
 ["ul",["Raccord de movimiento: un gesto que empieza en un plano continúa con el mismo ritmo en el siguiente, por ejemplo al abrir una puerta.","Raccord de dirección: si un personaje sale por la derecha del encuadre, en el plano siguiente debe entrar por la izquierda para seguir avanzando en el mismo sentido.","Raccord de acción: lo que el personaje ha hecho hasta ese momento debe mantenerse, como la puerta abierta o el vaso a medio beber.","Raccord de posición y de vestuario: objetos, ropa, peinado y maquillaje deben coincidir de un plano a otro."]],
 ["h","La regla de los 180 grados"],
 ["p","Cuando dos personajes conversan, imagina una línea que los une: es el eje de acción. Si la cámara se mantiene siempre al mismo lado de esa línea, cada personaje conserva su lado de la pantalla, uno mirando a la derecha y el otro a la izquierda, y el diálogo se entiende."],
 ["p","Si cruzas la línea sin avisar, los personajes parecen cambiar de sitio y el espectador se desorienta. Puedes cruzarla a propósito, por ejemplo con un plano situado sobre el propio eje o con un movimiento de cámara que lo atraviesa a la vista."],
 ["eje"],
 ["h","El montaje"],
 ["p","El montaje consiste en ordenar y unir los planos. No solo cuenta la historia: decide el ritmo, el paso del tiempo y el significado."],
 ["ul",["Corte directo: paso inmediato de un plano a otro. Es la transición más habitual.","Fundido, a negro o encadenado: suaviza el paso y suele indicar un cambio de lugar o el paso del tiempo.","Elipsis: se omite una parte de la acción porque el espectador la deduce. Permite condensar el tiempo.","Plano secuencia: una escena entera sin cortes, normalmente con la cámara en movimiento."]],
 ["h","Teorías del montaje"],
 ["ul",["D. W. Griffith, a comienzos del siglo XX, consolidó el montaje paralelo: alternar dos acciones simultáneas, como una persecución y el rescate, para crear tensión.","Lev Kuleshov, en los años veinte, demostró con sus experimentos que el significado no está solo en cada plano sino en su unión: el mismo primer plano de un actor parece triste, hambriento o sereno según la imagen que lo siga.","Serguéi Eisenstein defendió el montaje dialéctico: el choque entre dos planos genera una idea nueva que ninguno tiene por separado.","El montaje clásico de Hollywood busca la continuidad: que los cortes pasen desapercibidos y el espectador siga el relato sin pensar en la técnica.","André Bazin defendió el plano secuencia y la profundidad de campo para respetar el tiempo real y dejar que el espectador elija dónde mirar."]],
 ["buscar","Vídeos de ejemplo","tamaños de plano con ejemplos de cine","Busca ejemplos de cada escala de plano en películas conocidas."],
 ["h","Cómo analizar una escena"],
 ["ol",["Míkala una vez sin parar, solo como espectador, y anota qué sientes.","Vuelve a verla y apunta, plano a plano, el tamaño, el ángulo y el movimiento.","Cuenta los planos y calcula la duración media. ¿El ritmo es rápido o pausado?","Fíjate en los cortes: ¿hay raccord?, ¿se respeta el eje de acción?, ¿hay elipsis?","Relaciona cada decisión con su efecto: ¿por qué un contrapicado aquí?, ¿por qué un primer plano al final?","Escribe una conclusión: qué quiere conseguir la escena y cómo lo logra."]]
];
CONTENIDO[2].rico[CONTENIDO[2].rico.length-1][1][0]="Mírala una vez sin parar, solo como espectador, y anota qué sientes.";
CONTENIDO[2].quiz=[
 ["¿Qué plano corta al personaje aproximadamente por las rodillas?",["Plano medio","Plano americano","Primer plano","Plano entero"],1,"El plano americano llega hasta las rodillas o los muslos; el plano medio llega hasta la cintura."],
 ["Un personaje grabado en contrapicado suele parecer...",["Débil y pequeño","Poderoso o amenazante","Neutro","Lejano"],1,"El contrapicado mira desde abajo y engrandece al personaje."],
 ["¿Qué diferencia al travelling del zoom?",["En el travelling la cámara se desplaza; en el zoom cambia la focal sin moverse","Son lo mismo","El zoom mueve la cámara y el travelling no","El travelling solo se hace en vertical"],0,"El travelling desplaza la cámara físicamente; el zoom solo cambia la focal del objetivo."],
 ["Dos personajes conversan y la cámara salta al otro lado del eje. ¿Qué ocurre?",["Se ve mejor","Los personajes parecen cambiar de sitio y el espectador se desorienta","No ocurre nada","Se crea un fundido"],1,"Se ha roto la regla de los 180 grados."],
 ["¿Qué demostró el experimento de Kuleshov?",["Que el cine no necesita montaje","Que el significado nace también de la unión entre planos","Que el zoom es mejor que el travelling","Que el sonido es lo más importante"],1,"El mismo plano de un actor se interpreta de forma distinta según la imagen que lo acompaña."],
 ["¿Para qué sirve sobre todo un plano general?",["Mostrar la emoción del rostro","Situar la acción y el espacio","Destacar un objeto pequeño","Ocultar al personaje"],1,"Los planos largos informan de dónde estamos y quién está con quién."]
];

CONTENIDO[2].glosario=[
["Encuadre","Porción del espacio real que la cámara delimita dentro del marco de la imagen."],
["Toma","Registro ininterrumpido desde que se inicia hasta que se detiene la grabación."],
["Plano (unidad de montaje)","Fragmento de imagen continuo entre dos cortes del montaje."],
["Plano (encuadre o escala)","Cuánto del sujeto se ve en la imagen: plano general, plano medio, primer plano..."],
["Escena","Conjunto de planos en un mismo espacio y tiempo continuos."],
["Secuencia","Conjunto de escenas con unidad narrativa."],
["Escala de plano","Cuánto del sujeto entra en el encuadre, con la figura humana como referencia."],
["Plano corto / largo","Los planos cortos muestran poco espacio y destacan al personaje; los largos muestran mucho espacio."],
["Angulación","Posición de la cámara respecto al sujeto: altura e inclinación."],
["Picado","Cámara por encima del sujeto, mirando hacia abajo."],
["Contrapicado","Cámara por debajo del sujeto, mirando hacia arriba."],
["Cenital","Cámara situada sobre el sujeto, mirando en vertical hacia abajo."],
["Nadir","Cámara situada bajo el sujeto, mirando en vertical hacia arriba."],
["Plano holandés","Encuadre con la cámara inclinada sobre su eje, de modo que el horizonte queda torcido."],
["Panorámica","Giro de la cámara sobre su eje, horizontal o vertical, sin desplazarse."],
["Travelling","Desplazamiento físico de la cámara durante la toma."],
["Zoom","Variación de la focal del objetivo que acerca o aleja la imagen sin mover la cámara."],
["Plano fijo","Plano en el que la cámara permanece inmóvil."],
["Plano secuencia","Escena resuelta en un solo plano, sin cortes."],
["Campo y fuera de campo","El campo es lo que se ve en el encuadre; el fuera de campo es el espacio que existe pero no se ve."],
["Profundidad de campo","Zona de la imagen, delante y detrás del punto de enfoque, que se ve nítida."],
["Continuidad","Coherencia entre planos consecutivos para que los cortes no se noten."],
["Raccord","Técnica que asegura la continuidad entre planos: de movimiento, de dirección, de acción y de posición."],
["Eje de acción","Línea imaginaria que une a los personajes o marca la dirección del movimiento."],
["Regla de los 180 grados","Norma que obliga a mantener la cámara en un mismo lado del eje de acción."],
["Plano y contraplano","Alternancia de planos de dos personajes que dialogan, tomados desde lados opuestos del eje."],
["Montaje","Proceso de seleccionar, ordenar y unir los planos de una obra audiovisual."],
["Corte","Paso directo de un plano al siguiente."],
["Fundido y encadenado","Transiciones graduales: el fundido pasa de o hacia el negro; el encadenado superpone dos planos."],
["Elipsis","Omisión de una parte de la acción que el espectador deduce."],
["Montaje paralelo","Alternancia de planos de dos acciones simultáneas en lugares distintos."],
["Montaje dialéctico","Teoría de Eisenstein: el choque entre dos planos genera una idea nueva."],
["Efecto Kuleshov","El significado de un plano cambia según el plano que lo precede o lo sigue."]
];
CONTENIDO[2].clase={
 reto:"Reto de clase: la escena en cuatro planos. En grupos de cuatro, grabad en 30 segundos una misma acción cotidiana, como abrir una puerta y entrar en una sala, usando cuatro escalas de plano distintas, un ángulo que no sea normal y un raccord de dirección. Proyectad las piezas y votad cuál transmite mejor una emoción concreta, como miedo, alegría o misterio. Cada grupo justifica sus decisiones con el vocabulario de la unidad.",
 breakout:["Breakout: los cuatro candados del montaje",[
  ["Plano que corta al personaje por la cintura y es el más habitual en las conversaciones. Escala: plano ...",["medio","plano medio"]],
  ["Angulación que mira de abajo hacia arriba y engrandece al personaje.",["contrapicado"]],
  ["Línea imaginaria que une a dos personajes y que la cámara no debe cruzar. Se llama eje de ...",["accion","eje de accion"]],
  ["Cineasta soviético cuyo experimento demostró que el significado nace de la unión de planos.",["kuleshov","lev kuleshov"]]
 ],"Habéis abierto los cuatro candados. Ya podéis pasar al reto final de la clase."],
 kahoot:"https://create.kahoot.it/details/250128aa-6c4b-456c-abad-5d10f6fb691d?drawer=", live:"https://www.liveworksheets.com/worksheet/es/educacion-cultural-y-artistica-eca/1250506"
};

CONTENIDO[2].mapa={
n:[["la","Lenguaje|audiovisual",470,30,"#101820"],
["uni","Unidades|narrativas",75,100,"#7a4fb5"],["enc","Encuadre",300,100,"#1F6FEB"],["mov","Movimiento|de cámara",540,100,"#1a8a4a"],["mon","Montaje",800,100,"#c0392b"],
["sec","Secuencia",75,170,"#9b72cf"],["esn","Escena",75,225,"#9b72cf"],["pla","Plano|(montaje)",75,280,"#9b72cf"],["tom","Toma|(rodaje)",75,335,"#9b72cf"],
["esc","Escala|de plano",240,190,"#3b7fd9"],["ang","Angulación|vertical/horizontal",365,190,"#3b7fd9"],
["pan","Panorámica|y tilt",490,190,"#2ea060"],["tra","Travelling|y zoom",615,190,"#2ea060"],
["cor","Corte, fundido|y elipsis",740,190,"#d9534f"],["teo","Teorías|del montaje",865,190,"#d9534f"],
["rac","Raccord|y continuidad",740,270,"#d9534f"],["eje","Regla de|los 180°",865,270,"#d9534f"]],
l:[["la","uni"],["la","enc"],["la","mov"],["la","mon"],["uni","sec"],["sec","esn"],["esn","pla"],["pla","tom"],["enc","esc"],["enc","ang"],["mov","pan"],["mov","tra"],["mon","cor"],["mon","teo"],["mon","rac"],["rac","eje"]]};

// ---- Ampliación de la unidad 2 con los materiales del profesorado ----
CONTENIDO[2].actividades.push("Visiona la secuencia de montaje de la película Up e identifica y explica un ejemplo de elipsis espacial, elipsis temporal, transición por corte, transición por encadenado y match-cut visual. Redacta una breve memoria ilustrada con los fotogramas a los que aludas.");
(function(){
 const r=CONTENIDO[2].rico,yt=(i,t,s)=>["yt",i,t,s||0];
 const ix=h=>r.findIndex(b=>b[0]==="h"&&b[1]===h);
 const INTRO=[
  ["p","El lenguaje audiovisual es el conjunto de recursos con los que imagen, sonido y montaje se combinan para contar algo. Igual que un texto usa palabras, frases y párrafos, una pieza audiovisual usa planos, escenas y secuencias."],
  ["def","Encuadre","Porción del espacio real que la cámara delimita dentro del marco de la imagen. Encuadrar es decidir qué entra y qué queda fuera."],
  ["def","Toma","Registro ininterrumpido de imagen y sonido en el rodaje, desde que se da la orden de acción hasta que se corta. Es la unidad del rodaje: de un mismo plano planificado se repiten varias tomas hasta que sale bien."],
  ["def","Plano","Fragmento de imagen continuo que el espectador ve entre dos cortes en la película ya montada. Es la unidad del montaje."],
  ["tomaplano"],
  ["clave","Para no confundirlos: la toma se graba y el plano se ve. De una toma puede salir uno o varios planos, porque se recorta, o ninguno si se descarta. Además, la palabra plano se usa también para la escala (plano general, primer plano), que indica cuánto se ve dentro del encuadre. Un mismo plano de montaje puede ser un primer plano y durar cuatro segundos."],
  ["def","Escena","Conjunto de planos que transcurren en un mismo espacio y en un mismo tiempo continuo."],
  ["def","Secuencia","Conjunto de escenas que forman una unidad narrativa con principio y final propios."],
  ["esquema"],
  ["p","Lo que vemos en pantalla se describe con tres decisiones: la escala (cuánto se ve), la angulación (desde dónde se ve) y el movimiento de la cámara (si se mueve o no)."]
 ];
 let a=1,b=ix("La escala del plano"); r.splice(a,b-a,...INTRO);
 const CONT=[
  ["h","La continuidad y el raccord"],
  ["def","Continuidad","Mantenimiento o transformación coherente de los elementos del campo según la lógica de los hechos que se cuentan. Afecta a todo aquello que debe coincidir entre un plano y el siguiente."],
  ["p","El raccord es la técnica concreta que asegura esa continuidad. Gracias a él se puede rodar sin seguir el orden cronológico del relato. Los fallos de raccord se notan mucho, como un vaso con más bebida en un plano que en el anterior. En el rodaje, el script o secretario de rodaje anota los detalles al final de cada toma para evitar errores."],
  yt("WLNPKVKLuwY","Errores de raccord",51),yt("JL2RigaAt7M","Fallos de raccord"),
  ["h","Tipos de continuidad"],
  ["ul",["Narrativa: relación de contenido que hace avanzar el relato de forma comprensible; exige unidad de ambiente y coincidencia de direcciones y situaciones.","Perceptiva: ausencia de saltos bruscos de imagen. El espectador puede ser sorprendido, pero nunca confundido. Incluye el fuera de campo: si un personaje sale y vuelve a entrar en el mismo plano, reaparece por el mismo lado; si hay un corte, entra por el lado opuesto.","Formal: coherencia al pasar de una toma, un espacio o una situación a otra para construir un espacio y un tiempo lineales.","Temporal: cómo se comprime o se expande el tiempo, sobre todo mediante la elipsis.","De acción y de dirección: reglas que mantienen la orientación del espectador, que verás más abajo.","Además hay que cuidar el vestuario y el escenario, la iluminación y la interpretación (tono de voz y expresividad)."]],
  yt("6oy3HmYiLuM","Vídeo sobre continuidad",6),yt("PemStpjppJ0","Vídeo sobre continuidad",7),
  ["h","Tipos de raccord"],
  ["ul",["Actanciales: raccord de dirección, de mirada y de movimiento.","Mecánico-discursivos: raccord óptico, de planificación, de luz y objetual."]],
  ["h","La elipsis: comprimir el tiempo"],
  ["def","Elipsis","Salto en el tiempo o en el espacio que elimina lo que no aporta información al relato y da agilidad. Si un personaje sale de casa y aparece en el cine, entendemos el trayecto sin verlo."],
  ["ul",["Elipsis espacial con continuidad: en campo aparece el mismo espacio o una parte del plano anterior.","Elipsis espacial con discontinuidad y relación: el nuevo campo se relaciona con el anterior, por ejemplo otra parte de la misma habitación.","Elipsis espacial con discontinuidad y sin relación: el segundo plano no se puede situar respecto al primero.","Elipsis temporal: omite parte de la acción sin que el espectador pierda el hilo. Se suaviza con un plano de espera, como un barco en el mar para un largo viaje, o con un empalme en la acción: un niño cae y, desde sus ojos, el campo se abre y vemos a un hombre."]],
  yt("F2bk_9T482g","Secuencia de montaje de la película Up"),yt("iy2sguMdbbw","La elipsis en el cine"),
  ["h","Continuidad de acción y de dirección"],
  ["ul",["Regla de los 180° o ley del eje: el eje es la línea imaginaria que une a los personajes (eje de miradas) o marca la dirección de un movimiento (eje de acción). Las cámaras se colocan siempre en el mismo semicírculo; cruzarlo produce el salto de eje y desubica al espectador.","Regla de los 30°: entre dos planos sucesivos del mismo sujeto, la cámara debe cambiar de posición al menos 30° o cambiar claramente de escala; si no, el corte parece un salto.","Regla de la proporcionalidad: los planos consecutivos deben diferir claramente en composición y tamaño, y las angulaciones deben ser iguales o muy distintas. Un giro de 90° funciona bien y nunca debe ser menor de 30°.","Correspondencia de miradas: los ejes de mirada deben corresponderse para que parezca que los personajes se miran, aunque no hayan coincidido en el rodaje.","Plano y contraplano: alternancia de planos de dos personajes que dialogan, también usada en los planos de reacción. Suele incluir el escorzo, la silueta del personaje que está de espaldas. Omitir el contraplano puede inquietar al espectador.","Continuidad de contenido: lo que el personaje lleva o hace se mantiene. Si descuelga el teléfono con la mano derecha, sigue en esa mano en los planos posteriores.","Continuidad de posición: si un actor está a la derecha de la pantalla en un plano, sigue a la derecha en el siguiente, salvo que haya cambiado el escenario.","Continuidad del sonido: si suena un avión en un plano, debe seguir oyéndose en el siguiente aunque no se vea; el ambiente o atmósfera de fondo también debe mantenerse.","Continuidad de movimiento y dirección: si el personaje sale del cuadro por un lado, entra en el plano siguiente por el lado opuesto; si sale por abajo, entra por arriba; si no sale del cuadro, el movimiento mantiene el mismo sentido."]],
  ["p","Prueba en la simulación qué ocurre cuando la cámara cruza el eje."]
 ];
 a=ix("La continuidad y el raccord"); b=r.findIndex(x=>x[0]==="eje"); r.splice(a,b-a,...CONT);
 const MON=[
  yt("svejkenpjJU","Tía, no te saltes el eje"),
  ["h","Signos de puntuación: las transiciones"],
  ["p","Para separar partes y secuencias, el cineasta recurre a transiciones, que en la gramática cinematográfica funcionan como signos de puntuación. Son también la forma de aplicar la elipsis entre escenas y se resuelven en la edición."],
  ["ul",["Corte: unión directa de un plano con otro. Su fuerza expresiva es la instantaneidad y es donde más se notan los fallos de raccord.","Encadenado: dos planos se mezclan; uno se desvanece mientras el otro aparece. Suele indicar el paso del tiempo en periodos breves.","Fundido: transición en negro; la imagen se apaga hasta el negro o surge de él. En el cine clásico separa episodios o secuencias.","Desenfoque: dos planos se desenfocan entre sí. Se usa sobre todo para los cambios de espacio.","Barrido: movimiento de cámara tan rápido que no se distingue la imagen; su efecto es parecido al desenfoque. Puede hacerse en rodaje y en postproducción.","Cortinilla: un plano nuevo invade y empuja al anterior, de lado a lado, de arriba abajo o como pasando una página. Hoy está en decadencia.","Match-cut visual: une dos escenas por similitud o contraste de forma, color o movimiento, con corte o con encadenado.","Match-cut sonoro y match-cut de idea: unen dos escenas por similitud o contraste de un sonido o de una idea."]],
  yt("825OiwPf3Gw","Ejemplos de transiciones"),
  ["h","El montaje y sus teorías a lo largo de la historia"],
  ["p","El montaje es la etapa en la que, a partir de todo el material filmado, se selecciona, se organiza y se dispone de una única forma lo que se contará, por lo que es donde realmente se construye el sentido de la película. Los autores lo han explicado de formas muy distintas y a menudo enfrentadas. Para entenderlo conviene recorrer su historia en cuatro etapas, que se agrupan en dos modelos opuestos: el montaje clásico, o invisible, y el montaje alternativo, o de choque."],
  yt("eUof3nOK-TI","Lección: qué es el montaje (UMH)"),yt("Kc5qLojlWWk","Lección: historia del montaje (UMH)"),
  ["h","A. Antecedentes: Modelo de Representación Primitivo (MRP)"],
  ["def","Hermanos Lumière","En 1896 Louis Lumière unió cuatro películas y se considera el primer montaje. Filmaban un único encuadre, sin control sobre la acción: montaje sintético, con toda la acción dentro de un mismo plano."],
  yt("qawVtd32DOQ","La llegada del tren (Hermanos Lumière)"),
  ["def","Georges Méliès","Venía del teatro y de la magia. Usó el montaje para sustituir a una persona por otra y creó maquetas, sobreimpresiones, dobles exposiciones, fundidos y encadenados. En Viaje a la Luna (1902) yuxtapone escenarios teatrales sin relación directa, siempre desde la frontalidad y el distanciamiento."],
  yt("5_xcB0-y10E","Viaje a la Luna (Méliès)"),
  ["def","Escuela de Brighton","James Williamson, G. A. Smith, A. Collings y Alfred Darling movieron la cámara desde distintos ángulos y ofrecieron puntos de vista distintos: nace la continuidad narrativa por medio de la fragmentación. Usaron escenarios naturales, travelling dramático, plano-contraplano, primer plano y plano detalle, y el montaje como elemento narrativo."],
  yt("6t4NdK3weAg","Mary Jane's Mishap (G. A. Smith, 1903)"),
  ["def","Edwin S. Porter","En The Great Train Robbery inició el género del western y montó escenas filmadas en momentos y lugares distintos para formar una unidad narrativa que culmina en una persecución con intriga. Fue de los primeros en usar la panorámica y el primer plano como recursos."],
  yt("r0oBQIWAfe4","The Great Train Robbery (Porter)"),
  ["h","B. Montaje clásico o invisible: Modelo de Representación Institucional (MRI)"],
  ["p","Cuenta los hechos de forma cronológica o con saltos al futuro (flash-forward) y al pasado (flashback), siempre con forma narrativa. Su rasgo principal es el signo analítico: fragmenta la escena en planos distintos. Su objetivo es borrar la huella de enunciación, por ejemplo una mirada a cámara, para que el espectador se sitúe cómodamente dentro de la historia."],
  ["tabla",["Modelo primitivo (MRP)","Modelo institucional (MRI)"],[["Frontalidad","Supresión de frontalidad (escorzos)"],["Exterioridad","Escalaridad (plano medio, primer plano y plano detalle)"],["Platitud visual","Mejoras técnicas (luz y objetivos)"],["Autarquía","Continuidad"],["Distancia","Proximidad"],["Imagen centrífuga","Imagen centrípeta (centrado)"],["Falta de cierre","Clausura"]]],
  ["def","David W. Griffith","Precursor del montaje clásico y primero en usar el montaje como medio expresivo. Alterna puntos de vista según la tensión dramática. Con el montaje paralelo alterna acciones simultáneas en espacios distintos; con el montaje cruzado enfatiza las relaciones causales y cronológicas."],
  yt("YisiBXOWM8Y","El nacimiento de una nación (Griffith)"),
  ["def","André Bazin","Teórico del realismo: el cine tiene vocación de reproducir lo real. Se apoya en tres ideas: el montaje prohibido, cuando lo esencial de una situación depende de la presencia simultánea de dos o más factores; la transparencia, con planos discontinuos lo más enmascarados posible mediante el raccord; y el rechazo del montaje fuera de raccord, a favor del plano secuencia y la profundidad de campo."],
  ["h","C. Montaje alternativo o de choque: las primeras vanguardias"],
  ["ul",["Los ismos: cubismo y futurismo.","Film d'Art: Marcel L'Herbier, Delluc, Abel Gance y Jean Epstein fundan la especificidad del cine mediante el montaje, el ritmo, la música y la poesía.","Cine puro o filmes abstractos: Eggeling, Richter, Ruttmann y Léger trabajan la geometría y la arbitrariedad del significante.","Formativismo teórico: Rudolf Arnheim y Béla Balázs."]],
  ["def","Dziga Vertov","Integra la práctica constructiva en el cine. Con su manifiesto de los kinoks defiende el cine-ojo y un montaje integral. El montaje organiza el material rodado en tres fases: inventario del material, observaciones del ojo humano sobre el tema y montaje central."],
  yt("UDHgm-PpY2w","El hombre de la cámara (Vertov)"),
  ["def","Lev Kuleshov","Origen de la escuela de montaje. Su efecto muestra que un mismo plano adquiere significados distintos según el plano al que se une."],
  yt("_gGl3LJ7vHc","El efecto Kuleshov"),
  ["def","Vsévolod Pudovkin","El más continuista de los directores soviéticos. Para él el montaje es la máxima expresión de efectividad y el filme no se rueda, sino que se construye."],
  ["def","Serguéi M. Eisenstein","Convierte la vanguardia en una teoría sistemática. Concibe el montaje como choque, frente al montaje transparente de Bazin: montaje de atracciones (el cine-puño, no el cine-ojo) y montaje intelectual, en el que el sentido no está en los elementos sino en las relaciones entre ellos. Lo usa como instrumento para influir en el espectador."],
  yt("8ORUQvD6qyQ","La escalera de Odesa (El acorazado Potemkin, Eisenstein)"),
  ["tabla",["Montaje institucional (MRI)","Eisenstein"],[["Búsqueda de transparencia","Intervención directa"],["Protagonista individual: el héroe","Protagonista colectivo: el pueblo"],["Naturalización","Desnaturalización"],["Sutura","Ausencia de sutura"],["Linealidad","Conflicto"],["Clausura: fin de la historia en sí misma","Clausura relativa: esperanza de futuro"]]],
  ["h","D. Segunda mitad del siglo XX"],
  ["def","Nouvelle Vague","Estilo emblemático de los años sesenta, surgido entre jóvenes cineastas franceses, muchos procedentes de la crítica o del documental. Rechazaban el cine académico y defendían la espontaneidad, el rodaje en exteriores, la improvisación y los actores nuevos. Destacan Truffaut, Rohmer y Godard."],
  yt("ytJZRIFtA60","Los 400 golpes (Truffaut)"),
  ["def","Dogma 95","Movimiento danés nacido en Copenhague en 1995, con Lars von Trier y Thomas Vinterberg. Propone «luchar contra ciertas tendencias del cine actual» y ve en las nuevas tecnologías una democratización del cine. Su voto de castidad impone, entre otras, estas reglas: rodar en exteriores sin decorados ni accesorios añadidos, no separar sonido e imagen, cámara en mano, color sin iluminación especial, sin trucajes ni filtros, sin acción superficial, sin cambios temporales ni geográficos, sin cine de género, formato de 35 mm y sin que el director aparezca en los créditos."],
  ["def","Montaje posmoderno","Nace a principios de los ochenta. Mezcla corrientes revisionistas y nuevos discursos como el videojuego, el cómic, el spot, el videoclip o la televisión. Se caracteriza por la mezcla de géneros, la intertextualidad, la parodia y la narración fracturada en el espacio y el tiempo."],
  ["enlace","https://iysahc2bach.blogspot.com/2019/11/bloque-2-analisis-de-situaciones.html","Recurso: blog de 2.º de Bachillerato de Imagen y Sonido"]
 ];
 a=ix("El montaje"); b=r.findIndex(x=>x[0]==="buscar"&&x[2]==="tamaños de plano con ejemplos de cine"); r.splice(a,b-a,...MON);
 CONTENIDO[2].rico=r.map(x=>x[0]==="video"?["yt",x[1],x[2],x[3]]:x);
})();
CONTENIDO[2].glosario.push(["Salto de eje","Cruce del eje de acción por la cámara entre dos planos, que invierte la dirección en pantalla y desorienta."],["Regla de los 30°","Entre dos planos del mismo sujeto, la cámara debe moverse al menos 30° o cambiar claramente de escala."],["Escorzo","Silueta de un personaje visto de espaldas o en posición oblicua dentro del encuadre."],["Match-cut","Transición que une dos planos por similitud o contraste de forma, movimiento, sonido o idea."],["Montaje clásico (MRI)","Montaje que busca la continuidad y que el corte pase desapercibido."],["Montaje de choque","Montaje que crea sentido por el conflicto entre planos, según Eisenstein."],["Elipsis espacial y temporal","Salto en el espacio o en el tiempo que el espectador completa por sí mismo."]);
CONTENIDO[2].quiz.push(
 ["¿Qué diferencia mejor a una toma de un plano?",["La toma es la grabación del rodaje y el plano es lo que se ve entre dos cortes en el montaje","Son sinónimos","El plano se graba y la toma se monta","La toma siempre dura menos que el plano"],0,"La toma es la unidad del rodaje y el plano, la unidad del montaje."],
 ["Un personaje sale del cuadro por la derecha. Tras el corte, ¿por dónde debe entrar en el plano siguiente?",["Por la derecha","Por la izquierda","Por arriba","Da igual"],1,"Para mantener el sentido del movimiento entra por el lado opuesto."],
 ["¿Qué transición se resuelve pasando por el negro?",["Encadenado","Corte","Fundido","Cortinilla"],2,"El fundido apaga la imagen hasta el negro o surge de él."]);
CONTENIDO[2].mapa={
n:[["la","Técnicas del|lenguaje audiovisual",470,30,"#101820"],
["uni","Unidades|narrativas",95,100,"#7a4fb5"],["sec","Secuencia",95,170,"#9b72cf"],["esn","Escena",95,225,"#9b72cf"],["pla","Plano|(montaje)",95,280,"#9b72cf"],["tom","Toma|(rodaje)",95,335,"#9b72cf"],
["enc","Encuadre|y cámara",285,100,"#1F6FEB"],["esc","Escala|de plano",285,170,"#4a86d8"],["ang","Angulación|vertical/horizontal",285,225,"#4a86d8"],["mov","Movimientos|de cámara",285,280,"#4a86d8"],
["teo","Teorías|del montaje",475,100,"#c0392b"],["h1","MRP|Lumière, Méliès",475,170,"#d9534f"],["h2","Clásico (MRI)|Griffith, Bazin",475,225,"#d9534f"],["h3","Choque|Eisenstein, Vertov",475,280,"#d9534f"],["h4","Siglo XX|N. Vague, Dogma 95",475,335,"#d9534f"],
["con","Continuidad|y raccord",665,100,"#1a8a4a"],["c1","Narrativa, perceptiva|formal, temporal",665,170,"#2ea060"],["c2","Elipsis|espacial y temporal",665,225,"#2ea060"],["c3","Regla de 180° y 30°|salto de eje",665,280,"#2ea060"],["c4","Plano-contraplano|miradas, sonido",665,335,"#2ea060"],
["tra","Transiciones|(puntuación)",855,100,"#17808f"],["t1","Corte|Encadenado, fundido",855,170,"#2a9aa9"],["t2","Desenfoque|y barrido",855,225,"#2a9aa9"],["t3","Cortinilla",855,280,"#2a9aa9"],["t4","Match-cut|visual, sonoro, idea",855,335,"#2a9aa9"]],
l:[["la","uni"],["la","enc"],["la","teo"],["la","con"],["la","tra"],
["uni","sec","e"],["uni","esn","e"],["uni","pla","e"],["uni","tom","e"],["enc","esc","e"],["enc","ang","e"],["enc","mov","e"],
["teo","h1","e"],["teo","h2","e"],["teo","h3","e"],["teo","h4","e"],["con","c1","e"],["con","c2","e"],["con","c3","e"],["con","c4","e"],
["tra","t1","e"],["tra","t2","e"],["tra","t3","e"],["tra","t4","e"]]};

// ---- Unidad 2: lo de la unidad 1 pasa a la unidad 1 ----
(function(){
 const r=CONTENIDO[2].rico,c0=r.findIndex(b=>b[0]==="h"&&b[1]==="La continuidad y el raccord");
 r.splice(0,c0,["h","Antes de empezar"],["p","En esta unidad vas a usar lo que aprendiste en la unidad 1: toma, plano, escala de plano, angulación y movimientos de cámara. Si alguno no lo tienes claro, repásalo antes de seguir."],["enlace","#/unidad/1","Repasar la unidad 1: recursos expresivos"]);
})();

// ---- Unidad 1: Recursos expresivos ----
const FT=n=>"img/"+n+".jpg";
CONTENIDO[1].rico=[
 ["h","La imagen: fija y en movimiento"],
 ["p","Las imágenes se dividen en dos grandes grupos. Las imágenes en movimiento producen la ilusión de moverse porque están formadas por muchas imágenes organizadas en secuencias. Las imágenes fijas no se mueven."],
 ["tabla",["Tipo","Qué son","Ejemplos"],[["Fijas únicas","Una sola imagen","Fotografía, pintura, dibujo, grabado, caricatura, grafiti"],["Fijas múltiples","Varias imágenes que se leen juntas","Cómic, novela gráfica, libro álbum"],["En movimiento","Imágenes encadenadas que dan ilusión de movimiento","Cine (narrativo, documental y experimental), vídeo (videoclips, spots, YouTube), televisión (series, reportajes, noticias), videojuegos (imagen interactiva) e imágenes generadas por ordenador"]]],
 ["h","Para qué se usan las imágenes"],
 ["ul",["Promocionar productos: la publicidad las usa para vender.","Persuadir: el Estado las usa para que la ciudadanía adopte ciertos comportamientos.","Identificar: por ejemplo, para reconocer a personas buscadas.","Expresarse y contar historias: es el uso de las artistas y los artistas."]],
 ["p","Según lo que buscan, las imágenes tienen un propósito:"],
 ["ul",["Narrativo: quieren contar una historia.","Descriptivo: quieren mostrar cosas.","Expositivo: quieren exponer ideas.","Argumentativo: quieren presentar argumentos para convencer."]],
 ["h","Componer: el lenguaje de la imagen"],
 ["def","Composición","Organizar una serie de objetos o formas sobre un espacio determinado. Componer bien es decidir dónde va cada cosa para que la imagen se entienda y transmita lo que quieres."],
 ["tabla",["Composición","Qué predomina","Qué transmite"],[["Horizontal","Direcciones horizontales","Equilibrio, calma, paz, quietud"],["Vertical","Direcciones verticales","Fuerza, rotundidad, elevación, espiritualidad"],["Diagonal","Direcciones diagonales","Movimiento, desequilibrio, tensión, acción"],["Cíclica","Direcciones curvas","Movimiento, dinamismo"]]],
 ["h","Las diez reglas de la composición"],
 ["clave","Estas reglas son una ayuda, no una obligación. Aplícalas con libertad: cuando conoces la regla, también sabes cuándo conviene romperla."],
 ["def","1. Centro de interés","Cada fotografía tiene, o debería tener, un centro de interés: lo que hace obvio de qué trata la foto. No tiene que estar en el centro ni ocupar la mayor parte de la imagen. Es la regla más importante: decide antes de disparar qué quieres fotografiar."],
 ["fotos",[[FT("centro1"),"Fotografía: Paco Barreda. El centro de interés es el ángel."]]],
 ["def","2. Regla del horizonte","Imagina tres bandas horizontales de igual altura. Dos bandas, es decir dos tercios, se dedican al motivo principal y la otra a la zona secundaria. Sirve para cualquier foto con una línea más o menos horizontal que la divida en dos partes."],
 ["rejilla",FT("horizonte1"),"Fotografía: Paco Barreda. Pulsa el botón para ver las bandas.","horizonte"],
 ["def","3. Regla de los tercios","Divide la imagen con dos líneas verticales y dos horizontales: se forman cuatro puntos de intersección, llamados puntos fuertes. Coloca ahí el punto de interés, alejado del centro. Si hay dos puntos de interés, busca dos puntos fuertes en diagonal. Muchas cámaras y móviles pueden mostrar esta rejilla en pantalla. No se aplica en todos los casos."],
 ["rejilla",FT("tercios1"),"Fotografía: Paco Barreda. Comprueba dónde caen los elementos importantes.","tercios"],
 ["rejilla",FT("tercios2"),"Fotografía: Paco Barreda. La burbuja está en un punto fuerte.","tercios"],
 ["def","4. Regla de la mirada o espacio activo","Todo ser humano, animal u objeto debe tener espacio libre en la dirección en la que mira o se mueve. Si cortas ese espacio, el cerebro no entiende bien la escena porque no hay hacia dónde ir."],
 ["fotos",[[FT("mirada1"),"Fotografía: Paco Barreda. Hay espacio libre hacia donde mira."],[FT("mirada2"),"Fotografía: Paco Barreda. El gato mira hacia el espacio libre."]]],
 ["def","5. Líneas","Las líneas aportan formas y contornos y sirven para dirigir la mirada de quien contempla la foto. Pueden ser horizontales, verticales o diagonales. Un tipo especial son las líneas convergentes: líneas paralelas que, por efecto de la distancia, acaban juntándose en un mismo punto."],
 ["fotos",[[FT("lineas1"),"Fotografía: Paco Barreda. Las líneas convergen hacia el fondo."],[FT("lineas2"),"Fotografía: Paco Barreda. Los arcos y las sombras guían la mirada."]]],
 ["enlace","http://www.dzoom.org.es/noticia-1691.html","Ampliar: artículo de dzoom sobre las líneas"],
 ["def","6. Flujo, dirección y movimiento","El flujo es el modo en que la mirada de quien observa recorre la imagen, y se define sobre todo con líneas. Las diagonales son más dinámicas; las horizontales y las verticales, más estáticas. La dirección también crea ilusión de movimiento: si algo parece moverse, tiene una dirección. Por eso, un elemento que se mueve debe «entrar» en la foto, dejando más espacio en la dirección del movimiento."],
 ["ej","El muñeco verde de un semáforo de peatones parece caminar y tiene dirección; el rojo está quieto y no la tiene."],
 ["fotos",[[FT("flujo1"),"Fotografía: Paco Barreda. Las diagonales crean dinamismo."],[FT("flujo2"),"Fotografía: Paco Barreda. La figura tiene una dirección clara."]]],
 ["def","7. Repetición y grupos de tres","Repetir un elemento (globos, pájaros, farolas) relaciona partes distintas de la imagen y puede transmitir unión o compañerismo. Los grupos de tres suelen funcionar mejor: un elemento solo transmite soledad, con dos la foto queda demasiado equilibrada y estática, y con cuatro cuesta distribuirlos."],
 ["fotos",[[FT("repeticion1"),"Fotografía: Paco Barreda. Las farolas se repiten y marcan la profundidad."],[FT("repeticion2"),"Fotografía: Paco Barreda. Un grupo de tres elementos."]]],
 ["def","8. Color y contraste","Hay colores cálidos (rojos, naranjas y amarillos) y colores fríos (azules, verdes y violetas). Los azules se perciben como tranquilos y los rojos como más temperamentales. El contraste es la diferencia de luminosidad entre las zonas más claras y las más oscuras de la foto."],
 ["fotos",[[FT("color1"),"Fotografía: Paco Barreda. Colores fríos y poco contraste."],[FT("color2"),"Fotografía: Paco Barreda. Colores cálidos y mucho contraste."]]],
 ["def","9. Frente y fondo","Lo que hay delante y detrás del centro de interés también compone. Lo importante es que no haya demasiados detalles que distraigan. La mejor herramienta para separar el frente del fondo es la profundidad de campo: da a la foto una tercera dimensión y aísla el centro de interés. Depende de la distancia al sujeto, de la distancia focal del objetivo y de la apertura del diafragma."],
 ["fotos",[[FT("fondo1"),"Fotografía: Paco Barreda. Nítido el sujeto, borroso el fondo."],[FT("fondo2"),"Fotografía: Paco Barreda. La profundidad de campo aísla el muñeco."]]],
 ["def","10. Enmarcado","Cualquier elemento que «encierre» el centro de interés lo enmarca y dirige la atención hacia él: puertas, ventanas, puentes, ramas de árboles o señales de tráfico."],
 ["fotos",[[FT("marco1"),"Fotografía: Paco Barreda. La ventana enmarca el paisaje."],[FT("marco2"),"Fotografía: Paco Barreda. El muro enmarca la escena de la playa."]]],
 ["h","La retórica de la imagen: recursos expresivos"],
 ["p","Las imágenes, sobre todo en publicidad, usan figuras retóricas para llamar la atención, transmitir ideas y motivar al consumo."],
 ["ul",["Comparación: se muestran dos elementos juntos para destacar su parecido, como un coche junto a un guepardo para hablar de velocidad.","Metáfora: un elemento se sustituye por otro con el que comparte una cualidad, sin decirlo, como una bombilla en lugar de una idea.","Sinécdoque: una parte representa el todo, como unas manos amasando para hablar de toda una panadería.","Hipérbole: se exagera para llamar la atención, como una hamburguesa gigante.","Personificación: se dan rasgos humanos a un objeto o a un animal, como un producto que sonríe o habla.","Símbolo: una imagen que representa una idea por convención, como la paloma para la paz o el corazón para el amor."]],
 ["h","El lenguaje audiovisual: secuencia, escena, toma y plano"],
 ["def","Secuencia","Unidad de división del relato audiovisual en la que se plantea, se desarrolla y se concluye una situación dramática. Puede ocurrir en un único escenario o en varios, de principio a fin sin interrupción, o fragmentarse y mezclarse con otras secuencias intercaladas."],
 ["def","Escena","Parte del discurso visual que se desarrolla en un solo escenario y que por sí misma no tiene un sentido dramático completo."],
 ["def","Toma","Captación de imágenes por un medio técnico, desde que el operador aprieta el REC hasta que lo para. Cada grabación repetida del mismo plano se llama toma 1, toma 2, toma 3..."],
 ["def","Plano (de edición)","La parte de la toma que se utiliza en la edición o montaje. Es lo que el espectador ve entre dos cortes."],
 ["tomaplano"],
 ["clave","Plano de edición ≠ plano de encuadre. El plano de edición pertenece al montaje (un fragmento entre dos cortes). El plano de encuadre es la escala: cuánto se ve en la imagen (plano general, primer plano). Un mismo plano de edición puede ser un primer plano y durar cuatro segundos."],
 ["esquema"],
 ["h","El encuadre"],
 ["def","Encuadre","Selección de la realidad: el límite físico de la imagen, que presenta lo que se ve en pantalla. El encuadre reúne tres decisiones: un plano de encuadre (el cuadro o frame), una posición de cámara (la angulación) y el movimiento."],
 ["ul",["El tamaño y la forma de la imagen.","El campo y el fuera de campo.","La distancia y el ángulo de visión.","El movimiento en la puesta en escena."]],
 ["ej","Lumière no colocó la cámara perpendicular a la llegada del tren, como si fuera teatro, sino en ángulo oblicuo, y consiguió una composición más dinámica."],
 ["h","Tipos de plano: la escala"],
 ["p","Los planos se agrupan según su función. Los descriptivos o largos muestran el espacio; los narrativos o medios cuentan la acción; los expresivos o cercanos transmiten emociones. Pulsa cada uno en la simulación."],
 ["planos"],
 ["tabla",["Planos descriptivos o largos","Qué muestra","Para qué sirve"],[["Gran plano general","Figura humana irreconocible","Interesa el escenario; valor descriptivo y dramático"],["Plano general","Personaje y entorno; la figura ocupa entre 1/3 y 3/4","Interesa la acción y la situación de los personajes"],["Plano de conjunto","Unas 7 u 8 personas de cuerpo entero","Importan los individuos y su relación con el medio"],["Plano entero","De la cabeza a los pies","Describe acciones físicas; valor narrativo"]]],
 ["tabla",["Planos narrativos o medios","Qué muestra","Para qué sirve"],[["Plano americano","De la cabeza a las rodillas o algo más abajo","Refleja acciones e insinúa el escenario"],["Plano medio","Plano de retrato. Largo: hasta encima de la rodilla; medio: hasta la cadera; corto: hasta el pecho","Más importancia a las emociones; el fondo desenfocado gana peso"]]],
 ["tabla",["Planos expresivos o cercanos","Qué muestra","Para qué sirve"],[["Primer plano","Rostro y parte de los hombros","Enfatiza gestos; provoca sensaciones"],["Gran primer plano","Rostro, cabeza completa","Se ve la expresividad de boca y ojos; emociones"],["Primerísimo primer plano","Solo una parte del rostro","Lectura fugaz; agobio e impacto visual"],["Plano detalle","Parte pequeña de la figura o de un objeto","Destaca un aspecto concreto de la acción"]]],
 ["buscar","Ejemplos en el cine","tamaños de plano con ejemplos de cine","Busca ejemplos de cada escala de plano en películas conocidas."],
 ["h","La angulación"],
 ["p","La angulación es la posición de la cámara respecto al sujeto. Se mide en dos ejes: el vertical, que es la altura de la cámara, y el horizontal, que es el lado desde el que se mira. Mueve los deslizadores para verlo."],
 ["angulos"],
 ["h","Angulación del eje vertical: la altura de la cámara"],
 ["ul",["Normal: la cámara está a la altura del referente, no a la del operador. Es el ángulo de la visión cotidiana.","Picado: la cámara está por encima del referente. Disminuye objetos y personajes, que parecen inferiores. En los planos generales da visión de pájaro y en las acciones con movimiento reduce la velocidad.","Contrapicado: la cámara está por debajo del referente. Da poderío e importancia y aumenta la sensación de velocidad del sujeto en movimiento.","Cenital: la cámara está justo encima, mirando en vertical hacia abajo.","Nadir: la cámara está justo debajo, mirando en vertical hacia arriba.","Aberrante: el encuadre está inclinado y se rompe la horizontal del horizonte. Transmite inestabilidad."]],
 ["h","Angulación del eje horizontal: respecto al sujeto"],
 ["ul",["Frontal: la cámara está delante del sujeto.","Frontal a 45°: la cámara está delante, girada unos 45 grados. Da sensación de tridimensionalidad.","Lateral a 90°: la cámara ve al sujeto de perfil.","Lateral trasero a 45°: la cámara está detrás, girada unos 45 grados (escorzo).","Trasero a 180°: la cámara está justo detrás del sujeto."]],
 ["yt","0qf1svMgbrw","Vídeo sobre ángulos de cámara",343],
 ["fotos",[["img/picado.jpg","Picado"],["img/contrapicado.jpg","Contrapicado"],["img/cenital.jpg","Cenital"],["img/nadir.jpg","Nadir"]]],
 ["h","Los movimientos de cámara"],
 ["yt","iN0rf5vUfxc","Vídeo sobre movimientos de cámara",13],
 ["def","Movimiento fílmico","El movimiento es lo que define y constituye el cine y lo que lo diferencia de otras artes. Puede ser interno, si ocurre dentro del encuadre, o externo, si nace del montaje."],
 ["ul",["Interno: la cámara está inmóvil y se mueven los personajes y objetos, o se mueve la cámara. La cámara puede girar sobre su eje (movimiento de rotación) o desplazarse sobre un carro con ruedas (movimiento de traslación).","Externo: el movimiento surge de yuxtaponer encuadres, es decir, del montaje. El montaje ordena los planos y las secuencias para que el espectador los vea como quiere la dirección. Puede ser narrativo, si asegura la continuidad de la acción, o expresivo, si cuenta los hechos tal como los ve la persona que dirige."]],
 ["def","Panorámica","Rotación de la cámara sobre su propio eje, horizontal o vertical. Puede ser horizontal (paneo o panning), vertical (tilt) u oblicua."],
 ["ul",["Siempre debe estar justificada.","Su velocidad debe dar tiempo a leer la imagen y mantenerse.","Parte de un plano fijo y acaba en un plano fijo, de modo que cuenta como tres planos.","Si se hacen varias seguidas, no debe exceder los 150° para conservar el sentido.","Es un movimiento ensayado y planificado.","Su función es descriptiva, si nos muestra completamente un objeto o una persona, o de seguimiento, si la cámara fija sigue al sujeto."]],
 ["def","Barrido","Panorámica muy rápida. Se usa como transición."],
 ["def","Travelling","Movimiento en un espacio tridimensional: la cámara se desplaza. Conserva la profundidad de campo y varía la perspectiva. Puede ser horizontal, oblicuo, circular o vertical, y hacia delante (travelling in) o hacia atrás (travelling out)."],
 ["ul",["Descriptivo: muestra un espacio.","De acompañamiento: sigue al personaje.","De aproximación: acerca la cámara, con uso objetivo o subjetivo.","De alejamiento: da sensación de conclusión, de distancia respecto al espacio, de soledad o de impotencia."]],
 ["def","Zoom","En realidad no es un movimiento de cámara: es un objetivo de distancia focal variable. Al cambiar la focal cambia el ángulo de visión y no se conserva la profundidad de campo. Puede ser zoom in o zoom out."],
 ["tabla",["Término","Qué es","Dirección"],[["Panning (paneo)","Panorámica horizontal","Panning left o right: a la izquierda o a la derecha"],["Tilt","Panorámica vertical","Tilt up o tilt down: hacia arriba o hacia abajo"],["Traveling","Desplazamiento de la cámara","Travel left, right, in (hacia delante) y out (hacia atrás)"],["Zoom","Cambio de focal","Zoom in o zoom out: acercar o alejar"]]],
 ["h","Campo y fuera de campo"],
 ["def","Campo","Todo lo que se muestra dentro de los bordes de la imagen."],
 ["def","Fuera de campo","Conjunto de elementos espaciales y sonoros que forman parte de la escena pero no se muestran en pantalla. El espacio en off y el sonido en off permiten sugerir sin mostrar: el espectador imagina lo que no ve y participa en la narración. Además supone una economía de medios, porque no hace falta rodar todos los planos para dar la información."],
 ["ej","Un personaje que sale del campo sigue viviendo en una zona que no vemos."]
];
CONTENIDO[1].actividades=["Busca una fotografía propia y analiza su composición: centro de interés, regla de los tercios, líneas, color y enmarcado.","Haz tres fotografías del mismo objeto aplicando la regla de los tercios, la del espacio activo y la de las líneas convergentes.","Localiza en un anuncio una figura retórica y explica qué quiere transmitir.","Haz una colección de fotografías con las diez escalas de plano usando siempre el mismo sujeto.","Fotografía a una persona desde cinco angulaciones distintas y describe qué efecto provoca cada una.","Graba un panning, un travelling y un zoom del mismo lugar y explica en qué se diferencian."];
CONTENIDO[1].glosario=[["Composición","Organizar objetos o formas sobre un espacio determinado."],["Centro de interés","Lo que hace obvio de qué trata la imagen."],["Regla de los tercios","Dividir la imagen en tercios y colocar el interés en los puntos de intersección."],["Puntos fuertes","Los cuatro puntos donde se cruzan las líneas de los tercios."],["Regla del horizonte","Dividir la imagen en tres bandas horizontales y dedicar dos al motivo principal."],["Espacio activo","Espacio libre que se deja en la dirección en la que mira o se mueve el sujeto."],["Líneas convergentes","Líneas paralelas que, por la distancia, parecen unirse en un punto."],["Flujo","Recorrido que hace la mirada por la imagen."],["Contraste","Diferencia de luminosidad entre las zonas claras y oscuras."],["Colores cálidos y fríos","Cálidos: rojos, naranjas y amarillos. Fríos: azules, verdes y violetas."],["Profundidad de campo","Zona de la imagen que se ve nítida, delante y detrás del punto de enfoque."],["Enmarcado","Uso de un elemento que rodea el centro de interés para dirigir la atención."],["Retórica de la imagen","Uso de figuras para llamar la atención y transmitir ideas."],["Comparación","Mostrar dos elementos juntos para destacar su parecido."],["Metáfora","Sustituir un elemento por otro que comparte una cualidad."],["Sinécdoque","Una parte que representa el todo."],["Hipérbole","Exageración para llamar la atención."],["Personificación","Dar rasgos humanos a un objeto o animal."],["Símbolo","Imagen que representa una idea por convención."],["Secuencia","Unidad del relato en la que se plantea, desarrolla y concluye una situación dramática."],["Escena","Parte del discurso visual que ocurre en un solo escenario y no tiene sentido dramático completo."],["Toma","Grabación desde que se pulsa REC hasta que se detiene."],["Plano (de edición)","La parte de la toma que se usa en el montaje."],["Plano (de encuadre)","Escala: cuánto se ve en la imagen."],["Encuadre","Selección de la realidad: límite físico de la imagen."],["Campo","Todo lo que se ve dentro de los bordes de la imagen."],["Fuera de campo","Lo que forma parte de la escena pero no se muestra."],["Angulación","Posición de la cámara respecto al sujeto, vertical y horizontal."],["Panorámica","Giro de la cámara sobre su eje."],["Barrido","Panorámica muy rápida usada como transición."],["Travelling","Desplazamiento de la cámara por el espacio."],["Zoom","Cambio de focal del objetivo; no es un movimiento de cámara."],["Movimiento interno y externo","Interno: dentro del encuadre. Externo: nace del montaje."]];
CONTENIDO[1].quiz=[
 ["¿Cuál de estas imágenes es fija múltiple?",["Una fotografía","Un cómic","Un videoclip","Un videojuego"],1,"Un cómic está formado por varias imágenes fijas que se leen juntas."],
 ["Según la regla de los tercios, ¿dónde conviene colocar el centro de interés?",["En el centro exacto","En uno de los cuatro puntos fuertes","Pegado al borde","Da igual"],1,"Los puntos fuertes son las cuatro intersecciones de la rejilla."],
 ["¿Qué pide la regla del espacio activo?",["Mirar siempre a cámara","Dejar espacio libre en la dirección en la que mira o se mueve el sujeto","Colocar el sujeto en el centro","Quitar el fondo"],1,"Si cortas ese espacio, el cerebro no sabe hacia dónde va el sujeto."],
 ["Unas manos amasando representan a toda una panadería. ¿Qué figura retórica es?",["Hipérbole","Personificación","Sinécdoque","Símbolo"],2,"En la sinécdoque una parte representa el todo."],
 ["¿Qué es una toma?",["Lo que ve el espectador entre dos cortes","La grabación desde que se pulsa REC hasta que se detiene","Un conjunto de escenas","Un tamaño de plano"],1,"La toma es del rodaje; el plano de edición es del montaje."],
 ["¿Qué muestra un primer plano?",["El cuerpo entero","El rostro y parte de los hombros","Solo una parte del rostro","Un grupo de personas"],1,"El primer plano enfatiza los gestos del rostro."],
 ["¿Qué angulación hace que un personaje parezca poderoso?",["Picado","Cenital","Contrapicado","Aberrante"],2,"El contrapicado da poderío e importancia."],
 ["¿Qué diferencia al travelling del zoom?",["En el travelling la cámara se desplaza y cambia la perspectiva; el zoom solo cambia la focal","Son lo mismo","El zoom mueve la cámara y el travelling no","El travelling solo es vertical"],0,"El zoom no es un movimiento de cámara: cambia la distancia focal del objetivo."],
 ["¿Para qué sirve el fuera de campo?",["Para sugerir sin mostrar y ahorrar planos","Para mostrar todo","Para quitar el sonido","Para cambiar el encuadre"],0,"El espectador imagina lo que no ve y participa en la narración."]];
CONTENIDO[1].clase={
 reto:"Reto de clase: la foto con reglas. En grupos de tres, haced cuatro fotografías del mismo rincón del centro: una con la regla de los tercios, otra con espacio activo, otra con líneas convergentes y otra con enmarcado. Proyectadlas sin decir qué regla habéis usado y que el resto de la clase la adivine y la justifique con el vocabulario de la unidad.",
 breakout:["Breakout: los cuatro candados de la imagen",[["Regla que divide la imagen con dos líneas verticales y dos horizontales. Regla de los ...",["tercios","de los tercios","regla de los tercios"]],["Figura retórica en la que una parte representa el todo.",["sinecdoque"]],["Parte de la toma que se utiliza en el montaje. Plano de ...",["edicion","plano de edicion","montaje"]],["Movimiento en el que la cámara se desplaza físicamente por el espacio.",["travelling"]]],"Habéis abierto los cuatro candados. Ya podéis pasar al reto final de la clase."],
 kahoot:"", live:""
};
CONTENIDO[1].mapa={
n:[["la","Recursos|expresivos",455,30,"#101820"],
["im","Imagen",80,100,"#7a4fb5"],["i1","Fija|única o múltiple",80,170,"#9b72cf"],["i2","En movimiento|cine, vídeo, TV",80,222,"#9b72cf"],["i3","Usos y|propósitos",80,274,"#9b72cf"],
["co","Composición",230,100,"#1a8a4a"],["c1","Centro|de interés",230,170,"#2ea060"],["c2","Horizonte|y tercios",230,222,"#2ea060"],["c3","Mirada, líneas|y flujo",230,274,"#2ea060"],["c4","Color, repetición|frente y fondo",230,326,"#2ea060"],["c5","Enmarcado",230,378,"#2ea060"],
["re","Retórica|de la imagen",380,100,"#c0392b"],["r1","Comparación|y metáfora",380,170,"#d9534f"],["r2","Sinécdoque|e hipérbole",380,222,"#d9534f"],["r3","Personificación|y símbolo",380,274,"#d9534f"],
["le","Lenguaje|audiovisual",530,100,"#17808f"],["l1","Secuencia",530,170,"#2a9aa9"],["l2","Escena",530,222,"#2a9aa9"],["l3","Plano|(de edición)",530,274,"#2a9aa9"],["l4","Toma|(rodaje)",530,326,"#2a9aa9"],
["en","Encuadre|y cámara",680,100,"#1F6FEB"],["e1","Escala|de plano",680,170,"#4a86d8"],["e2","Angulación|vertical/horizontal",680,222,"#4a86d8"],["e3","Panorámica|y barrido",680,274,"#4a86d8"],["e4","Travelling|y zoom",680,326,"#4a86d8"],
["ca","Campo y|movimiento",830,100,"#d17b00"],["a1","Campo",830,170,"#e39a2d"],["a2","Fuera de campo|(en off)",830,222,"#e39a2d"],["a3","Movimiento|interno y externo",830,274,"#e39a2d"]],
l:[["la","im"],["la","co"],["la","re"],["la","le"],["la","en"],["la","ca"],
["im","i1","e"],["im","i2","e"],["im","i3","e"],["co","c1","e"],["co","c2","e"],["co","c3","e"],["co","c4","e"],["co","c5","e"],
["re","r1","e"],["re","r2","e"],["re","r3","e"],["le","l1","e"],["le","l2","e"],["le","l3","e"],["le","l4","e"],
["en","e1","e"],["en","e2","e"],["en","e3","e"],["en","e4","e"],["ca","a1","e"],["ca","a2","e"],["ca","a3","e"]]};

// ---- Reparto según el currículo: Bloque 4 (unidad 1) y Bloque 5 (unidad 2) ----
(function(){
 const u1=CONTENIDO[1],u2=CONTENIDO[2];
 const k=u1.rico.findIndex(b=>b[0]==="h"&&b[1]==="El lenguaje audiovisual: secuencia, escena, toma y plano");
 const mov=u1.rico.splice(k);
 u1.rico.push(
  ["h","Valores estéticos, ética y sentido crítico"],
  ["p","Valorar una imagen no es solo decir si nos gusta. Se analiza qué valores estéticos busca (belleza, armonía, originalidad, impacto) y si consigue su objetivo comunicativo."],
  ["ul",["Quien crea: decide qué muestra, cómo y qué deja fuera. Tiene que respetar la autoría y la intimidad de las personas y no manipular una imagen para engañar.","Quien recibe: se pregunta de forma constante quién ha hecho la imagen, para qué y qué significados puede tener. Eso es tener sentido crítico.","Ambos: actúan con atención, respeto y participación al explorar manifestaciones visuales y audiovisuales."]],
  ["h","El campo profesional de la comunicación audiovisual"],
  ["p","Todo lo que aprendes en esta materia se usa en profesiones reales. Conocerlas te ayuda a decidir tu futuro formativo y laboral."],
  ["ul",["Imagen: fotografía, dirección de fotografía, cámara, diseño gráfico, ilustración.","Narración y dirección: guion, dirección de cine, televisión y publicidad, producción.","Sonido y montaje: técnica de sonido, diseño de bandas sonoras, edición y montaje, postproducción.","Medios y plataformas: periodismo audiovisual, radio y podcast, videojuegos, creación de contenidos."]]
 );
 const j=u2.rico.findIndex(b=>b[0]==="h"&&b[1]==="La continuidad y el raccord");
 u2.rico.splice(0,j,["p","Esta unidad estudia las técnicas y los elementos del lenguaje audiovisual: cómo se encuadra, desde dónde se mira, cómo se mueve la cámara, cómo se unen los planos y cómo se mantiene la continuidad."],...mov);
 u2.actividades.unshift(...u1.actividades.splice(3,3));
 u1.actividades.push("Elige una imagen publicitaria y analiza qué muestra, qué deja fuera y con qué intención.","Investiga una profesión audiovisual y presenta a la clase qué hace y qué sabe hacer quien la ejerce.");
 const gi=u1.glosario.findIndex(x=>x[0]==="Secuencia"),gm=u1.glosario.splice(gi);
 u1.glosario.push(["Valores estéticos","Cualidades que se buscan en una imagen: belleza, armonía, originalidad, impacto."],["Sentido crítico","Preguntarse quién hizo una imagen, para qué y qué significados tiene."]);
 const have=new Set(u2.glosario.map(x=>x[0].toLowerCase()));
 gm.forEach(x=>{if(!have.has(x[0].toLowerCase()))u2.glosario.push(x)});
 const q=u1.quiz;
 u2.quiz.push(q[5],q[8]);
 u1.quiz=q.slice(0,4).concat([
  ["¿Qué colores son cálidos?",["Azules, verdes y violetas","Rojos, naranjas y amarillos","Solo el blanco","Solo el negro"],1,"Los azules, verdes y violetas son colores fríos."],
  ["¿Qué es el contraste?",["La diferencia de luminosidad entre las partes más claras y las más oscuras","Un color cálido","La nitidez del fondo","El tamaño de la imagen"],0,"El contraste mide cuánto se diferencian las zonas claras y las oscuras."],
  ["Según la regla del horizonte, ¿cuánto espacio se dedica al motivo principal?",["Un tercio","Dos tercios","Todo","La mitad exacta"],1,"Se dividen tres bandas horizontales y dos se dedican al motivo principal."],
  ["¿Qué son las líneas convergentes?",["Líneas paralelas que parecen unirse en un punto por la distancia","Líneas siempre verticales","Líneas que no se cruzan nunca","Líneas dibujadas a mano"],0,"Las líneas convergentes dirigen la mirada hacia un punto."]
 ]);
 u1.clase.breakout[1]=[["Regla que divide la imagen con dos líneas verticales y dos horizontales. Regla de los ...",["tercios","de los tercios","regla de los tercios"]],["Figura retórica en la que una parte representa el todo.",["sinecdoque"]],["Regla que pide dejar espacio libre en la dirección en la que mira o se mueve el sujeto. Espacio ...",["activo","espacio activo","regla de la mirada","mirada"]],["Los azules, verdes y violetas son colores ...",["frios","colores frios"]]];
 u1.mapa={
 n:[["la","Recursos|expresivos",385,30,"#101820"],
 ["im","Imagen",100,100,"#7a4fb5"],["i1","Fija|única o múltiple",100,170,"#9b72cf"],["i2","En movimiento|cine, vídeo, TV",100,222,"#9b72cf"],["i3","Usos y|propósitos",100,274,"#9b72cf"],
 ["co","Composición",290,100,"#1a8a4a"],["c1","Centro|de interés",290,170,"#2ea060"],["c2","Horizonte|y tercios",290,222,"#2ea060"],["c3","Mirada, líneas|y flujo",290,274,"#2ea060"],["c4","Color, repetición|frente y fondo",290,326,"#2ea060"],["c5","Enmarcado",290,378,"#2ea060"],
 ["re","Retórica|de la imagen",480,100,"#c0392b"],["r1","Comparación|y metáfora",480,170,"#d9534f"],["r2","Sinécdoque|e hipérbole",480,222,"#d9534f"],["r3","Personificación|y símbolo",480,274,"#d9534f"],
 ["va","Valores|y profesión",670,100,"#d17b00"],["v1","Valores|estéticos",670,170,"#e39a2d"],["v2","Ética y|sentido crítico",670,222,"#e39a2d"],["v3","Campo|profesional",670,274,"#e39a2d"]],
 l:[["la","im"],["la","co"],["la","re"],["la","va"],["im","i1","e"],["im","i2","e"],["im","i3","e"],["co","c1","e"],["co","c2","e"],["co","c3","e"],["co","c4","e"],["co","c5","e"],["re","r1","e"],["re","r2","e"],["re","r3","e"],["va","v1","e"],["va","v2","e"],["va","v3","e"]]};
})();

// ---- Partes, objetivos y orden lógico dentro de cada unidad ----
(function(){
 const ins=(r,h,t)=>{const i=r.findIndex(b=>b[0]==="h"&&b[1]===h);if(i<0)throw new Error(h);r.splice(i,0,["parte",t])};
 const u1=CONTENIDO[1],u2=CONTENIDO[2];
 u1.objetivos=["Reconocer los tipos de imagen, fija y en movimiento, y para qué se usan.","Componer una imagen aplicando las reglas básicas de composición.","Identificar figuras retóricas en imágenes y anuncios.","Valorar las imágenes con sentido crítico y conocer profesiones audiovisuales.","Usar con corrección el vocabulario de la unidad."];
 ins(u1.rico,"La imagen: fija y en movimiento","1. La imagen: tipos y usos");
 ins(u1.rico,"Componer: el lenguaje de la imagen","2. La composición");
 ins(u1.rico,"La retórica de la imagen: recursos expresivos","3. La retórica de la imagen");
 ins(u1.rico,"Valores estéticos, ética y sentido crítico","4. Valores, ética y profesión");
 u2.objetivos=["Distinguir secuencia, escena, toma y plano, y reconocer escalas de plano, angulaciones y movimientos de cámara.","Mantener la continuidad entre planos con el raccord y la regla de los 180°.","Reconocer los tipos de transición y de elipsis.","Explicar las principales teorías del montaje a lo largo de la historia.","Analizar una escena aplicando todo lo anterior."];
 const q=u2.rico.findIndex(b=>b[0]==="buscar"&&b[1]==="Vídeos de ejemplo"&&b[2]==="tamaños de plano con ejemplos de cine");
 if(q>=0)u2.rico.splice(q,1);
 u2.rico.unshift(["parte","1. Los elementos del lenguaje audiovisual"]);
 ins(u2.rico,"La continuidad y el raccord","2. La continuidad");
 ins(u2.rico,"Signos de puntuación: las transiciones","3. Las transiciones: signos de puntuación");
 ins(u2.rico,"El montaje y sus teorías a lo largo de la historia","4. Teoría e historia del montaje");
 ins(u2.rico,"Cómo analizar una escena","5. Cómo analizar una escena");
})();

// ---- Esquemas de angulación propios, géneros audiovisuales y ajustes finales ----
(function(){
 const u1=CONTENIDO[1],u2=CONTENIDO[2];
 // 1) Esquemas de angulación en lugar de fotos que no existen en la carpeta
 const fi=u2.rico.map((b,i)=>b[0]==="fotos"&&/^img\/(picado|contrapicado|cenital|nadir)/.test(b[1][0][0])?i:-1).filter(i=>i>=0);
 for(let k=fi.length-1;k>=0;k--){u2.rico.splice(fi[k],1)}
 if(fi.length){u2.rico.splice(fi[0],0,
  ["p","Este esquema reúne las dos formas de colocar la cámara respecto al sujeto: <b>alrededor</b> de él (angulación horizontal) y <b>por encima o por debajo</b> de sus ojos (angulación vertical)."],
  ["angdiag"],
  ["clave","La <b>angulación</b> es la posición de la cámara respecto al sujeto. Es distinta de la <b>escala de plano</b> (cuánto se ve) y del <b>movimiento de cámara</b> (cómo se desplaza)."],
  ["h","El cono de visión: cuánto cabe en el encuadre"],
  ["p","El objetivo determina el <b>ángulo de visión</b>, es decir, cuánta escena entra en la imagen. Un gran angular abre el cono y muestra mucho espacio; un teleobjetivo lo cierra y aísla al sujeto. El objetivo normal se parece a lo que abarca nuestra mirada atenta."],
  ["cono"]);}
 // 2) Géneros audiovisuales (parte propia en la unidad 1)
 const gi=u1.rico.findIndex(b=>b[0]==="parte"&&/^4\./.test(b[1]));
 if(gi<0)throw new Error("parte 4");
 u1.rico[gi][1]="5. Valores, ética y profesión";
 u1.rico.splice(gi,0,
  ["parte","4. Géneros audiovisuales: ficción y no ficción"],
  ["p","Cuando eliges qué ver, casi siempre lo haces por el género: sabes qué esperar antes de empezar. Conocer los géneros ayuda a entender <b>qué quiere conseguir</b> una obra y <b>qué recursos expresivos</b> usa para lograrlo."],
  ["def","Género audiovisual","Categoría que agrupa obras con rasgos comunes de temática, tono, personajes, ambientes y recursos expresivos. Crea expectativas en el público. Un <b>subgénero</b> es una variante más concreta (por ejemplo, el spaghetti western dentro del western)."],
  ["clave","<b>Género</b>, <b>formato</b> y <b>técnica</b> no son lo mismo. El género es el tipo de historia (terror, comedia…); el formato es cómo se emite (película, serie, spot, videoclip); y la animación es una técnica que puede servir para cualquier género."],
  ["h","Ficción y no ficción"],
  ["tabla",["","Ficción","No ficción"],[["Qué cuenta","Una historia inventada o inspirada en hechos, que el público acepta como tal («pacto de ficción»)","Hechos, personas y situaciones reales"],["Quién aparece","Personajes interpretados por actores","Personas reales, que se interpretan a sí mismas"],["Objetivo principal","Entretener, emocionar, hacer pensar","Informar, documentar, divulgar, persuadir"],["Cómo se planifica","Guion literario y técnico cerrado","Escaleta, investigación, entrevistas; la estructura es más flexible"],["Ejemplos","Película, serie, cortometraje de ficción","Documental, noticia, reportaje, entrevista, programa de divulgación"]]],
  ["nota","La frontera no siempre es nítida. El <b>falso documental</b> (mockumentary) usa la forma del documental para contar una ficción; la <b>docuficción</b> mezcla hechos reales con escenas dramatizadas; y la <b>telerrealidad</b> (reality) parte de personas reales pero con situaciones preparadas."],
  ["h","Los géneros cinematográficos"],
  ["p","Esta tabla resume los géneros más habituales. Los recursos que se indican son <b>frecuentes</b>, no obligatorios: cada obra puede romper las reglas."],
  ["tabla",["Género","Qué lo define","Recursos expresivos habituales","Ejemplos"],[
   ["Documental (no ficción)","Muestra la realidad con intención de documentar, informar o defender una idea","Entrevistas, imágenes de archivo, voz en off, cámara en la realidad","Nanook el esquimal (1922), Bowling for Columbine (2002)"],
   ["Biográfico (biopic)","Cuenta la vida, o una parte de la vida, de una persona real","Reconstrucción de época, saltos temporales, actores que interpretan a personas reales","Gandhi (1982), Bohemian Rhapsody (2018)"],
   ["Histórico","Se ambienta en una época pasada y reconstruye hechos o personajes históricos","Vestuario, decorados y fotografía de época, grandes planos generales","Ben-Hur (1959), Lawrence de Arabia (1962)"],
   ["Musical","Canciones y bailes forman parte de la narración","Coreografías, movimientos de cámara fluidos, montaje al ritmo de la música","Cantando bajo la lluvia (1952), La La Land (2016)"],
   ["Comedia","Busca provocar la risa con situaciones, malentendidos o personajes cómicos","Ritmo ágil, planos que dejan ver el gag completo, música ligera","Tiempos modernos (1936), Ocho apellidos vascos (2014)"],
   ["Infantil y familiar","Dirigido a público infantil, con mensajes educativos y final positivo","Colores vivos, personajes expresivos, lenguaje sencillo; suele usar animación","Toy Story (1995), Mi vecino Totoro (1988)"],
   ["Western","Ambientado en el oeste de Estados Unidos en el siglo XIX: frontera, pistoleros, sheriffs","Grandes planos generales de paisaje, primeros planos de miradas en los duelos","La diligencia (1939), El bueno, el feo y el malo (1966)"],
   ["Aventuras","Viajes, exploración y peligros; un protagonista que supera obstáculos","Escenarios exóticos, travellings, música épica","En busca del arca perdida (1981)"],
   ["Acción","Persecuciones, peleas y peligro continuo","Montaje rápido, cámara en movimiento, planos cortos","Jungla de cristal (1988), Mad Max: Furia en la carretera (2015)"],
   ["Bélico","Ambientado en una guerra; muestra su desarrollo y su coste humano","Cámara al hombro, colores apagados, sonido envolvente","Senderos de gloria (1957), Salvar al soldado Ryan (1998), 1917 (2019)"],
   ["Ciencia ficción","Imagina futuros, otros mundos o avances científicos y se pregunta por sus consecuencias","Efectos visuales, diseño de producción, música electrónica u orquestal","Metrópolis (1927), 2001: una odisea del espacio (1968), Blade Runner (1982)"],
   ["Drama","Conflictos humanos, emocionales y sociales, con tono serio y realista","Primeros planos, interpretación contenida, ritmo pausado","Ladrón de bicicletas (1948), Los santos inocentes (1984)"],
   ["Suspense (thriller)","Mantiene la tensión y la incertidumbre dosificando la información","Fuera de campo, primeros planos de miradas, música que crece, montaje alterno","Vértigo (1958), Seven (1995)"],
   ["Terror","Busca provocar miedo, angustia o inquietud","Claroscuro, sonido y música, fuera de campo, sustos con montaje brusco","Nosferatu (1922), El resplandor (1980), [REC] (2007)"],
   ["Fantasía","Mundos y seres imaginarios, magia y mitos","Efectos visuales, diseño de vestuario y escenarios","El señor de los anillos: la comunidad del anillo (2001)"],
   ["Romántico","La relación amorosa es el centro del conflicto; a veces se mezcla con la comedia","Primeros planos, música emotiva, luz cálida","Casablanca (1942)"],
   ["Policíaco y cine negro","Investigación de un crimen, ambientes urbanos y moralmente ambiguos","Contraluces, sombras marcadas, voz en off del protagonista","El halcón maltés (1941)"],
   ["Erótico y pornográfico","El erótico sugiere la sensualidad y la sexualidad; el pornográfico muestra de forma explícita el acto sexual para excitar a quien lo ve","Su difusión es solo para personas adultas y está regulada por la clasificación por edades","No se trabajan ejemplos en el aula"]]],
  ["clave","El <b>género erótico y el pornográfico</b> son para el público adulto. En la materia se estudian como parte de los géneros, desde una mirada crítica: ¿qué imagen dan de las personas?, ¿hay consentimiento y respeto?, ¿refuerzan estereotipos de género? Es un buen momento para aplicar los valores éticos del apartado siguiente."],
  ["h","Los géneros de no ficción en televisión y vídeo"],
  ["tabla",["Género","Qué es"],[["Noticia","Informa de un hecho de actualidad de forma breve y objetiva"],["Reportaje","Investiga un tema con más profundidad y varias fuentes, con voz en off, entrevistas e imágenes"],["Entrevista","Conversación para obtener información u opinión de una persona"],["Documental","Obra de duración variable que trata un tema con rigor y un punto de vista de autor"],["Divulgación","Explica ciencia, historia o cultura de forma comprensible"],["Publicidad (spot)","Busca persuadir para vender un producto o una idea. Puede usar recursos de ficción"],["Videoclip","Pieza que acompaña una canción. Mezcla narración, interpretación e imagen artística"]]],
  ["h","Clasificación por edades"],
  ["p","Las obras se clasifican según a qué edad es adecuado verlas. En el cine en España las categorías son: todos los públicos, mayores de 7, de 12, de 16 y de 18 años. La clasificación tiene en cuenta aspectos como la violencia, el sexo, el lenguaje o los temas que se tratan."],
  ["buscar","Para ver en clase","tráiler de películas de distintos géneros","Busca tráilers de tres géneros distintos y fíjate en qué cambia: ritmo del montaje, música, colores y tipos de plano."],
  ["ej","<b>El tráiler cambiado.</b> Si montas las escenas de una película alegre con música tensa y planos más oscuros, puede parecer un thriller; si cambias el montaje de una película de terror por música ligera, puede parecer una comedia. Los recursos expresivos construyen el género."]
 );
 u1.objetivos.splice(3,0,"Distinguir la ficción de la no ficción y reconocer los principales géneros audiovisuales y sus recursos expresivos.");
 u1.actividades.push("Elige una película que conozcas y clasifícala: ¿es ficción o no ficción?, ¿de qué género o géneros?, ¿qué recursos de imagen y sonido lo demuestran?","Prepara el «tráiler cambiado»: elige un tráiler y explica cómo cambiaría su género con otra música y otro montaje.","Busca un falso documental o una docuficción y explica qué recursos del documental imita.");
 // glosario
 u1.glosario.push(["Género audiovisual","Categoría que agrupa obras con rasgos comunes de temática, tono, personajes y recursos expresivos."],["Subgénero","Variante concreta dentro de un género."],["Ficción","Obra que cuenta una historia inventada o inspirada en hechos, con personajes interpretados."],["No ficción","Obra basada en hechos y personas reales."],["Documental","Obra de no ficción que trata un tema real con rigor y un punto de vista de autor."],["Falso documental","Ficción que imita la forma del documental. También se llama mockumentary."],["Docuficción","Mezcla de hechos reales y escenas dramatizadas."],["Biopic","Película que cuenta la vida de una persona real."],["Hibridación de géneros","Mezcla de rasgos de varios géneros en una misma obra."],["Convención de género","Rasgo habitual y reconocible de un género."],["Clasificación por edades","Indicación de la edad a partir de la cual se recomienda ver una obra."],["Suspense","Género o recurso que mantiene la tensión y la incertidumbre."],["Western","Género ambientado en el oeste de Estados Unidos en el siglo XIX."],["Ciencia ficción","Género que imagina futuros, mundos o avances científicos."]);
 // quiz
 u1.quiz.push(
  ["¿Qué distingue a un documental de una película de ficción?",["Que dura menos","Que se basa en hechos y personas reales","Que no tiene sonido","Que no usa cámara"],1,"La no ficción se apoya en hechos y personas reales; la ficción cuenta historias inventadas o inspiradas en hechos."],
  ["Una obra que imita la forma del documental para contar una historia inventada es...",["Un noticiario","Un falso documental","Un reportaje","Un videoclip"],1,"El falso documental (mockumentary) usa la forma del documental para contar una ficción."],
  ["¿Qué es un biopic?",["Una película que cuenta la vida de una persona real","Una película de animación","Un anuncio","Un documental científico"],0,"El biopic o género biográfico narra la vida de una persona real."],
  ["¿Cuál de estas afirmaciones es correcta?",["La animación es un género","La animación es una técnica que puede servir para cualquier género","El género y el formato son lo mismo","El spot es un género de ficción obligatoriamente"],1,"El género es el tipo de historia; la animación es una técnica y puede ser comedia, aventuras, drama…"]);
 // breakout y clase
 u1.clase.breakout[1].push(["Género de no ficción que trata un tema real con rigor y punto de vista de autor.",["documental"]]);
 u1.clase.liveq="géneros cinematográficos composición fotográfica";
 u2.clase.liveq="plano encuadre lenguaje audiovisual";
 // mapa: nueva rama de géneros
 const m=u1.mapa;
 m.n.forEach(z=>{if(z[2]===670)z[2]=860;});
 m.n.find(z=>z[0]==="la")[2]=480;
 m.n.push(["ge","Géneros|audiovisuales",670,100,"#8e44ad"],["g1","Ficción",670,170,"#a569c0"],["g2","No ficción|y documental",670,222,"#a569c0"],["g3","Géneros de cine|western, terror…",670,274,"#a569c0"],["g4","Híbridos|falso documental",670,326,"#a569c0"],["g5","Clasificación|por edades",670,378,"#a569c0"]);
 m.l.push(["la","ge"],["ge","g1","e"],["ge","g2","e"],["ge","g3","e"],["ge","g4","e"],["ge","g5","e"]);
})();

// ---- Cotejo con los apuntes del profesorado: tema 2 ----
(function(){
 const r=CONTENIDO[2].rico;
 const at=(f,add)=>{const i=r.findIndex(f);if(i<0)throw new Error("no encontrado");r.splice(i+1,0,...add)};
 at(b=>b[0]==="def"&&b[1]==="Dogma 95",[
  ["def","Montaje postmoderno","Nace a principios de los años 80 como mezcla de corrientes revisionistas, desde Godard hasta el Dogma, pasando por el underground americano y nuevos discursos como el videojuego, el cómic, el spot, el videoclip o la televisión."],
  ["ul",["Mezcla o integración de géneros.","Integración de universos cinematográficos.","Simbiosis entre descripción y narración.","Alta referencia de sus imágenes e intertextualidad: unas obras citan a otras.","Parodia y metaparodia.","Narración fracturada en el espacio y en el tiempo."]]]);
 at(b=>b[0]==="def"&&b[1]==="Movimiento fílmico",[
  ["ul",["Movimiento interno: ocurre dentro del encuadre. Puede ser de personajes y objetos con la cámara inmóvil, o de la propia cámara.","Rotación de la cámara sobre un eje: panorámica horizontal, vertical o pendular.","Traslación de la cámara sobre un carro con ruedas: vertical, lateral, circular, divergente o de profundidad.","Movimiento externo: nace de la yuxtaposición de planos, es decir, del montaje."]],
  ["p","Según el relato, el montaje puede ser <b>narrativo</b>, que asegura la continuidad de la acción yuxtaponiendo planos para contar una historia fiel a la realidad, o <b>expresivo</b>, que muestra los hechos tal y como los ve el realizador y busca el impacto en el espectador."]]);
})();

(function(){
 const u2=CONTENIDO[2];
 u2.glosario.push(["Angulación aberrante","Encuadre inclinado en el que se rompe la horizontal del horizonte; transmite inestabilidad. Equivale al plano holandés."],["Montaje postmoderno","Montaje de los años 80 en adelante: mezcla de géneros, intertextualidad, parodia y narración fracturada."],["Montaje narrativo","Asegura la continuidad de la acción yuxtaponiendo planos para contar una historia."],["Montaje expresivo","Muestra los hechos tal como los ve el realizador y busca el impacto en el espectador."],["Movimiento interno","El que ocurre dentro del encuadre, por personajes, objetos o cámara."],["Movimiento externo","El que nace del montaje, al yuxtaponer planos."]);
 u2.rico.push(["h","Bibliografía de los apuntes"],["ul",["Marcel Martin: El lenguaje del cine.","Martínez Abadía y Fernández Díez: Manual básico de narrativa y lenguaje audiovisual.","Roy Thompson: Manual de montaje cinematográfico.","Ricardo González Iglesias y Enrique Martínez-Salanova Sánchez: materiales didácticos."]]);
})();

// ---- Actividades A1.1, A1.2, A2.3; simulación plano/encuadre; limpieza de duplicados ----
(function(){
 const u1=CONTENIDO[1],u2=CONTENIDO[2];
 const idx=(r,f)=>{const i=r.findIndex(f);if(i<0)throw new Error("no encontrado");return i};
 // limpieza: el montaje posmoderno ya existía
 let i=idx(u2.rico,b=>b[0]==="def"&&b[1]==="Montaje postmoderno");u2.rico.splice(i,2);
 u2.glosario=u2.glosario.filter(x=>x[0]!=="Montaje postmoderno");
 const vistos=new Set();u2.glosario=u2.glosario.filter(x=>{const k=x[0].toLowerCase();if(k==="plano (de encuadre)"&&u2.glosario.some(y=>y[0]==="Plano (encuadre o escala)"))return false;if(vistos.has(k))return false;vistos.add(k);return true});

 const L=(a,b,c,d)=>[a,b,c,d];
 // ---------- Unidad 2: plano de encuadre frente a plano de edición ----------
 i=idx(u2.rico,b=>b[0]==="esquema");
 u2.rico.splice(i+1,0,
  ["h","Plano de encuadre y plano de edición: míralos en movimiento"],
  ["p","Sube el deslizador para acercar la cámara. El <b>marco amarillo</b> es el encuadre y la pantalla de la derecha muestra lo que ve el espectador. Después pulsa «Cortar aquí» en varios puntos: cada trozo entre dos cortes es un <b>plano de edición</b>."],
  ["encuadre"],
  ["tabla",["","Toma","Plano de edición","Plano de encuadre"],[["Pertenece a","El rodaje","El montaje","La imagen"],["Qué es","La grabación entre pulsar REC y parar","El fragmento que ve el espectador entre dos cortes","Cuánto se ve del sujeto y del espacio"],["Se mide en","Tiempo grabado","Duración en pantalla","Escala: general, medio, primer plano…"],["Ejemplo","Toma 3 de la escena 12","El plano 4 de la secuencia","«Un primer plano»"]]],
  ["clave","Se confunden por dos motivos. <b>1)</b> Un mismo plano de edición puede cambiar de plano de encuadre si la cámara se mueve, como en el travelling del simulador. <b>2)</b> Dos planos de edición distintos pueden tener el mismo plano de encuadre, por ejemplo un plano y un contraplano, ambos en primer plano."]);
 u2.quiz.push(
  ["En una escena con un travelling in sin ningún corte, ¿cuántos planos de edición hay?",["Uno","Tantos como encuadres distintos","Dos","Ninguno"],0,"Sin cortes hay un único plano de edición, aunque el plano de encuadre cambie dentro de él."],
  ["¿Pueden dos planos de edición distintos tener el mismo plano de encuadre?",["No, nunca","Sí, por ejemplo un plano y un contraplano, ambos en primer plano","Solo en documentales","Solo si hay zoom"],1,"El plano de edición se define por los cortes; el de encuadre, por cuánto se ve."]);

 // ---------- Unidad 2: A2.3 ----------
 i=idx(u2.rico,b=>b[0]==="h"&&b[1]==="Bibliografía de los apuntes");
 u2.rico.splice(i,0,["act","Actividad A2.3. Análisis fílmico",{
  obj:["Familiarizarte con el lenguaje audiovisual.","Identificar los recursos expresivos de una secuencia de una película."],
  pasos:["Elige una secuencia de una película que te parezca destacable a nivel audiovisual (unos 2 minutos). Comprueba que está en YouTube, porque la profesora tiene que poder verla. Si no está, elige otra.","Analízala. Como mínimo, hay que poner en evidencia: el tipo de planos de encuadre, la posición de la cámara (angulación horizontal y vertical), el movimiento de cámara y la composición de los planos.","No hace falta analizar todos los planos uno por uno: alude a los aspectos más destacables (unos 10 aproximadamente; pueden ser más).","Redacta una memoria ilustrada por escrito con los fotogramas a los que aludes en cada momento.","Empieza la memoria con el título de la película y el enlace de YouTube donde se pueda ver. Si el enlace tiene más metraje que la secuencia, indica el minutado exacto."],
  entrega:"Sube a AULES un archivo PDF (y el enlace de Canva u otra plataforma, si es el caso) nombrado «Apellidos, Nombre A2.3».",
  rub:[
   ["Elección y datos de la secuencia","Secuencia destacable de unos 2 minutos, con título, enlace y minutado correctos","Secuencia adecuada con algún dato incompleto","Secuencia poco significativa o datos que faltan","No se puede localizar o no se indican los datos"],
   ["Planos de encuadre","Identifica y nombra con precisión las escalas de plano y explica su función","Identifica casi todas las escalas con alguna imprecisión","Nombra algunos planos sin explicar su función","Errores graves o no los trata"],
   ["Angulación (horizontal y vertical)","Distingue ambos ejes y explica el efecto expresivo de cada angulación","Distingue ambos ejes con explicaciones breves","Solo trata uno de los ejes o no explica el efecto","Confunde o no trata la angulación"],
   ["Movimientos de cámara","Reconoce los movimientos y su finalidad con el vocabulario correcto","Los reconoce con alguna confusión (por ejemplo, travelling y zoom)","Solo los nombra","No los trata o son incorrectos"],
   ["Composición","Analiza la composición con reglas de la unidad 1 (tercios, líneas, espacio activo…)","Analiza la composición con pocas reglas","Comentarios generales sin vocabulario","No la analiza"],
   ["Memoria ilustrada","Unos 10 aspectos bien elegidos, cada uno con su fotograma","Entre 6 y 9 aspectos con fotogramas","Pocos aspectos o fotogramas que no se corresponden","Sin fotogramas o muy incompleta"],
   ["Vocabulario y presentación","Vocabulario preciso, redacción clara y formato correcto de entrega","Pequeñas imprecisiones o faltas","Vocabulario pobre o faltas frecuentes","Redacción confusa o entrega fuera de formato"]],
  amp:["Calcula la duración media de plano (duración total dividida entre el número de planos) y explica si el ritmo es rápido o lento.","Compara dos secuencias de géneros distintos con la misma ficha de análisis.","Dibuja el storyboard de la secuencia en seis viñetas, con encuadre, angulación y movimiento.","Rehaz una viñeta con otro encuadre y otra angulación y explica cómo cambia el mensaje.","Busca un salto de eje o un fallo de raccord en la secuencia y explica cómo se corregiría."]}]);
 u2.actividades.push("Realiza la actividad A2.3 (análisis fílmico) de esta unidad y evalúala con su rúbrica.");
 u2.mapa.ext=["https://notebook.google.com/notebook/662d5a17-7372-4b34-b467-e091a291efaf/artifact/04e56d5d-cf6b-49f9-80f9-8a6dcd557bbf?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_","Ver también el mapa conceptual del lenguaje audiovisual (NotebookLM)"];
 u2.glosario.push(["Plano de edición vs plano de encuadre","El plano de edición es el fragmento entre dos cortes (montaje); el plano de encuadre es la escala, cuánto se ve en la imagen."]);

 // ---------- Unidad 1: encuadre, formato y A1.2 ----------
 i=idx(u1.rico,b=>b[0]==="parte"&&/^3\./.test(b[1]));
 u1.rico.splice(i,0,
  ["h","El encuadre, el motivo y el formato"],
  ["def","Encuadre (fotográfico)","Selección del fragmento de realidad que entra en los límites de la imagen. Decide qué se muestra, qué queda fuera y adónde mira primero quien observa."],
  ["p","Encuadrar es decidir. Con el mismo paisaje puedes contar cosas distintas según dónde pongas los bordes: si dejas una casa fuera del cuadro, para quien mira esa casa no existe."],
  ["def","Motivo y fondo","El <b>motivo</b> es el sujeto principal de la imagen, lo que quieres que se vea. El <b>fondo</b> es el entorno que lo rodea. Un buen fondo apoya al motivo; un fondo cargado o con colores muy llamativos le quita protagonismo."],
  ["ul",["Línea de horizonte: colócala sobre una de las líneas de tercios, no en el centro sin intención. Evita el horizonte torcido y los elementos que parecen «nacer» de la cabeza de una persona, como un poste detrás.","Diagonal natural de lectura: en nuestra cultura leemos de izquierda a derecha y de arriba abajo, así que la mirada tiende a entrar por la esquina superior izquierda y recorrer la imagen hacia la esquina inferior derecha. Colocar los elementos siguiendo esa diagonal resulta natural. Es una tendencia, no una norma estricta.","Líneas dominantes: las líneas del entorno (caminos, vallas, edificios) dirigen el recorrido de la mirada hacia el centro de interés."]],
  ["tabla",["Formato","Qué es","Qué transmite o para qué sirve"],[["Horizontal","Más ancho que alto","Calma, estabilidad y amplitud. Ideal para paisajes y escenas con varios elementos"],["Vertical","Más alto que ancho","Altura, fuerza y elevación. Ideal para retratos, edificios y pantallas de móvil"],["Cuadrado","Igual de ancho que de alto","Equilibrio y orden. Sitúa el interés en el centro y es habitual en redes sociales"]]],
  ["act","Actividad A1.2. Encuadre y composición",{
   obj:["Definir y aplicar los conceptos fundamentales de encuadre y composición visual.","Elevar la calidad de tus producciones artísticas ilustrando cada concepto con imágenes."],
   pasos:["Visualiza el vídeo «Encuadre y composición».","Define con tus propias palabras qué es un encuadre y explica por qué es importante para transmitir un mensaje o centrar la atención del espectador.","Analiza cada directriz y acompáñala con una imagen ilustrativa, propia o de referencia: <b>A)</b> motivo y fondo; <b>B)</b> línea de horizonte, con cómo colocarla y los errores comunes; <b>C)</b> tipos de formato (horizontal, vertical y cuadrado) y qué transmite cada uno; <b>D)</b> diagonal natural de lectura; <b>E)</b> regla de los tercios, con la retícula 3×3 y los puntos fuertes; <b>F)</b> líneas dominantes."],
   entrega:"Manda el trabajo a la profesora por la clase de Canva y exporta también un PDF o JPG para subirlo a la tarea correspondiente en AULES.",
   rub:[
    ["Definición de encuadre","Con palabras propias, precisa, y relaciona el encuadre con el mensaje y la atención","Correcta, pero explica poco su importancia","Incompleta o muy copiada","Ausente o incorrecta"],
    ["Motivo, fondo y horizonte (A y B)","Distingue motivo y fondo y explica la colocación y los errores del horizonte, con ejemplo claro","Correcto, con algún detalle sin explicar","Explica solo uno de los dos apartados","Confunde los conceptos o no los trata"],
    ["Formatos (C)","Describe los tres formatos y qué transmite cada uno, con su imagen","Los tres formatos, pero falta una imagen o una explicación","Solo dos formatos o sin explicar qué transmiten","No lo trata"],
    ["Diagonal, tercios y líneas (D, E y F)","Explica los tres con precisión y señala sobre la imagen la retícula, los puntos fuertes y las líneas","Explica los tres con alguna imprecisión","Explica solo uno o dos","No los trata o son incorrectos"],
    ["Imágenes ilustrativas","Cada apartado lleva una imagen clara y pertinente, con la autoría indicada","Casi todos con imagen pertinente","Faltan varias imágenes o no ejemplifican","Sin imágenes"],
    ["Presentación y entrega","Diseño claro y cuidado, sin faltas, entregado en Canva y en AULES con el formato pedido","Buen diseño con pequeños errores o entrega incompleta","Diseño desordenado o faltas frecuentes","No cumple la entrega"]],
   amp:["Fotografía la misma escena en formato horizontal, vertical y cuadrado, y explica cuál cuenta mejor la historia.","Haz un marco de cartulina: recorta un rectángulo y encuadra con él tres escenas del centro. Dibuja qué dejas fuera.","Corrige una fotografía con el horizonte torcido o mal colocado y explica el cambio.","Escribe un pie de foto de dos frases que explique por qué has encuadrado así."]}]);
 u1.glosario.push(["Encuadre (fotográfico)","Selección del fragmento de realidad que entra en los límites de la imagen."],["Motivo","Sujeto principal de la imagen."],["Fondo","Entorno que rodea al motivo."],["Formato","Proporción de la imagen: horizontal, vertical o cuadrado."],["Diagonal natural de lectura","Recorrido que tiende a seguir la mirada: de la esquina superior izquierda a la inferior derecha."],["Línea dominante","Línea del entorno que dirige la mirada hacia el centro de interés."]);
 u1.quiz.push(
  ["¿Qué es encuadrar?",["Elegir qué parte de la realidad entra en la imagen y qué queda fuera","Cambiar el color de la foto","Grabar sin cortes","Escribir el guion"],0,"El encuadre es la selección del fragmento de realidad que entra en los límites de la imagen."],
  ["¿Qué formato transmite sensación de altura y fuerza?",["Horizontal","Vertical","Cuadrado","Ninguno"],1,"El formato vertical enfatiza la altura y es el habitual en retratos y móviles."]);

 // ---------- Unidad 1: A1.1 ----------
 i=idx(u1.rico,b=>b[0]==="parte"&&/^5\./.test(b[1]));
 u1.rico.splice(i,0,["act","Actividad A1.1. Diseña la portada perfecta de un género audiovisual",{
  obj:["Analizar géneros audiovisuales actuales identificando sus elementos visuales clave.","Identificar y seleccionar un buen ejemplo de género mediante un análisis riguroso.","Crear un documento original que justifique por qué corresponde a ese género."],
  pasos:["Recuerda que en el cine y la televisión el diseño de las portadas puede influir en el éxito o el fracaso de un programa antes de que nadie vea un minuto. Cada género tiene elementos visuales reconocibles: colores, símbolos y composiciones. Por ejemplo, el suspense suele usar tonos oscuros, formas inquietantes y tipografías impactantes, y la comedia, colores vivos y diseños ligeros.","Elige un género audiovisual y analiza sus elementos visuales clave.","Selecciona un buen ejemplo de ese género (película, serie o vídeo) y analízalo con rigor.","Crea un documento original con tu portada y justifica por qué corresponde a ese género. Debe aparecer al menos el enlace y el nombre del audiovisual."],
  entrega:"Entrega el documento siguiendo las indicaciones de tu profesora.",
  rub:[
   ["Elección del género y del ejemplo","Ejemplo muy representativo y bien argumentado","Ejemplo adecuado con argumentación breve","Ejemplo poco representativo","Sin ejemplo claro"],
   ["Elementos visuales del género","Analiza color, símbolos, tipografía y composición con vocabulario preciso","Analiza tres de los cuatro elementos","Analiza uno o dos o de forma muy general","No los identifica"],
   ["Justificación","Explica con argumentos por qué la portada corresponde al género","Justificación correcta pero poco desarrollada","Justificación vaga","Sin justificación"],
   ["Originalidad y diseño","Portada original, con composición cuidada y coherente con el género","Portada correcta con algún detalle mejorable","Portada poco original o desordenada","No es original o no se entiende"],
   ["Datos y fuentes","Incluye el nombre del audiovisual, el enlace y la autoría de las imágenes","Incluye el nombre y el enlace","Falta alguno de los dos","No incluye ninguno"],
   ["Corrección y presentación","Sin faltas y con formato cuidado","Pocas faltas","Faltas frecuentes o presentación descuidada","Texto ilegible o confuso"]],
  amp:["Crea una segunda portada del mismo título con otro género (por ejemplo, una comedia presentada como terror) y explica qué recursos has cambiado.","Diseña el cartel de un género híbrido que mezcle rasgos de dos géneros.","Presenta tu portada sin decir el género: ¿lo adivina la clase? ¿Qué pistas visuales ha usado?","Dibuja el storyboard de un tráiler de 30 segundos para tu portada."]}]);
 u1.actividades.push("Realiza la actividad A1.1 (portada de un género) y la A1.2 (encuadre y composición) de esta unidad y evalúalas con su rúbrica.");
})();

// ================= UNIDAD 3. Guiones audiovisuales =================
(function(){
 const u=CONTENIDO[3];
 u.objetivos=["Recorrer las fases que van de una idea a un guion: idea, documentación, argumento, sinopsis y escaleta.","Estructurar una historia en tres actos con personajes, conflicto, tiempo y espacio.","Distinguir y redactar un guion literario, un guion técnico, un storyboard y un guion de audiodescripción.","Planificar imagen, sonido y música con intención expresiva.","Reconocer el equipo humano, técnico y artístico, de una producción."];
 u.rico=[
  ["parte","1. De la idea al guion"],
  ["p","Un <b>guion</b> es el plano de construcción de una obra audiovisual: antes de grabar una sola imagen, el guion cuenta qué se va a ver, qué se va a oír y en qué orden. Sin guion, el rodaje se llena de dudas y el montaje, de huecos."],
  ["def","Guion audiovisual","Texto en el que se desarrolla, de forma ordenada y detallada, lo que se va a ver y oír en una obra audiovisual: la historia, los personajes, los espacios, las acciones, los diálogos y, según el tipo de guion, la planificación técnica de imagen y sonido."],
  ["h","Las fases para crear un guion"],
  ["ol",["<b>Idea.</b> El punto de partida: una imagen, una situación, una pregunta, una noticia, un recuerdo.","<b>Documentación.</b> Investigar el tema, los lugares, la época y los ambientes para que la historia sea creíble y esté bien fundamentada.","<b>Argumento (argumentación).</b> Desarrollar qué ocurre y por qué: el conflicto, los personajes y el orden de los acontecimientos.","<b>Sinopsis y escaleta.</b> Resumir la historia y ordenarla escena a escena.","<b>Guion literario.</b> Escribir cada escena con su espacio, acciones y diálogos.","<b>Guion técnico y storyboard.</b> Traducir el guion a planos, con su encuadre, angulación, movimiento y sonido, y dibujarlos.","<b>Revisión y conclusiones.</b> Comprobar que la historia funciona, que se puede rodar con los medios disponibles y corregir lo necesario."]],
  ["clave","La <b>idea temática</b> no es lo mismo que el <b>argumento</b>. El <b>tema</b> es de qué trata la historia en el fondo (la amistad, la pérdida, el miedo a crecer). El <b>argumento</b> es lo que ocurre: la serie de hechos que cuentan la historia. Una misma idea temática puede dar muchos argumentos distintos."],
  ["tabla",["Concepto","Qué es","Ejemplo inventado"],[["Idea","Chispa inicial","Un reloj que se para cada vez que alguien miente"],["Tema","De qué trata en el fondo","La honestidad"],["Premisa (logline)","Una frase con protagonista, objetivo y obstáculo","Una alumna descubre un reloj que se para cuando alguien miente y debe decidir si usarlo para averiguar quién ha filtrado un secreto"],["Sinopsis","La historia resumida, de principio a fin, en unas líneas","Un párrafo con planteamiento, nudo y desenlace"],["Escaleta","Lista de escenas en orden, cada una en una frase","1. INT. AULA – DÍA: la alumna encuentra el reloj…"]]],
  ["def","Documentación","Fase de investigación sobre el tema, los lugares, la época, los oficios o los ambientes de la historia. En un documental es la base de todo el trabajo; en ficción evita errores y da credibilidad."],
  ["buscar","Para ver en clase","cómo se escribe un guion de cine explicación para estudiantes","Busca una explicación breve de las fases de un guion y compárala con las de esta unidad."],

  ["parte","2. La estructura narrativa"],
  ["p","Contar bien una historia es ordenar la información para que el espectador sienta curiosidad, tensión y satisfacción. La forma más extendida es la <b>estructura en tres actos</b>, que viene de la teoría del drama de Aristóteles: principio, medio y final."],
  ["def","Estructura en tres actos","Modelo que divide la historia en tres partes: <b>planteamiento</b> (se presentan personajes, mundo y conflicto), <b>nudo</b> (el protagonista lucha por su objetivo y los obstáculos crecen) y <b>desenlace</b> (se alcanza el clímax y se resuelve el conflicto). Entre ellas hay <b>puntos de giro</b>: sucesos que cambian la dirección de la historia."],
  ["actos"],
  ["nota","Las proporciones (aproximadamente 25 %, 50 % y 25 %) y los puntos del esquema son una referencia útil en películas de ficción clásicas. Muchas obras las rompen a propósito: un cortometraje de dos minutos no necesita tres actos largos."],
  ["h","Personajes y conflicto"],
  ["ul",["Protagonista: el personaje que persigue el objetivo principal y sobre el que gira la historia.","Antagonista: la persona, fuerza o situación que se opone al objetivo del protagonista. No siempre es un villano; puede ser el tiempo, la naturaleza o un conflicto interior.","Personajes secundarios: acompañan, ayudan o complican la acción.","Objetivo: lo que el personaje quiere conseguir. Sin objetivo no hay historia.","Obstáculo y conflicto: lo que dificulta el objetivo. El conflicto es el motor de la historia.","Arco del personaje: el cambio que experimenta a lo largo de la historia."]],
  ["clave","Una buena fórmula para empezar: <b>un personaje quiere algo, pero algo se lo impide, y por eso actúa</b>. Si no hay deseo ni obstáculo, no hay historia, solo una situación."],
  ["h","Tiempo, espacio y punto de vista"],
  ["ul",["Tiempo de la historia y tiempo del relato: lo que dura la historia en el mundo ficticio (una vida) y lo que dura la obra en pantalla (90 minutos). La diferencia se resuelve con elipsis, que ya conoces de la unidad 2.","Orden: la historia puede contarse en orden cronológico o alterarlo con <b>flashback</b> (salto al pasado) y <b>flashforward</b> (salto al futuro).","Espacio: dónde ocurre la acción. Cada espacio se escribe con su lugar y su momento del día.","Punto de vista: desde quién contamos la historia. Puede haber voz en off de un narrador, un personaje que cuenta lo que vive o una cámara que parece observar sin intervenir."]],
  ["ej","En un cortometraje de tres minutos, el planteamiento puede durar unos segundos: un personaje, un objetivo y un obstáculo claros ya forman una historia completa."],

  ["parte","3. Tipos de guion"],
  ["p","No hay un único guion. Según la fase del proyecto y quién lo va a leer, se usan documentos distintos. Los tres principales son el guion literario, el guion técnico y el storyboard."],
  ["h","El guion literario"],
  ["def","Guion literario","Guion en el que la historia se escribe escena por escena, con el lugar y el momento, las acciones de los personajes y sus diálogos. Describe lo que se ve y se oye, pero no da instrucciones de cámara."],
  ["p","Cada escena empieza con un <b>encabezado</b> que indica si es interior o exterior (INT. o EXT.), el lugar y el momento del día. Después van la acción, el nombre del personaje y su diálogo."],
  ["guion",[["esc","INT. COCINA – NOCHE"],["acc","Una cocina a oscuras. Solo se oye el goteo de un grifo. MARTA (16), en pijama, abre la puerta del frigorífico y la luz le ilumina la cara."],["per","MARTA"],["par","(susurrando)"],["dia","¿Hay alguien ahí?"],["acc","Un ruido detrás de ella. Marta se gira despacio."],["esc","EXT. PATIO – NOCHE"],["acc","Un gato negro salta desde la ventana y desaparece entre las macetas."]]],
  ["ul",["Se escribe en <b>presente</b> y solo con lo que se puede ver u oír. «Marta está triste» no se ve; «Marta evita mirar el móvil y aprieta los labios» sí.","Los diálogos deben sonar naturales y aportar información o emoción; si se pueden quitar sin que cambie nada, sobran.","Una página de guion equivale, de forma aproximada, a un minuto de pantalla."]],
  ["h","El guion técnico"],
  ["def","Guion técnico","Guion que traduce el guion literario a planos. Para cada plano indica su número, la escala, la angulación, el movimiento de cámara, la descripción de la acción, el sonido (diálogos, música y efectos) y, a menudo, la duración. Es el documento que usan dirección, cámara y sonido durante el rodaje."],
  ["tabla",["Plano","Escala","Angulación","Movimiento","Acción","Sonido","Duración"],[["1","Plano general","Normal","Fijo","Cocina a oscuras, entra Marta","Goteo del grifo","4 s"],["2","Plano medio","Normal","Fijo","Marta abre el frigorífico","Zumbido del frigorífico","3 s"],["3","Primer plano","Picado ligero","Travelling in lento","Su rostro, atento","Respiración, silencio","3 s"],["4","Plano detalle","Normal","Fijo","El pomo de la puerta gira","Crujido","2 s"]]],
  ["clave","<b>Plano</b> en el guion técnico se refiere al <b>plano de edición</b> (cada fragmento entre cortes) y se describe con su <b>plano de encuadre</b> (la escala). Repasa la diferencia en la unidad 2."],
  ["h","El storyboard"],
  ["def","Storyboard","Serie de dibujos en secuencia, como un cómic, que muestran cómo se verá cada plano antes de rodarlo. Cada viñeta lleva debajo la información técnica esencial. Sirve para decidir el encuadre, la composición y el orden de los planos, y para que todo el equipo vea lo mismo."],
  ["story",[[0,"general","normal","fijo","goteo del grifo"],[45,"americano","normal","fijo","zumbido del frigorífico"],[88,"primer plano","normal","travelling in lento","silencio y respiración"]]],
  ["ul",["No hace falta dibujar bien: bastan figuras sencillas. Lo importante es el encuadre y la composición.","Si añades flechas al dibujo, indican los movimientos de cámara y de los personajes.","Un <b>animatic</b> es un storyboard montado en vídeo con sonido y tiempos, para comprobar el ritmo antes de rodar."]],
  ["h","El guion de audiodescripción"],
  ["def","Audiodescripción","Servicio de accesibilidad que añade a una obra audiovisual una narración con la información visual esencial, para que las personas ciegas o con baja visión puedan seguir la historia. Su guion se escribe para ser locutado en los huecos libres entre diálogos y sonidos importantes."],
  ["ul",["Describe lo relevante que no se oye: acciones, gestos, expresiones, vestuario, escenarios, cambios de lugar y de tiempo, y textos en pantalla.","Se escribe en tercera persona y en presente, de forma objetiva: describe lo que se ve sin interpretar ni opinar.","Respeta el sonido original: no pisa los diálogos ni la música importante.","Cada intervención se ajusta al tiempo libre que hay.","La norma UNE 153020 recoge los requisitos y pautas de la audiodescripción en España. Consulta siempre la versión vigente."]],
  ["guion",[["esc","AUDIODESCRIPCIÓN · 00:00:12"],["acc","Marta abre la nevera. La luz blanca le ilumina el rostro; mira hacia atrás con ojos muy abiertos."],["esc","AUDIODESCRIPCIÓN · 00:00:21"],["acc","Fuera, un gato negro salta de una ventana y se esconde entre las macetas."]]],
  ["tabla",["","Guion audiovisual","Guion de audiodescripción"],[["Para quién","Equipo de producción, que lo convierte en imágenes y sonidos","Locutor o locutora, que lo narra sobre la obra ya terminada"],["Qué cuenta","Toda la historia: acciones, diálogos, espacios","Solo lo visual importante que no se oye"],["Cuándo se escribe","Antes de rodar","Después de montar la obra"],["Dónde se coloca","Es la base de la obra","En los silencios entre diálogos y sonidos"],["Estilo","Presente y solo lo visible y audible, con diálogos","Presente, tercera persona, objetivo y breve"]]],
  ["nota","El mismo criterio de accesibilidad se aplica al <b>subtitulado para personas sordas</b>, que además de los diálogos incluye los sonidos relevantes y la identificación de quién habla (norma UNE 153010). Lo trabajarás en la unidad de sonido."],
  ["h","Otros guiones"],
  ["ul",["Guion de radio y de podcast: indica locución, música, efectos y silencios; en lugar de planos, se escribe por bloques de sonido. Lo verás en la unidad 7.","Guion de documental: parte de una escaleta flexible, con entrevistas, imágenes de archivo y voz en off, y se ajusta con el material grabado.","Guion de publicidad o de vídeo corporativo: muy breve, con el mensaje y la acción llamada a la acción como objetivo."]],

  ["parte","4. Imagen, sonido y música en el guion"],
  ["p","Un buen guion piensa a la vez en lo que se ve y en lo que se oye. El sonido no es un adorno: puede contar lo que la imagen no muestra, crear emociones y dar ritmo."],
  ["tabla",["Elemento sonoro","Qué es","Para qué sirve"],[["Diálogo","Lo que dicen los personajes","Aporta información, carácter y emoción"],["Voz en off","Voz de un narrador o de un personaje que no vemos hablar","Cuenta lo que no se ve, resume el tiempo o da una opinión"],["Efectos de sonido","Sonidos que acompañan las acciones: pasos, puertas, golpes","Dan realismo y sugieren cosas que no se ven"],["Sonido ambiente","El sonido del lugar: tráfico, viento, murmullo","Sitúa la escena y da sensación de espacio"],["Música","Piezas musicales de la obra","Crea atmósfera, emoción y ritmo"],["Silencio","Ausencia de sonido","Genera tensión o subraya un momento importante"]]],
  ["def","Sonido diegético y extradiegético","El sonido <b>diegético</b> pertenece al mundo de la historia y los personajes pueden oírlo (una radio encendida en la escena). El <b>extradiegético</b> no pertenece a ese mundo y solo lo oye el espectador (la música de fondo que sube la tensión)."],
  ["ej","Si una canción suena en la radio de un coche en la escena, es música diegética. Si la misma canción suena sin que haya radio, es extradiegética."],
  ["clave","Escribe las indicaciones de sonido en el guion técnico, plano por plano. Un fallo habitual es pensar solo en las imágenes y descubrir en el montaje que faltan diálogos, ambiente o música."],

  ["parte","5. El equipo humano: personal técnico y artístico"],
  ["p","Un guion se convierte en obra gracias a un equipo. Se suele distinguir entre el <b>personal técnico</b>, que maneja los equipos y los procesos, y el <b>personal artístico</b>, que interpreta o aporta la creación artística. El reparto exacto varía entre producciones; en una producción pequeña, una persona puede hacer varios trabajos."],
  ["tabla",["Departamento","Quién","Qué hace"],[["Dirección","Director o directora; ayudante de dirección","Decide cómo se cuenta la historia y dirige al equipo y a los intérpretes. El ayudante organiza el rodaje y los tiempos"],["Producción","Productor o productora; jefe o jefa de producción","Consigue el dinero, organiza el plan de trabajo, los permisos y los medios"],["Guion","Guionista","Escribe la historia y los diálogos"],["Fotografía y cámara","Director o directora de fotografía; operador o operadora de cámara","Decide la luz y el encuadre, y maneja la cámara"],["Sonido","Jefe o jefa de sonido; microfonista; diseñador o diseñadora de sonido","Graba y trata el sonido directo y diseña la banda sonora"],["Arte","Dirección de arte, vestuario, maquillaje","Crean el aspecto visual de decorados, ropa y personajes"],["Continuidad","Script (secretario o secretaria de rodaje)","Vigila que haya raccord entre planos y anota cada toma"],["Montaje","Montador o montadora","Ordena y une los planos para dar forma a la obra"],["Interpretación","Protagonistas, secundarios, figurantes","Dan vida a los personajes frente a la cámara"]]],
  ["h","Documentos de producción"],
  ["ul",["Desglose del guion: lista por escenas de personajes, localizaciones, vestuario, objetos (atrezo) y necesidades técnicas.","Plan de rodaje: orden en que se graban las escenas, que no siempre es el de la historia, para aprovechar localizaciones, luz y disponibilidad de personas.","Hoja de llamada: documento diario con hora, lugar, escenas y personas convocadas.","Presupuesto: coste previsto de personas, equipos, localizaciones y permisos."]],
  ["clave","Se graba en el <b>orden más cómodo</b>, no en el de la historia. Por eso el guion técnico, el plan de rodaje y la script son tan importantes: sin ellos no habría raccord."],

  ["parte","6. Cómo escribir tu guion paso a paso"],
  ["ol",["Escribe tu premisa en una frase: personaje, objetivo y obstáculo.","Decide el tema y el género (unidad 1) y el público al que va dirigido.","Piensa el planteamiento, el nudo y el desenlace en una frase cada uno.","Escribe la escaleta: una frase por escena, en orden.","Redacta el guion literario con encabezados, acciones y diálogos. Lee los diálogos en voz alta.","Convierte cada escena en planos: escala, angulación, movimiento, sonido y duración.","Dibuja el storyboard y comprueba el ritmo con un animatic o una lectura cronometrada.","Revisa: ¿se entiende sin explicarlo?, ¿se puede rodar con lo que tenemos?, ¿sobra algo?"]],
  ["nota","Los errores más frecuentes en un guion de clase son querer contar demasiado en poco tiempo, escribir lo que los personajes sienten en vez de lo que se ve, y diseñar escenas imposibles de rodar con los medios del centro. Lo sencillo y bien hecho gana."]
 ];
 u.actividades=["Escribe la premisa de una historia en una sola frase con protagonista, objetivo y obstáculo.","Haz la escaleta de una historia de dos minutos con tres actos y marca el detonante y los dos puntos de giro.","Escribe en formato de guion literario una escena de una página con encabezado, acciones y diálogos.","Convierte esa escena en un guion técnico de cinco planos con escala, angulación, movimiento y sonido.","Dibuja el storyboard de los planos anteriores.","Elige una escena de una película que conozcas y redacta su audiodescripción de 30 segundos sin interpretar.","Haz el desglose de tu guion: personajes, localizaciones, objetos y necesidades técnicas."];
 u.glosario=[["Guion audiovisual","Texto que desarrolla lo que se va a ver y oír en una obra audiovisual."],["Idea","Chispa inicial de una historia."],["Tema","De qué trata la historia en el fondo."],["Argumento","Serie de hechos que cuentan la historia."],["Premisa (logline)","Resumen en una frase con protagonista, objetivo y obstáculo."],["Documentación","Investigación previa sobre el tema, los lugares y los ambientes."],["Sinopsis","Resumen de la historia de principio a fin."],["Escaleta","Lista ordenada de escenas, una frase por escena."],["Tratamiento","Versión narrada de la historia, más desarrollada que la sinopsis y sin diálogos completos."],["Guion literario","Guion escrito escena por escena con acciones y diálogos, sin instrucciones de cámara."],["Guion técnico","Guion dividido en planos con escala, angulación, movimiento, acción y sonido."],["Storyboard","Serie de dibujos en secuencia que muestran cómo se verá cada plano."],["Animatic","Storyboard montado en vídeo con sonido y tiempos."],["Encabezado de escena","Línea que indica INT. o EXT., lugar y momento del día."],["Acotación","Indicación entre paréntesis sobre cómo se dice o se hace algo."],["Estructura en tres actos","Planteamiento, nudo y desenlace unidos por puntos de giro."],["Planteamiento","Primer acto: se presentan personajes, mundo y conflicto."],["Nudo","Segundo acto: el protagonista lucha y los obstáculos crecen."],["Desenlace","Tercer acto: clímax y resolución del conflicto."],["Punto de giro","Suceso que cambia la dirección de la historia."],["Detonante","Suceso que rompe la normalidad e inicia la historia."],["Clímax","Momento de máxima tensión del conflicto."],["Protagonista","Personaje que persigue el objetivo principal."],["Antagonista","Persona, fuerza o situación que se opone al protagonista."],["Conflicto","Choque entre el objetivo del personaje y lo que se lo impide."],["Arco del personaje","Cambio que experimenta un personaje a lo largo de la historia."],["Flashback","Salto narrativo al pasado."],["Flashforward","Salto narrativo al futuro."],["Voz en off","Voz de alguien que no vemos hablar en pantalla."],["Sonido diegético","Sonido que pertenece al mundo de la historia."],["Sonido extradiegético","Sonido que solo oye el espectador, como la música de fondo."],["Audiodescripción","Narración de la información visual esencial para personas ciegas o con baja visión."],["Guion de audiodescripción","Texto que se locuta en los silencios de una obra para describir lo visual."],["Desglose","Lista por escenas de lo que se necesita para rodar."],["Plan de rodaje","Calendario y orden en que se graban las escenas."],["Hoja de llamada","Documento diario con hora, lugar y personas convocadas."],["Script","Persona responsable de la continuidad y del registro de las tomas."],["Personal técnico","Quienes manejan equipos y procesos de la producción."],["Personal artístico","Quienes interpretan o aportan la creación artística."]];
 u.quiz=[
  ["¿Qué es el tema de una historia?",["La lista de hechos que ocurren","De qué trata la historia en el fondo","El lugar donde ocurre","El título"],1,"El tema es el fondo de la historia (por ejemplo, la amistad); el argumento es lo que ocurre."],
  ["¿Qué contiene una premisa o logline?",["Todo el guion","Protagonista, objetivo y obstáculo en una frase","Los diálogos","El presupuesto"],1,"La premisa resume la historia en una frase con esos tres elementos."],
  ["¿Cuál es el orden correcto de la estructura en tres actos?",["Nudo, planteamiento, desenlace","Planteamiento, nudo, desenlace","Desenlace, nudo, planteamiento","Planteamiento, desenlace, nudo"],1,"Se presenta el conflicto, se desarrolla y se resuelve."],
  ["¿Qué es un punto de giro?",["Un movimiento de cámara","Un suceso que cambia la dirección de la historia","Un cambio de color","Un tipo de plano"],1,"Los puntos de giro separan los actos y cambian el rumbo de la historia."],
  ["¿Qué diferencia hay entre el guion literario y el técnico?",["Ninguna","El literario cuenta escenas, acciones y diálogos; el técnico los divide en planos con escala, ángulo, movimiento y sonido","El técnico no lleva sonido","El literario lleva dibujos"],1,"El técnico traduce la historia a planos."],
  ["¿Qué debe escribirse en un guion literario?",["Lo que los personajes sienten por dentro sin que se vea","Solo lo que se puede ver u oír","La opinión del director","El presupuesto"],1,"El guion describe lo visible y lo audible; los sentimientos se muestran con acciones."],
  ["¿Para qué sirve un storyboard?",["Para calcular el presupuesto","Para ver cómo será cada plano antes de rodarlo","Para escribir diálogos","Para montar el sonido"],1,"Ayuda a decidir encuadre, composición y orden de planos."],
  ["¿A quién va dirigida principalmente la audiodescripción?",["A personas sordas","A personas ciegas o con baja visión","A personas que no hablan el idioma","A los actores"],1,"Describe la información visual esencial que no se oye."],
  ["¿Cómo se escribe un guion de audiodescripción?",["En pasado y con opiniones","En presente y de forma objetiva, en los silencios","Solo con diálogos","Sin tiempos"],1,"Es objetivo, breve y no pisa diálogos ni sonidos importantes."],
  ["Una canción que suena en la radio del coche de la escena es...",["Música extradiegética","Música diegética","Voz en off","Silencio"],1,"Los personajes pueden oírla: pertenece al mundo de la historia."],
  ["¿Qué hace la script?",["Dirige a los actores","Controla la continuidad y anota las tomas","Escribe la música","Maneja la cámara"],1,"Es la responsable del raccord y del registro de cada toma."],
  ["¿Por qué se graba en un orden distinto al de la historia?",["Por capricho","Para aprovechar localizaciones, luz y disponibilidad de personas","Porque el guion está mal","Porque no hay plan"],1,"El plan de rodaje busca el orden más eficiente."],
  ["¿Qué es un desglose del guion?",["Una crítica de la obra","La lista por escenas de personajes, localizaciones, objetos y necesidades técnicas","Un tipo de plano","El diálogo"],1,"Es la herramienta para planificar el rodaje."],
  ["¿Qué es un animatic?",["Un dibujo animado","Un storyboard montado en vídeo con sonido y tiempos","Un tipo de cámara","Un guion de radio"],1,"Permite comprobar el ritmo antes de rodar."]
 ];
 u.clase={
  reto:"Reto de clase: la historia en 60 segundos. En grupos de cuatro, escribid la premisa de una historia que se pueda rodar en un minuto, repartid el planteamiento, el nudo y el desenlace, y escribid el guion técnico de cinco planos con sonido. Intercambiad el guion con otro grupo, que lo rodará sin hablar con vosotros. Comparad el resultado con lo que imaginabais: lo que cambió muestra lo que faltaba en el guion.",
  breakout:["Breakout: los cinco candados del guion",[["Estructura que divide la historia en planteamiento, nudo y desenlace. Estructura en tres ...",["actos","tres actos","estructura en tres actos"]],["Guion dividido en planos con escala, ángulo, movimiento y sonido. Guion ...",["tecnico","guion tecnico"]],["Serie de dibujos que muestran cómo se verá cada plano.",["storyboard"]],["Narración que describe lo visual para personas ciegas o con baja visión.",["audiodescripcion"]],["Resumen de la historia en una frase con protagonista, objetivo y obstáculo.",["premisa","logline"]]],"Habéis abierto todos los candados: ya sabéis cómo se construye un guion."],
  kahoot:"", live:"", liveq:"guion audiovisual storyboard estructura narrativa"
 };
 u.mapa={
  n:[["la","Guiones|audiovisuales",480,30,"#101820"],
   ["i","De la idea|al guion",100,100,"#7a4fb5"],["i1","Idea y tema",100,170,"#9b72cf"],["i2","Documentación",100,222,"#9b72cf"],["i3","Premisa y|sinopsis",100,274,"#9b72cf"],["i4","Escaleta",100,326,"#9b72cf"],
   ["e","Estructura|narrativa",290,100,"#1a8a4a"],["e1","Tres actos",290,170,"#2ea060"],["e2","Puntos de giro|y clímax",290,222,"#2ea060"],["e3","Personajes|y conflicto",290,274,"#2ea060"],["e4","Tiempo, espacio|y punto de vista",290,326,"#2ea060"],
   ["t","Tipos|de guion",480,100,"#c0392b"],["t1","Literario",480,170,"#d9534f"],["t2","Técnico",480,222,"#d9534f"],["t3","Storyboard|y animatic",480,274,"#d9534f"],["t4","Audiodescripción",480,326,"#d9534f"],
   ["s","Imagen, sonido|y música",670,100,"#1F6FEB"],["s1","Diálogo y voz|en off",670,170,"#4a86d8"],["s2","Efectos y|ambiente",670,222,"#4a86d8"],["s3","Música diegética|y extradiegética",670,274,"#4a86d8"],["s4","Silencio",670,326,"#4a86d8"],
   ["q","Equipo|humano",860,100,"#d17b00"],["q1","Personal técnico",860,170,"#e39a2d"],["q2","Personal artístico",860,222,"#e39a2d"],["q3","Desglose y|plan de rodaje",860,274,"#e39a2d"],["q4","Hoja de llamada|y presupuesto",860,326,"#e39a2d"]],
  l:[["la","i"],["la","e"],["la","t"],["la","s"],["la","q"],["i","i1","e"],["i","i2","e"],["i","i3","e"],["i","i4","e"],["e","e1","e"],["e","e2","e"],["e","e3","e"],["e","e4","e"],["t","t1","e"],["t","t2","e"],["t","t3","e"],["t","t4","e"],["s","s1","e"],["s","s2","e"],["s","s3","e"],["s","s4","e"],["q","q1","e"],["q","q2","e"],["q","q3","e"],["q","q4","e"]]};
 // Actividad con rúbrica
 const i=u.rico.findIndex(b=>b[0]==="parte"&&/^6\./.test(b[1]));
 u.rico.push(["act","Actividad: guion y storyboard de una escena",{
  obj:["Escribir una escena en formato de guion literario y convertirla en guion técnico.","Planificar imagen y sonido con intención expresiva y comprobarlo con un storyboard."],
  pasos:["Escribe la premisa de tu historia en una frase.","Redacta una escena de una página en formato de guion literario, con encabezado, acciones y diálogos.","Conviértela en un guion técnico de entre 5 y 8 planos con escala, angulación, movimiento, acción, sonido y duración.","Dibuja el storyboard de, al menos, cinco planos.","Cambia tu guion con otro grupo y pídele que lo lea: ¿entiende lo mismo que tú?"],
  entrega:"Entrega un documento con la premisa, el guion literario, el guion técnico y el storyboard, siguiendo las indicaciones de tu profesora.",
  rub:[
   ["Premisa y estructura","Premisa clara con protagonista, objetivo y obstáculo, y estructura de tres actos bien definida","Premisa correcta y estructura reconocible","Premisa vaga o estructura incompleta","No hay premisa ni estructura"],
   ["Guion literario","Formato correcto, solo lo visible y audible, diálogos naturales","Formato correcto con algún error","Formato irregular o se cuentan pensamientos","No sigue el formato"],
   ["Guion técnico","Todos los planos con escala, angulación, movimiento, sonido y duración coherentes","Casi todos los datos, con algún error","Faltan datos en varios planos","Sin guion técnico"],
   ["Imagen y sonido","Uso intencionado de planos, diálogos, efectos, ambiente y música","Uso correcto aunque poco intencionado","Sonido apenas planificado","No planifica el sonido"],
   ["Storyboard","Viñetas claras, coherentes con el guion técnico y con composición cuidada","Viñetas claras con pequeñas diferencias","Viñetas confusas o incompletas","Sin storyboard"],
   ["Viabilidad y presentación","Se puede rodar con los medios disponibles; presentación cuidada y sin faltas","Viable con ajustes; pocas faltas","Difícil de rodar; presentación descuidada","Imposible de rodar o ilegible"]],
  amp:["Escribe la audiodescripción de 20 segundos de tu escena.","Cambia el final y reescribe el guion técnico del desenlace.","Haz el desglose de tu guion y un plan de rodaje de una sesión.","Rueda tu escena y compara el resultado con el storyboard."]}]);
 u.criterios.push; 
})();

// ================= UNIDAD 4. Grabación de piezas audiovisuales =================
CONTENIDO[4]=(function(){
 const u={comp:[3,4],criterios:[]};
 u.objetivos=["Explicar cómo una cámara forma la imagen y compararla con el ojo humano.","Controlar la exposición con el diafragma, la velocidad de obturación y el ISO.","Elegir objetivo, resolución, fotogramas por segundo y formato adecuados.","Iluminar una escena con luz de tres puntos y estabilizar la cámara.","Preparar el equipo y organizar un rodaje con orden, usando claqueta y copias de seguridad."];
 u.rico=[
  ["parte","1. Del ojo a la cámara"],
  ["p","Una cámara y un ojo hacen lo mismo: recogen la luz que viene de la escena y la convierten en una imagen. La diferencia es que la cámara la <b>registra</b> en un soporte para que podamos verla otra vez."],
  ["tabla",["Función","Ojo humano","Cámara"],[["Enfocar la luz","Córnea y cristalino","Objetivo (lentes)"],["Regular la cantidad de luz","Iris y pupila","Diafragma"],["Captar la imagen","Retina (conos y bastones)","Sensor de imagen"],["Interpretar","Cerebro","Procesador de la cámara"],["Guardar","Memoria","Tarjeta o disco"]]],
  ["def","Sensor de imagen","Componente electrónico formado por millones de celdas sensibles a la luz. Cada celda convierte la luz que recibe en una señal eléctrica que después se transforma en un píxel."],
  ["clave","El ojo percibe el movimiento continuo y se adapta de forma automática a casi cualquier luz. La cámara no: hay que decirle cuánta luz debe dejar pasar. De eso trata la exposición."],
  ["h","Tipos de cámara y soportes de registro"],
  ["tabla",["Tipo","Características","Uso habitual"],[["Móvil","Siempre a mano, buen resultado con luz suficiente, sensor pequeño","Primeros proyectos, redes, reportajes rápidos"],["Cámara de acción","Pequeña y resistente, gran angular","Deporte, planos subjetivos"],["Cámara fotográfica (réflex o sin espejo)","Sensor grande, objetivos intercambiables, vídeo de calidad","Foto y vídeo de calidad"],["Videocámara","Pensada para vídeo: zoom, enfoque y audio cómodos","Eventos, televisión, documental"],["Cámara de cine","Sensor y óptica profesionales, máxima calidad","Cine y publicidad"]]],
  ["p","El <b>soporte de registro</b> es donde se guarda la grabación. Hoy suelen ser tarjetas de memoria (SD), discos SSD o la memoria interna; antes se usaban cintas de vídeo y discos ópticos. Cuanto mayor es la calidad del vídeo, más espacio y más velocidad de escritura necesita la tarjeta."],

  ["parte","2. La exposición: el triángulo de la luz"],
  ["def","Exposición","Cantidad de luz que llega al sensor. Si llega demasiada, la imagen sale quemada (<b>sobreexpuesta</b>); si llega poca, sale oscura (<b>subexpuesta</b>). Se controla con tres ajustes que trabajan juntos."],
  ["ul",["Diafragma (f/): es la abertura del objetivo. Un número f pequeño (f/1.8) es una abertura grande: entra mucha luz y el fondo sale desenfocado. Un número grande (f/16) es una abertura pequeña: entra poca luz y todo sale más nítido.","Velocidad de obturación: es el tiempo que el sensor recibe luz. Una velocidad alta (1/1000 s) congela el movimiento; una baja (1/15 s) deja rastros de movimiento.","ISO: es la sensibilidad del sensor. Un ISO bajo (100) da imágenes limpias pero necesita mucha luz; un ISO alto (3200) permite grabar con poca luz, pero añade ruido."]],
  ["p","Prueba el simulador. Fíjate en que cada ajuste hace dos cosas a la vez: cambia la luz y cambia otro aspecto de la imagen (desenfoque, movimiento o ruido)."],
  ["expo"],
  ["clave","Un <b>paso de luz</b> (stop) es duplicar o reducir a la mitad la luz. Abrir un paso el diafragma, doblar el tiempo de obturación o doblar el ISO dan el mismo aumento de luz. Por eso se puede compensar un ajuste con otro."],
  ["h","Profundidad de campo"],
  ["def","Profundidad de campo","Zona de la imagen, por delante y por detrás del punto enfocado, que se ve nítida. Es <b>poca</b> con diafragma abierto, distancia focal larga y sujeto cercano, y <b>mucha</b> con diafragma cerrado, focal corta y sujeto lejano."],
  ["ej","En un retrato, un fondo desenfocado (poca profundidad de campo) aísla al personaje. En un paisaje, se busca que todo salga nítido (mucha profundidad de campo)."],
  ["h","En vídeo, el obturador manda poco"],
  ["p","En vídeo, la velocidad de obturación suele ajustarse a unos <b>180°</b>, es decir, a aproximadamente el doble de los fotogramas por segundo: 1/50 s si grabas a 25 fps. Así el movimiento se ve natural, con un ligero rastro. Para regular la luz sin cambiar esa velocidad se usan el diafragma, el ISO y los <b>filtros ND</b> (de densidad neutra), que son como unas gafas de sol para el objetivo."],

  ["parte","3. El objetivo, el enfoque y el encuadre"],
  ["def","Distancia focal","Distancia, en milímetros, entre el centro óptico del objetivo y el sensor cuando se enfoca al infinito. Determina el <b>ángulo de visión</b> y el aumento del sujeto."],
  ["tabla",["Objetivo","Distancia focal (en fotograma completo)","Ángulo de visión","Efecto"],[["Gran angular","Hasta unos 35 mm","Amplio","Muestra mucho espacio, exagera la perspectiva y la profundidad"],["Normal","Unos 50 mm","Parecido al de la visión atenta","Aspecto natural"],["Teleobjetivo","Desde unos 85 mm","Estrecho","Acerca lo lejano, comprime la perspectiva y aísla al sujeto"]]],
  ["p","Esto conecta con lo que ya sabes del <b>cono de visión</b> de la unidad 2 y con las escalas de plano: puedes cambiar la escala acercándote o cambiando de objetivo, pero el resultado no es igual."],
  ["clave","El <b>zoom óptico</b> cambia la distancia focal con lentes y mantiene la calidad. El <b>zoom digital</b> solo recorta la imagen y la amplía, por lo que pierde calidad. En un rodaje conviene evitar el zoom digital."],
  ["h","Enfoque"],
  ["ul",["Enfoque automático: la cámara decide; cómodo, pero puede equivocarse de sujeto.","Enfoque manual: lo controlas tú; es lo habitual en cine porque permite pasar el foco de un personaje a otro de forma intencionada.","Para enfocar bien, acércate al sujeto, enfoca con el máximo aumento y vuelve al encuadre."]],

  ["parte","4. Formatos de vídeo: resolución, fotogramas y códecs"],
  ["tabla",["Concepto","Qué es","Valores habituales"],[["Resolución","Número de píxeles de ancho por alto","HD 1280×720; Full HD 1920×1080; 4K UHD 3840×2160"],["Fotogramas por segundo (fps)","Imágenes por segundo","24 (cine), 25 (televisión en Europa), 30, 50 y 60 (movimiento fluido y cámara lenta)"],["Relación de aspecto","Proporción entre ancho y alto","16:9 (estándar), 9:16 (vertical, redes), 4:3, 1:1, 2,39:1 (cine panorámico)"],["Tasa de bits (bitrate)","Cantidad de datos por segundo","Más bits, más calidad y más espacio"],["Códec","Método para comprimir el vídeo","H.264, H.265 (HEVC), ProRes"],["Contenedor","Archivo que guarda vídeo, audio y datos","MP4, MOV, MKV"]]],
  ["clave","Para el montaje, graba <b>todo el proyecto con los mismos fotogramas por segundo y resolución</b>. Mezclar 25 y 30 fps o grabar vertical y horizontal sin querer complica la edición y puede dar saltos de imagen."],
  ["h","Cámara lenta y cámara rápida"],
  ["p","Si graba a muchos fotogramas por segundo (por ejemplo, 100 fps) y lo reproduces a 25 fps, el movimiento se ve <b>más lento</b>. Es la forma de conseguir una cámara lenta de calidad. Al contrario, grabar con pocos fotogramas y reproducir a velocidad normal produce cámara rápida."],
  ["h","Color y balance de blancos"],
  ["def","Balance de blancos","Ajuste que le dice a la cámara qué luz hay para que el blanco se vea blanco. Se mide en grados <b>Kelvin</b> (K): la luz cálida, como una bombilla, ronda 3200 K; la luz de día, unos 5600 K; la sombra o un día nublado es más azul y de mayor temperatura de color."],
  ["ej","Si grabas con luz de bombilla pero la cámara está ajustada a luz de día, la imagen sale naranja. Ajustar el balance de blancos antes de grabar evita tener que corregirlo después."],

  ["parte","5. La luz"],
  ["p","Iluminar es dar forma a lo que se ve. La luz decide el estado de ánimo, dirige la mirada y da volumen. Puede ser <b>natural</b> (sol, cielo) o <b>artificial</b> (focos, lámparas, LED)."],
  ["tabla",["Cualidad","Luz dura","Luz suave"],[["Origen","Fuente pequeña o lejana, como el sol directo","Fuente grande o difusa, como un día nublado o un foco con difusor"],["Sombras","Marcadas y con borde nítido","Suaves y con transiciones graduales"],["Efecto","Dramatismo y contraste","Naturalidad y rostros favorecidos"]]],
  ["h","La iluminación de tres puntos"],
  ["p","Es el esquema básico de iluminación para una persona. Enciende cada luz en el simulador y observa qué aporta."],
  ["luz3"],
  ["h","La dirección de la luz"],
  ["ul",["Frontal: sin sombras, aplana el volumen; es la luz del flash directo.","Lateral: modela el volumen y da carácter.","Contraluz: separa al sujeto del fondo o lo convierte en silueta.","Cenital: luz desde arriba; marca las cuencas de los ojos y da un aire dramático.","Contrapicada o desde abajo: efecto inquietante, típico del terror."]],
  ["nota","El mejor foco de que dispones en un rodaje escolar es una ventana. Coloca al sujeto de lado a la ventana (luz lateral suave) y usa una cartulina blanca como reflector para rellenar la sombra."],

  ["parte","6. Estabilidad y técnica de grabación"],
  ["ul",["Trípode: para planos fijos y panorámicas suaves. Nivélalo con la burbuja para que el horizonte no quede torcido.","Gimbal (estabilizador): para seguir al personaje sin temblores.","Cámara en mano: da sensación de urgencia o realismo, si se usa a propósito. Apoya los codos en el cuerpo y camina con las rodillas flexionadas.","Graba horizontal salvo que el proyecto sea para pantalla vertical.","Graba entre 5 y 10 segundos antes y después de la acción: facilita el montaje.","Cada plano se graba varias veces (tomas) y se elige la mejor."]],
  ["clave","Una <b>panorámica</b> o un <b>travelling</b> se ensayan antes. Sin ensayo, el movimiento acaba corto, brusco o tembloroso."],
  ["h","La claqueta y la organización del material"],
  ["def","Claqueta","Pizarra con la información de cada grabación (producción, escena, plano y toma) y una pala que se golpea al comenzar. Identifica la toma en el montaje y, con el golpe, permite sincronizar el sonido grabado aparte con la imagen."],
  ["ul",["Escribe en la claqueta o di en voz alta: escena, plano y toma.","Nombra los archivos con un criterio fijo, por ejemplo E03_P02_T01.","Haz una copia de seguridad en otro disco al terminar cada día. Nunca borres la tarjeta hasta comprobar la copia.","Anota en un registro qué toma es la buena."]],
  ["tabla",["Antes de grabar","Durante la grabación","Al terminar"],[["Batería cargada y tarjeta vacía","Revisa encuadre, foco y exposición","Copia los archivos a dos sitios"],["Resolución y fps iguales para todo el proyecto","Comprueba el sonido con auriculares","Recoge el material y las cargas"],["Balance de blancos y exposición ajustados","Usa la claqueta en cada toma","Anota qué tomas son buenas"],["Plan de rodaje y guion técnico a mano","Respeta el eje y el raccord (unidad 2)","Revisa si falta algún plano"]]],

  ["parte","7. El equipamiento técnico y la accesibilidad"],
  ["p","Además de la cámara, un proyecto multimedia necesita equipos informáticos para almacenar y editar el material. Conviene conocer sus prestaciones para saber si podrán con tu proyecto."],
  ["tabla",["Componente","Para qué sirve","Qué pide el vídeo"],[["Procesador (CPU)","Ejecuta el programa de edición y comprime el vídeo","Cuantos más núcleos y más potentes, más rápida la exportación"],["Memoria RAM","Trabaja con los datos del proyecto abierto","8 GB mínimo; 16 GB o más es lo recomendable"],["Tarjeta gráfica (GPU)","Acelera efectos, color y exportación","Muy útil con 4K y con efectos"],["Almacenamiento","Guarda los archivos","Los discos SSD son mucho más rápidos que los discos duros mecánicos"],["Pantalla","Permite valorar color y encuadre","Mejor con buena calibración y tamaño suficiente"]]],
  ["p","El material de rodaje: trípode, foco LED, reflector o difusor, micrófonos y cables, tarjetas, baterías de repuesto y una bolsa que lo proteja. Cada elemento debe revisarse antes y después de cada rodaje."],
  ["h","Accesibilidad de las personas usuarias"],
  ["ul",["Piensa desde el inicio en subtítulos para personas sordas y en audiodescripción para personas ciegas.","Cuida el contraste y el tamaño de los textos en pantalla.","Evita los destellos rápidos que pueden provocar molestias o crisis a personas con epilepsia fotosensible.","Elige un formato de exportación que pueda reproducir cualquier dispositivo del público."]]
 ];
 u.actividades=["Haz con tu cámara o tu móvil cuatro fotos de la misma escena variando solo la apertura (o el desenfoque del fondo) y explica la diferencia.","Graba un mismo movimiento con velocidades de obturación diferentes y compara cómo se ve el movimiento.","Ilumina un rostro con una ventana y una cartulina: primero sin reflector y luego con él. Haz fotos y compáralas.","Graba un plano fijo de 10 segundos con trípode y otro en mano, y explica cuándo usarías cada uno.","Prepara una claqueta y un registro de tomas para una mini escena de dos planos.","Haz la lista de comprobación de tu propio rodaje con el material, la batería, las tarjetas y las copias."];
 u.glosario=[["Sensor de imagen","Componente que convierte la luz en señal eléctrica y píxeles."],["Objetivo","Conjunto de lentes que forma la imagen sobre el sensor."],["Diafragma","Abertura del objetivo que regula la luz que entra."],["Número f","Valor que indica la abertura del diafragma; menor número, mayor abertura."],["Velocidad de obturación","Tiempo que el sensor recibe luz."],["ISO","Sensibilidad del sensor a la luz."],["Ruido","Granulado que aparece con ISO alto o poca luz."],["Exposición","Cantidad de luz que llega al sensor."],["Sobreexposición","Exceso de luz: la imagen sale quemada."],["Subexposición","Falta de luz: la imagen sale oscura."],["Paso de luz (stop)","Duplicar o reducir a la mitad la luz."],["Profundidad de campo","Zona de la imagen que se ve nítida."],["Distancia focal","Distancia en mm que determina el ángulo de visión."],["Gran angular","Objetivo de ángulo amplio."],["Teleobjetivo","Objetivo de ángulo estrecho que acerca lo lejano."],["Zoom óptico","Cambio de focal mediante lentes, sin perder calidad."],["Zoom digital","Recorte y ampliación de la imagen, con pérdida de calidad."],["Resolución","Número de píxeles de ancho por alto."],["Fotogramas por segundo (fps)","Número de imágenes que se muestran por segundo."],["Relación de aspecto","Proporción entre ancho y alto de la imagen."],["Tasa de bits","Cantidad de datos por segundo de un vídeo."],["Códec","Método de compresión de un vídeo."],["Contenedor","Formato de archivo que guarda vídeo, audio y datos."],["Balance de blancos","Ajuste para que el blanco se vea blanco con la luz presente."],["Temperatura de color","Tono de la luz, medido en Kelvin."],["Luz dura","Luz que produce sombras marcadas."],["Luz suave","Luz difusa con sombras graduales."],["Luz principal (key)","Luz más fuerte de un esquema de iluminación."],["Luz de relleno (fill)","Luz que suaviza las sombras de la principal."],["Contraluz (back)","Luz desde detrás que separa al sujeto del fondo."],["Filtro ND","Filtro de densidad neutra que reduce la luz sin cambiar el color."],["Trípode","Soporte de tres patas que estabiliza la cámara."],["Gimbal","Estabilizador motorizado de cámara."],["Claqueta","Pizarra que identifica la toma y sirve de sincronización."],["Toma","Cada grabación de un plano."],["Soporte de registro","Medio donde se guarda la grabación."],["Copia de seguridad","Duplicado de los archivos en otro lugar."]];
 u.quiz=[
  ["¿Qué pieza de la cámara equivale a la retina del ojo?",["Objetivo","Diafragma","Sensor de imagen","Tarjeta de memoria"],2,"El sensor capta la luz como la retina."],
  ["¿Qué ocurre al abrir el diafragma de f/8 a f/2.8?",["Entra menos luz y hay más profundidad de campo","Entra más luz y hay menos profundidad de campo","No cambia nada","Solo cambia el color"],1,"Un número f menor es una abertura mayor: más luz y fondo más desenfocado."],
  ["¿Para qué sirve una velocidad de obturación alta?",["Para congelar el movimiento","Para tener más ruido","Para que entre más luz","Para desenfocar el fondo"],0,"Con un tiempo corto el sensor apenas registra movimiento."],
  ["¿Qué efecto tiene subir mucho el ISO?",["Mejora siempre la calidad","Permite grabar con poca luz, pero añade ruido","Cambia la distancia focal","Reduce los fotogramas por segundo"],1,"Un ISO alto aumenta la sensibilidad y también el ruido."],
  ["Una imagen demasiado clara y quemada está...",["Subexpuesta","Sobreexpuesta","Desenfocada","Estabilizada"],1,"Ha entrado demasiada luz."],
  ["¿Qué objetivo comprime la perspectiva y acerca lo lejano?",["Gran angular","Normal","Teleobjetivo","Ojo de pez"],2,"El teleobjetivo tiene un ángulo de visión estrecho."],
  ["¿Qué diferencia hay entre zoom óptico y zoom digital?",["Ninguna","El óptico usa lentes y mantiene la calidad; el digital recorta y la pierde","El digital es mejor","El óptico solo vale para foto"],1,"El digital amplía píxeles, por eso pierde calidad."],
  ["¿Qué fotogramas por segundo son habituales en televisión en Europa?",["10","25","200","1"],1,"25 fps es el estándar de televisión en Europa; 24 fps es el del cine."],
  ["Para ver una cámara lenta de calidad conviene grabar a...",["Pocos fotogramas por segundo","Muchos fotogramas por segundo y reproducir a velocidad normal","Cualquier valor","Solo en vertical"],1,"Más fotogramas grabados que reproducidos dan movimiento más lento."],
  ["Grabas con luz de bombilla y la imagen sale naranja. ¿Qué has olvidado?",["El trípode","El balance de blancos","El zoom","La claqueta"],1,"El balance de blancos debe corresponder a la luz presente."],
  ["En la iluminación de tres puntos, ¿qué hace el contraluz?",["Aclara las sombras","Separa al sujeto del fondo con un borde de luz","Es la luz más fuerte","Se usa solo en exteriores"],1,"Dibuja el contorno del sujeto y da profundidad."],
  ["¿Para qué sirve la claqueta?",["Para iluminar","Para identificar la toma y sincronizar sonido e imagen","Para estabilizar","Para enfocar"],1,"Indica escena, plano y toma, y el golpe sirve de referencia de sincronía."],
  ["¿Qué regla básica sigue la copia de seguridad?",["Borrar la tarjeta primero","Copiar a otro sitio antes de borrar la tarjeta","No hacerla","Hacerla un mes después"],1,"Nunca se borra la tarjeta hasta comprobar la copia."],
  ["¿Por qué conviene grabar todo con los mismos fps y la misma resolución?",["Por estética","Porque mezclar formatos complica el montaje y puede producir saltos","Porque lo exige la ley","No conviene"],1,"Facilita la edición y evita problemas de fluidez."]
 ];
 u.clase={reto:"Reto de clase: la misma escena, tres luces. En grupos de tres, grabad 15 segundos de una persona leyendo, primero con luz frontal, después con luz lateral de una ventana y por último con contraluz y reflector. Proyectad las tres versiones sin decir el orden y votad cuál transmite cada emoción (calma, misterio, dramatismo). Justificad con el vocabulario de la unidad: tipo de luz, dirección, sombras y contraste.",
  breakout:["Breakout: los cuatro candados del rodaje",[["Elemento de la cámara que regula la cantidad de luz que entra por el objetivo.",["diafragma"]],["Ajuste de sensibilidad del sensor. Si es muy alto, aparece ruido.",["iso"]],["Pizarra que identifica escena, plano y toma.",["claqueta"]],["Tipo de luz que separa al sujeto del fondo desde atrás. El ...",["contraluz","back"]]],"Candados abiertos: ya sabéis preparar y controlar un rodaje."],
  kahoot:"",live:"",liveq:"exposición fotografía diafragma ISO velocidad obturación"};
 u.mapa={n:[["la","Grabación|de piezas",480,30,"#101820"],
  ["c","La cámara",100,100,"#7a4fb5"],["c1","Ojo y sensor",100,170,"#9b72cf"],["c2","Tipos y soportes",100,222,"#9b72cf"],["c3","Objetivo|y focal",100,274,"#9b72cf"],["c4","Enfoque",100,326,"#9b72cf"],
  ["e","Exposición",290,100,"#1a8a4a"],["e1","Diafragma",290,170,"#2ea060"],["e2","Obturación",290,222,"#2ea060"],["e3","ISO y ruido",290,274,"#2ea060"],["e4","Profundidad|de campo",290,326,"#2ea060"],
  ["f","Formatos|de vídeo",480,100,"#c0392b"],["f1","Resolución|y fps",480,170,"#d9534f"],["f2","Relación|de aspecto",480,222,"#d9534f"],["f3","Códec y|contenedor",480,274,"#d9534f"],["f4","Balance|de blancos",480,326,"#d9534f"],
  ["l","La luz",670,100,"#1F6FEB"],["l1","Dura y suave",670,170,"#4a86d8"],["l2","Tres puntos",670,222,"#4a86d8"],["l3","Dirección",670,274,"#4a86d8"],
  ["r","Rodaje|y equipo",860,100,"#d17b00"],["r1","Trípode|y gimbal",860,170,"#e39a2d"],["r2","Claqueta|y tomas",860,222,"#e39a2d"],["r3","Copias de|seguridad",860,274,"#e39a2d"],["r4","Equipo|informático",860,326,"#e39a2d"]],
  l:[["la","c"],["la","e"],["la","f"],["la","l"],["la","r"],["c","c1","e"],["c","c2","e"],["c","c3","e"],["c","c4","e"],["e","e1","e"],["e","e2","e"],["e","e3","e"],["e","e4","e"],["f","f1","e"],["f","f2","e"],["f","f3","e"],["f","f4","e"],["l","l1","e"],["l","l2","e"],["l","l3","e"],["r","r1","e"],["r","r2","e"],["r","r3","e"],["r","r4","e"]]};
 u.rico.push(["act","Actividad: mini rodaje de cinco planos",{
  obj:["Aplicar la exposición, la luz y la técnica de rodaje en una grabación breve.","Organizar el material y presentar tomas bien identificadas."],
  pasos:["Elige una acción sencilla (entrar en una sala, abrir un regalo, llamar por teléfono).","Escribe un plan de cinco planos con escala, angulación y movimiento (unidad 2).","Ajusta la cámara: resolución y fps iguales, balance de blancos, exposición y enfoque.","Ilumina con una ventana, un foco o un reflector y justifica la elección.","Graba cada plano con claqueta (escena, plano, toma) y haz al menos dos tomas.","Copia el material a otro soporte y anota qué tomas son las buenas."],
  entrega:"Entrega el plan de planos, el registro de tomas y los cinco planos elegidos, siguiendo las indicaciones de tu profesora.",
  rub:[["Plan y planificación","Cinco planos variados y justificados, con escala, ángulo y movimiento","Cinco planos con alguna imprecisión","Menos planos o poco justificados","Sin plan"],["Exposición y enfoque","Exposición correcta, profundidad de campo intencionada y enfoque preciso en todos los planos","Casi todos los planos correctos","Varios planos subexpuestos, quemados o desenfocados","Mayoría de planos inservibles"],["Luz","Luz bien elegida y dirigida, con justificación","Luz correcta sin justificar","Luz poco controlada","Sin control de luz"],["Estabilidad y técnica","Planos estables, con margen al principio y al final","Mayoría estables","Temblores o movimientos bruscos","Inestables"],["Organización de tomas","Claqueta, nombres de archivo y registro correctos","Pequeños fallos de organización","Organización parcial","Sin organización"],["Copia de seguridad","Material copiado y comprobado","Copia sin comprobar","Copia parcial","Sin copia"]],
  amp:["Graba el mismo plano con tres aperturas de diafragma y elige la mejor justificando.","Haz un plano en cámara lenta con 50 o 60 fps y explica su efecto.","Graba una escena con luz de dos colores distintos y corrige el balance de blancos.","Haz un plano secuencia de 30 segundos con un ensayo previo."]}]);
 return Object.assign(u,{});
})();

// ================= UNIDAD 5. Tratamiento digital de imágenes =================
CONTENIDO[5]=(function(){
 const u={comp:[3,4],criterios:[]};
 u.objetivos=["Distinguir imágenes de mapa de bits y vectoriales, y elegir el formato adecuado.","Explicar píxel, resolución, profundidad de color y modos de color RGB y CMYK.","Ajustar brillo, contraste, saturación y temperatura de una imagen.","Usar capas, selecciones, máscaras y herramientas de retoque con software libre.","Aplicar criterios éticos al retoque y a las imágenes generadas por ordenador."];
 u.rico=[
  ["parte","1. La imagen digital"],
  ["def","Imagen digital","Imagen codificada como números para que un ordenador pueda almacenarla, mostrarla y modificarla. Hay dos grandes familias: las imágenes de <b>mapa de bits</b> y las <b>vectoriales</b>."],
  ["tabla",["","Mapa de bits (ráster)","Vectorial"],[["De qué se compone","Una cuadrícula de píxeles, cada uno con un color","Formas matemáticas (líneas, curvas, rellenos)"],["Al ampliar","Se pixela y pierde calidad","Mantiene la nitidez a cualquier tamaño"],["Ideal para","Fotografías y pinturas digitales","Logotipos, iconos e ilustraciones"],["Formatos","JPEG, PNG, GIF, TIFF, WebP, RAW","SVG, PDF vectorial, AI"],["Programas libres","GIMP, Krita","Inkscape"]]],
  ["def","Píxel","Cada uno de los cuadraditos que forman una imagen de mapa de bits. Tiene un único color. La palabra viene del inglés <i>picture element</i>."],
  ["p","Mueve el control para cambiar el número de píxeles de la misma imagen. Con pocos, ves los «escalones»; con muchos, la imagen parece continua."],
  ["pixel"],
  ["h","Resolución y tamaño"],
  ["ul",["Resolución de pantalla: número de píxeles de ancho por alto (por ejemplo, 1920×1080).","Resolución de impresión: se mide en puntos por pulgada (ppp o dpi). Para imprimir bien se suelen necesitar unos 300 ppp.","Para la web y las pantallas importa el <b>número de píxeles</b>, no los ppp: una imagen de 1920×1080 se ve igual con 72 ppp que con 300.","Ampliar una imagen pequeña no añade detalle real: el programa solo inventa píxeles a partir de los vecinos."]],
  ["h","Profundidad de color y formatos"],
  ["p","La <b>profundidad de color</b> es el número de bits que se usan para guardar el color de cada píxel. Con 8 bits por canal (24 bits en total en RGB) se pueden representar más de 16 millones de colores."],
  ["tabla",["Formato","Compresión","Transparencia","Cuándo usarlo"],[["JPEG","Con pérdida","No","Fotografías para web y redes, con poco peso"],["PNG","Sin pérdida","Sí","Capturas, logotipos, gráficos y imágenes con fondo transparente"],["GIF","Sin pérdida, 256 colores","Sí (1 bit)","Animaciones cortas y sencillas"],["WebP","Con y sin pérdida","Sí","Web moderna, archivos más ligeros"],["TIFF","Sin pérdida (o sin comprimir)","Sí","Impresión y archivo de calidad"],["RAW","Datos del sensor sin procesar","No","Fotografía profesional: más margen al revelar"],["SVG","Vectorial","Sí","Logotipos e iconos escalables"]]],
  ["clave","Cada vez que guardas un JPEG pierdes un poco de calidad. Conserva siempre un <b>original sin perdida</b> (RAW, TIFF o PNG) y exporta a JPEG solo la versión final."],

  ["parte","2. El color digital"],
  ["def","Modo de color RGB","Sistema de <b>síntesis aditiva</b> de las pantallas: los colores se forman sumando luz roja (R), verde (G) y azul (B). Los tres al máximo dan blanco y los tres a cero dan negro."],
  ["def","Modo de color CMYK","Sistema de <b>síntesis sustractiva</b> de la impresión: las tintas cian (C), magenta (M), amarillo (Y) y negro (K) absorben luz. Se usa para imprimir."],
  ["p","Prueba el mezclador RGB: observa cómo con solo tres números se forma cualquier color de la pantalla."],
  ["color"],
  ["h","Tono, saturación y luminosidad"],
  ["ul",["Tono: el color puro (rojo, verde, azul…). Se mide en grados en el círculo cromático.","Saturación: la pureza o intensidad del color. Sin saturación, la imagen es gris.","Luminosidad o brillo: lo claro u oscuro que es el color."]],
  ["h","Brillo, contraste y temperatura"],
  ["ul",["Brillo: aclara u oscurece toda la imagen.","Contraste: diferencia entre las zonas más claras y las más oscuras. Mucho contraste es una imagen dura; poco, una imagen apagada.","Saturación: intensifica o apaga los colores.","Temperatura y tinte: desplazan la imagen hacia tonos cálidos (naranjas) o fríos (azules), y corrigen el balance de blancos."]],
  ["ajuste"],
  ["def","Histograma","Gráfico que muestra cuántos píxeles hay en cada nivel de luminosidad, de las sombras (izquierda) a las luces (derecha). Si el gráfico se amontona a la izquierda, la imagen está oscura; si se amontona a la derecha, está muy clara. Si toca los extremos, hay zonas sin detalle."],

  ["parte","3. Herramientas de edición y software libre"],
  ["p","No hace falta pagar para editar bien. Estos programas son <b>software libre</b>: puedes usarlos, estudiarlos, copiarlos y mejorarlos."],
  ["tabla",["Programa","Para qué sirve"],[["GIMP","Edición y retoque de imágenes de mapa de bits, con capas, máscaras y filtros"],["Krita","Pintura e ilustración digital"],["Inkscape","Dibujo vectorial: logotipos, iconos, carteles"],["Darktable o RawTherapee","Revelado de fotografías RAW"]]],
  ["h","Las herramientas básicas"],
  ["ul",["Recorte: cambia el encuadre y la proporción. Aplica las reglas de composición de la unidad 1.","Selección (rectángulo, elipse, lazo, varita mágica): marca la zona sobre la que vas a trabajar.","Capas: «hojas de acetato» apiladas que permiten editar sin tocar el original. Cada elemento va en su capa.","Máscara de capa: oculta o muestra partes de una capa sin borrar nada. Lo blanco se ve y lo negro se oculta.","Clonar y curación: copian una zona sobre otra para eliminar imperfecciones.","Pincel, degradado y texto: para pintar, rellenar y rotular.","Filtros: desenfoque, nitidez, ruido, efectos artísticos."]],
  ["clave","El trabajo <b>no destructivo</b> es la regla de oro: trabaja con capas, usa máscaras en vez de borrar y guarda siempre el proyecto en el formato propio del programa (por ejemplo, XCF en GIMP). El JPEG o el PNG se usa solo para exportar el resultado."],
  ["h","Un flujo de trabajo ordenado"],
  ["ol",["Haz una copia del original y trabaja siempre sobre la copia.","Recorta y endereza la imagen.","Corrige la exposición, el contraste y el color general.","Retoca zonas concretas con selecciones y máscaras.","Aplica un enfoque final suave.","Guarda el proyecto y exporta el formato y el tamaño adecuados al destino (web, redes o impresión)."]],
  ["h","Fotomontaje y composición"],
  ["p","Un <b>fotomontaje</b> combina partes de varias imágenes en una sola. Para que sea creíble hay que igualar la luz (dirección y dureza), la perspectiva, la escala, el color y el grano de todas las piezas. Un recorte con bordes duros o una sombra que no coincide delata el montaje."],
  ["ej","Para integrar a una persona en un paisaje, copia su recorte en una capa nueva, ajusta su tamaño y su color al fondo, y añade una sombra suave en la dirección de la luz del paisaje."],

  ["parte","4. Imágenes generadas y ética del retoque"],
  ["p","Hoy se pueden crear imágenes por ordenador: dibujo digital, modelos 3D e <b>inteligencia artificial generativa</b>, que produce imágenes a partir de una descripción escrita. Estas herramientas son potentes, pero obligan a pensar con criterio."],
  ["ul",["Retocar para mejorar (recortar, corregir luz, quitar una mancha) es una práctica normal.","Manipular para engañar (inventar un hecho, cambiar el sentido de una noticia, suplantar a una persona) no es ético y puede ser delito.","Los «deepfakes» son vídeos o imágenes falsos que parecen reales. Se usan para humor, pero también para desinformar y acosar.","Si una imagen está generada o muy modificada, hay que indicarlo."]],
  ["clave","Antes de usar una imagen, pregúntate: <b>¿quién la hizo?, ¿tengo permiso?, ¿sale alguien que no ha dado su consentimiento? ¿Puede engañar a quien la vea?</b>"],
  ["h","Derechos de autor y licencias"],
  ["p","Casi todas las imágenes tienen un autor y unos derechos. Las licencias <b>Creative Commons</b> permiten reutilizar una obra bajo ciertas condiciones: por ejemplo, <i>reconocimiento</i> (hay que citar al autor), <i>no comercial</i> o <i>compartir igual</i>. Los bancos de imágenes libres y las obras de dominio público indican cómo pueden usarse. Cita siempre la fuente y la licencia."]
 ];
 u.actividades=["Amplía una fotografía pequeña al 800 % y explica por qué se pixela. Compara con un logotipo vectorial ampliado.","Convierte la misma imagen a JPEG, PNG y WebP y compara pesos y calidad.","Corrige una foto con poca luz: recorta, ajusta exposición, contraste y temperatura, y guarda el antes y el después.","Haz un fotomontaje de tres capas con máscaras e iguala luz y color.","Retoca un retrato (quitar una imperfección) sin cambiar la identidad de la persona y explica qué has hecho.","Elige una imagen manipulada que haya circulado en redes e investiga si es real, cómo se creó y cómo se puede comprobar."];
 u.glosario=[["Imagen digital","Imagen codificada como números."],["Mapa de bits (ráster)","Imagen formada por una cuadrícula de píxeles."],["Imagen vectorial","Imagen formada por formas matemáticas que no pierden calidad al ampliar."],["Píxel","Unidad mínima de una imagen de mapa de bits."],["Resolución","Número de píxeles de una imagen."],["ppp (dpi)","Puntos por pulgada: densidad de impresión."],["Profundidad de color","Bits usados para guardar el color de cada píxel."],["RGB","Modo de color aditivo de las pantallas."],["CMYK","Modo de color sustractivo de la impresión."],["Síntesis aditiva","Mezcla de luces: R, G y B suman blanco."],["Síntesis sustractiva","Mezcla de tintas que absorben luz."],["Tono","El color puro."],["Saturación","Intensidad o pureza del color."],["Luminosidad","Lo claro u oscuro de un color."],["Brillo","Claridad general de la imagen."],["Contraste","Diferencia entre zonas claras y oscuras."],["Temperatura de color","Tendencia cálida o fría de una imagen."],["Histograma","Gráfico de la distribución de luminosidad."],["Compresión con pérdida","Reduce el peso eliminando información, como JPEG."],["Compresión sin pérdida","Reduce el peso sin eliminar información, como PNG."],["JPEG","Formato de foto con compresión con pérdida."],["PNG","Formato sin pérdida con transparencia."],["RAW","Datos sin procesar del sensor."],["SVG","Formato vectorial para la web."],["Capa","Hoja apilable que permite editar sin tocar el original."],["Máscara de capa","Oculta partes de una capa sin borrarlas."],["Selección","Zona marcada para aplicar un cambio solo ahí."],["Clonado","Copiar una zona de la imagen sobre otra."],["Fotomontaje","Combinación de partes de varias imágenes."],["Trabajo no destructivo","Editar sin perder el original, usando capas y máscaras."],["Software libre","Programa que se puede usar, estudiar, copiar y mejorar."],["GIMP","Editor de imágenes de mapa de bits libre."],["Inkscape","Editor de gráficos vectoriales libre."],["Deepfake","Imagen o vídeo falso que parece real, creado con IA."],["Licencia Creative Commons","Licencia que permite reutilizar una obra con condiciones."]];
 u.quiz=[
  ["¿Qué ocurre al ampliar mucho una imagen de mapa de bits?",["Se vuelve más nítida","Se pixela","Cambia a vectorial","No cambia"],1,"Se ven los píxeles porque no hay más información."],
  ["¿Qué tipo de imagen conviene para un logotipo que se usará en tamaños muy distintos?",["JPEG","Mapa de bits de baja resolución","Vectorial","GIF"],2,"Una imagen vectorial mantiene la nitidez a cualquier tamaño."],
  ["¿Qué formato elegirías para un logotipo con fondo transparente en una web?",["JPEG","PNG","RAW","BMP"],1,"El PNG conserva la transparencia y no pierde calidad."],
  ["¿Qué significa RGB?",["Rojo, Gris, Blanco","Rojo, Verde, Azul","Rojo, Gris, Beige","Radio, Grafismo, Brillo"],1,"Son los tres colores luz de la síntesis aditiva."],
  ["¿Qué modo de color se usa para imprimir?",["RGB","CMYK","HDR","SVG"],1,"La impresión usa tintas cian, magenta, amarilla y negra."],
  ["¿Qué es el contraste?",["La diferencia entre las zonas más claras y las más oscuras","El tamaño de la imagen","La nitidez","El color dominante"],0,"Mucho contraste da una imagen dura; poco, una apagada."],
  ["Un histograma amontonado a la izquierda indica una imagen...",["Muy clara","Oscura","Perfecta","Vectorial"],1,"Las sombras están a la izquierda."],
  ["¿Para qué sirve una máscara de capa?",["Para borrar definitivamente","Para ocultar o mostrar partes sin borrarlas","Para cambiar el formato","Para aumentar el tamaño"],1,"Permite editar sin destruir el original."],
  ["¿Qué significa trabajar de forma no destructiva?",["Borrar el original","Conservar el original y usar capas y máscaras","No guardar nunca","Editar solo en JPEG"],1,"Se puede volver atrás en cualquier momento."],
  ["¿Qué programa libre sirve para dibujo vectorial?",["GIMP","Inkscape","Krita","Darktable"],1,"Inkscape es el editor vectorial libre."],
  ["¿Cuál de estas prácticas es ética?",["Cambiar el sentido de una noticia con una foto falsa","Recortar y corregir la luz de tu propia foto","Suplantar a una persona","Inventar una prueba"],1,"Retocar para mejorar es normal; manipular para engañar no lo es."],
  ["¿Qué hay que hacer al usar una imagen con licencia Creative Commons de reconocimiento?",["Nada","Citar al autor","Venderla","Cambiar su nombre"],1,"La licencia exige reconocer la autoría."],
  ["¿Por qué conviene conservar el original en RAW o PNG?",["Porque ocupa menos","Porque cada JPEG guardado pierde algo de calidad","Porque es más bonito","Por moda"],1,"El JPEG elimina información cada vez que se guarda."]
 ];
 u.clase={reto:"Reto de clase: encuentra el truco. Cada grupo prepara dos imágenes: una auténtica y otra retocada con un cambio verosímil (una sombra, un objeto añadido, un color). El resto de la clase tiene que averiguar cuál es la manipulada y explicar qué pistas la delatan (luz, bordes, perspectiva, escala). Después, cada grupo cuenta qué herramienta usó y debate si el retoque sería ético en una noticia.",
  breakout:["Breakout: los cuatro candados de la imagen digital",[["Unidad mínima de una imagen de mapa de bits.",["pixel"]],["Modo de color de las pantallas formado por rojo, verde y azul.",["rgb"]],["Elemento que permite ocultar partes de una capa sin borrarlas. Máscara de ...",["capa","de capa","mascara de capa"]],["Programa libre de edición de imágenes ráster cuyo nombre empieza por G.",["gimp"]]],"Todos los candados abiertos: ya dominas las bases del retoque."],
  kahoot:"",live:"",liveq:"imagen digital píxel resolución RGB CMYK"};
 u.mapa={n:[["la","Tratamiento|digital de imágenes",480,30,"#101820"],
  ["i","La imagen|digital",100,100,"#7a4fb5"],["i1","Mapa de bits|y vectorial",100,170,"#9b72cf"],["i2","Píxel y|resolución",100,222,"#9b72cf"],["i3","Formatos y|compresión",100,274,"#9b72cf"],
  ["c","El color",290,100,"#1a8a4a"],["c1","RGB y CMYK",290,170,"#2ea060"],["c2","Tono, saturación|y luminosidad",290,222,"#2ea060"],["c3","Brillo, contraste|y temperatura",290,274,"#2ea060"],["c4","Histograma",290,326,"#2ea060"],
  ["h","Herramientas",480,100,"#c0392b"],["h1","Software libre:|GIMP, Inkscape",480,170,"#d9534f"],["h2","Capas y|máscaras",480,222,"#d9534f"],["h3","Selección|y clonado",480,274,"#d9534f"],["h4","Flujo no|destructivo",480,326,"#d9534f"],
  ["f","Fotomontaje|y generación",670,100,"#1F6FEB"],["f1","Integrar luz|y perspectiva",670,170,"#4a86d8"],["f2","Imágenes por|ordenador",670,222,"#4a86d8"],["f3","IA generativa",670,274,"#4a86d8"],
  ["e","Ética|y derechos",860,100,"#d17b00"],["e1","Retocar|vs manipular",860,170,"#e39a2d"],["e2","Deepfakes",860,222,"#e39a2d"],["e3","Creative|Commons",860,274,"#e39a2d"]],
  l:[["la","i"],["la","c"],["la","h"],["la","f"],["la","e"],["i","i1","e"],["i","i2","e"],["i","i3","e"],["c","c1","e"],["c","c2","e"],["c","c3","e"],["c","c4","e"],["h","h1","e"],["h","h2","e"],["h","h3","e"],["h","h4","e"],["f","f1","e"],["f","f2","e"],["f","f3","e"],["e","e1","e"],["e","e2","e"],["e","e3","e"]]};
 u.rico.push(["act","Actividad: retoque «antes y después»",{
  obj:["Aplicar un flujo de trabajo de retoque no destructivo con software libre.","Valorar con criterio ético los cambios realizados."],
  pasos:["Elige una fotografía propia con algún problema: poca luz, horizonte torcido, colores apagados o un elemento molesto.","Haz una copia y abre el proyecto en GIMP o en otro editor libre.","Recorta y endereza, corrige exposición, contraste y color, y retoca una zona con selección y máscara de capa.","Guarda el proyecto con sus capas y exporta la imagen final con el formato y el tamaño adecuados.","Presenta el antes y el después y explica cada cambio, la herramienta usada y la intención."],
  entrega:"Entrega el archivo del proyecto, la imagen exportada y una breve explicación, siguiendo las indicaciones de tu profesora.",
  rub:[["Corrección técnica","Exposición, contraste y color bien corregidos; resultado natural","Mejora clara con pequeños fallos","Mejora parcial o excesiva","Sin mejora o resultado dañado"],["Composición y recorte","Recorte con intención y aplicando reglas de composición","Recorte correcto","Recorte poco justificado","Sin recorte o perjudicial"],["Trabajo no destructivo","Capas, máscaras y proyecto guardado con el original intacto","Capas y proyecto, con algún paso destructivo","Trabajo casi todo destructivo","Sin proyecto ni original"],["Formato y exportación","Formato y tamaño adecuados al destino y bien justificados","Formato correcto con tamaño mejorable","Formato poco adecuado","Sin exportar o archivo inservible"],["Ética y fuentes","Explica la intención y cita fuentes y licencias","Explicación breve y alguna fuente","Poca reflexión","Sin reflexión ni fuentes"],["Presentación del antes y el después","Comparación clara y comentada paso a paso","Comparación clara","Comparación confusa","Sin comparación"]],
  amp:["Haz un fotomontaje creíble de tres capas e iguala luz, escala y color.","Vectoriza un logotipo sencillo con Inkscape y compáralo con la versión ráster.","Crea el cartel de tu cortometraje con GIMP o Inkscape.","Prepara tres tamaños de la misma imagen: web, redes e impresión."]}]);
 return u;
})();

// ================= UNIDAD 6. El sonido en producciones audiovisuales =================
CONTENIDO[6]=(function(){
 const u={comp:[3,4],criterios:[]};
 u.objetivos=["Explicar qué es el sonido y describir frecuencia, amplitud, timbre y duración.","Conocer el oído humano y los rangos de frecuencia audibles.","Elegir y colocar el micrófono adecuado para cada situación.","Grabar y editar audio con software libre cuidando los niveles.","Distinguir los géneros radiofónicos y diseñar el sonido de una pieza, incluido el podcast y la accesibilidad."];
 u.rico=[
  ["parte","1. Qué es el sonido"],
  ["def","Sonido","Vibración que se propaga por un medio elástico (el aire, el agua, un sólido) en forma de ondas. Nuestro oído la capta y el cerebro la interpreta. En el vacío no hay sonido, porque no hay medio por el que viajar."],
  ["p","Un sonido se describe con cuatro cualidades. Juega con el simulador para escuchar la frecuencia y la amplitud."],
  ["ul",["Altura (tono): grave o agudo. Depende de la <b>frecuencia</b>, que se mide en hercios (Hz): ciclos por segundo.","Intensidad (volumen): fuerte o suave. Depende de la <b>amplitud</b> de la onda y se mide en decibelios (dB).","Timbre: lo que distingue dos instrumentos o voces que tocan la misma nota. Depende de los armónicos que acompañan al sonido principal.","Duración: cuánto tiempo suena."]],
  ["onda"],
  ["clave","<b>Más amplitud no es más agudo.</b> La frecuencia decide si es grave o agudo; la amplitud decide si es fuerte o suave. Son cosas distintas y se confunden con facilidad."],
  ["h","El oído humano"],
  ["ul",["Oído externo: la oreja y el conducto auditivo recogen las ondas y las llevan al tímpano.","Oído medio: el tímpano vibra y los tres huesecillos (martillo, yunque y estribo) transmiten y amplifican la vibración.","Oído interno: en la cóclea, las vibraciones se transforman en señales nerviosas que viajan al cerebro por el nervio auditivo."]],
  ["tabla",["Concepto","Valor aproximado"],[["Rango de frecuencias audibles de una persona joven","20 Hz a 20 000 Hz (20 kHz)"],["Infrasonidos","Por debajo de 20 Hz"],["Ultrasonidos","Por encima de 20 kHz"],["Voz humana (frecuencia fundamental)","Unos 85 a 255 Hz, con armónicos hasta varios kHz"],["Sensibilidad máxima del oído","Entre 2 y 5 kHz, donde están muchas consonantes"],["Conversación normal","Unos 60 dB"],["Dolor y riesgo de daño","A partir de unos 120 dB; con exposición prolongada, desde unos 85 dB"]]],
  ["nota","Con la edad y con el ruido, el oído pierde sensibilidad a las frecuencias agudas. Proteger el oído con volúmenes moderados y descansos es una cuestión de salud."],

  ["parte","2. Captar el sonido: micrófonos y grabadoras"],
  ["def","Micrófono","Transductor que convierte las ondas sonoras en una señal eléctrica. Su calidad y su colocación determinan la calidad del sonido, que no se arregla del todo en la edición."],
  ["tabla",["Tipo","Cómo funciona","Características","Uso habitual"],[["Dinámico","Una membrana mueve una bobina dentro de un imán","Resistente, no necesita alimentación, soporta volúmenes altos","Directos, entrevistas en exteriores, instrumentos"],["De condensador","Una membrana forma con otra placa un condensador","Muy sensible y detallado, necesita alimentación (phantom de 48 V o pila)","Estudio, voz, locución"],["De corbata (lavalier)","Micrófono pequeño que se prende a la ropa","Discreto, siempre a la misma distancia de la boca","Entrevistas y reportajes"],["De cañón (shotgun)","Micrófono largo y muy direccional","Capta lo que tiene delante y rechaza los laterales","Rodajes de cine y vídeo, sobre una jirafa"]]],
  ["h","Patrón polar: de dónde capta"],
  ["p","El <b>patrón polar</b> indica en qué direcciones es sensible el micrófono. Elige uno y observa su forma."],
  ["polar"],
  ["h","Buenas prácticas de captación"],
  ["ul",["Coloca el micrófono lo más cerca posible de la fuente (una mano de distancia para la voz) y fuera del viento.","Usa un antipop o un cortaviento para evitar los golpes de las «p» y el ruido del aire.","Escucha con auriculares mientras grabas.","Graba unos segundos de silencio de la sala («tono de sala»): sirve para limpiar el ruido después.","Graba el sonido directo, el de ambiente y, si hace falta, los efectos (foley) por separado."]],
  ["clave","<b>El sonido es la mitad de la película.</b> Un espectador perdona una imagen mediocre, pero casi nunca un diálogo que no se entiende."],
  ["h","Conexiones y equipos"],
  ["ul",["XLR: conector profesional de tres pines, equilibrado y poco sensible a interferencias.","Jack (3,5 o 6,3 mm): común en equipos de consumo.","USB: micrófonos que se conectan directamente al ordenador.","Grabadora portátil: graba el audio de forma independiente y suele tener entradas XLR y alimentación phantom."]],

  ["parte","3. El sonido digital"],
  ["def","Digitalización del sonido","Proceso por el que se mide la onda sonora muchas veces por segundo (<b>muestreo</b>) y se guarda cada medida como un número, con una precisión determinada (<b>profundidad de bits</b>)."],
  ["tabla",["Parámetro","Qué es","Valores habituales"],[["Frecuencia de muestreo","Número de mediciones por segundo","44,1 kHz (CD y música), 48 kHz (vídeo)"],["Profundidad de bits","Precisión de cada medida","16 bits (CD), 24 bits (grabación profesional)"],["Canales","Número de pistas simultáneas","Mono (1), estéreo (2), envolvente (5.1…)"]]],
  ["clave","Para vídeo se graba y se edita a <b>48 kHz</b>. Si un proyecto mezcla 44,1 y 48 kHz, el programa tendrá que remuestrear y puede haber desajustes."],
  ["tabla",["Formato","Compresión","Cuándo usarlo"],[["WAV","Sin comprimir","Grabación y edición de máxima calidad"],["FLAC","Comprimido sin pérdida","Archivo y almacenamiento sin perder calidad"],["MP3","Comprimido con pérdida","Distribución general"],["AAC","Comprimido con pérdida, más eficiente que el MP3","Plataformas y vídeos en línea"],["OGG (Vorbis)","Comprimido con pérdida, formato libre","Juegos y web"]]],
  ["h","Los niveles: que no se sature"],
  ["p","El nivel de una grabación se mide en decibelios. En digital el máximo es 0 dBFS: lo que lo supera se <b>satura</b> (clipping) y suena distorsionado, y ese error no se puede arreglar. Por eso se graba con margen."],
  ["ul",["Voz hablada: picos en torno a –12 dBFS, con margen de seguridad.","Evita los picos que lleguen a 0 dB.","Una grabación muy baja sube el ruido de fondo al amplificarla después."]],
  ["ej","Si en una entrevista tu invitado grita de repente y no habías dejado margen, la grabación se satura. Con picos habituales en –12 dB, ese grito aún cabe."],

  ["parte","4. El lenguaje sonoro: cine, radio y bandas sonoras"],
  ["p","El sonido de una obra se compone de cuatro elementos que ya viste en la unidad de guiones: <b>palabra</b>, <b>música</b>, <b>efectos sonoros</b> y <b>silencio</b>. Cada uno cumple funciones distintas."],
  ["tabla",["Elemento","Funciones"],[["Palabra","Informar, caracterizar personajes, narrar (voz en off)"],["Música","Crear atmósfera, anticipar emociones, dar ritmo, identificar personajes con un <i>leitmotiv</i>"],["Efectos sonoros","Dar realismo, sugerir lo que no se ve, destacar acciones"],["Silencio","Generar tensión, subrayar un momento, dar descanso"]]],
  ["def","Banda sonora","Conjunto de todos los sonidos de una obra audiovisual: diálogos, música y efectos. En sentido más estricto, se llama así a la música original o seleccionada para la obra."],
  ["ul",["Sonido directo: el que se graba durante el rodaje.","Doblaje y ADR: voces regrabadas después en estudio.","Foley: efectos creados y grabados en sincronía con la imagen (pasos, ropa, objetos).","Música original (compuesta para la obra) o música de archivo o con licencia.","Mezcla: equilibrar volúmenes y colocar los sonidos en el espacio."]],
  ["ej","El tiburón de <i>Tiburón</i> no se ve durante buena parte de la película, pero su tema musical avisa de su presencia: el sonido cuenta lo que la imagen oculta."],
  ["h","Sonido diegético y extradiegético"],
  ["p","Recuerda: el sonido <b>diegético</b> pertenece al mundo de la historia (la radio de una cocina) y el <b>extradiegético</b> solo lo oye el espectador (la música que sube la tensión)."],
  ["h","Géneros radiofónicos"],
  ["tabla",["Género","Qué es"],[["Noticia o boletín","Información breve, objetiva y de actualidad"],["Entrevista","Conversación para conocer una persona o un tema"],["Reportaje","Investigación con varias voces y ambientes sonoros"],["Debate o tertulia","Conversación entre varias personas con opiniones"],["Magacín","Programa largo con secciones variadas"],["Dramatizado (radioteatro)","Ficción solo con voz, música y efectos"],["Programa musical","Selección y comentario de música"],["Retransmisión","Narración en directo de un acto o un partido"]]],
  ["h","El podcast"],
  ["def","Podcast","Programa de audio (o, a veces, de vídeo) que se publica en internet y que se puede escuchar cuando se quiere. Puede ser entrevista, narración, ficción sonora o divulgación."],
  ["ol",["Define el tema, el público y el formato (duración, secciones, tono).","Escribe un guion o una escaleta con la entrada, el desarrollo y el cierre.","Graba con un buen micrófono en un lugar silencioso.","Edita: elimina silencios y muletillas, equilibra volúmenes y añade música y efectos.","Exporta en un formato adecuado (por ejemplo, MP3 o AAC) y publica con una carátula y una descripción."]],

  ["parte","5. Edición y mezcla de audio con software libre"],
  ["p","El programa libre más extendido para edición de audio es <b>Audacity</b>. Funciona con pistas apiladas: cada una contiene una grabación y se pueden cortar, mover, ajustar y mezclar."],
  ["ul",["Cortar, copiar, pegar y mover fragmentos para eliminar errores y ordenar la grabación.","Fundidos de entrada y de salida para que los cortes no suenen bruscos.","Normalizar: ajusta el volumen máximo de una pista a un nivel fijo.","Reducción de ruido: se toma una muestra del «tono de sala» y se resta del resto de la pista. Si se exagera, la voz suena metálica.","Ecualización: sube o baja zonas de frecuencias, por ejemplo, para recortar graves molestos de una voz.","Compresión: reduce la diferencia entre las partes fuertes y las suaves para que la voz se mantenga constante."]],
  ["clave","El proceso de edición es: <b>1) limpiar, 2) ordenar, 3) equilibrar niveles, 4) añadir música y efectos, 5) mezclar, 6) exportar</b>. No añadas efectos antes de limpiar."],
  ["h","La mezcla"],
  ["ul",["La voz debe entenderse siempre: es lo más importante.","La música y los ambientes bajan de volumen cuando hay palabra (se llama «ducking»).","Coloca los sonidos en el espacio con el panorama estéreo (izquierda y derecha).","Escucha el resultado con auriculares y con altavoces pequeños, como los del móvil."]],

  ["parte","6. Accesibilidad: audiodescripción y subtitulado"],
  ["p","Un producto audiovisual completo debe poder disfrutarlo cualquier persona. Dos recursos clave son la <b>audiodescripción</b> (para personas ciegas o con baja visión), que viste en la unidad 3, y el <b>subtitulado para personas sordas o con discapacidad auditiva</b>."],
  ["ul",["Los subtítulos para personas sordas transcriben los diálogos, identifican quién habla e incluyen los sonidos relevantes: [PUERTA CERRÁNDOSE], [MÚSICA TENSA].","Deben ser legibles: letra clara, buen contraste, máximo de dos líneas y un tiempo de lectura suficiente.","Se sincronizan con la imagen: aparecen cuando se oye la frase y desaparecen cuando termina.","El subtitulado puede ser abierto (incrustado en la imagen) o cerrado (se puede activar y desactivar)."]],
  ["tabla",["","Audiodescripción","Subtitulado para personas sordas"],[["Dirigido a","Personas ciegas o con baja visión","Personas sordas o con discapacidad auditiva"],["Qué añade","Descripción de lo visual","Texto de diálogos y sonidos"],["Cómo se presenta","Voz narrada en los huecos","Texto en pantalla"]]],
  ["nota","En España, las normas UNE 153020 (audiodescripción) y UNE 153010 (subtitulado para personas sordas) recogen los requisitos y pautas. Consulta siempre su versión vigente."]
 ];
 u.actividades=["Cambia la frecuencia en el simulador y apunta a partir de qué valor dejas de oír el sonido. Compara con tus compañeros.","Graba tu voz leyendo un texto con tres distancias del micrófono y compara cómo suena cada una.","Graba un paisaje sonoro de dos minutos de un lugar del centro y describe los sonidos que lo componen.","Graba un diálogo de 20 segundos con y sin cortaviento y analiza las diferencias.","Edita una grabación con Audacity: limpia, normaliza, añade un fundido y exporta en dos formatos.","Escribe y graba el guion de un podcast de dos minutos con música y efectos.","Subtitula una escena de 30 segundos para personas sordas con las pautas de la unidad."];
 u.glosario=[["Sonido","Vibración que se propaga en forma de ondas por un medio."],["Onda sonora","Propagación de la vibración de un sonido."],["Frecuencia","Número de ciclos por segundo de una onda; se mide en Hz."],["Hercio (Hz)","Unidad de frecuencia."],["Amplitud","Tamaño de la onda; determina la intensidad."],["Decibelio (dB)","Unidad con la que se mide el nivel o la intensidad del sonido."],["Tono (altura)","Cualidad que distingue entre grave y agudo."],["Timbre","Cualidad que distingue dos fuentes que producen la misma nota."],["Armónico","Frecuencia múltiplo de la fundamental que da el timbre."],["Infrasonido","Sonido por debajo de 20 Hz."],["Ultrasonido","Sonido por encima de 20 kHz."],["Cóclea","Órgano del oído interno que transforma las vibraciones en señales nerviosas."],["Micrófono","Dispositivo que convierte sonido en señal eléctrica."],["Micrófono dinámico","Micrófono resistente de membrana, bobina e imán."],["Micrófono de condensador","Micrófono sensible que necesita alimentación."],["Micrófono de corbata","Micrófono pequeño que se prende a la ropa."],["Micrófono de cañón","Micrófono direccional largo."],["Patrón polar","Sensibilidad del micrófono según la dirección."],["Cardioide","Patrón polar que capta sobre todo por delante."],["Omnidireccional","Patrón polar que capta por igual desde todas las direcciones."],["Phantom (48 V)","Alimentación que se envía por el cable a micros de condensador."],["XLR","Conector profesional equilibrado de tres pines."],["Frecuencia de muestreo","Mediciones por segundo en la digitalización."],["Profundidad de bits","Precisión de cada medida del sonido digital."],["WAV","Formato de audio sin comprimir."],["MP3","Formato de audio comprimido con pérdida."],["Saturación (clipping)","Distorsión por superar el nivel máximo digital."],["dBFS","Decibelios relativos al máximo digital."],["Banda sonora","Conjunto de diálogos, música y efectos de una obra."],["Foley","Efectos sonoros grabados en sincronía con la imagen."],["Doblaje","Sustitución de voces por otras grabadas después."],["Mezcla","Equilibrio de volúmenes y posición de los sonidos."],["Ecualización","Ajuste del volumen de zonas de frecuencias."],["Normalizar","Ajustar el nivel máximo de una pista a un valor fijo."],["Podcast","Programa de audio que se publica en internet."],["Género radiofónico","Tipo de programa de radio por su forma y su finalidad."],["Subtitulado para personas sordas","Subtítulos con diálogos, hablantes y sonidos relevantes."]];
 u.quiz=[
  ["¿De qué depende que un sonido sea grave o agudo?",["De la amplitud","De la frecuencia","Del timbre","De la duración"],1,"Más frecuencia, más agudo."],
  ["¿Qué mide el decibelio?",["La frecuencia","El nivel o la intensidad del sonido","El tono","El tiempo"],1,"El decibelio mide intensidad o nivel."],
  ["¿Qué rango de frecuencias puede oír una persona joven?",["0 a 100 Hz","20 Hz a 20 000 Hz","1 a 10 Hz","20 000 a 40 000 Hz"],1,"Es el rango audible aproximado."],
  ["¿Qué distingue a un violín de una flauta que tocan la misma nota?",["La frecuencia","La amplitud","El timbre","La duración"],2,"El timbre depende de los armónicos."],
  ["¿Qué micrófono es muy direccional y se usa en rodajes?",["De corbata","De cañón","Omnidireccional","De pie"],1,"El de cañón rechaza lo que no tiene delante."],
  ["¿Qué patrón polar capta por delante y rechaza lo de atrás?",["Omnidireccional","Cardioide","Ninguno","Todos por igual"],1,"El cardioide es el más usado para voz."],
  ["¿Qué frecuencia de muestreo se suele usar en vídeo?",["8 kHz","22 kHz","48 kHz","192 000 kHz"],2,"En vídeo se trabaja a 48 kHz."],
  ["¿Qué formato de audio no está comprimido?",["MP3","WAV","AAC","OGG"],1,"WAV guarda el audio sin comprimir."],
  ["¿Qué ocurre si una grabación supera 0 dBFS?",["Suena mejor","Se satura y distorsiona","Se reduce el ruido","Nada"],1,"El clipping no se puede corregir después."],
  ["¿Para qué sirve grabar unos segundos de silencio de la sala?",["Para decorar","Para usarlo como muestra en la reducción de ruido","Para ahorrar espacio","Para subir el volumen"],1,"El programa aprende cuál es el ruido y lo resta."],
  ["¿Qué es el foley?",["Un tipo de micrófono","Efectos sonoros creados y grabados en sincronía con la imagen","Un tipo de música","Un conector"],1,"Pasos, ropa y objetos se graban a posteriori."],
  ["¿Qué es el «ducking» en una mezcla?",["Subir la música cuando habla alguien","Bajar música y ambientes cuando hay palabra","Quitar la voz","Grabar con dos micrófonos"],1,"La voz tiene prioridad."],
  ["¿A quién va dirigido el subtitulado para personas sordas?",["A personas ciegas","A personas sordas o con discapacidad auditiva","A actores","A músicos"],1,"Incluye diálogos, quién habla y sonidos relevantes."],
  ["¿Cuál es el orden correcto de la edición de audio?",["Mezclar y luego limpiar","Limpiar, ordenar, equilibrar, añadir música y efectos, mezclar y exportar","Exportar y luego editar","Añadir efectos y luego limpiar"],1,"Primero se limpia y después se añade lo demás."]
 ];
 u.clase={reto:"Reto de clase: el mapa sonoro del centro. Cada grupo graba, con la misma grabadora o móvil, 30 segundos de un lugar distinto del instituto (patio, biblioteca, pasillo, cantina) sin hablar. Se reproducen sin decir el lugar y la clase lo adivina, justificando con los sonidos: ambiente, eco, frecuencias graves o agudas, voces lejanas. Después se comparan los niveles y el ruido de cada grabación.",
  breakout:["Breakout: los cuatro candados del sonido",[["Número de ciclos por segundo de una onda sonora. Se mide en hercios.",["frecuencia"]],["Cualidad del sonido que permite distinguir dos instrumentos que tocan la misma nota.",["timbre"]],["Efectos sonoros creados y grabados en sincronía con la imagen.",["foley"]],["Distorsión que aparece cuando el nivel supera el máximo digital.",["saturacion","clipping"]]],"Candados abiertos: ya escuchas con otros oídos."],
  kahoot:"",live:"",liveq:"el sonido frecuencia amplitud micrófono audio"};
 u.mapa={n:[["la","El sonido en|producciones",480,30,"#101820"],
  ["s","El sonido",100,100,"#7a4fb5"],["s1","Frecuencia|y tono",100,170,"#9b72cf"],["s2","Amplitud|y decibelios",100,222,"#9b72cf"],["s3","Timbre|y duración",100,274,"#9b72cf"],["s4","El oído humano",100,326,"#9b72cf"],
  ["m","Captación",290,100,"#1a8a4a"],["m1","Dinámico|y condensador",290,170,"#2ea060"],["m2","Corbata|y cañón",290,222,"#2ea060"],["m3","Patrón polar",290,274,"#2ea060"],["m4","XLR, jack|y USB",290,326,"#2ea060"],
  ["d","Sonido digital",480,100,"#c0392b"],["d1","Muestreo|y bits",480,170,"#d9534f"],["d2","WAV, MP3|y FLAC",480,222,"#d9534f"],["d3","Niveles|y saturación",480,274,"#d9534f"],
  ["l","Lenguaje|sonoro",670,100,"#1F6FEB"],["l1","Palabra y música",670,170,"#4a86d8"],["l2","Efectos|y silencio",670,222,"#4a86d8"],["l3","Géneros|radiofónicos",670,274,"#4a86d8"],["l4","Podcast",670,326,"#4a86d8"],
  ["e","Edición y|accesibilidad",860,100,"#d17b00"],["e1","Audacity",860,170,"#e39a2d"],["e2","Mezcla",860,222,"#e39a2d"],["e3","Audiodescripción",860,274,"#e39a2d"],["e4","Subtitulado|para sordos",860,326,"#e39a2d"]],
  l:[["la","s"],["la","m"],["la","d"],["la","l"],["la","e"],["s","s1","e"],["s","s2","e"],["s","s3","e"],["s","s4","e"],["m","m1","e"],["m","m2","e"],["m","m3","e"],["m","m4","e"],["d","d1","e"],["d","d2","e"],["d","d3","e"],["l","l1","e"],["l","l2","e"],["l","l3","e"],["l","l4","e"],["e","e1","e"],["e","e2","e"],["e","e3","e"],["e","e4","e"]]};
 u.rico.push(["act","Actividad: mini podcast con sonido cuidado",{
  obj:["Planificar, grabar y editar una pieza sonora de dos minutos con calidad técnica.","Aplicar las buenas prácticas de captación, niveles y mezcla."],
  pasos:["Elige tema, público y formato, y escribe una escaleta con entrada, desarrollo y cierre.","Prepara el equipo: micrófono, cortaviento, auriculares y un lugar silencioso.","Graba unos segundos de silencio de sala y después la locución con picos en torno a –12 dB.","Edita en Audacity: limpia, ordena, normaliza, añade fundidos, música y efectos, y mezcla.","Exporta en WAV o FLAC (original) y en MP3 o AAC (distribución). Prepara una transcripción para accesibilidad."],
  entrega:"Entrega el audio final, la escaleta y la transcripción, siguiendo las indicaciones de tu profesora.",
  rub:[["Planificación y guion","Escaleta clara con entrada, desarrollo y cierre, y público definido","Escaleta correcta","Escaleta incompleta","Sin guion"],["Calidad de la grabación","Voz clara, sin ruidos ni saturación, con niveles correctos","Buena con algún ruido leve","Ruidos o niveles irregulares","Voz ininteligible o saturada"],["Edición","Cortes limpios, fundidos y niveles equilibrados","Edición correcta con pequeños fallos","Cortes bruscos o niveles irregulares","Sin edición"],["Mezcla y recursos sonoros","Música y efectos aportan y la voz se entiende siempre","Recursos correctos, algún desajuste","Recursos que tapan la voz","Sin recursos o mal usados"],["Accesibilidad","Incluye transcripción completa y cuidada","Transcripción con fallos","Transcripción parcial","Sin transcripción"],["Contenido y presentación","Tema bien desarrollado, claro y atractivo","Tema correcto","Tema poco desarrollado","Sin contenido claro"]],
  amp:["Compara la misma frase grabada con micrófono de cañón, de corbata y con el micrófono del móvil.","Crea un paisaje sonoro de un minuto sin voces, solo con ambientes y efectos propios (foley).","Sonoriza un fragmento de cine mudo de 30 segundos con música y efectos.","Prepara el subtitulado para personas sordas de un fragmento de tu cortometraje."]}]);
 return u;
})();

// ================= UNIDAD 7. Edición de vídeo con Kdenlive =================
CONTENIDO[7]=(function(){
 const u={comp:[2,3,4],criterios:[]};
 u.objetivos=["Diferenciar la edición lineal y la no lineal, y explicar el flujo de trabajo de una edición.","Crear un proyecto en Kdenlive con los ajustes correctos e importar y organizar el material.","Montar planos en la línea de tiempo con cortes, transiciones, títulos, efectos y audio.","Aplicar criterios de montaje (continuidad, ritmo, corte en L y en J) vistos en la unidad 2.","Exportar la pieza al formato y soporte adecuados y analizar productos desde una perspectiva multicultural y de género."];
 u.rico=[
  ["parte","1. Qué es editar vídeo"],
  ["def","Edición o montaje","Proceso de seleccionar, ordenar, cortar y unir los planos grabados, junto con el sonido, la música, los títulos y los efectos, para construir la pieza audiovisual final. Es el momento en que la historia toma su forma definitiva."],
  ["tabla",["","Edición lineal","Edición no lineal"],[["Cómo funciona","Se copian los planos uno detrás de otro sobre una cinta, en orden","El material está en un ordenador y se puede acceder a cualquier punto"],["Cambios","Si quieres cambiar algo del principio, hay que rehacer lo posterior","Se puede cambiar, mover o eliminar cualquier plano en cualquier momento"],["Original","Se puede perder calidad al copiar","El original no se toca (edición no destructiva)"],["Hoy","Casi desaparecida","Estándar en cine, televisión e internet"]]],
  ["p","Kdenlive (de <i>KDE Non-Linear Video Editor</i>) es un editor de vídeo no lineal de <b>software libre</b>. Funciona en Linux, Windows y macOS, y es gratuito."],
  ["h","El flujo de trabajo"],
  ["ol",["<b>Organizar</b> el material: revisar las tomas y elegir las mejores.","<b>Importar</b> los archivos al proyecto.","<b>Montar</b> el corte de planos en la línea de tiempo (el primer montaje o «ensamblaje»).","<b>Afinar</b> el ritmo: recortar y ajustar cada plano.","<b>Sonorizar</b>: diálogos, música, efectos y mezcla.","<b>Acabado</b>: transiciones, títulos, corrección de color y efectos.","<b>Revisar y exportar</b> (renderizar) la pieza final."]],
  ["clave","El montaje no se improvisa: parte del <b>guion técnico</b> (unidad 3) y de las <b>tomas buenas</b> anotadas en el rodaje (unidad 4). Trabajar con ese material ordenado ahorra horas."],

  ["parte","2. La interfaz de Kdenlive"],
  ["tabla",["Zona","Para qué sirve"],[["Contenedor de proyecto","Lista de los clips importados (vídeo, audio, imágenes). Se pueden organizar en carpetas"],["Monitor de clip","Permite ver un clip original y marcar el punto de entrada y de salida del trozo que quieres usar"],["Monitor de proyecto","Muestra el resultado del montaje en la línea de tiempo"],["Línea de tiempo (timeline)","Donde se montan los clips en pistas de vídeo y de audio, ordenados en el tiempo"],["Efectos y transiciones","Biblioteca de efectos (color, velocidad, estabilización…) y transiciones"],["Títulos","Herramienta para crear rótulos y créditos"],["Mezclador de audio","Controla el volumen de cada pista"]]],
  ["note",""],
  ["p","En la línea de tiempo hay <b>pistas</b> apiladas: arriba suelen estar las de vídeo (V2, V1) y abajo las de audio (A1, A2). Lo que está en una pista de arriba se ve por encima de lo que está debajo. Cada clip se coloca en el tiempo y puede moverse, recortarse o cortarse."],
  ["h","Herramientas de la línea de tiempo"],
  ["ul",["Selección: mueve y selecciona clips.","Cuchilla (razor): divide un clip en dos en el punto marcado.","Recorte (trim): acorta o alarga el comienzo o el final de un clip.","Separador (spacer): mueve de golpe todo lo que hay a la derecha para hacer o quitar espacio.","Marcadores y guías: señalan puntos importantes, como el ritmo de una música."]],
  ["nota","Los atajos de teclado y algunos nombres de los menús cambian entre versiones de Kdenlive. Mantén abierta la ayuda de tu versión y personaliza los atajos en la configuración."],

  ["parte","3. Crear el proyecto e importar el material"],
  ["ol",["Abre Kdenlive y crea un proyecto nuevo.","Elige un <b>perfil</b> acorde con el material: la misma resolución y los mismos fotogramas por segundo con los que has grabado (por ejemplo, 1920×1080 a 25 fps).","Guarda el proyecto en una carpeta propia desde el principio y copia dentro los archivos que vas a usar. Si cambias el material de sitio, el proyecto no lo encuentra.","Importa los clips al contenedor de proyecto y ponles nombres comprensibles (E03_P02_T01).","Crea carpetas por escena, música, efectos y títulos."]],
  ["clave","Un archivo de proyecto de Kdenlive (.kdenlive) <b>no contiene los vídeos</b>, solo las instrucciones de montaje y la ubicación de los archivos. Por eso hay que conservar juntos los clips y el proyecto. Si abres el proyecto en otro ordenador sin los clips, faltarán."],
  ["h","Proxy: editar con fluidez"],
  ["p","Los vídeos pesados (4K, códecs muy comprimidos) pueden ir a saltos en un ordenador modesto. Los <b>clips proxy</b> son copias ligeras con las que se trabaja durante el montaje; al exportar se vuelve a usar el original de máxima calidad."],

  ["parte","4. Montar: cortes, ritmo y transiciones"],
  ["h","Del plano al montaje"],
  ["ol",["Ve a cada clip en el monitor de clip y marca el punto de entrada y de salida del trozo que quieres usar: eso es tu <b>plano de edición</b>.","Arrástralo a la línea de tiempo.","Coloca el siguiente plano pegado al anterior: el punto donde se unen es el <b>corte</b>.","Reproduce y ajusta con el recorte hasta que el corte «funcione»."]],
  ["clave","Recuerda la diferencia entre <b>toma</b> (grabación completa), <b>plano de edición</b> (el trozo que usas) y <b>plano de encuadre</b> (su escala). Kdenlive trabaja con el segundo: cada clip recortado en la línea de tiempo es un plano de edición."],
  ["h","Dónde cortar"],
  ["ul",["Corta en la acción (<i>match cut on action</i>): une dos planos en mitad de un movimiento (alguien se levanta, abre una puerta) para que el corte pase desapercibido.","Corta cuando el espectador ya ha entendido lo que ve; si te quedas más, la escena se alarga.","Mantén la continuidad: respeta el eje y los raccords de la unidad 2.","Corta al ritmo de la música o de la acción en secuencias dinámicas."]],
  ["ej","Una persona mira por la ventana (plano medio) y luego vemos lo que mira (plano general). Si cortas cuando levanta la mirada, el espectador sigue sus ojos y acepta el salto de forma natural."],
  ["h","Ritmo del montaje"],
  ["ul",["Planos cortos y muchos cortes: ritmo rápido; tensión, acción, energía.","Planos largos y pocos cortes: ritmo pausado; contemplación, calma o incomodidad.","La <b>duración media de plano</b> (ASL) se calcula dividiendo la duración total entre el número de planos. Varía mucho entre épocas y géneros."]],
  ["h","Cortes de imagen y de sonido"],
  ["p","Un truco profesional es no cortar siempre la imagen y el sonido en el mismo punto. Compáralo en la línea de tiempo: pulsa cada tipo de corte."],
  ["tline"],
  ["h","Transiciones"],
  ["p","Ya conoces los signos de puntuación del montaje (unidad 2). En Kdenlive, la mayoría son transiciones o composiciones que se aplican entre dos clips:"],
  ["tabla",["Transición","Cómo se hace","Significado"],[["Corte","Dos clips juntos, sin nada entre ellos","Continuidad; cambio inmediato"],["Fundido a negro","Efecto de fundido en el final del clip","Final de escena o de capítulo"],["Fundido encadenado (disolvencia)","Se superponen dos clips y se aplica una transición de mezcla","Paso del tiempo o cambio de lugar"],["Cortinilla","Un clip empuja al otro","Recurso expresivo o de estilo; se usa poco"]]],
  ["clave","Una transición vistosa no arregla un mal corte. En la mayoría de las escenas, el mejor efecto es el corte directo bien elegido."],

  ["parte","5. Imagen, sonido y texto en el montaje"],
  ["h","Audio"],
  ["ul",["Coloca los diálogos en las pistas de audio de abajo, la música en otras y los efectos en las siguientes. Así puedes ajustar cada nivel por separado.","Pon fundidos de entrada y de salida en la música y los ambientes.","Baja la música cuando hable alguien («ducking») y súbela en los silencios.","Evita saltos de volumen entre planos del mismo diálogo; usa el mismo ambiente de fondo para unir los cortes."]],
  ["h","Corrección de color"],
  ["p","Los planos de una misma escena deben parecer grabados en el mismo momento. Se corrigen el balance de blancos, el brillo y el contraste (como en la unidad 5) y después se puede dar un aspecto o «look» a toda la pieza, por ejemplo, tonos fríos para un thriller o cálidos para una historia nostálgica."],
  ["h","Títulos, rótulos y créditos"],
  ["ul",["Usa letras grandes, con buen contraste con el fondo y fáciles de leer.","Mantén cada rótulo en pantalla el tiempo suficiente para leerlo dos veces.","Respeta los márgenes de seguridad: no pongas texto pegado al borde.","Los créditos deben incluir a todas las personas que han participado, la música y los recursos usados con sus licencias."]],
  ["h","Efectos y velocidad"],
  ["ul",["Cambio de velocidad: cámara lenta o rápida (mejor si grabaste con más fotogramas por segundo).","Estabilización: reduce los temblores leves de la cámara en mano.","Recorte y reencuadre: un recorte moderado permite cambiar el encuadre, a costa de resolución.","Chroma (fondo verde): sustituye un color por otra imagen; exige luz uniforme."]],

  ["parte","6. Exportar y presentar la pieza"],
  ["def","Renderizar (exportar)","Proceso por el que el programa calcula todos los cambios del montaje y genera un archivo de vídeo final. Es independiente del proyecto: el proyecto se guarda para seguir editando; el archivo renderizado se distribuye."],
  ["tabla",["Destino","Formato recomendado","Observaciones"],[["Web y redes sociales","MP4 con H.264, resolución y fps del proyecto","Buen equilibrio entre calidad y peso"],["Proyección en el aula","MP4 H.264 Full HD","Comprueba que el reproductor lo abre"],["Archivo de calidad","Códec de alta calidad (por ejemplo, ProRes o MKV con H.265)","Pesa mucho; para conservar el máster"],["Pantalla vertical (móvil)","MP4 en 9:16","Prepara el proyecto vertical desde el principio"]]],
  ["h","Soportes del producto final"],
  ["ul",["Internet y plataformas de vídeo, con enlace o incrustado.","Archivo digital en memoria USB o disco.","Proyección en sala o en el aula.","Pantallas de exposición o de un evento."]],
  ["clave","<b>Comprueba la pieza completa</b> antes de entregarla: imagen, sonido, subtítulos y créditos. Un error de 2 segundos puede obligar a renderizar de nuevo."],
  ["h","Accesibilidad en el producto final"],
  ["ul",["Subtítulos para personas sordas, en un archivo aparte o grabados en la imagen.","Pista de audiodescripción o versión narrada, si procede.","Texto legible, contraste suficiente y sin destellos rápidos."]],

  ["parte","7. Analizar una pieza: forma, significado y contexto"],
  ["p","Una pieza audiovisual puede analizarse en tres niveles: sus aspectos <b>formales</b> (cómo está hecha), <b>semiológicos</b> (qué significan los signos que usa) y <b>contextuales</b> (en qué época, lugar y cultura se hizo y para quién). Hacerlo con una mirada multicultural y de género ayuda a ver qué representaciones se repiten y cuáles faltan."],
  ["tabla",["Nivel","Preguntas","Ejemplo"],[["Formal","¿Qué planos, ángulos, luz, sonido y ritmo usa?","Un contrapicado y música épica engrandecen al héroe"],["Semiológico","¿Qué significan los signos? ¿Qué connota la imagen?","El color rojo como peligro o como pasión"],["Contextual","¿Quién la hizo, cuándo, para quién y con qué intención?","Un anuncio de los años 50 muestra roles de género de su época"]]],
  ["h","Mirada de género y diversidad"],
  ["ul",["¿Cuántos personajes con diálogo son mujeres y cuántos hombres? ¿Qué papeles tienen?","¿Hay protagonistas diversos por origen, edad, aspecto, orientación o capacidad? ¿O solo aparecen como complemento?","¿Qué estereotipos se repiten y cuáles se rompen?","¿Desde qué punto de vista se cuenta la historia? ¿Quién mira y quién es mirado?"]],
  ["nota","El test de Bechdel es una prueba sencilla: una obra la supera si aparecen al menos dos mujeres con nombre que hablan entre sí de algo que no sea un hombre. No mide la calidad de la obra ni si es feminista, pero sirve para observar la presencia de personajes femeninos."]
 ];
 u.rico=u.rico.filter(b=>b[0]!=="note");
 u.actividades=["Importa tres clips y marca el punto de entrada y de salida para usar solo la mejor parte de cada uno.","Monta una escena de dos personajes con plano y contraplano respetando el eje y el raccord.","Crea un corte en L y otro en J en la misma escena y compara el efecto.","Añade un fundido encadenado y un fundido a negro, y explica qué significan en tu historia.","Mezcla diálogos, ambiente y música y comprueba que la voz se entiende siempre.","Renderiza tu pieza en dos formatos y compara calidad y peso.","Analiza un anuncio con los tres niveles (formal, semiológico y contextual) y con una mirada de género."];
 u.glosario=[["Edición (montaje)","Selección, orden y unión de planos y sonidos para construir la obra."],["Edición lineal","Edición secuencial sobre cinta, sin poder modificar fácilmente lo anterior."],["Edición no lineal","Edición en ordenador con acceso a cualquier punto y sin tocar el original."],["Kdenlive","Editor de vídeo no lineal de software libre."],["Contenedor de proyecto","Zona donde están los clips importados."],["Monitor de clip","Visor para ver un clip original y marcar su entrada y su salida."],["Monitor de proyecto","Visor del montaje de la línea de tiempo."],["Línea de tiempo (timeline)","Zona donde se ordenan los clips en pistas."],["Pista","Capa horizontal de la línea de tiempo para vídeo o audio."],["Clip","Fragmento de vídeo, audio o imagen."],["Punto de entrada y de salida","Marcas que delimitan el trozo de un clip que se utiliza."],["Corte","Unión directa entre dos planos."],["Plano de edición","Trozo de una toma que se usa entre dos cortes."],["Recorte (trim)","Acortar o alargar un clip desde sus extremos."],["Cuchilla (razor)","Herramienta que divide un clip en dos."],["Perfil de proyecto","Resolución, fotogramas por segundo y relación de aspecto del proyecto."],["Clip proxy","Copia ligera de un clip para editar con fluidez."],["Corte en la acción","Corte en mitad de un movimiento para que pase desapercibido."],["Corte en L","El sonido del plano anterior continúa sobre la imagen del siguiente."],["Corte en J","El sonido del plano siguiente comienza antes de que cambie la imagen."],["Fundido","Aparición o desaparición gradual de la imagen o el sonido."],["Fundido encadenado","Superposición de dos planos con una mezcla gradual."],["Cortinilla","Transición en la que un plano empuja o sustituye al otro."],["Ritmo del montaje","Velocidad a la que se suceden los planos."],["Duración media de plano (ASL)","Duración total dividida entre el número de planos."],["Ducking","Bajar música y ambientes cuando hay diálogo."],["Corrección de color","Ajustes para que los planos tengan un color coherente."],["Look","Aspecto cromático característico de toda la pieza."],["Chroma","Técnica que sustituye un color de fondo por otra imagen."],["Renderizar","Generar el archivo de vídeo final desde el proyecto."],["Códec","Método de compresión del vídeo."],["Máster","Versión de máxima calidad de la pieza final."],["Análisis formal","Estudio de cómo está hecha una pieza."],["Análisis semiológico","Estudio del significado de los signos de una pieza."],["Análisis contextual","Estudio del contexto en que se creó una pieza."],["Test de Bechdel","Prueba sobre presencia de personajes femeninos con nombre que hablan de algo distinto a un hombre."]];
 u.quiz=[
  ["¿Qué ventaja tiene la edición no lineal?",["Se copian los planos sobre cinta","Se puede cambiar cualquier plano sin rehacer lo demás","No hace falta ordenador","Pierde calidad al editar"],1,"El material es accesible en cualquier punto y el original no se toca."],
  ["Kdenlive es...",["Un programa de pago","Un editor de vídeo de software libre","Un editor de audio","Una cámara"],1,"Es un editor no lineal libre y gratuito."],
  ["¿Dónde se marcan el punto de entrada y de salida de un clip?",["En el monitor de clip","En el exportador","En la caja de efectos","En el menú de ayuda"],0,"Así defines el plano de edición que vas a usar."],
  ["¿Qué contiene el archivo de proyecto .kdenlive?",["Todos los vídeos","Las instrucciones de montaje y la ubicación de los archivos","El vídeo final","Solo el audio"],1,"Por eso hay que conservar los clips junto al proyecto."],
  ["¿Qué perfil de proyecto debes elegir?",["El que quede mejor","El mismo que el material grabado","Cualquiera","El más pequeño"],1,"Igual resolución y fps que los clips."],
  ["¿Para qué sirve un clip proxy?",["Para exportar mejor","Para editar con fluidez con una copia ligera","Para quitar el audio","Para subtitular"],1,"Se edita con el proxy y se exporta con el original."],
  ["¿Qué es un corte en L?",["Un corte con forma de L","El sonido del plano anterior continúa sobre la imagen del siguiente","El sonido del siguiente empieza antes","Un fundido"],1,"Permite escuchar la respuesta mientras vemos la reacción."],
  ["¿Qué transmite normalmente un fundido encadenado?",["Un golpe de acción","Paso del tiempo o cambio de lugar","Un error","Un cambio de cámara"],1,"Superpone dos planos con una mezcla gradual."],
  ["¿Por qué suele funcionar bien cortar en mitad de una acción?",["Porque es más rápido","Porque el movimiento oculta el corte","Porque lo exige Kdenlive","Porque ahorra espacio"],1,"El espectador sigue el movimiento y apenas nota el salto."],
  ["Una secuencia con muchos planos cortos transmite normalmente...",["Calma","Ritmo rápido y tensión","Aburrimiento","Silencio"],1,"Más cortes, más ritmo."],
  ["¿Qué significa renderizar?",["Grabar","Generar el archivo de vídeo final desde el proyecto","Importar clips","Crear un título"],1,"Es la exportación final."],
  ["¿Qué formato es adecuado para publicar en internet?",["MP4 con H.264","Un archivo sin comprimir de 200 GB","Un proyecto .kdenlive","Una captura"],0,"MP4 con H.264 equilibra calidad y peso."],
  ["¿Qué analiza el nivel semiológico?",["Cómo está grabado","Qué significan los signos que usa la pieza","Cuándo se hizo","Cuánto costó"],1,"Estudia significado y connotación."],
  ["¿Qué comprueba el test de Bechdel?",["La calidad de una obra","Si hay al menos dos mujeres con nombre que hablan de algo distinto a un hombre","El presupuesto","El tipo de plano"],1,"Es una herramienta simple para observar la presencia de personajes femeninos."]
 ];
 u.clase={reto:"Reto de clase: el mismo material, tres montajes. Se entrega a toda la clase el mismo conjunto de seis clips de una escena. Cada grupo monta su versión con un objetivo distinto: tensión, humor o calma, usando el orden, el ritmo, la música y los cortes. Se proyectan y se votan. Cada grupo debe justificar con el vocabulario de las unidades 2 y 7 qué decisiones de montaje han cambiado el significado.",
  breakout:["Breakout: los cuatro candados del montaje",[["Edición en ordenador que permite cambiar cualquier plano sin rehacer lo demás. Edición no ...",["lineal","no lineal"]],["Zona de Kdenlive donde se ordenan los clips en pistas. Línea de ...",["tiempo","de tiempo","timeline"]],["Corte en el que el sonido del plano anterior continúa sobre la imagen siguiente. Corte en ...",["l","corte en l"]],["Proceso de generar el archivo de vídeo final.",["renderizar","renderizado","exportar"]]],"Todos los candados abiertos: ya eres editor o editora."],
  kahoot:"",live:"",liveq:"edición de vídeo montaje Kdenlive"};
 u.mapa={n:[["la","Edición de vídeo|con Kdenlive",480,30,"#101820"],
  ["e","Editar vídeo",100,100,"#7a4fb5"],["e1","Lineal|y no lineal",100,170,"#9b72cf"],["e2","Flujo de|trabajo",100,222,"#9b72cf"],["e3","Software libre",100,274,"#9b72cf"],
  ["k","Kdenlive",290,100,"#1a8a4a"],["k1","Contenedor|y monitores",290,170,"#2ea060"],["k2","Línea de tiempo|y pistas",290,222,"#2ea060"],["k3","Perfil y proxy",290,274,"#2ea060"],["k4","Herramientas:|cuchilla, recorte",290,326,"#2ea060"],
  ["m","Montaje",480,100,"#c0392b"],["m1","Plano de edición|y corte",480,170,"#d9534f"],["m2","Ritmo",480,222,"#d9534f"],["m3","Corte en L|y en J",480,274,"#d9534f"],["m4","Transiciones",480,326,"#d9534f"],
  ["a","Imagen|y sonido",670,100,"#1F6FEB"],["a1","Audio y mezcla",670,170,"#4a86d8"],["a2","Color y look",670,222,"#4a86d8"],["a3","Títulos y créditos",670,274,"#4a86d8"],["a4","Efectos|y velocidad",670,326,"#4a86d8"],
  ["x","Exportar|y analizar",860,100,"#d17b00"],["x1","Renderizar",860,170,"#e39a2d"],["x2","Formatos|y soportes",860,222,"#e39a2d"],["x3","Accesibilidad",860,274,"#e39a2d"],["x4","Análisis formal,|semiológico y|contextual",860,326,"#e39a2d"]],
  l:[["la","e"],["la","k"],["la","m"],["la","a"],["la","x"],["e","e1","e"],["e","e2","e"],["e","e3","e"],["k","k1","e"],["k","k2","e"],["k","k3","e"],["k","k4","e"],["m","m1","e"],["m","m2","e"],["m","m3","e"],["m","m4","e"],["a","a1","e"],["a","a2","e"],["a","a3","e"],["a","a4","e"],["x","x1","e"],["x","x2","e"],["x","x3","e"],["x","x4","e"]]};
 u.rico.push(["act","Actividad: montaje de una pieza de un minuto",{
  obj:["Montar en Kdenlive una pieza de un minuto con imagen, sonido y títulos.","Aplicar criterios de continuidad, ritmo y accesibilidad."],
  pasos:["Parte del guion técnico y de las tomas buenas que anotaste en el rodaje.","Crea un proyecto con el perfil correcto, importa y organiza el material en carpetas.","Monta el primer corte, ajusta el ritmo y respeta el eje y el raccord.","Añade al menos un corte en L o en J, un fundido y un rótulo de título y de créditos.","Mezcla diálogos, música y efectos, y corrige el color para dar coherencia.","Exporta en MP4 (H.264) y revisa la pieza completa. Prepara subtítulos o una transcripción."],
  entrega:"Entrega el vídeo exportado y el proyecto con su carpeta de clips, siguiendo las indicaciones de tu profesora.",
  rub:[["Organización y flujo de trabajo","Proyecto con perfil correcto, carpetas claras y copia del material","Proyecto correcto con alguna carencia","Organización confusa","Sin organización"],["Montaje y continuidad","Cortes limpios, eje y raccord respetados","Cortes correctos con algún fallo","Varios saltos o fallos de raccord","Montaje caótico"],["Ritmo y narración","Ritmo adecuado a la historia y a la emoción buscada","Ritmo aceptable","Ritmo irregular","Sin intención narrativa"],["Sonido y mezcla","Voz clara, música y efectos equilibrados, con fundidos","Mezcla correcta con detalles por pulir","Volúmenes irregulares","Sonido inservible"],["Imagen, color y títulos","Color coherente, rótulos legibles y créditos completos","Color y rótulos correctos","Color irregular o rótulos poco legibles","Sin cuidado visual"],["Exportación y accesibilidad","Formato adecuado, pieza revisada y subtítulos o transcripción","Formato adecuado con subtítulos incompletos","Exportación con fallos","No se puede reproducir"]],
  amp:["Rehaz el montaje con otro ritmo y compara cómo cambia la emoción.","Crea un tráiler de 30 segundos de tu pieza.","Prepara la versión vertical (9:16) para redes.","Analiza tu propia pieza con los tres niveles de análisis y con mirada de género."]}]);
 return u;
})();

// ================= SITUACIÓN DE APRENDIZAJE FINAL: Cortometraje =================
CONTENIDO[8]=(function(){
 const u={comp:[1,2,3,4],criterios:[]};
 u.objetivos=["Crear un cortometraje de grupo aplicando todo lo aprendido en las siete unidades.","Organizar un equipo con roles definidos y un plan de trabajo con fechas.","Planificar, grabar, sonorizar y montar con criterios técnicos, estéticos y éticos.","Respetar los derechos de autor, la imagen de las personas y la accesibilidad.","Presentar, evaluar y mejorar el trabajo propio y el de los demás."];
 u.rico=[
  ["parte","1. En qué consiste la Situación de Aprendizaje"],
  ["p","Esta Situación de Aprendizaje (SdA) no es una unidad nueva con más teoría: es el <b>reto final</b> en el que pones en práctica todo lo que has trabajado en las unidades anteriores para crear un <b>cortometraje</b>."],
  ["def","Situación de Aprendizaje","Propuesta de trabajo en la que el alumnado resuelve un reto real o verosímil movilizando sus conocimientos, destrezas y actitudes, y aplicándolos de forma conjunta. Se evalúa tanto el producto final como el proceso."],
  ["def","Cortometraje","Obra audiovisual de ficción, documental o animación de corta duración. En los festivales suele considerarse cortometraje una obra de menos de 30 minutos; en el aula, lo normal es de entre 2 y 5 minutos."],
  ["tabla",["Fase","Unidad de la que partes","Qué produces"],[["Analizar","1 y 2","Referentes y un análisis de lenguaje audiovisual y géneros"],["Preparar","3","Idea, guion literario, guion técnico, storyboard y desglose"],["Grabar","4","Plan de rodaje, tomas y material organizado"],["Retocar","5","Cartel, imágenes y gráficos"],["Sonorizar","6","Banda sonora: diálogos, ambientes, efectos y música"],["Montar","7","Cortometraje final exportado"],["Presentar","Todas","Proyección, memoria y evaluación"]]],

  ["parte","2. El equipo y el plan de trabajo"],
  ["p","En un grupo de trabajo cada persona asume un <b>rol principal</b>, pero todas ayudan en lo demás. Una sugerencia para equipos de cuatro o cinco personas:"],
  ["tabla",["Rol","Responsabilidades"],[["Dirección","Visión de conjunto, dirección de intérpretes y decisiones finales"],["Producción","Plan de rodaje, permisos, calendario y cumplimiento de plazos"],["Guion y continuidad","Guion, desglose, registro de tomas y raccord"],["Imagen y luz","Cámara, encuadre, composición e iluminación"],["Sonido y montaje","Captación, edición y mezcla de sonido, y montaje"]]],
  ["h","Calendario sugerido"],
  ["ol",["Semana 1: idea, premisa y referencias; elección de géneros y roles.","Semana 2: guion literario, guion técnico y storyboard.","Semana 3: desglose, plan de rodaje, permisos y ensayo.","Semanas 4 y 5: rodaje y copias de seguridad.","Semana 6: sonido y montaje.","Semana 7: corrección, créditos, subtítulos y exportación.","Semana 8: proyección y evaluación."]],
  ["nota","Las fechas dependen de la programación de tu centro y de tu profesora. El calendario debe incluir <b>tiempo de reserva</b> para repetir tomas y corregir."],

  ["parte","3. Requisitos del cortometraje"],
  ["ul",["Duración orientativa: entre 2 y 5 minutos, créditos incluidos.","Historia con planteamiento, nudo y desenlace claros y con un conflicto.","Uso intencionado de, al menos, cuatro escalas de plano, dos angulaciones distintas y un movimiento de cámara.","Respeto del eje de acción y de la continuidad.","Sonido directo limpio y banda sonora con música, ambientes y, si procede, efectos.","Un cartel o una portada creados con tratamiento digital de imagen.","Títulos de crédito completos, con música e imágenes y sus licencias.","Subtítulos o transcripción para garantizar la accesibilidad.","Formato de entrega: MP4 (H.264), Full HD, 25 fps, salvo indicación diferente."]],
  ["h","Qué se entrega"],
  ["ol",["El cortometraje exportado.","La carpeta de preproducción: premisa, guion literario, guion técnico, storyboard, desglose y plan de rodaje.","El cartel o la portada.","La memoria del proceso: decisiones, dificultades y cómo se resolvieron.","La documentación de derechos: permisos de imagen y licencias de música y de imágenes."]],

  ["parte","4. Ética, derechos y protección de las personas"],
  ["ul",["Derecho a la propia imagen: necesitas el permiso de las personas que aparecen. Si son menores de edad, el de su familia o tutores legales según las normas del centro.","No grabes en lugares donde no tengas permiso ni a personas que no sepan que las grabas.","Música e imágenes de otros: usa obras propias, de dominio público o con licencia que lo permita (por ejemplo, Creative Commons) y cita siempre la autoría y la licencia.","Evita estereotipos y escenas que humillen o discriminen. Revisa el guion con mirada de género y diversidad.","No publiques el cortometraje en internet sin las autorizaciones necesarias."]],
  ["clave","Un buen cortometraje no necesita grabar nada peligroso. Planifica las escenas de acción con seguridad: ensaya, evita riesgos y no uses objetos que parezcan armas reales en lugares públicos."],

  ["parte","5. Presentación y evaluación"],
  ["p","El cortometraje se proyectará en el aula, como en un pequeño festival. Después, cada grupo presentará su proceso y se evaluará con una rúbrica común, en la que también participan la autoevaluación y la coevaluación."],
  ["h","Preguntas para la presentación"],
  ["ul",["¿Qué querías contar y a quién?","¿Qué recursos de imagen y sonido has usado para conseguirlo?","¿Qué dificultades surgieron y cómo las resolvisteis?","¿Qué cambiarías si lo hicieras de nuevo?","¿Qué aprendiste de tu rol y del trabajo en equipo?"]]
 ];
 u.actividades=["Define tu equipo y el rol de cada persona, y escribe el calendario con fechas de entrega.","Presenta tu premisa a la clase en 30 segundos y recoge sugerencias.","Entrega la carpeta de preproducción antes del rodaje y corrígela con la retroalimentación.","Graba un registro de tomas y haz una copia de seguridad después de cada sesión.","Haz una primera proyección de prueba del montaje y anota los cambios.","Redacta la memoria del proceso y la autoevaluación."];
 u.glosario=[["Situación de Aprendizaje (SdA)","Propuesta de trabajo que aplica de forma conjunta conocimientos, destrezas y actitudes para resolver un reto."],["Cortometraje","Obra audiovisual de corta duración."],["Preproducción","Fase de planificación antes del rodaje."],["Producción (rodaje)","Fase en la que se graba el material."],["Postproducción","Fase de edición, sonorización y acabado."],["Plan de rodaje","Calendario y orden de grabación de las escenas."],["Desglose","Lista por escenas de lo que se necesita para rodar."],["Derecho a la propia imagen","Derecho de cada persona a decidir sobre el uso de su imagen."],["Licencia Creative Commons","Licencia que permite reutilizar una obra con condiciones."],["Dominio público","Obras cuyos derechos de explotación han expirado y se pueden usar libremente."],["Autoevaluación","Valoración del propio trabajo."],["Coevaluación","Valoración del trabajo entre compañeros."],["Memoria del proceso","Documento que explica decisiones, dificultades y aprendizajes."],["Créditos","Lista final de las personas y los recursos que participan en la obra."]];
 u.quiz=[
  ["¿Qué es una Situación de Aprendizaje?",["Una unidad solo de teoría","Un reto en el que se aplican de forma conjunta conocimientos, destrezas y actitudes","Un examen","Una película"],1,"Se evalúa el producto y el proceso."],
  ["¿Qué duración es habitual para un cortometraje en el aula?",["Entre 2 y 5 minutos","Dos horas","10 segundos","Más de 30 minutos"],0,"Es lo recomendable por tiempo y organización."],
  ["¿Qué hay que obtener antes de grabar a una persona?",["Nada","Su permiso, y el de su familia si es menor","Un trípode","Una claqueta"],1,"Es el derecho a la propia imagen."],
  ["¿Qué música puedes usar en tu cortometraje?",["Cualquier canción de internet","Música propia, de dominio público o con licencia que lo permita, citando la autoría","Solo la de moda","Ninguna"],1,"Hay que respetar los derechos de autor."],
  ["¿Qué documento detalla por escenas lo que se necesita para rodar?",["La memoria","El desglose","El cartel","El storyboard"],1,"El desglose lista personajes, localizaciones, objetos y necesidades."],
  ["¿Qué incluye una buena memoria del proceso?",["Solo el título","Decisiones, dificultades, soluciones y aprendizajes","Solo fotos","La nota"],1,"Explica cómo se llegó al resultado."],
  ["¿Qué es la coevaluación?",["Evaluarse a uno mismo","Valorar el trabajo entre compañeros","Que evalúe solo la profesora","No evaluar"],1,"Complementa la autoevaluación y la evaluación docente."],
  ["¿Qué debe llevar el cortometraje para ser accesible?",["Nada","Subtítulos o transcripción, y, si procede, audiodescripción","Más efectos","Más color"],1,"La accesibilidad forma parte del producto final."]
 ];
 u.clase={reto:"Reto final: el festival de cortos del aula. Se organiza una proyección con presentación de cada grupo (dos minutos), un cartel por obra y un turno de preguntas. Cada persona valora con una rúbrica común los cortos de los demás y vota premios simbólicos: mejor guion, mejor imagen, mejor sonido, mejor montaje y premio a la mejor colaboración.",
  breakout:["Breakout: los candados de la producción",[["Fase de planificación antes del rodaje. Pre...",["produccion","preproduccion"]],["Fase de edición, sonorización y acabado después del rodaje. Post...",["produccion","postproduccion"]],["Documento que lista por escenas lo que se necesita para rodar.",["desglose"]],["Derecho de cada persona a decidir sobre el uso de su imagen. Derecho a la propia ...",["imagen"]]],"Todos los candados abiertos: ya puedes producir tu propio cortometraje."],
  kahoot:"",live:"",liveq:""};
 u.mapa={n:[["la","Situación de|Aprendizaje:|Cortometraje",410,30,"#101820"],
  ["p","Preproducción",100,100,"#7a4fb5"],["p1","Idea y guion",100,170,"#9b72cf"],["p2","Storyboard|y desglose",100,222,"#9b72cf"],["p3","Plan de rodaje",100,274,"#9b72cf"],
  ["r","Producción",290,100,"#1a8a4a"],["r1","Rodaje y tomas",290,170,"#2ea060"],["r2","Luz y sonido|directo",290,222,"#2ea060"],["r3","Copias de|seguridad",290,274,"#2ea060"],
  ["o","Postproducción",480,100,"#c0392b"],["o1","Montaje",480,170,"#d9534f"],["o2","Sonorización|y mezcla",480,222,"#d9534f"],["o3","Cartel y|créditos",480,274,"#d9534f"],
  ["e","Ética y|derechos",670,100,"#1F6FEB"],["e1","Imagen y|permisos",670,170,"#4a86d8"],["e2","Licencias|y autoría",670,222,"#4a86d8"],["e3","Accesibilidad",670,274,"#4a86d8"],
  ["v","Evaluación",860,100,"#d17b00"],["v1","Proyección",860,170,"#e39a2d"],["v2","Memoria",860,222,"#e39a2d"],["v3","Rúbrica y|coevaluación",860,274,"#e39a2d"]],
  l:[["la","p"],["la","r"],["la","o"],["la","e"],["la","v"],["p","p1","e"],["p","p2","e"],["p","p3","e"],["r","r1","e"],["r","r2","e"],["r","r3","e"],["o","o1","e"],["o","o2","e"],["o","o3","e"],["e","e1","e"],["e","e2","e"],["e","e3","e"],["v","v1","e"],["v","v2","e"],["v","v3","e"]]};
 u.rico.push(["act","Rúbrica de evaluación del cortometraje",{
  obj:["Evaluar el producto y el proceso con criterios conocidos de antemano.","Servir también para la autoevaluación y la coevaluación."],
  rub:[["Idea y guion","Historia original, con estructura clara, conflicto y diálogos naturales","Historia correcta con alguna debilidad","Historia confusa o poco desarrollada","Sin estructura narrativa"],["Lenguaje audiovisual","Uso intencionado de planos, angulaciones, movimientos, composición y continuidad","Uso correcto con algún fallo","Uso poco intencionado","Sin criterio visual"],["Imagen y luz","Exposición, enfoque y luz cuidados","Imagen aceptable","Imagen irregular","Imagen inservible"],["Sonido","Diálogos claros, ambiente, música y mezcla equilibrada","Sonido correcto con detalles por pulir","Sonido irregular o con ruidos","Sonido ininteligible"],["Montaje","Ritmo y transiciones al servicio de la historia","Montaje correcto","Montaje irregular","Montaje confuso"],["Ética y derechos","Permisos y licencias documentados y sin estereotipos","Documentación casi completa","Documentación parcial","Sin permisos ni licencias"],["Accesibilidad y acabado","Subtítulos, créditos completos y exportación correcta","Acabado correcto con algún fallo","Acabado incompleto","Sin acabado"],["Trabajo en equipo y proceso","Roles claros, plazos cumplidos y memoria reflexiva","Buen trabajo con algún retraso","Reparto desigual o memoria superficial","Sin organización"]],
  amp:["Presenta tu cortometraje a un público real (otro grupo, el centro o un festival escolar) y recoge comentarios.","Prepara un making of de dos minutos con el proceso.","Crea una versión alternativa con otro final o otro género."]}]);
 return u;
})();

// Criterios oficiales (Decreto 108/2022, anexo Imagen y Sonido, apartado 5). Asignación a cada unidad: propuesta pendiente de revisión.
CONTENIDO[4].criterios=[["5.3.1", "Grabar piezas audiovisuales aplicando técnicas de captación de imágenes y de vídeo, teniendo en cuenta la composición estética y narrativa de las imágenes y los ajustes técnicos y de identificación necesarios."], ["5.4.2", "Seleccionar las herramientas digitales adecuadas para la captación, registro y edición de los productos audiovisuales y multimedia, teniendo en cuenta sus requerimientos y objetivos."], ["5.4.3", "Configurar diferentes aplicaciones y herramientas digitales teniendo en cuenta las necesidades personales y en función de los proyectos audiovisuales y multimedia planteados."], ["5.4.5", "Justificar la utilización de determinados formatos de fichero de imagen, audio y vídeo para cámaras fotográficas, escáneres, micrófonos, líneas de audio y reproducciones de vídeo adecuados a los proyectos multimedia."]];delete CONTENIDO[4].comp;
CONTENIDO[5].criterios=[["5.3.2", "Manipular digitalmente las imágenes con herramientas de edición y mediante técnicas de generación, procesamiento y retoque de imágenes fijas, tratando color, formato y contraste."], ["5.4.4", "Crear y editar contenidos digitales como documentos de texto, presentaciones multimedia y producciones audiovisuales con sentido estético utilizando aplicaciones informáticas."], ["5.4.5", "Justificar la utilización de determinados formatos de fichero de imagen, audio y vídeo para cámaras fotográficas, escáneres, micrófonos, líneas de audio y reproducciones de vídeo adecuados a los proyectos multimedia."], ["5.4.6", "Utilizar y respetar las licencias y derechos de autoría propios de las herramientas digitales."]];delete CONTENIDO[5].comp;
CONTENIDO[6].criterios=[["5.1.2", "Analizar el proceso de captación del sonido por el oído humano identificando las frecuencias audibles."], ["5.1.3", "Especificar las características funcionales, expresivas y comunicativas del lenguaje sonoro, para analizar una determinada banda sonora y elaborar una producción sencilla."], ["5.2.5", "Identificar, a partir de una parrilla de programación radiofónica, las características de los diferentes géneros radiofónicos relevantes para la producción de una banda sonora adecuada."], ["5.3.4", "Evaluar los diferentes productos de audiodescripción y subtitulación para atender las necesidades de las personas con discapacidades visuales o auditivas, a la hora de interactuar con un producto audiovisual."], ["5.3.5", "Analizar la evolución histórica de los sistemas de captación y registro sonoros, de acuerdo a sus necesidades y prestaciones técnicas."]];delete CONTENIDO[6].comp;
CONTENIDO[7].criterios=[["5.3.3", "Editar un montaje audiovisual completo con el equipamiento de postproducción adecuado y con la técnica de edición audiovisual idónea, teniendo en cuenta el material original, el soporte del producto final y la audiencia a la que va dirigida."], ["5.4.1", "Relacionar las prestaciones técnicas y operativas de un equipo informático y sus programas, dentro de un entorno multimedia, con su capacidad para adecuar las características del producto final al proyecto o usuario al que está destinado."], ["5.4.3", "Configurar diferentes aplicaciones y herramientas digitales teniendo en cuenta las necesidades personales y en función de los proyectos audiovisuales y multimedia planteados."]];delete CONTENIDO[7].comp;
CONTENIDO[8].criterios=[["5.2.6", "Planificar y realizar tareas o proyectos, individuales o colectivos, evaluando y ajustando el plan durante su desarrollo, y comunicar los resultados obtenidos de forma creativa."], ["5.2.7", "Analizar los conocimientos, habilidades y competencias de la materia necesarias para el desarrollo laboral y profesional que generen alternativas ante la toma de decisiones vocacionales."], ["5.4.4", "Crear y editar contenidos digitales como documentos de texto, presentaciones multimedia y producciones audiovisuales con sentido estético utilizando aplicaciones informáticas."], ["5.4.6", "Utilizar y respetar las licencias y derechos de autoría propios de las herramientas digitales."]];delete CONTENIDO[8].comp;

// ===== Ampliaciones a partir de los materiales de aula aportados (ver unidades 1, 3, 4 y 6) =====
(function(){
 function antes(n,txt,bl){const r=CONTENIDO[n].rico,i=r.findIndex(b=>(b[0]==="parte"||b[0]==="h")&&b[1]===txt);if(i<0)throw new Error("No encuentro: "+n+" "+txt);r.splice(i,0,...bl);}
 const sv=(w,h,c)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:150px;color:var(--ink,#101820)" aria-hidden="true">${c}</svg>`;
 const cel=(s,t)=>`<figure style="margin:0;text-align:center;flex:1 1 140px">${s}<figcaption style="font-size:.85rem"><b>${t}</b></figcaption></figure>`;
 const prox=sv(150,90,[10,22,34].map(x=>`<circle cx="${x+4}" cy="30" r="6" fill="currentColor"/><circle cx="${x+4}" cy="60" r="6" fill="currentColor"/>`).join("")+[92,114,136].map(x=>`<circle cx="${x}" cy="30" r="6" fill="currentColor"/><circle cx="${x}" cy="60" r="6" fill="currentColor"/>`).join(""));
 const sem=sv(150,90,[0,1,2,3,4].map(i=>[0,1,2].map(j=>(i%2?`<rect x="${14+i*28}" y="${12+j*26}" width="14" height="14" fill="currentColor"/>`:`<circle cx="${21+i*28}" cy="${19+j*26}" r="7" fill="#FFB800"/>`)).join("")).join(""));
 const cie=sv(150,90,`<path d="M75 12a33 33 0 1 1-23 9.5" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="14 8" stroke-linecap="round"/>`);
 const fig=sv(150,90,`<rect x="5" y="5" width="140" height="80" fill="#101820"/><circle cx="75" cy="45" r="28" fill="#FFB800"/>`);
 antes(4,"2. La exposición: el triángulo de la luz",[
  ["h","La percepción visual: cómo interpreta el cerebro lo que ve"],
  ["p","Ver no es solo recibir luz. La <b>percepción visual</b> es el proceso por el que el ojo y el cerebro reciben la información y le dan sentido. Ocurre en dos fases:"],
  ["tabla",["Fase","Qué ocurre","Cómo es"],[["1.ª Fisiológica","El ojo capta luz, color y movimiento y lo envía al cerebro como impulsos eléctricos","Automática y pasiva"],["2.ª Psicológica","El cerebro selecciona, ordena y da significado a los estímulos; según la experiencia y la cultura, el significado puede ser más profundo","Constructiva y activa"]]],
  ["p","El cerebro tiende a ordenar lo que ve y a completar lo que falta para encontrar una «buena forma». La psicología de la <b>Gestalt</b> recogió estas tendencias en leyes que se usan en fotografía, diseño gráfico y publicidad para guiar la mirada de quien ve la imagen."],
  ["p",`<div style="display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center">${cel(fig,"Figura y fondo")}${cel(prox,"Proximidad")}${cel(sem,"Semejanza")}${cel(cie,"Cierre")}</div>`],
  ["tabla",["Ley","Qué dice","Aplicación al encuadre"],[["Figura y fondo","Distinguimos el elemento protagonista (figura) del entorno (fondo). La figura parece definida y delante; el fondo, vago y continuo","Separar al sujeto del fondo con luz, color o desenfoque"],["Agrupamiento: proximidad","Vemos como grupo lo que está cerca","Colocar juntos los personajes que forman un grupo"],["Semejanza","Agrupamos lo que se parece en forma, color o tamaño","Vestuario o color que une o distingue a personajes"],["Continuidad","La mirada sigue líneas y trayectorias","Líneas que conducen al sujeto"],["Simetría","Lo simétrico se percibe como estable y ordenado","Planos simétricos para orden o frialdad"],["Contraste","Lo diferente destaca","Un color o tamaño distinto atrae la atención"],["Cierre o clausura","Completamos mentalmente las formas incompletas","Un objeto cortado por el encuadre se sigue percibiendo entero"]]],
  ["ej","Un pañuelo rojo en un paisaje verde gana la atención por <b>contraste</b>; un personaje a medio cuerpo en el borde del plano lo seguimos viendo entero por <b>cierre</b>."]
 ]);
 antes(4,"La iluminación de tres puntos",[
  ["h","Cómo describir una luz"],
  ["tabla",["Característica","Preguntas que debes hacerte","Ejemplos"],[["Origen","¿Natural o artificial?","Sol, ventana / foco, lámpara"],["Número de fuentes","¿Cuántas luces hay?","Una sola o varias"],["Dirección","¿Desde dónde llega?","Frontal, tres cuartos, lateral, contraluz"],["Difusión","¿Dura o suave?","Dura: sombras marcadas. Suave: sombras difuminadas"],["Duración","¿Continua o instantánea?","Foco fijo / flash"],["Intensidad","¿Cuánta luz hay?","Mucha, poca"],["Color","¿De qué color es?","Cálida, fría, de color"]]],
  ["nota","Para describir cualquier fotograma o plano, recorre esta tabla: es la mejor manera de explicar por qué una escena parece cálida, tensa o misteriosa."]
 ]);
 antes(3,"2. La estructura narrativa",[
  ["h","Idea, sinopsis y argumento"],
  ["ul",["<b>Idea:</b> descripción breve de lo que cuenta la historia. Puede ser <b>original</b> o <b>adaptada</b> (de un libro, una película, etc.). Si es adaptada, está sujeta a la propiedad intelectual y a los derechos de autor.","<b>Sinopsis:</b> resumen del argumento que permite al equipo hacerse una idea global del proyecto. Suele ocupar como máximo unas 400 palabras e incluye siempre el final y todos los hechos importantes que les suceden a los personajes.","<b>Argumento:</b> desarrollo de la idea hasta narrar una historia completa. Se cuenta en presente e incluye los acontecimientos esenciales y los personajes principales."]],
  ["clave","La <b>escena</b> es un fragmento de la narración en un mismo escenario, con un desarrollo lineal y continuo y sin elipsis. La <b>secuencia</b> es un conjunto de escenas unidas por una misma idea, que puede transcurrir en distintos lugares y tiempos."],
  ["p","No todas las producciones necesitan un guion igual de cerrado: la ficción exige un guion completo; el documental, uno parcial; y los programas de actualidad o con sucesos al azar usan una <b>escaleta</b>, un esquema numerado de secuencias con su duración estimada."]
 ]);
 antes(1,"El encuadre, el motivo y el formato",[
  ["h","Equilibrio y peso visual"],
  ["p","En una imagen, cada elemento «pesa» más o menos para la mirada. Un buen encuadre equilibra esos pesos, o los desequilibra a propósito para crear tensión. Un elemento tiene más peso visual cuando:"],
  ["ul",["Es más grande.","Está más lejos del centro.","Está a la derecha del encuadre o en la parte alta.","Es más oscuro, más cálido o más saturado.","Tiene una forma regular.","Hacia él mira o camina el sujeto: el espacio hacia donde mira un personaje también pesa."]],
  ["ej","Un personaje pequeño a la izquierda se equilibra con una gran mancha oscura a la derecha. Si lo dejas sin contrapeso, la imagen parece inestable o inquietante."]
 ]);
 antes(6,"5. Edición y mezcla de audio con software libre",[
  ["h","Los cuatro elementos de la banda sonora"],
  ["p","Toda banda sonora se construye con cuatro elementos: la <b>voz</b> (narración y diálogo), los <b>efectos de sonido</b>, la <b>música</b> y el <b>silencio</b>."],
  ["h","La voz: narración y diálogo"],
  ["tabla",["Narración","Qué hace"],[["Directa","Describe lo que se está viendo u oyendo"],["Indirecta","Añade información que no se ve, sobre la situación o el personaje"],["De contrapunto","Dice algo opuesto a lo que muestra la imagen"]]],
  ["ul",["La narración puede ser <b>formal</b> (impersonal y objetiva) o <b>personalizada</b> (con inflexión, emocional y subjetiva); depende del guion.","En el <b>diálogo</b> importa lo que se dice y también el ritmo: las pausas deliberadas entre frases crean tensión. El <b>énfasis</b> (acento en una sílaba o palabra) y la <b>inflexión</b> (cambio de tono, como subir al final para preguntar) aportan significado.","El vocabulario y la estructura de las frases caracterizan al personaje."]],
  ["h","Los efectos de sonido"],
  ["p","Efecto de sonido es todo sonido que no es voz ni música. Puede ser <b>contextual</b> (procede de una fuente visible y se reproduce tal cual) o <b>narrativo</b> (añade a la escena más información de la que muestra)."],
  ["tabla",["Función","Ejemplo"],[["Ubicar el lugar","Gaviotas: puerto; tráfico: ciudad"],["Crear ambiente","Sonidos que completan la atmósfera del lugar"],["Enfatizar la acción","Una caída por una escalera"],["Intensificar la acción","Aumenta su impacto dramático"],["Representar una identidad","Un ladrido identifica a un perro; un sonido propio identifica a un personaje"],["Marcar el ritmo","Persecución de coches"],["Dar contrapunto","Pulsar un timbre y que suene un mugido"],["Simbolizar","Campanas de boda"],["Unificar la transición","Superposición (el sonido de una escena sigue en la siguiente), anticipación (se oye antes de que empiece) o corte (un sonido pasa a otro parecido)"]]],
  ["h","La música"],
  ["p","La música puede ubicar un lugar o una cultura, enfatizar o intensificar la acción (con un crescendo o repetición), identificar a personajes o programas, hacer de contrapunto y unir escenas, igual que los efectos."],
  ["h","El silencio"],
  ["p","El silencio también es un recurso: suspende la acción, genera tensión o da peso a lo que viene después. Bien usado, comunica tanto como la música."],
  ["h","Cómo se relacionan el sonido y la imagen"],
  ["tabla",["Relación","Qué ocurre"],[["Paralelo","Ninguno domina: se oye lo que se ve"],["El sonido define la imagen","El sonido determina el punto de vista o el significado de lo que vemos"],["La imagen define el sonido","La imagen llama la atención sobre un sonido concreto"],["Efecto conjunto","Imagen y sonido son distintos pero complementarios y juntos crean un impacto que no tendrían por separado"],["Contrapunto","Cada uno dice algo distinto y nace un sentido nuevo, por ejemplo una escena triste con música alegre"]]],
  ["clave","Ante una escena, pregúntate qué hace el sonido: ¿repite lo que se ve, lo explica, lo contradice o crea una emoción nueva?"]
 ]);
 const add=(n,g,q)=>{CONTENIDO[n].glosario.push(...g);CONTENIDO[n].quiz.push(...q)};
 add(4,[["Percepción visual","Proceso por el que el ojo y el cerebro reciben información visual y le dan sentido."],["Gestalt","Teoría de la percepción que explica cómo el cerebro agrupa y completa las formas."],["Ley de cierre","Tendencia a completar mentalmente las formas incompletas."],["Difusión de la luz","Grado de dureza o suavidad de una luz; define cómo son las sombras."]],[["¿Qué ley de la Gestalt explica que veamos entero un objeto cortado por el borde del encuadre?",["Proximidad","Cierre","Semejanza","Contraste"],1,"La ley de cierre completa mentalmente las formas incompletas."],["¿Qué característica de la luz determina si las sombras salen marcadas o difuminadas?",["Duración","Origen","Difusión","Color"],2,"Una luz dura da sombras marcadas; una suave, difuminadas."]]);
 add(3,[["Sinopsis","Resumen del argumento, con su final, de unas 400 palabras como máximo."],["Idea adaptada","Idea tomada de otra obra, sujeta a derechos de autor."],["Escaleta","Esquema numerado de secuencias con duración, usado en programas poco cerrados."]],[["¿Qué debe incluir siempre una sinopsis?",["Solo el planteamiento","El final de la historia","Los diálogos completos","El presupuesto"],1,"La sinopsis cuenta la historia entera, incluido el final."]]);
 add(1,[["Peso visual","Fuerza con la que un elemento atrae la mirada dentro del encuadre."]],[["¿Qué elemento suele tener más peso visual en un encuadre?",["Uno pequeño y claro cerca del centro","Uno grande, oscuro y saturado","Uno desenfocado","Uno transparente"],1,"Tamaño, oscuridad y saturación aumentan el peso."]]);
 add(6,[["Sonido diegético","Sonido que pertenece al mundo de la historia y que los personajes pueden oír."],["Contrapunto","Relación en la que sonido e imagen dicen algo distinto y generan un sentido nuevo."],["Narración de contrapunto","Narración que dice algo opuesto a lo que muestra la imagen."],["Efecto de sonido contextual","Efecto que viene de una fuente visible y se reproduce tal cual."],["Efecto de sonido narrativo","Efecto que añade a la escena información que la imagen no muestra."]],[["Se ve una cama vacía de hospital mientras suena música alegre. ¿Qué relación sonido-imagen es?",["Paralelo","Contrapunto","Redundancia","Silencio"],1,"Cada elemento aporta algo distinto y crea un sentido nuevo."],["Unas gaviotas indican que estamos en un puerto. ¿Qué función tiene ese efecto?",["Ubicar el lugar","Marcar el ritmo","Simbolizar","Dar contrapunto"],0,"El sonido sitúa la escena en un lugar."]]);
})();

// ===== Unidad 3: ampliación (Guía 1 de CinedFest y anexo de storyboard aportados en el aula; redactado con palabras propias) =====
(function(){
 function antes(n,txt,bl){const r=CONTENIDO[n].rico,i=r.findIndex(b=>(b[0]==="parte"||b[0]==="h")&&b[1]===txt);if(i<0)throw new Error("No encuentro: "+n+" "+txt);r.splice(i,0,...bl);}
 antes(3,"3. Tipos de guion",[
  ["h","Del tema a la historia: idea, log line y story line"],
  ["tabla",["Paso","Qué es","Ejemplo"],[["1. Idea","El concepto claro y simple que quieres expresar; el porqué de la historia. Debe poder decirse en una línea","«La mentira como recurso para conseguir objetivos»"],["2. Log line","Una o dos frases que resumen la historia y sirven para «vender» la idea","«Una vendedora de seguros engatusa a un cliente para cerrar un contrato, pero él no es quien dice ser y acaba incriminándola»"],["3. Estructura (story line)","Argumento dramático completo en un párrafo, con planteamiento, nudo y desenlace","Tres actos con sus puntos de giro"],["4. Sinopsis","La historia contada con su final. En un corto, media página","Resumen con personajes y trama principal, sin diálogos"],["5. Tratamiento","La sinopsis ampliada con bloques de acción y rasgos de los personajes. En un corto, de 1 a 4 folios","Narración detallada, en presente"],["6. Escaleta","Esquema de las secuencias en orden, con localización y momento del día","01. SALÓN. INT/TARDE"],["7. Diálogos","Lo que dicen los personajes","Ver más abajo"],["8. Guion literario","Todo lo que ocurre y se dice, con formato profesional","Escenas con encabezado, acción y diálogo"]]],
  ["nota","Por duración, una obra de hasta 30 minutos se considera <b>cortometraje</b>; de 30 a 60, <b>mediometraje</b>; de más de 60, <b>largometraje</b>."],
  ["h","Los tres actos"],
  ["ul",["<b>Planteamiento (acto 1):</b> presenta el estilo, el tono, los personajes y la pregunta central. Un suceso, el <b>detonante</b>, pone la historia en marcha. Termina con un <b>punto de giro</b> que cambia el rumbo.","<b>Nudo (acto 2):</b> desarrolla el conflicto hasta un segundo punto de giro que acelera la acción.","<b>Desenlace (acto 3):</b> es el tramo más rápido. Construye el <b>clímax</b>, el momento en que se resuelve el problema, y termina con la <b>resolución</b>, un último tramo que da información final sobre la trama o sobre cómo han cambiado los personajes."]],
  ["p","Esta es la estructura clásica, pero no es obligatoria: en un cortometraje se puede experimentar mucho más y el primer y el tercer acto suelen ser muy breves."],
  ["h","Punto de vista, trama, subtrama y arco de transformación"],
  ["ul",["<b>Punto de vista:</b> desde qué perspectiva se cuenta la historia, normalmente la del protagonista. El guionista decide cuánta información reciben el público y cada personaje; dosificarla crea suspense e intriga.","<b>Voz en off:</b> voz que suena sobre la historia, ya sea de un narrador o del pensamiento de un personaje. Es útil, pero conviene preguntarse si se puede contar con imágenes: en el cine importa mostrar y sugerir más que decir.","<b>Trama:</b> la línea principal del relato. No es solo lo que ocurre, sino por qué ocurre y cómo se enlaza cada hecho con el siguiente.","<b>Subtrama:</b> trama secundaria que aporta interés e información y ayuda a que avance la principal. Si no influye en ella, sobra.","<b>Arco de transformación:</b> cambio progresivo de un personaje a lo largo de la historia. Puede mejorar, empeorar o permanecer plano, y se decide al planificar el guion, no se improvisa."]],
  ["ej","En <i>El sexto sentido</i>, el niño empieza aterrorizado por lo que ve y termina conviviendo con ello con normalidad: es un arco de transformación claro."]
 ]);
 antes(3,"El guion de audiodescripción",[
  ["h","Qué lleva cada viñeta del storyboard"],
  ["p","El storyboard son viñetas con los dibujos de los planos más importantes. Quien lo dibuja necesita conocer el lenguaje visual: planos, emplazamientos y movimientos de cámara. Bajo cada viñeta se anota:"],
  ["ul",["Número de escena.","Identificación de la escena: lugar y momento, por ejemplo «Parque, noche».","Número de plano dentro de la escena (1.2 significa escena 1, plano 2).","Breve descripción del audio: diálogo, música o sonidos.","Breve descripción de la acción, si hace falta."]],
  ["tabla",["Transición o movimiento","Cómo se indica entre viñetas"],[["Corte directo","No se indica"],["Travelling o panorámica (lateral), tilt (vertical)","Flecha hacia donde va el movimiento"],["Dolly in o dolly out (hacia o desde el tema)","Flecha diagonal en la dirección del movimiento"],["Zoom","Cuatro flechas dentro de la viñeta, hacia dentro o hacia fuera"],["Encadenado","Dos líneas curvas cruzadas en forma de X"],["Fundido, barrido, cortinilla","Se escribe el nombre entre las viñetas"]]],
  ["p","Programas que se usan para guiones y storyboards: Celtx, Final Draft, Scriptware y Storyboard Quick. Para empezar basta con papel y lápiz o una plantilla en Canva."]
 ]);
 antes(3,"4. Imagen, sonido y música en el guion",[
  ["h","Los diálogos"],
  ["p","El diálogo del cine no es una conversación real: se escribe para que <b>suene</b> real, pero va al grano, está editado y cada frase sirve a la historia. Además, la imagen también informa, así que el diálogo no debe repetir lo que ya se ve."],
  ["tabla",["Diálogo real","Diálogo cinematográfico"],[["Es real","Suena real (verosímil)"],["Da rodeos y divaga","Está enfocado y va al grano"],["Suele ser desordenado","Está ordenado"],["No apunta a un objetivo","Apunta a un objetivo"],["Incluye todo","Está editado"],["Comprensión variable","Se entiende a la primera"]]],
  ["h","Diez funciones del diálogo"],
  ["ol",["Hacer que progrese la historia.","Comunicar hechos e información al espectador.","Revelar la personalidad del personaje.","Establecer relaciones entre personajes.","Crear personajes naturales y creíbles.","Revelar los conflictos de la historia.","Revelar estados emocionales, ya sea por lo que dice el propio personaje, por lo que dicen los demás o por el <b>subtexto</b> (lo que queda implícito).","Revelar antecedentes.","Complementar la acción con algún matiz nuevo.","Transmitir la temática como debate, no como mensaje."]],
  ["clave","Un diálogo <b>obvio</b> es el que dice lo que ya vemos en la acción. Antes de escribir una frase, pregúntate qué aporta que la imagen no diga."],
  ["p","Para escribir cómo habla un personaje conviene hacer una <b>ficha de personaje</b>: edad, ocupación, nivel de estudios, manera de hablar, valores, miedos, defectos, cualidades y contradicciones."],
  ["nota","Esta ampliación se basa en la Guía 1 «Guion de cine» del festival educativo CinedFest (cinedfest.com), que está protegida por derechos de autor. Está resumida y redactada con otras palabras; para el texto completo, consulta la guía original."]
 ]);
 CONTENIDO[3].glosario.push(["Log line","Resumen de la historia en una o dos frases."],["Story line","Argumento dramático completo en un párrafo, con planteamiento, nudo y desenlace."],["Punto de giro","Suceso que cambia el rumbo de la historia y la lleva al acto siguiente."],["Clímax","Momento en que se resuelve el conflicto principal."],["Subtexto","Lo que se dice sin decirlo: significado implícito bajo las palabras."],["Arco de transformación","Cambio progresivo de un personaje a lo largo de la historia."],["Tratamiento","Versión ampliada de la sinopsis, con bloques de acción y descripción de personajes."]);
 CONTENIDO[3].quiz.push(["¿Qué es un punto de giro?",["Un cambio de escenario","Un suceso que cambia el rumbo de la historia","El final de la película","Un tipo de plano"],1,"Los puntos de giro separan los actos y empujan la historia hacia delante."],["¿Qué diferencia al diálogo de cine del real?",["Es más largo","Está editado y apunta a un objetivo","Siempre rima","No tiene subtexto"],1,"El diálogo cinematográfico suena real, pero va al grano y sirve a la historia."],["En una viñeta de storyboard, ¿cómo se indica un encadenado?",["Con una flecha","Con cuatro flechas","Con dos líneas curvas cruzadas en X","No se indica"],2,"Es la notación habitual para el encadenado."]);
})();

// ===== Unidad 4: ampliación (anexos de cámara, ajustes DSLR, tarjetas y enfoque aportados en el aula; redactado con palabras propias) =====
(function(){
 function antes(n,txt,bl){const r=CONTENIDO[n].rico,i=r.findIndex(b=>(b[0]==="parte"||b[0]==="h")&&b[1]===txt);if(i<0)throw new Error("No encuentro: "+n+" "+txt);r.splice(i,0,...bl);}
 antes(4,"Profundidad de campo",[
  ["h","Pasos de luz y ley de reciprocidad"],
  ["p","Un <b>paso de luz</b> es cada escalón de los ajustes de diafragma, velocidad e ISO. Cerrar un paso el diafragma deja pasar la mitad de luz; acortar un paso la velocidad, también la mitad; subir un paso el ISO la duplica."],
  ["p","La <b>ley de reciprocidad</b> dice que la cantidad de luz se mantiene si lo que ganas en un ajuste lo pierdes en otro."],
  ["tabla",["Ajuste","Diafragma","Velocidad","ISO","Luz total"],[["Inicial","f/4","1/100","400","Correcta"],["Abro un paso","f/2.8","1/200","400","Igual: entra el doble de luz y la velocidad la compensa"],["Subo un paso de ISO","f/4","1/200","800","Igual: el sensor es el doble de sensible y la velocidad lo compensa"]]],
  ["p","El <b>exposímetro</b> de la cámara indica si la combinación de diafragma, velocidad e ISO es adecuada para la escena que encuadras. Si marca por debajo de cero, la imagen saldrá oscura; por encima, quemada."],
  ["nota","Para practicar, abre un simulador de cámara en línea (por ejemplo, CameraSim) y comprueba cómo cambian la exposición, la profundidad de campo, el ruido y la estela de movimiento."]
 ]);
 antes(4,"4. Formatos de vídeo: resolución, fotogramas y códecs",[
  ["h","Tipos de cámara fotográfica: réflex y sin espejo"],
  ["p","La <b>réflex</b> (DSLR) usa un espejo y un prisma que llevan la imagen del objetivo al visor, de modo que ves exactamente lo que se capturará. La <b>sin espejo</b> (<i>mirrorless</i>) elimina ese mecanismo y por eso es más compacta y ligera. En ambas conviene usar el <b>modo manual</b> para controlar los ajustes."],
  ["h","El enfoque automático: zonas de enfoque"],
  ["p","La cámara muestra en el visor unos puntos de enfoque. El modo de zona AF decide cómo se elige el punto:"],
  ["tabla",["Modo","Cómo funciona","Cuándo usarlo"],[["Punto único","Tú eliges el punto y la cámara enfoca lo que hay en él","Sujetos quietos"],["Zona dinámica","Como el anterior, pero si el sujeto sale un momento del punto, la cámara usa los puntos de alrededor","Sujetos que se mueven poco"],["Zona automática","La cámara decide dónde enfocar","Situaciones rápidas, con menos control"],["Seguimiento 3D","La cámara sigue al sujeto por el encuadre","Sujetos en movimiento"]]],
  ["p","Los nombres exactos cambian según la marca, así que consulta el manual de tu cámara."]
 ]);
 antes(4,"7. El equipamiento técnico y la accesibilidad",[
  ["h","Ajustes básicos para grabar vídeo con una réflex"],
  ["ul",["<b>Todo en manual:</b> exposición, balance de blancos, enfoque y velocidad. Cuanto más control tengas, mejor.","<b>Estilo de imagen neutro:</b> nitidez a 0, contraste al mínimo y saturación algo más baja. Así la imagen queda plana y flexible para corregirla después en el programa de edición, aunque nunca será tan flexible como un archivo RAW.","<b>Fotogramas y resolución:</b> 24 fps en Full HD (1920×1080) para un aspecto parecido al cine. En Europa también se usan 25 fps (sistema PAL).","<b>Velocidad de obturación:</b> el doble de los fotogramas por segundo (regla de los 180°). Si no puedes poner 1/48, usa la más cercana, 1/50.","<b>Balance de blancos:</b> hazlo antes de grabar, porque en vídeo se corrige peor que en fotografía.","<b>Audio:</b> el de una réflex no es profesional. Úsalo solo como referencia para sincronizar con un micrófono externo.","<b>Diafragma:</b> con poca luz, un objetivo luminoso (f/2.8 o f/1.8). Con mucha luz, filtros de densidad neutra.","<b>ISO:</b> no lo dejes en automático. En cámaras de gama media-baja, un máximo de 800 suele dar un ruido aceptable.","<b>Enfoque:</b> con la cámara en trípode y usando el zoom digital para ver mejor el detalle. Si la distancia no cambia, puedes enfocar en automático sobre el sujeto y pasar a manual antes de grabar.","<b>Histograma:</b> guíate por él para no llevarte sorpresas en la edición."]],
  ["tabla",["Fotogramas por segundo","Velocidad de obturación equivalente"],[["24","1/48 (1/50)"],["25","1/50"],["30","1/60"],["50","1/100"],["60","1/120"]]],
  ["h","Tarjetas de memoria"],
  ["p","Grabar vídeo exige mucho a la tarjeta. Una causa muy común de grabaciones que se cortan es que la tarjeta no es capaz de escribir tan rápido."],
  ["tabla",["Tipo","Capacidad aproximada","Notas"],[["SD","Hasta 2 GB","El formato original; casi no se usa"],["SDHC","Hasta 32 GB","Muy habitual"],["SDXC","Más de 64 GB","Para capacidades grandes"],["CF (CompactFlash)","Variable","Más grande y casi cuadrada; en réflex profesionales"]]],
  ["p","Más importante que la capacidad es la <b>velocidad de escritura</b>. Se garantiza con la clase: <b>Clase 10</b> asegura un mínimo de 10 MB/s, y <b>U1</b> y <b>U3</b> (UHS) aseguran 10 y 30 MB/s. La velocidad que anuncia el fabricante suele ser la de lectura, que es mayor y no está garantizada. A veces se indica en «x»: 100x equivale a 15 MB/s, 200x a 30, 400x a 60 y 600x a 90."],
  ["ej","Una cámara que graba Full HD a 60 Mbps escribe unos 7,5 MB/s (60 ÷ 8). Una de 4K a 200 Mbps escribe 25 MB/s y genera unos 15 GB cada 10 minutos."],
  ["clave","Recomendación para el aula: tarjeta de marca conocida, de Clase 10 para Full HD y U3 para 4K, y varias tarjetas medianas (dos de 32 GB) en lugar de una grande, para no arriesgar toda la grabación."]
 ]);
 CONTENIDO[4].glosario.push(["Réflex (DSLR)","Cámara con espejo y prisma que muestra en el visor lo que capta el objetivo."],["Sin espejo (mirrorless)","Cámara sin espejo ni visor óptico, más compacta."],["Ley de reciprocidad","Principio por el que la luz se mantiene si se compensa un ajuste con otro."],["Exposímetro","Indicador de la cámara que mide si la exposición es adecuada."],["Regla de los 180°","Velocidad de obturación igual al doble de los fotogramas por segundo."],["Clase 10 / U3","Clases de tarjeta SD que garantizan 10 MB/s y 30 MB/s de escritura."]);
 CONTENIDO[4].quiz.push(["Grabas a 25 fps. ¿Qué velocidad de obturación corresponde según la regla de los 180°?",["1/25","1/50","1/100","1/250"],1,"Debe ser el doble de los fotogramas por segundo."],["Abres el diafragma un paso. ¿Cómo mantienes la misma exposición?",["Subiendo la velocidad un paso","Bajando la velocidad un paso","Cambiando el color","No se puede"],0,"Entra el doble de luz y una velocidad un paso más rápida la compensa."],["¿Qué tarjeta es más adecuada para grabar 4K a alta calidad?",["Clase 4","SD de 2 GB","UHS Clase 3 (U3)","Cualquiera"],2,"Garantiza al menos 30 MB/s de escritura."]);
})();

// ===== Unidades 5 y 6: ampliación (presentaciones de aula de tratamiento de imágenes y sonido; redactado con palabras propias) =====
(function(){
 function antes(n,txt,bl){const r=CONTENIDO[n].rico,i=r.findIndex(b=>(b[0]==="parte"||b[0]==="h")&&b[1]===txt);if(i<0)throw new Error("No encuentro: "+n+" "+txt);r.splice(i,0,...bl);}
 antes(5,"Profundidad de color y formatos",[
  ["h","Los tres tamaños de una imagen"],
  ["tabla",["Tamaño","Qué indica","Ejemplo"],[["En píxeles","Cuántas filas y columnas tiene la imagen, o cuántos píxeles en total","1600 × 1200 = 1 920 000 píxeles, casi 2 megapíxeles"],["Superficial (de impresión)","El tamaño que ocupará impresa. Lo decides tú al elegir la resolución, en píxeles por pulgada (ppp)","La misma foto impresa más pequeña tiene más ppp y más nitidez"],["Informático","Lo que pesa el archivo (bytes, KB, MB). Depende del número de píxeles y de la profundidad de bits","A más píxeles y más colores, más peso"]]],
  ["h","Relación de aspecto"],
  ["p","La <b>relación de aspecto</b> es la proporción entre el ancho y el alto de la imagen, y se escribe «X:Y». Cuanto más distintos son los números, más alargada es la imagen."],
  ["tabla",["Formato","Relación","Uso"],[["Cuadrado","1:1","Redes sociales, miniaturas"],["Fotografía estándar","3:2","Cámaras fotográficas"],["Pantalla clásica","4:3","Televisión antigua, algunas cámaras"],["Panorámico","16:9","Televisión de alta definición y vídeo"],["Panorámica extrema","3:1","Paisajes muy anchos"]]],
  ["ej","En 16:9, por cada 9 unidades de alto hay 16 de ancho. Cada centímetro de alto tiene 1,78 cm de ancho. Si adaptas una foto 3:2 a una pantalla 16:9, tendrás que recortarla o añadir bandas."]
 ]);
 antes(5,"Las herramientas básicas",[
  ["h","Conocer la pantalla de GIMP"],
  ["p","GIMP es un programa libre y gratuito de edición de imágenes de mapa de bits. Sus partes principales son:"],
  ["ul",["<b>Caja de herramientas:</b> a un lado. Arriba están las herramientas, en medio los colores de primer plano y fondo, y abajo las <b>opciones</b> de la herramienta elegida, que cambian al cambiar de herramienta.","<b>Imagen:</b> la zona de trabajo, con la barra de menús, las reglas (en píxeles, con el punto 0,0 arriba a la izquierda), el zoom y el modo de color (RGB) en la barra de estado.","<b>Paneles de capas, canales, rutas y deshacer</b>, y de pinceles, patrones y degradados."]],
  ["p","Las herramientas se agrupan en cinco familias: <b>selección</b> (elegir una zona), <b>pintura</b> (retocar con pincel, goma o clonar), <b>transformación</b> (mover, rotar, escalar), <b>color</b> y otras. En versiones recientes las ventanas pueden estar unidas en una sola; los nombres son los mismos."],
  ["nota","Pasa el ratón unos segundos sobre cualquier herramienta: aparece su nombre y para qué sirve."]
 ]);
 CONTENIDO[5].glosario.push(["Relación de aspecto","Proporción entre el ancho y el alto de una imagen, por ejemplo 16:9."],["Megapíxel","Un millón de píxeles."],["Tamaño informático","Peso del archivo, que depende del número de píxeles y de la profundidad de bits."],["Contraste","Diferencia de luminosidad entre las sombras y las altas luces de una imagen."],["Caja de herramientas","Panel de GIMP con las herramientas y sus opciones."]);
 CONTENIDO[5].quiz.push(["Una foto de 1600 × 1200 píxeles tiene aproximadamente…",["0,2 megapíxeles","2 megapíxeles","20 megapíxeles","200 megapíxeles"],1,"1600 × 1200 = 1 920 000 píxeles."],["¿Qué relación de aspecto tiene el formato panorámico de la televisión de alta definición?",["1:1","3:2","4:3","16:9"],3,"Es el estándar de la televisión HD y del vídeo."]);
 antes(6,"2. Captar el sonido: micrófonos y grabadoras",[
  ["h","Altura, intensidad, duración y timbre"],
  ["tabla",["Cualidad","De qué depende","Unidad o rango"],[["Altura (tono)","De la frecuencia: vibraciones por segundo. Más vibraciones, más agudo","Hercio (Hz). El oído humano oye de 20 Hz a 20 000 Hz"],["Intensidad (volumen)","De la fuerza de la vibración","Decibelio (dB). Cada 10 dB el oído percibe el doble"],["Duración","Del tiempo que dura la vibración","Segundos"],["Timbre","De la mezcla del sonido fundamental con sus armónicos","Distingue dos instrumentos tocando la misma nota"]]],
  ["ul",["Por encima de 20 000 Hz están los <b>ultrasonidos</b>, que no oímos.","La voz en una conversación ocupa entre 250 y 3000 Hz, aunque algunos sonidos del habla llegan a los 4000-8000 Hz.","El <b>umbral auditivo</b> es la intensidad mínima que necesitas para empezar a oír. El <b>umbral del dolor</b> está en torno a los 120 dB. Entre ambos queda la zona de <b>confort</b>, donde la escucha es agradable."]],
  ["h","Cómo oímos, fase a fase"],
  ["ol",["<b>Oído externo:</b> la oreja recoge las vibraciones del aire y las lleva por el conducto hasta el tímpano.","<b>Oído medio:</b> el tímpano vibra y la vibración pasa por los huesecillos (martillo, yunque y estribo), que la amplifican hacia el oído interno.","<b>Oído interno:</b> en el caracol, un líquido mueve unas células ciliadas que envían impulsos eléctricos por el nervio auditivo hasta el cerebro."]]
 ]);
 antes(6,"5. Edición y mezcla de audio con software libre",[
  ["h","Los planos sonoros"],
  ["p","Igual que la imagen tiene planos, el sonido tiene <b>planos sonoros</b>: indican lo cerca o lejos que suena una fuente respecto a quien escucha."],
  ["tabla",["Plano sonoro","Dónde parece estar la fuente","Efecto"],[["Primer plano (o íntimo)","Junto al oyente","Fuerza dramática, intimidad"],["Plano medio","A una distancia prudente; suena cercano","Naturalidad"],["Plano lejano o general","A cierta distancia","Sensación de profundidad"],["Segundo plano o de fondo","Varias fuentes, unas más lejos que otras","Acentúa la profundidad y crea ambiente"]]],
  ["ej","En una escena en un bar, la conversación de los protagonistas va en primer plano, el camarero en plano medio y el murmullo de la sala en segundo plano."]
 ]);
 CONTENIDO[6].glosario.push(["Planos sonoros","Distancia aparente entre la fuente sonora y quien escucha."],["Umbral auditivo","Intensidad mínima necesaria para empezar a oír."],["Umbral del dolor","Intensidad máxima que soporta el oído, en torno a 120 dB."],["Ultrasonidos","Sonidos por encima de 20 000 Hz que no oímos."]);
 CONTENIDO[6].quiz.push(["¿Qué rango de frecuencias percibe una persona con oído sano?",["0 a 2000 Hz","20 a 20 000 Hz","2000 a 200 000 Hz","Todas"],1,"Por debajo hay infrasonidos y por encima, ultrasonidos."],["El murmullo de fondo de un bar, ¿en qué plano sonoro suele ir?",["Primer plano","Plano medio","Segundo plano","No tiene plano"],2,"Crea ambiente y profundidad."]);
})();

// ===== Situación de Aprendizaje: cortometrajes de referencia (enlaces tomados de los materiales de aula; comprobar antes de proyectar) =====
(function(){
 const r=CONTENIDO[8].rico,i=r.findIndex(b=>b[0]==="parte"&&b[1]==="4. Ética, derechos y protección de las personas");if(i<0)throw new Error("u8");
 const L=[["El bar","0XPYERXyETc"],["Citas cromáticas","D7KLhnOBuFg"],["Raza o azar","XE4PXyP3UiE"],["Más allá de las apariencias","0XtMRzkzFfU"],["No me llames chinita","kdRY4eXKe64"],["Conductes inverses","dXrZ4eGh_nM"],["Perfect (videominuto)","RivNvpDXJyI"],["Anónimos (Premios Goya 2012)","NcHzGlMvW5w"],["Beta, de Josep Pujol","LkkudwJUd7E"]];
 r.splice(i,0,["h","Cortometrajes para inspirarte"],["p","Estos cortos están recogidos en los materiales de la asignatura. Mira cómo cuentan una historia con pocos medios, en una o pocas localizaciones: el <b>ingenio</b> pesa más que el presupuesto. Al verlos, anota el tipo de plano, el sonido y cómo se resuelve el final."],...L.map(([t,id])=>["enlace","https://www.youtube.com/watch?v="+id,"▶ "+t]),["nota","Comprueba cada vídeo antes de proyectarlo en clase: el contenido y la disponibilidad pueden haber cambiado desde que se recopilaron."]);
})();

// ===== Unidad 2: motivo, fondo y los distintos significados de «plano»; ejemplo real en el aviso =====
(function(){
 const r=CONTENIDO[2].rico;
 const k=r.findIndex(b=>b[0]==="clave"&&/^Plano de edición ≠/.test(b[1].replace(/<[^>]+>/g,"")));
 if(k<0)throw new Error("clave");
 r[k][1]+=" <br><b>Ejemplo real:</b> grabas a una amiga que camina hacia ti durante diez segundos, sin cortar. La imagen empieza en plano general y acaba en primer plano. Para el montaje es <b>un solo plano de edición</b>, pero ha pasado por varios planos de encuadre. Si al montar cortas en el segundo cinco, tendrás <b>dos planos de edición</b> aunque la cámara no haya cambiado de encuadre.";
 const i=r.findIndex(b=>b[0]==="h"&&b[1]==="Plano de encuadre y plano de edición: míralos en movimiento");
 if(i<0)throw new Error("h");
 r.splice(i,0,
  ["h","Motivo, fondo y encuadre: los elementos de la imagen"],
  ["def","Motivo","Elemento principal de la imagen: la persona, el objeto o la acción hacia la que se dirige la atención del espectador. En un retrato, el motivo es la persona."],
  ["def","Fondo","Lo que queda detrás del motivo. Sitúa la acción, aporta contexto y, si se desenfoca o contrasta con el motivo, ayuda a destacarlo."],
  ["def","Encuadre","El límite de la imagen: lo que entra en el cuadro y lo que queda fuera. Al encuadrar eliges qué motivo mostrar, cuánto fondo dejar y desde dónde."],
  ["ej","Un niño con un balón en un patio. <b>Motivo:</b> el niño y el balón. <b>Fondo:</b> el patio y la pared. <b>Encuadre:</b> si te acercas y dejas fuera el resto del patio, el fondo casi desaparece y el motivo gana protagonismo."],
  ["h","Cuatro cosas distintas que llamamos «plano»"],
  ["p","La palabra <i>plano</i> se usa con varios significados. Para no confundirlos, pregúntate siempre «¿plano en qué sentido?»."],
  ["tabla",["Significado","Qué mide o qué es","Ejemplos"],[["Plano de encuadre (escala)","Cuánto se ve del motivo","Plano general, plano medio, primer plano"],["Plano de edición","El fragmento de toma que hay entre dos cortes en el montaje","El plano 3 de una escena dura cuatro segundos"],["Plano de profundidad","La posición de los elementos dentro de la imagen, de cerca a lejos","Primer término, plano medio, fondo"],["Plano secuencia","Una escena entera contada en un único plano de edición, sin cortes","Una conversación grabada de principio a fin sin cortar"]]],
  ["clave","Para analizar una escena, apunta primero cuántos <b>planos de edición</b> hay (cuenta los cortes) y después, para cada uno, su <b>plano de encuadre</b> (escala) y su <b>angulación</b>."]
 );
 CONTENIDO[2].glosario.push(["Motivo","Elemento principal de la imagen hacia el que se dirige la atención."],["Fondo","Lo que queda detrás del motivo; da contexto o ayuda a destacarlo."],["Plano de profundidad","Posición de un elemento en la imagen, de cerca a lejos: primer término, plano medio o fondo."],["Travelling in","Movimiento de cámara en el que esta avanza físicamente hacia el sujeto."]);
 CONTENIDO[2].quiz.push(["En una imagen de una persona en un paisaje, ¿qué es el motivo?",["El paisaje","La persona hacia la que se dirige la atención","El marco de la cámara","El corte"],1,"El motivo es el elemento principal; el paisaje es el fondo."],["Grabas diez segundos sin cortar y la cámara avanza de plano general a primer plano. ¿Cuántos planos de edición hay?",["Uno","Dos","Diez","Ninguno"],0,"Sin cortes es un único plano de edición, aunque cambie el plano de encuadre."]);
})();

// ===== Actividades A1.1–A2.3: elementos visuales tomados de las fichas originales =====
(function(){
 const g=(n,pre)=>{const b=CONTENIDO[n].rico.find(x=>x[0]==="act"&&x[1].startsWith(pre));if(!b)throw new Error(pre);return b[2]};
 const a1=g(1,"Actividad A1.1");
 a1.chip="Unidad 1 · Imagen y Sonido";
 a1.obj[2]="Crear un documento original, justificando por qué corresponde a ese tipo de género (debe aparecer al menos el enlace y el nombre del audiovisual).";
 a1.nota="en el cine y la televisión, el diseño de las portadas puede influir en el éxito o el fracaso de un programa antes de que nadie vea ni un minuto.";
 a1.explora="<p>Un <b>género audiovisual</b> es una categoría que agrupa películas, series o vídeos según su <b>contenido</b>, el <b>público</b> al que va dirigido o su <b>estilo visual y narrativo</b>.</p><p>Cada género tiene <b>elementos visuales reconocibles</b>: los colores, símbolos y composiciones ayudan al público a identificarlos al instante.</p><p><b>Ejemplo:</b> el suspense suele emplear tonos oscuros, formas inquietantes y tipografías impactantes. La comedia usa colores vivos y diseños ligeros.</p><p>Entender los géneros permite comunicar mejor ideas y personajes, y favorece la creatividad al diseñar nuevas portadas o propuestas audiovisuales.</p>";
 const a2=g(1,"Actividad A1.2");
 a2.chip="Unidad 1 · Imagen y Sonido";
 a2.terminos="<b>¿Qué es un encuadre?</b> Define con tus propias palabras el concepto de encuadre fotográfico y explica su importancia a la hora de transmitir un mensaje o centrar la atención del espectador.";
 a2.tabla=[["Directriz","Qué debes incluir (con una imagen de ejemplo, propia o de referencia)"],[["A) Motivo y fondo","La diferencia entre el sujeto principal (motivo) y el entorno (fondo)."],["B) Línea de horizonte","Cómo debe colocarse y qué errores comunes evitar."],["C) Tipos de formato","Los formatos horizontal, vertical y cuadrado, y qué transmite cada uno."],["D) Diagonal natural de lectura","Cómo se usa la diagonal para guiar la mirada."],["E) Regla de los tercios","La retícula de 3×3 y los puntos fuertes de interés."],["F) Líneas dominantes","Cómo las líneas del entorno dirigen la mirada hacia el centro de interés."]]];
 const a3=g(2,"Actividad A2.3");
 a3.chip="Unidad 2 · Imagen y Sonido";
})();

// ===== Unidad 2: aclaración del simulador con ejemplo real de cortes =====
(function(){
 const r=CONTENIDO[2].rico;
 const i=r.findIndex(b=>b[0]==="p"&&/^Sube el deslizador/.test(b[1]));
 if(i<0)throw new Error("p sim");
 r[i][1]="<b>Cómo funciona.</b> En el simulador hay <b>una sola toma continua</b>: la cámara avanza hacia el personaje (<b>travelling in</b>) sin parar de grabar. El deslizador de la izquierda mueve la cámara y cambia el <b>encuadre</b> (marco amarillo). Los cortes <b>no se hacen en el rodaje</b>, sino después, <b>en el montaje</b>: con «Cortar aquí» marcas dónde dividir esa grabación. Cada trozo entre dos cortes es un <b>plano de edición</b>.";
 const k=r.findIndex(b=>b[0]==="encuadre");
 r.splice(k+1,0,
  ["h","Ejemplo real: la misma escena montada de tres formas"],
  ["p","Escena: Marta entra en la cocina y se sirve un vaso de agua. Se graba con una cámara y se monta de tres maneras. Fíjate en cuántos cortes hay y cuántos planos de edición resultan."],
  ["tabla",["Montaje","Cortes","Planos de edición","Qué encuadres hay en cada uno"],[["A. Una sola toma con travelling in, sin cortar (10 s)","0","1 (de 10 s)","Un único plano de edición que pasa de plano general a plano americano y a primer plano"],["B. La misma toma, cortada a los 4 s para quitar un tramo","1","2 (4 s y 6 s)","Plano 1: de plano general a plano americano. Plano 2: de plano americano a primer plano"],["C. Tres tomas distintas con la cámara fija en cada una","2","3 (3 s, 3 s y 2 s)","Plano 1: plano general de la cocina. Plano 2: plano medio de Marta. Plano 3: plano detalle del vaso"]]],
  ["ul",["<b>En A</b> el encuadre cambia mucho, pero el montaje no ha cortado nada: hay un solo plano de edición.","<b>En B</b> se corta dentro de un movimiento de cámara. Si el corte no se disimula, la imagen «salta» (<i>jump cut</i>). A veces se hace a propósito para acelerar la acción.","<b>En C</b> está el caso más habitual en el cine: cada corte une dos <b>tomas distintas</b> y cada plano de edición mantiene su propio encuadre."]],
  ["clave","Regla práctica: <b>cuenta los cortes</b> para saber cuántos planos de edición hay (siempre uno más que cortes) y mira la <b>escala</b> en cada uno para saber su plano de encuadre."]
 );
})();

// ===== Unidad 3: formato del guion literario, errores de diálogo y resumen (Guía 1 de CinedFest; redactado con palabras propias) =====
(function(){
 const r=CONTENIDO[3].rico;
 const i=r.findIndex(b=>(b[0]==="h"||b[0]==="parte")&&b[1]==="El guion técnico");
 if(i<0)throw new Error("tecnico");
 r.splice(i,0,
  ["h","El formato del guion literario"],
  ["p","El guion literario narra la historia en orden, con situaciones, acciones y diálogos, <b>sin indicaciones técnicas</b>. Con él termina el trabajo del guionista, y el director lo transforma en el guion técnico. Las normas de formato se siguen sobre todo si vas a enviar el guion a alguien."],
  ["tabla",["Aspecto","Norma habitual"],[["Extensión","Una página equivale más o menos a un minuto en pantalla, aunque no es una regla rígida"],["Tipografía","Courier New, tamaño 12, interlineado sencillo y texto alineado a la izquierda"],["Papel","A4, con márgenes superior e inferior de unos 1,3 y 2,5 cm"],["Portada","Título en mayúsculas, tu nombre debajo y tus datos de contacto abajo"],["Páginas","Siempre numeradas"]]],
  ["tabla",["Elemento","Qué es","Cómo se escribe"],[["Encabezado de secuencia","Número, lugar, interior o exterior, y momento del día","En mayúsculas y negrita: SEC 1. SALÓN. INT/TARDE"],["Descripción","Lo que ve y oye la cámara","Breve, en minúsculas. El nombre del personaje, en mayúsculas la primera vez que aparece"],["Personaje","Quién habla","En mayúsculas, centrado, encima del diálogo"],["Diálogo","Lo que dice","En minúsculas, debajo del nombre"],["Acotación","El tono o la intención con que se dice","Entre paréntesis, entre el personaje y el diálogo"],["Transición","Cómo se pasa a la escena siguiente","En mayúsculas y alineada a la derecha, con dos puntos: CORTE A:"]]],
  ["p","<div style=\"font-family:'Courier New',monospace;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:.8rem 1rem;line-height:1.4\"><b>SEC 1. COCINA. INT/NOCHE</b><br>Todo está a oscuras. Se oye un grifo que gotea. MARTA, de unos veinte años, entra descalza y busca un vaso.<br><br><span style=\"display:block;text-align:center\"><b>MARTA</b></span><span style=\"display:block;margin-left:20%\">(en voz baja)<br>¿Hay alguien ahí?</span><br><span style=\"display:block;text-align:right\">CORTE A:</span></div>"],
  ["h","Errores frecuentes al escribir diálogos"],
  ["ul",["<b>Obvio o repetitivo:</b> dice lo que ya vemos o lo que ya se ha contado.","<b>Prescindible o sin reacción:</b> es trivial o ningún personaje responde a él.","<b>Discurso o eterno:</b> las intervenciones son larguísimas, más propias de una charla que de una conversación.","<b>Predecible:</b> los personajes responden con las palabras que esperamos.","<b>Biografía excesiva:</b> demasiado pasado contado de golpe, o demasiada información concentrada.","<b>Aleccionador:</b> transmite un mensaje de forma abierta, como en un mitin.","<b>Todos hablan igual:</b> un médico, un peón y un policía no se expresan del mismo modo.","<b>Mal uso de jerga, argot o tacos:</b> si no corresponden al grupo, suenan falsos.","<b>Voz en off como muleta:</b> cuenta lo que no se ha sabido mostrar con acción.","<b>Chistes pegados o pensamientos condensados:</b> ingeniosos pero ajenos a la trama, o frases que comprimen una emoción y la apagan."]],
  ["h","¿Y una película sin diálogos?"],
  ["tabla",["A favor","En contra"],[["Rodar es más sencillo: no hay que grabar voces en el set","Aprender a escribir buenos diálogos es una etapa clave para un guionista"],["Menos problemas con las sombras de la pértiga de sonido","A veces es más rápido explicar algo con palabras que con imágenes"],["Menos trabajo de doblaje en la postproducción","Los diálogos ayudan a conocer a los personajes más allá de sus acciones"],["Los actores se centran en el gesto","Sustituir diálogos por imágenes no es fácil"],["No necesita doblaje ni subtítulos para otros idiomas",""]]],
  ["h","Resumen: de la idea al guion literario"],
  ["p","Escribe los documentos <b>en orden</b>: idea, log line, estructura, sinopsis, tratamiento, escaleta, diálogos y guion literario. Vuelve a ellos durante el rodaje y la edición: en esas fases es muy fácil perder el rumbo, y esos documentos te recuerdan qué querías contar."],
  ["ej","Para ver el recorrido completo, lee el guion de un cortometraje mientras lo ves y compara cómo pasa del papel a la pantalla. La guía de CinedFest lo hace con <i>El contratiempo</i> (cinedfest.com)."]
 );
 CONTENIDO[3].glosario.push(["Acotación","Indicación entre paréntesis sobre el tono o la intención de un diálogo."],["Encabezado de secuencia","Línea que indica número, lugar, interior o exterior y momento del día."],["Guion literario","Narración ordenada de la historia con acciones y diálogos, sin indicaciones técnicas."],["Transición (guion)","Indicación de cómo se pasa de una escena a otra, por ejemplo CORTE A:."]);
 CONTENIDO[3].quiz.push(["En el formato de guion, ¿cuánto dura aproximadamente una página?",["Diez segundos","Un minuto","Diez minutos","Depende solo del director"],1,"Es una referencia habitual, no una regla rígida."],["¿Qué indica «SEC 2. BAR. EXT/NOCHE»?",["Un personaje","Una transición","El encabezado: secuencia 2, en el exterior de un bar, de noche","Un diálogo"],2,"El encabezado da el número, el lugar, interior o exterior, y el momento del día."]);
})();


// ===== Orden de unidades según el programa de la profesora: 6 = Edición con Kdenlive, 7 = El sonido =====
;(function(){const t=CONTENIDO[6];CONTENIDO[6]=CONTENIDO[7];CONTENIDO[7]=t;})();


// ===== Unidad 1: orden claro en «La composición»: primero los conceptos (encuadre, motivo, fondo, formato) y luego las reglas =====
;(function(){
 const u=CONTENIDO[1],r=u.rico;
 const a=r.findIndex(b=>b[0]==="h"&&b[1]==="El encuadre, el motivo y el formato");
 if(a<0)throw new Error("enc");
 let e=a;while(r[e][0]!=="act")e++;
 const old=r.slice(a,e);
 const refuerzo=old.find(b=>b[0]==="ul");
 r.splice(a,e-a);
 // 1) nota tras la tabla de tipos de composición
 const t=r.findIndex(b=>b[0]==="tabla"&&b[1][0]==="Composición");
 r.splice(t+1,0,["nota","Estos tipos de composición describen <b>hacia dónde apuntan las líneas y los elementos</b> de la imagen. No son lo mismo que el <b>formato</b>, que es la forma del cuadro (horizontal, vertical o cuadrado) y se explica a continuación."]);
 // 2) conceptos previos antes de las reglas
 const k=r.findIndex(b=>b[0]==="h"&&b[1]==="Las diez reglas de la composición");
 r.splice(k,0,
  ["h","Antes de las reglas: encuadre, motivo y fondo"],
  ["p","Para aplicar las reglas necesitas tener claros cuatro conceptos: encuadre, motivo, fondo y formato."],
  ["def","Encuadre (fotográfico)","Selección del fragmento de realidad que entra en los límites de la imagen. Decide qué se muestra, qué queda fuera y adónde mira primero quien observa."],
  ["def","Motivo","El sujeto principal de la imagen: lo que quieres que se vea. Es la persona, el objeto o la acción que atrae la atención."],
  ["def","Fondo","El entorno que rodea al motivo. Un buen fondo apoya al motivo; uno cargado o con colores muy llamativos le quita protagonismo."],
  ["ej","Un niño con un balón en un patio. <b>Motivo:</b> el niño y el balón. <b>Fondo:</b> el patio y la pared. <b>Encuadre:</b> si te acercas y dejas fuera el resto del patio, el fondo casi desaparece y el motivo gana protagonismo."],
  ["p","Encuadrar es decidir. Con el mismo paisaje puedes contar cosas distintas según dónde pongas los bordes: si dejas una casa fuera del cuadro, para quien mira esa casa no existe."],
  ["h","Tipos de formato: la forma del cuadro"],
  ["def","Formato","La proporción entre el ancho y el alto de la imagen. Antes de encuadrar decides en qué formato vas a trabajar, porque condiciona cómo colocas el motivo."],
  ["tabla",["Formato","Qué es","Qué transmite o para qué sirve"],[["Horizontal","Más ancho que alto (por ejemplo 16:9, el de cine, televisión y YouTube)","Calma, estabilidad y amplitud. Ideal para paisajes y escenas con varios elementos"],["Vertical","Más alto que ancho (por ejemplo 9:16, el de los vídeos para móvil)","Altura, fuerza y elevación. Ideal para retratos, edificios y pantallas de móvil"],["Cuadrado","Igual de ancho que de alto (1:1)","Equilibrio y orden. Sitúa el interés en el centro y es habitual en redes sociales"]]],
  ["clave","<b>Formato y composición no son lo mismo.</b> El formato es la forma del cuadro; la composición es cómo organizas lo que hay dentro. Una foto en formato horizontal puede tener una composición vertical (un árbol alto) o diagonal (un camino). En vídeo, el formato se llama <b>relación de aspecto</b> y se verá en la unidad de grabación."]
 );
 // 3) refuerzos de las reglas (horizonte, diagonal natural y líneas dominantes) antes del equilibrio
 const q=r.findIndex(b=>b[0]==="h"&&b[1]==="Equilibrio y peso visual");
 r.splice(q,0,["h","Cómo aplicar las reglas: horizonte, diagonal y líneas"],refuerzo);
 // 4) actividad A1.2 en el nuevo orden
 const a2=r.find(b=>b[0]==="act"&&b[1].startsWith("Actividad A1.2"))[2];
 a2.pasos=["Visualiza el vídeo «Encuadre y composición».","Define con tus propias palabras qué es un encuadre y explica por qué es importante para transmitir un mensaje o centrar la atención del espectador.","Primero, los conceptos: <b>A)</b> motivo y fondo; <b>B)</b> tipos de formato (horizontal, vertical y cuadrado) y qué transmite cada uno.","Después, las reglas aplicadas a una imagen: <b>C)</b> línea de horizonte, con cómo colocarla y los errores comunes; <b>D)</b> regla de los tercios, con la retícula 3×3 y los puntos fuertes; <b>E)</b> diagonal natural de lectura; <b>F)</b> líneas dominantes.","Acompaña cada directriz con una imagen ilustrativa, propia o de referencia."];
 a2.tabla=[["Directriz","Qué debes incluir (con una imagen de ejemplo, propia o de referencia)"],[["A) Motivo y fondo","La diferencia entre el sujeto principal (motivo) y el entorno (fondo)."],["B) Tipos de formato","Los formatos horizontal, vertical y cuadrado, y qué transmite cada uno."],["C) Línea de horizonte","Cómo debe colocarse y qué errores comunes evitar."],["D) Regla de los tercios","La retícula de 3×3 y los puntos fuertes de interés."],["E) Diagonal natural de lectura","Cómo se usa la diagonal para guiar la mirada."],["F) Líneas dominantes","Cómo las líneas del entorno dirigen la mirada hacia el centro de interés."]]];
 a2.rub=[a2.rub[0],["Conceptos: motivo, fondo y formato (A y B)","Distingue motivo y fondo, describe los tres formatos y qué transmite cada uno, con su imagen","Correcto, con algún detalle sin explicar","Explica solo uno de los dos apartados o falta algún formato","Confunde los conceptos o no los trata"],["Horizonte, tercios, diagonal y líneas (C a F)","Explica los cuatro con precisión y señala sobre la imagen el horizonte, la retícula, la diagonal y las líneas","Explica los cuatro con alguna imprecisión","Explica solo uno o dos","No los trata o son incorrectos"],a2.rub[4],a2.rub[5]];
 u.glosario.push(["Tipos de composición","Horizontal, vertical, diagonal o cíclica, según la dirección que predomina en la imagen."],["Relación de aspecto","Proporción entre el ancho y el alto de la imagen; en vídeo, lo que en fotografía se llama formato (16:9, 9:16, 1:1)."]);
 u.quiz.push(["Una foto en formato horizontal en la que domina un árbol muy alto, ¿qué tipo de composición tiene?",["Formato vertical","Composición vertical dentro de un formato horizontal","Composición cíclica","Formato cuadrado"],1,"El formato es la forma del cuadro; la composición es cómo se organiza lo que hay dentro. Pueden ser distintos."]);
})();


// ===== Unidad 1: líneas dominantes y diagonal natural se vinculan a las reglas 2, 5 y 6; A1.2 usa los números de las reglas =====
;(function(){
 const u=CONTENIDO[1],r=u.rico;
 const i=r.findIndex(b=>b[0]==="h"&&b[1]==="Cómo aplicar las reglas: horizonte, diagonal y líneas");
 if(i<0)throw new Error("h");
 r[i][1]="Para aplicar bien las reglas 2, 5 y 6";
 r.splice(i+1,1,
  ["p","Ni la <b>diagonal natural de lectura</b> ni las <b>líneas dominantes</b> son reglas nuevas: son ideas que completan tres de las diez reglas anteriores."],
  ["ul",["<b>Regla 2, horizonte.</b> Colócalo sobre una de las líneas de tercios, no en el centro sin intención. Evita el horizonte torcido y los elementos que parecen «nacer» de la cabeza de una persona, como un poste detrás.","<b>Regla 5, líneas.</b> Las <b>líneas dominantes</b> son las líneas del entorno (caminos, vallas, edificios) que dirigen el recorrido de la mirada hacia el centro de interés.","<b>Regla 6, flujo y dirección.</b> La <b>diagonal natural de lectura</b> explica por qué funciona el flujo: en nuestra cultura leemos de izquierda a derecha y de arriba abajo, así que la mirada tiende a entrar por la esquina superior izquierda y recorrer la imagen hacia la esquina inferior derecha. Colocar los elementos siguiendo esa diagonal resulta natural. Es una tendencia, no una norma estricta."]]);
 const a2=r.find(b=>b[0]==="act"&&b[1].startsWith("Actividad A1.2"))[2];
 a2.pasos[3]="Después, las reglas de composición aplicadas a una imagen: <b>C)</b> regla 2, línea de horizonte, con cómo colocarla y los errores comunes; <b>D)</b> regla 3, regla de los tercios, con la retícula 3×3 y los puntos fuertes; <b>E)</b> regla 5, líneas, con las líneas dominantes; <b>F)</b> regla 6, flujo y dirección, con la diagonal natural de lectura.";
 a2.tabla=[["Directriz","Qué debes incluir (con una imagen de ejemplo, propia o de referencia)"],[["A) Motivo y fondo","La diferencia entre el sujeto principal (motivo) y el entorno (fondo)."],["B) Tipos de formato","Los formatos horizontal, vertical y cuadrado, y qué transmite cada uno."],["C) Regla 2: línea de horizonte","Cómo debe colocarse y qué errores comunes evitar."],["D) Regla 3: regla de los tercios","La retícula de 3×3 y los puntos fuertes de interés."],["E) Regla 5: líneas dominantes","Cómo las líneas del entorno dirigen la mirada hacia el centro de interés."],["F) Regla 6: flujo y diagonal natural de lectura","Cómo se recorre la imagen de arriba a la izquierda hacia abajo a la derecha y cómo usarlo para guiar la mirada."]]];
 a2.rub[2][0]="Reglas 2, 3, 5 y 6 (C a F)";
 a2.rub[2][1]="Explica las cuatro reglas con precisión y señala sobre la imagen el horizonte, la retícula, las líneas y la diagonal";
 u.glosario.forEach(g=>{if(g[0]==="Diagonal natural de lectura")g[1]="Recorrido que tiende a seguir la mirada: de la esquina superior izquierda a la inferior derecha. Completa la regla 6 (flujo y dirección)."; if(g[0]==="Línea dominante")g[1]="Línea del entorno que dirige la mirada hacia el centro de interés. Completa la regla 5 (líneas)."});
})();


// ===== Unidad 1: los complementos se colocan junto a su regla; «tipos de formato» = tipos de composición; A1.2 sin numeración =====
;(function(){
 const u=CONTENIDO[1],r=u.rico;
 const ix=f=>{const i=r.findIndex(f);if(i<0)throw new Error(f);return i};
 // quitar el bloque «Para aplicar bien las reglas 2, 5 y 6»
 let a=ix(b=>b[0]==="h"&&b[1]==="Para aplicar bien las reglas 2, 5 y 6");r.splice(a,3);
 // quitar la sección «Tipos de formato» (era la misma idea que los tipos de composición)
 a=ix(b=>b[0]==="h"&&b[1]==="Tipos de formato: la forma del cuadro");r.splice(a,4);
 // complementos junto a cada regla (de abajo arriba para no desplazar índices)
 const i6=ix(b=>b[0]==="def"&&/^6\. Flujo/.test(b[1]));let j=i6;while(r[j][0]!=="fotos")j++;
 r.splice(j+1,0,["nota","<b>Diagonal natural de lectura.</b> Explica por qué funciona el flujo: en nuestra cultura leemos de izquierda a derecha y de arriba abajo, así que la mirada tiende a entrar por la esquina superior izquierda y recorrer la imagen hacia la esquina inferior derecha. Colocar los elementos siguiendo esa diagonal resulta natural. Es una tendencia, no una norma estricta."]);
 const i5=ix(b=>b[0]==="def"&&/^5\. Líneas/.test(b[1]));j=i5;while(r[j][0]!=="enlace")j++;
 r.splice(j+1,0,["nota","<b>Líneas dominantes.</b> Son las líneas del entorno (caminos, vallas, edificios, sombras) que dirigen el recorrido de la mirada hacia el centro de interés. Fíjate en cuáles dominan la imagen y colócalas para que lleven al motivo."]);
 const i2=ix(b=>b[0]==="def"&&/^2\. Regla del horizonte/.test(b[1]));
 r.splice(i2+2,0,["nota","<b>Línea de horizonte: cómo colocarla.</b> Colócala sobre una de las líneas de tercios, no en el centro sin intención. Evita el horizonte torcido y los elementos que parecen «nacer» de la cabeza de una persona, como un poste detrás."]);
 // textos de apoyo
 const p=r.find(b=>b[0]==="p"&&/^Para aplicar las reglas necesitas/.test(b[1]));p[1]="Antes de aplicar las reglas necesitas tener claros tres conceptos: encuadre, motivo y fondo.";
 const n=r.find(b=>b[0]==="nota"&&/^Estos tipos de composición/.test(b[1]));n[1]="Estos tipos describen <b>hacia dónde apuntan las líneas y los elementos</b> de la imagen. No los confundas con la forma del cuadro (relación de aspecto: 16:9, 9:16, 1:1), que se trata en la unidad de grabación.";
 const t=ix(b=>b[0]==="tabla"&&b[1][0]==="Composición");
 r.splice(t,0,["h","Tipos de composición"]);
 // actividad A1.2
 const a2=r.find(b=>b[0]==="act"&&b[1].startsWith("Actividad A1.2"))[2];
 a2.pasos[2]="Primero, los conceptos: <b>A)</b> motivo y fondo; <b>B)</b> tipos de composición (horizontal, vertical, diagonal y cíclica) y qué transmite cada una.";
 a2.pasos[3]="Después, las reglas de composición aplicadas a una imagen: <b>C)</b> línea de horizonte, con cómo colocarla y los errores comunes; <b>D)</b> regla de los tercios, con la retícula 3×3 y los puntos fuertes; <b>E)</b> líneas, con las líneas dominantes; <b>F)</b> flujo y dirección, con la diagonal natural de lectura.";
 a2.tabla=[["Directriz","Qué debes incluir (con una imagen de ejemplo, propia o de referencia)"],[["A) Motivo y fondo","La diferencia entre el sujeto principal (motivo) y el entorno (fondo)."],["B) Tipos de composición","Las composiciones horizontal, vertical, diagonal y cíclica, y qué transmite cada una."],["C) Línea de horizonte","Cómo debe colocarse y qué errores comunes evitar."],["D) Regla de los tercios","La retícula de 3×3 y los puntos fuertes de interés."],["E) Líneas dominantes","Cómo las líneas del entorno dirigen la mirada hacia el centro de interés."],["F) Flujo y diagonal natural de lectura","Cómo se recorre la imagen de arriba a la izquierda hacia abajo a la derecha y cómo usarlo para guiar la mirada."]]];
 a2.rub[1]=["Conceptos: motivo, fondo y tipos de composición (A y B)","Distingue motivo y fondo, describe los cuatro tipos de composición y qué transmite cada uno, con su imagen","Correcto, con algún detalle sin explicar","Explica solo uno de los dos apartados o falta algún tipo","Confunde los conceptos o no los trata"];
 a2.rub[2][0]="Horizonte, tercios, líneas y flujo (C a F)";
 a2.amp[0]="Fotografía la misma escena con composición horizontal y con composición vertical, y explica cuál cuenta mejor la historia.";
 // glosario y autoevaluación coherentes
 u.glosario=u.glosario.filter(g=>g[0]!=="Formato"&&g[0]!=="Relación de aspecto");
 u.quiz=u.quiz.filter(q=>!/^Una foto en formato horizontal/.test(q[0]));
 const q=u.quiz.find(q=>/^¿Qué formato transmite/.test(q[0]));
 if(q){q[0]="¿Qué tipo de composición transmite fuerza, rotundidad y elevación?";q[1]=["Horizontal","Vertical","Diagonal","Cíclica"];q[2]=1;q[3]="Las direcciones verticales transmiten fuerza, rotundidad y elevación."}
})();


// ===== Unidad 1: el centro de interés es el motivo =====
;(function(){
 const u=CONTENIDO[1],r=u.rico;
 const d=r.find(b=>b[0]==="def"&&/^1\. Centro de interés/.test(b[1]));
 d[2]=d[2].replace("un centro de interés: lo que","un centro de interés, que es el <b>motivo</b> de la imagen: lo que");
 const m=r.find(b=>b[0]==="def"&&b[1]==="Motivo");
 m[2]+=" Es lo que la primera regla de composición llama <b>centro de interés</b>.";
 u.glosario.forEach(g=>{if(g[0]==="Centro de interés")g[1]="Lo que hace obvio de qué trata la imagen; es el motivo."});
})();


// ===== Sección «Vídeos recomendados» al final de cada unidad: [id, título, apartado relacionado, duración orientativa según el título (opcional), inicio en segundos (opcional)] =====
;(function(){
 const V={
 1:[["N-yOZv7SP68","Aprende la regla de los tercios en 1 minuto","Las diez reglas de la composición (regla de los tercios)","1 min"],["u9nTpf0N3As","Composición fotográfica: la regla de los tercios","Las diez reglas de la composición (regla de los tercios)"],["rqDjIp0BuJ0","Las figuras de la retórica en publicidad","La retórica de la imagen"],["jSvIEAs6vG4","Retórica: 20 figuras con definición y ejemplos","La retórica de la imagen"]],
 2:[["0qf1svMgbrw","Ángulos de cámara","Angulación de la cámara",0,343],["iN0rf5vUfxc","Movimientos de cámara","Los movimientos de cámara",0,13],["svejkenpjJU","Tía, no te saltes el eje","Continuidad de acción y de dirección"],["iy2sguMdbbw","La elipsis en el cine","La elipsis: comprimir el tiempo"],["825OiwPf3Gw","Ejemplos de transiciones","Signos de puntuación: las transiciones"],["_gGl3LJ7vHc","El efecto Kuleshov","El montaje y sus teorías (montaje de choque)"],["8ORUQvD6qyQ","La escalera de Odesa (El acorazado Potemkin)","El montaje y sus teorías (montaje de choque)"]],
 3:[["Ot1dX9onVz4","El guion y la estructura de los 3 actos","2. La estructura narrativa: los tres actos"],["c_VUane0ICE","Cómo funciona la estructura de los 3 actos en un guion","2. La estructura narrativa: los tres actos"],["7tdXa3Ny5M4","El paradigma de Syd Field","2. La estructura narrativa: los tres actos"]],
 4:[["bMXsu87Ee24","ISO, apertura y velocidad: el triángulo de exposición","2. La exposición: el triángulo de la luz","5 min"],["u7JI3hZSnwY","ISO, velocidad y apertura: guía en 15 minutos o menos","2. La exposición: el triángulo de la luz","hasta 15 min"],["kMpDN3gQNtc","Qué códecs y formatos de vídeo elegir","4. Formatos de vídeo: resolución, fotogramas y códecs"],["OHUWTUu_OtA","Qué es el aspect ratio","4. Formatos de vídeo: resolución, fotogramas y códecs"]],
 5:[["7HpYBVTYWdw","Curso básico de GIMP: introducción a las capas","3. Herramientas de edición y software libre (GIMP)"],["kVx6kSJx-0U","Retoque básico de una imagen con GIMP","3. Herramientas de edición y software libre (GIMP)"],["Eh4MkHHm_fw","Retoque fotográfico con GIMP","3. Herramientas de edición y software libre (GIMP)"]],
 6:[["3JxnnooYx7g","Kdenlive: montaje básico de vídeo","4. Montar: cortes, ritmo y transiciones"],["3QYUk6S2DX8","Curso de edición de vídeos con Kdenlive (1)","2. La interfaz de Kdenlive"],["8XpnYhpJwYs","Cómo editar vídeo en Kdenlive fácil y rápido","4. Montar: cortes, ritmo y transiciones"]],
 7:[["CZCTrnFboqk","¿Qué es la banda sonora? Conceptos de sonido en el cine","4. El lenguaje sonoro: los cuatro elementos de la banda sonora"],["rsAp0R_-4XA","El sonido en el cine (Lenguaje cinematográfico, ep. 7)","4. El lenguaje sonoro: cine, radio y bandas sonoras"],["Ygqo2FogdLg","Música de cine: el silencio","4. El lenguaje sonoro: el silencio"],["fBJvsGKbA1Y","Grabar y editar audio en Audacity","5. Edición y mezcla de audio con software libre"],["obfEUtw2DTs","Cómo grabar y mejorar tu voz en Audacity","5. Edición y mezcla de audio con software libre"]],
 8:[["0XPYERXyETc","El bar","Referencia para tu cortometraje"],["D7KLhnOBuFg","Citas cromáticas","Referencia para tu cortometraje"],["XE4PXyP3UiE","Raza o azar","Referencia para tu cortometraje"],["0XtMRzkzFfU","Más allá de las apariencias","Referencia para tu cortometraje"],["kdRY4eXKe64","No me llames chinita","Referencia para tu cortometraje"],["dXrZ4eGh_nM","Conductes inverses","Referencia para tu cortometraje"],["RivNvpDXJyI","Perfect","Referencia para tu cortometraje"],["NcHzGlMvW5w","Anónimos","Referencia para tu cortometraje"],["LkkudwJUd7E","Beta","Referencia para tu cortometraje"]]};
 const hecho=n=>CONTENIDO[n];
 for(const n in V){if(!hecho(n))throw new Error("u"+n);CONTENIDO[n].videos=V[n]}
})();


// ===== Unidad 1: otros formatos de ficción y el videoclip (a partir de las presentaciones «Recursos expresivos» e «Historia del videoclip») =====
;(function(){
 const u=CONTENIDO[1],r=u.rico;
 const i=r.findIndex(b=>b[0]==="h"&&b[1]==="Clasificación por edades");
 if(i<0)throw new Error("edades");
 r.splice(i,0,
  ["h","Otros formatos de ficción: spot, mimo, postal y foto relato"],
  ["tabla",["Formato","Qué es","Para qué sirve"],[
   ["Spot","Pieza publicitaria muy condensada, de 20 segundos a 1 minuto.","Impactar con contundencia en poco tiempo, con recursos argumentativos y retóricos: persuasión, originalidad y sugerencia."],
   ["Mimo ficción","Cortometraje sin diálogos: solo imágenes, música y títulos. Las acciones se entienden sin ayuda de la palabra.","Explorar la narrativa visual."],
   ["Postal audiovisual","Relato de una experiencia, vivencia o sensación desde un lugar, para alguien concreto o para un público general. No es una postal turística, sino una mirada subjetiva del lugar.","Trabajar la relación con el territorio."],
   ["Foto relato","Relato construido con fotografías fijas y nubes de diálogo, que combina el lenguaje del cómic, la fotografía y el audiovisual.","Contar una historia, documental o de ficción."]]],
  ["h","El videoclip: concepto, historia, códigos y tipos"],
  ["def","Videoclip","Formato audiovisual complejo, sometido al ritmo y a la duración de un tema musical. No exige una historia cerrada: puede ser una sucesión de imágenes ligadas a la música."],
  ["ul",["Radicalidad y experimentación con los efectos visuales.","Agilidad en los cortes.","Contornos, filtros y texturas que dan identidad propia a cada videoclip."]],
  ["h","Breve historia del videoclip"],
  ["tabla",["Época","Hito"],[
   ["Antecedentes","Experiencias sinestésicas que combinan música, imagen y color, como las de Schönberg con Kandinsky. En los años veinte, Oskar Fischinger crea las primeras obras de «música visual»: películas animadas que se adaptan a la música."],
   ["1927","«El cantante de jazz» inaugura el cine sonoro."],
   ["Años 40","En Hollywood se consolida el género musical: los planos están marcados por la música."],
   ["Años 50 y 60","El género musical se diversifica y surgen mitos como Elvis Presley o los Beatles."],
   ["1975","«Bohemian Rhapsody», de Queen, dirigido por Bruce Gowers. Se suele considerar el primer videoclip de la historia."],
   ["1 de agosto de 1981","Nace la MTV, la primera cadena musical de televisión las 24 horas, en EE. UU. Su primer vídeo fue «Video Killed the Radio Star». Estética pop, de gran colorido, con tomas del protagonista y planos contrapicados de larga duración."],
   ["1983","«Thriller», de Michael Jackson, dirigido por John Landis: el videoclip cuenta una pequeña historia y busca parecerse a una película."]]],
  ["h","Los códigos del videoclip"],
  ["tabla",["Código","Rasgos"],[
   ["Imagen","Tecnología de gran calidad, animación e imágenes por ordenador, mucho blanco y negro, colores irreales, contrastes y saturación. El color puede separar el presente del pasado o dos partes del relato."],
   ["Espacio","Se construye por capas o niveles, con incrustación, chroma key o infografía. Los cambios de plano, de situación y de espacio se aceleran."],
   ["Transición","Muchos cambios visuales, a menudo difíciles de determinar. El ritmo lo marca el tema musical. Predominan el corte y el fundido encadenado."],
   ["Plano","Planos poco continuos y poco elaborados, cámara al hombro, movimientos irregulares, planos cortos y medios cortos, y angulación contrapicada."],
   ["Composición y centros de interés","Marca dónde va cada elemento. Se usan la profundidad de campo y técnicas informáticas, y la regla de los tercios."],
   ["Iluminación","Sugiere volumen y tridimensionalidad, da identidad a cada videoclip, dirige la atención y crea ambiente. El flash de luz puede servir para cambiar de plano."],
   ["Efectos visuales","Ampliación o reducción de parte de la imagen, chroma key, simultaneidad de escenas, incrustación, sobreimpresión, collages electrónicos, fragmentación y pantalla múltiple."]]],
  ["h","Relación entre la imagen y la música"],
  ["tabla",["Relación","Qué significa"],[["Yuxtaposición","Imágenes con música, sin una conexión estrecha."],["Divagación","La imagen entra en contacto con la música."],["Coincidencia","Concordancia perfecta: los movimientos de cámara y el montaje se adaptan al tema musical."],["Complementariedad","La imagen ayuda a entender el mensaje o la intención de la canción."]]],
  ["h","Tipos de videoclip"],
  ["tabla",["Tipo","Cómo es"],[
   ["Tipo A: anarrativo o descriptivo","Sin programa narrativo: hay cierta cronología en la sucesión de imágenes, pero no se cuenta una historia. Se ve al cantante o al grupo en un escenario, un estudio o un concierto, con imágenes asociadas que mantienen la atención. El objetivo es crear una experiencia."],
   ["Tipo B: narrativo","Presenta una secuencia de hechos con la estructura dramática clásica. Puede estar protagonizado por el cantante. Funciona como un mini-relato: tiene elipsis, ritmo y fundidos en negro, aunque suele saltarse convenciones que el cine no se atrevería a tocar."],
   ["Tipo A + B: descriptivo-narrativo","Mezcla de los dos. Tiene dos niveles: el diegético (la historia) y el de actuación (el cantante o el grupo actuando). Se usa para contar una historia y, además, crear una imagen del artista."]]],
  ["p","En el tipo B, la música y la imagen pueden relacionarse de tres maneras: <b>lineal</b> (la imagen repite lo que dice la canción), <b>de adaptación</b> (una trama paralela a partir de la canción) o <b>de superposición</b> (una historia independiente de la letra, pero que funciona con ella)."],
  ["clave","Para analizar un videoclip, fíjate en los siete códigos (imagen, espacio, transición, plano, composición, iluminación y efectos), decide si es de tipo A, B o A + B, y di cómo se relacionan la imagen y la música."]
 );
 u.glosario.push(["Videoclip","Formato audiovisual sometido al ritmo y a la duración de un tema musical."],["Spot","Pieza publicitaria muy breve, de 20 segundos a 1 minuto."],["Mimo ficción","Cortometraje sin diálogos: solo imágenes, música y títulos."],["Postal audiovisual","Relato subjetivo de un lugar, contado desde la propia mirada."],["Foto relato","Relato con fotografías fijas y nubes de diálogo."],["Videoclip anarrativo","Videoclip sin historia, que busca crear una experiencia; muestra al artista y a imágenes asociadas."],["Videoclip narrativo","Videoclip que cuenta una historia con estructura dramática clásica."]);
 u.quiz.push(
  ["¿Qué rasgo distingue a un videoclip de tipo A (anarrativo)?",["Cuenta una historia con tres actos","No cuenta una historia: crea una experiencia con el artista y con imágenes asociadas","No tiene música","Siempre es animado"],1,"El tipo A no tiene programa narrativo; el tipo B sí, y el tipo A + B mezcla los dos."],
  ["¿Qué es un mimo ficción?",["Un cortometraje sin diálogos","Un anuncio de televisión","Un documental con voz en off","Una fotografía con nubes de diálogo"],0,"El mimo ficción se cuenta solo con imágenes, música y títulos."],
  ["¿Qué es un videoclip de tipo A + B?",["El que no tiene imagen","El que mezcla historia (nivel diegético) y actuación del artista","El que solo usa fotografías","El que dura más de una hora"],1,"Combina el nivel de la historia con el de la actuación del cantante o el grupo."]);
 // vídeos de la presentación sobre el videoclip
 u.videos.push(["fJ9rUzIMcZQ","Bohemian Rhapsody (Queen, 1975)","El videoclip: breve historia"],["Iwuy4hHO3YQ","Videoclip de la época MTV (vídeo 1)","El videoclip: breve historia"],["pIgZ7gMze7A","Videoclip de la época MTV (vídeo 2)","El videoclip: breve historia",0,32],["4V90AmXnguw","«Thriller» (vídeo 1)","El videoclip: breve historia",0,23],["F2AitTPI5U0","«Thriller» (vídeo 2)","El videoclip: breve historia"],["GxQjx7FkmNA","Ejemplo de videoclip tipo A (anarrativo)","El videoclip: tipos"],["Xu3FTEmN-eg","Ejemplo de videoclip tipo B (narrativo)","El videoclip: tipos"],["KlyXNRrsk4A","Ejemplo de videoclip tipo A + B","El videoclip: tipos"]);
})();

// ===== Unidad 4: más soportes de cámara =====
;(function(){
 const r=CONTENIDO[4].rico;
 const b=r.find(x=>x[0]==="ul"&&typeof x[1][0]==="string"&&x[1][0].startsWith("Trípode: para planos fijos"));
 if(!b)throw new Error("soportes");
 b[1].splice(2,0,"Monopié: ligero, para moverte con rapidez y apoyar la cámara.","Grúa: permite movimientos de subida y bajada. La cabeza caliente, montada en el extremo, gira la cámara a distancia con control remoto.","Steadicam: arnés con brazo articulado que permite seguir al personaje caminando sin temblores.","Dron: da planos aéreos. Hay que respetar la normativa de vuelo.");
})();

// ===== Unidad 2: vídeos de la presentación «Técnicas del lenguaje audiovisual» y «Recursos expresivos» =====
;(function(){
 const u=CONTENIDO[2];
 u.videos.push(["foRWS9mg1vE","Tipos de plano en «El resplandor»","Escala de plano"],["nxXBqa5F3ek","Tipos de angulación","Angulación de la cámara"],["9WabiiR2Kx0","Fallos de raccord (2)","La continuidad y el raccord"],["ntru5vm8g4k","«La glace à trois faces» (Epstein)","El montaje y sus teorías (vanguardias)"],["s7_tg_123OQ","«Rompiendo las olas» (Lars von Trier)","El montaje y sus teorías (Dogma 95)"]);
})();


// ===== Dibujos: línea del tiempo del videoclip (unidad 1) y soportes de cámara (unidad 4) =====
;(function(){
 const r=CONTENIDO[1].rico;
 const h=r.findIndex(b=>b[0]==="h"&&b[1]==="Breve historia del videoclip");
 if(h<0||r[h+1][0]!=="tabla")throw new Error("hist");
 r.splice(h+1,1,["linea",[
  ["Años 20","🎨","Música visual","Oskar Fischinger crea películas animadas que se adaptan a la música. Antes, Schönberg y Kandinsky exploran la sinestesia."],
  ["1927","🎷","Cine sonoro","«El cantante de jazz» inaugura el cine sonoro."],
  ["Años 40","🎬","Cine musical","En Hollywood se consolida el género musical: los planos los marca la música."],
  ["Años 50 y 60","🎸","Mitos musicales","El género se diversifica y surgen mitos como Elvis Presley y los Beatles."],
  ["1975","📺","Primer videoclip","«Bohemian Rhapsody», de Queen, dirigido por Bruce Gowers. Se suele considerar el primero."],
  ["1981","📻","Nace la MTV","El 1 de agosto empieza la primera cadena musical 24 horas, con «Video Killed the Radio Star»."],
  ["1983","🕺","«Thriller»","Michael Jackson y John Landis: el videoclip cuenta una historia, como una película."]]]);
 const r4=CONTENIDO[4].rico;
 const i=r4.findIndex(b=>b[0]==="ul"&&typeof b[1][0]==="string"&&b[1][0].startsWith("Trípode: para planos fijos"));
 if(i<0)throw new Error("sop");
 r4.splice(i,0,["h","Soportes de cámara"],["soportes"]);
})();


// ===== Enlaces «ver vídeo» en cada apartado y ejemplos breves de cada género =====
;(function(){
 const pon=(n,t,ids)=>{const r=CONTENIDO[n].rico;const i=r.findIndex(b=>(b[0]==="h"||b[0]==="parte")&&b[1]===t);if(i<0)throw new Error(n+": "+t);r.splice(i+1,0,["vlink",ids])};
 // Unidad 1
 pon(1,"Las diez reglas de la composición",["N-yOZv7SP68","u9nTpf0N3As"]);
 pon(1,"La retórica de la imagen: recursos expresivos",["rqDjIp0BuJ0","jSvIEAs6vG4"]);
 pon(1,"Breve historia del videoclip",["fJ9rUzIMcZQ","Iwuy4hHO3YQ","pIgZ7gMze7A","4V90AmXnguw","F2AitTPI5U0"]);
 pon(1,"Tipos de videoclip",["GxQjx7FkmNA","Xu3FTEmN-eg","KlyXNRrsk4A"]);
 // Unidad 2 (los vídeos nuevos)
 pon(2,"Tipos de plano: la escala",["foRWS9mg1vE"]);
 pon(2,"Angulación del eje vertical: la altura de la cámara",["nxXBqa5F3ek"]);
 pon(2,"La continuidad y el raccord",["9WabiiR2Kx0"]);
 pon(2,"C. Montaje alternativo o de choque: las primeras vanguardias",["ntru5vm8g4k"]);
 pon(2,"D. Segunda mitad del siglo XX",["s7_tg_123OQ"]);
 // Unidades 3 a 7
 pon(3,"Los tres actos",["Ot1dX9onVz4","c_VUane0ICE","7tdXa3Ny5M4"]);
 pon(4,"2. La exposición: el triángulo de la luz",["bMXsu87Ee24","u7JI3hZSnwY"]);
 pon(4,"4. Formatos de vídeo: resolución, fotogramas y códecs",["kMpDN3gQNtc","OHUWTUu_OtA"]);
 pon(5,"3. Herramientas de edición y software libre",["7HpYBVTYWdw","kVx6kSJx-0U","Eh4MkHHm_fw"]);
 pon(6,"2. La interfaz de Kdenlive",["3QYUk6S2DX8"]);
 pon(6,"4. Montar: cortes, ritmo y transiciones",["3JxnnooYx7g","8XpnYhpJwYs"]);
 pon(7,"4. El lenguaje sonoro: cine, radio y bandas sonoras",["CZCTrnFboqk","rsAp0R_-4XA"]);
 pon(7,"El silencio",["Ygqo2FogdLg"]);
 pon(7,"5. Edición y mezcla de audio con software libre",["fBJvsGKbA1Y","obfEUtw2DTs"]);
 // Ejemplos breves de cada género (unidad 1)
 const r=CONTENIDO[1].rico;
 const tras=(cab0,bloque)=>{const i=r.findIndex(b=>b[0]==="tabla"&&b[1][0]===cab0);if(i<0)throw new Error(cab0);r.splice(i+1,0,bloque)};
 tras("Género",["ejemplos",[]]); // se sustituye abajo
 r.splice(r.findIndex(b=>b[0]==="ejemplos"&&!b[1].length),1);
 const gi=r.findIndex(b=>b[0]==="tabla"&&b[1][0]==="Género"&&b[1].length===4);
 r.splice(gi+1,0,["p","<b>Un ejemplo de cada género.</b> Pulsa para buscar el tráiler o un fragmento breve."],["ejemplos",[
  ["Documental","«Tierra sin pan» (Luis Buñuel, 1933)","Tierra sin pan Buñuel Las Hurdes"],
  ["Biográfico","«Gandhi» (Richard Attenborough, 1982)","Gandhi 1982 tráiler"],
  ["Histórico","«Gladiator» (Ridley Scott, 2000)","Gladiator 2000 tráiler"],
  ["Musical","«Cantando bajo la lluvia» (Stanley Donen y Gene Kelly, 1952)","Cantando bajo la lluvia tráiler"],
  ["Comedia","«Con faldas y a lo loco» (Billy Wilder, 1959)","Con faldas y a lo loco tráiler"],
  ["Infantil y animación","«Toy Story» (John Lasseter, 1995)","Toy Story 1995 tráiler"],
  ["Western","«El bueno, el feo y el malo» (Sergio Leone, 1966)","El bueno el feo y el malo tráiler"],
  ["Aventura y acción","«En busca del arca perdida» (Steven Spielberg, 1981)","En busca del arca perdida tráiler"],
  ["Bélico","«Salvar al soldado Ryan» (Steven Spielberg, 1998)","Salvar al soldado Ryan tráiler"],
  ["Ciencia ficción","«Blade Runner» (Ridley Scott, 1982)","Blade Runner 1982 tráiler"],
  ["Drama","«Forrest Gump» (Robert Zemeckis, 1994)","Forrest Gump tráiler"],
  ["Suspense","«Psicosis» (Alfred Hitchcock, 1960)","Psicosis Hitchcock tráiler"],
  ["Terror","«El resplandor» (Stanley Kubrick, 1980)","El resplandor tráiler"]]]);
 const ni=r.findIndex(b=>b[0]==="tabla"&&b[1][0]==="Género"&&b[1].length===2);
 r.splice(ni+1,0,["ejemplos",[
  ["Reportaje de televisión","«Informe Semanal» (TVE)","Informe Semanal reportaje"],
  ["Documental","«Tierra sin pan» (Luis Buñuel, 1933)","Tierra sin pan Buñuel"],
  ["Falso documental (docuficción)","«Esto es Spinal Tap» (Rob Reiner, 1984)","Esto es Spinal Tap tráiler"]]]);
 const oi=r.findIndex(b=>b[0]==="tabla"&&b[1][0]==="Formato"&&b[1][1]==="Qué es");
 r.splice(oi+1,0,["ejemplos",[
  ["Spot","Anuncio «1984» de Apple (Ridley Scott, 1984)","Apple 1984 anuncio Ridley Scott"],
  ["Mimo ficción","«El globo rojo» (Albert Lamorisse, 1956)","El globo rojo Lamorisse"],
  ["Postal audiovisual","Ejemplos de postales audiovisuales","postal audiovisual ejemplo"],
  ["Foto relato","«La Jetée» (Chris Marker, 1962)","La Jetée Chris Marker"]]]);
})();


// ===== Los ejemplos pasan a una columna dentro de cada tabla de géneros (se retiran los bloques sueltos) =====
;(function(){
 const r=CONTENIDO[1].rico;
 for(let i=r.length-1;i>=0;i--){
  if(r[i][0]==="ejemplos")r.splice(i,1);
  else if(r[i][0]==="p"&&/^<b>Un ejemplo de cada género/.test(r[i][1]))r.splice(i,1);
 }
 const B=(t,q)=>`<a class="btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}" target="_blank" rel="noopener">▶ ${t}</a>`;
 const col=(cab0,n,titulo,mapa)=>{
  const t=r.find(b=>b[0]==="tabla"&&b[1][0]===cab0&&b[1].length===n);if(!t)throw new Error(cab0);
  t[1].push(titulo);
  t[2].forEach(f=>{const k=Object.keys(mapa).find(x=>f[0].startsWith(x));f.push(k?B(mapa[k][0],mapa[k][1]):"—")});
 };
 col("Género",4,"Ver un ejemplo",{
  "Documental":["«Tierra sin pan»","Tierra sin pan Buñuel Las Hurdes"],
  "Biográfico":["«Gandhi»","Gandhi 1982 tráiler"],
  "Histórico":["«Lawrence de Arabia»","Lawrence de Arabia 1962 tráiler"],
  "Musical":["«Cantando bajo la lluvia»","Cantando bajo la lluvia tráiler"],
  "Comedia":["«Tiempos modernos»","Tiempos modernos Chaplin tráiler"],
  "Infantil":["«Toy Story»","Toy Story 1995 tráiler"],
  "Western":["«El bueno, el feo y el malo»","El bueno el feo y el malo tráiler"],
  "Aventuras":["«En busca del arca perdida»","En busca del arca perdida tráiler"],
  "Acción":["«Jungla de cristal»","Jungla de cristal 1988 tráiler"],
  "Bélico":["«Salvar al soldado Ryan»","Salvar al soldado Ryan tráiler"],
  "Ciencia ficción":["«Metrópolis»","Metrópolis Fritz Lang 1927"],
  "Drama":["«Ladrón de bicicletas»","Ladrón de bicicletas 1948 tráiler"],
  "Suspense":["«Vértigo»","Vértigo Hitchcock tráiler"],
  "Terror":["«El resplandor»","El resplandor tráiler"],
  "Fantasía":["«El señor de los anillos»","El señor de los anillos la comunidad del anillo tráiler"],
  "Romántico":["«Casablanca»","Casablanca 1942 tráiler"],
  "Policíaco":["«El halcón maltés»","El halcón maltés 1941 tráiler"]});
 col("Género",2,"Ver un ejemplo",{
  "Noticia":["Un telediario","telediario TVE"],
  "Reportaje":["«Informe Semanal»","Informe Semanal reportaje"],
  "Entrevista":["«El loco de la colina»","Jesús Quintero El loco de la colina entrevista"],
  "Documental":["«Tierra sin pan»","Tierra sin pan Buñuel"],
  "Divulgación":["«Cosmos»","Cosmos Carl Sagan capítulo 1"],
  "Publicidad":["Anuncio «1984»","Apple 1984 anuncio Ridley Scott"],
  "Videoclip":["«Bohemian Rhapsody»","Queen Bohemian Rhapsody videoclip"]});
 col("Formato",3,"Ver un ejemplo",{
  "Spot":["Anuncio «1984»","Apple 1984 anuncio Ridley Scott"],
  "Mimo":["«El globo rojo»","El globo rojo Lamorisse"],
  "Postal":["Ejemplos","postal audiovisual ejemplo"],
  "Foto relato":["«La Jetée»","La Jetée Chris Marker"]});
 const g=r.find(b=>b[0]==="tabla"&&b[1][0]==="Género"&&b[1].length===5);
 const i=r.indexOf(g);
 r.splice(i+1,0,["nota","Los botones abren una búsqueda en YouTube: elige un resultado oficial o un fragmento breve y comprueba que sea adecuado para tu clase."]);
})();

// ---- Unidad 2: angulaciones con su dibujo y ejemplos, y raccord destacado ----
(function(){
 const r=CONTENIDO[2].rico;
 // quitar el esquema combinado y su párrafo introductorio
 let i=r.findIndex(b=>b[0]==="angdiag");
 if(i>=0){ if(r[i-1]&&r[i-1][0]==="p"&&/^Este esquema reúne/.test(r[i-1][1])) r.splice(i-1,2); else r.splice(i,1); }
 const hv=r.findIndex(b=>b[0]==="h"&&/^Angulación del eje vertical/.test(b[1]));
 r.splice(hv+2,0,["angdiag","v"],["ejang","v"]);
 const hh=r.findIndex(b=>b[0]==="h"&&/^Angulación del eje horizontal/.test(b[1]));
 r.splice(hh+2,0,["angdiag","h"],["ejang","h"]);
 // la clave sobre angulación pasa a ir tras el horizontal
 // raccord destacado como la continuidad
 const k=r.findIndex(b=>b[0]==="p"&&/^El raccord es la técnica concreta/.test(b[1]));
 if(k>=0){
  const txt=r[k][1].replace(/^El raccord es /,"Es ");
  r.splice(k,1,["def","Raccord",txt],["clave","<b>Continuidad</b> es el resultado que busca el espectador (que todo encaje); <b>raccord</b> es el trabajo concreto que se hace en rodaje y montaje para lograrlo."]);
 }
 // glosario: asegurar entrada
 const g=CONTENIDO[2].glosario; if(g&&!g.some(x=>/^raccord/i.test(x[0]))) g.push(["Raccord","Técnica que asegura la continuidad entre planos: que movimiento, dirección, mirada, luz y objetos encajen al unir un plano con otro."]);
 if(g) g.sort((a,b)=>a[0].localeCompare(b[0],"es"));
})();

// ---- Unidad 1: imágenes de cada figura retórica ----
(function(){
 const r=CONTENIDO[1].rico;
 const h=r.findIndex(b=>b[0]==="h"&&/^La retórica de la imagen/.test(b[1]));
 if(h<0) return;
 let u=h+1; while(u<r.length&&r[u][0]!=="ul"&&r[u][0]!=="h") u++;
 r.splice(u+1,0,["retoimg"]);
})();

// ---- Unidad 2: mapa, fotos de escalas y angulaciones, dibujos de movimientos; unidad 1: campañas de ejemplo ----
(function(){
 const r=CONTENIDO[2].rico;
 const ins=(i,...b)=>r.splice(i,0,...b);
 // 1) mapa conceptual de la profesora, tras el esquema inicial
 let i=r.findIndex(b=>b[0]==="esquema");
 if(CONTENIDO[2].mapa) CONTENIDO[2].mapa.img=["img/mapa-lenguaje-audiovisual.jpg","Mapa resumen: los elementos del lenguaje audiovisual (pulsa para ampliar)"];
 // 2) fotos de las escalas de plano
 i=r.findIndex(b=>b[0]==="buscar"&&b[1]==="Ejemplos en el cine");
 if(i>=0) ins(i,["h","Un ejemplo fotográfico de cada escala"],["fotos",[
  ["img/pl-gpg.jpg","Gran plano general"],["img/pl-pg.jpg","Plano general"],["img/pl-conjunto.jpg","Plano de conjunto"],["img/pl-entero.jpg","Plano entero"],
  ["img/pl-americano.jpg","Plano americano"],["img/pl-medio.jpg","Plano medio"],["img/pl-pp.jpg","Primer plano"],["img/pl-gpp.jpg","Gran primer plano"],
  ["img/pl-ppp.jpg","Primerísimo primer plano"],["img/pl-detalle.jpg","Plano detalle"]]]);
 // 3) ángulo aberrante junto a la angulación vertical
 i=r.findIndex(b=>b[0]==="ejang"&&b[1]==="v");
 if(i>=0) ins(i+1,["p","Además de estos cinco, existe el <b>ángulo aberrante</b>: la cámara se inclina y se rompe la horizontalidad entre el plano y el horizonte. Produce inestabilidad, tensión o desorientación."],["fotos",[["img/ang-v-aberrante.jpg","Ángulo aberrante: encuadre inclinado"]]]);
 // 4) dibujos de movimientos de cámara
 const h=r.findIndex(b=>b[0]==="h"&&b[1]==="Los movimientos de cámara");
 if(h>=0){ let u=h+1; while(u<r.length&&r[u][0]!=="h"&&r[u][0]!=="nota") u++; ins(u,["movdib"],["fotos",[["img/mov-barrido.jpg","Barrido (panning rápido)"],["img/mov-travelling.jpg","Travelling hacia delante y hacia atrás"],["img/mov-travelling-foto.jpg","Carro de travelling sobre raíles"]]]); }
 // 5) retórica: campañas conocidas
 const r1=CONTENIDO[1].rico;
 const k=r1.findIndex(b=>b[0]==="retoimg");
 if(k>=0) r1.splice(k+1,0,["nota","Campañas conocidas para analizar en clase (búscalas por su nombre): «Red Bull te da alas» (hipérbole), los personajes de M&M's (personificación) y el logotipo de Nike (símbolo). Comprueba siempre el anuncio antes de proyectarlo."]);
})();

// ---- Unidad 2: actividad del mapa conceptual y soluciones ocultas ----
(function(){
 const u=CONTENIDO[2];
 u.actividades.push("Elabora un mapa conceptual del lenguaje audiovisual (secuencia, escena, plano, toma, encuadre, escala, angulación y movimiento) con conceptos, frases de enlace y al menos un ejemplo o dibujo por rama. Hazlo a mano o con una herramienta digital como Canva.");
 if(u.mapa) u.mapa.sol=[["img/mapa-definitivo.jpg","Solución: mapa definitivo"],["img/mapa-jerarquico.jpg","Modelo 1: mapa jerárquico"],["img/mapa-radial.jpg","Modelo 2: mapa radial"],["img/infografia.jpg","Modelo 3: infografía"]];
})();

// ---- Unidad 1: actividad «¿De qué género es?» ----
(function(){
 const u=CONTENIDO[1],r=u.rico;
 const yt=id=>"https://www.youtube.com/watch?v="+id;
 // Orden mezclado (distinto del de la teoría). Solución en cada elemento.
 const V=[
  ["Terror","El resplandor (1980), encuentro con las gemelas en el pasillo","atmósfera inquietante, música y sensación de amenaza.",yt("hOhuC_ukBDU"),"El resplandor gemelas pasillo"],
  ["Comedia","Mr. Bean's Holiday, escenas de la estación","humor visual, gags y exageración.",yt("xm8I67pPZXY"),"Mr. Bean's Holiday estación"],
  ["Western","El bueno, el feo y el malo (1966), duelo final en el cementerio","planos generales, tensión narrativa, pistolas y ambientación del Oeste.",yt("i42lSdgthZM"),"El bueno el feo y el malo duelo final"],
  ["Documental","Planet Earth (BBC), secuencia de caza de los lobos","narrador omnisciente, imágenes reales y voluntad informativa.","https://youtu.be/WHICe7FoixA","Planet Earth BBC caza lobos"],
  ["Bélico","Salvar al soldado Ryan (1998), desembarco de Normandía","realismo, combate, cámara nerviosa y tensión.","https://youtu.be/11oJTcU5Plw","Salvar al soldado Ryan desembarco Normandía"],
  ["Musical","La La Land (2016), «Another Day of Sun» (obertura)","la música y la coreografía impulsan la narración.","https://youtu.be/xVVqlm8Fq3Y","La La Land Another Day of Sun"],
  ["Suspense","Psicosis (1960), escena de la ducha","creación de tensión y anticipación del peligro.","https://youtu.be/be9yeq4mwEA","Psicosis escena de la ducha"],
  ["Infantil","Toy Story (1995), descubrimiento de los juguetes vivos","personajes atractivos, valores y lenguaje accesible.","https://youtu.be/V2az2VHTyj8","Toy Story juguetes cobran vida"],
  ["Drama","En busca de la felicidad (2006), escena del lavabo con el hijo","conflictos humanos, emociones y desarrollo psicológico.","https://youtu.be/5D6v78dUYPw","En busca de la felicidad escena lavabo"],
  ["Aventuras y acción","Indiana Jones: En busca del arca perdida (1981), persecución del camión","ritmo elevado, peligro, movimiento y protagonismo del héroe.","https://youtu.be/FVdRfnLPypE","Indiana Jones arca perdida persecución camión"],
  ["Histórico","Gandhi (1982), masacre de Jallianwala Bagh","recreación de un acontecimiento histórico.",yt("d729RCo5JGg"),"Gandhi masacre Jallianwala Bagh"],
  ["Ciencia ficción","Encuentros en la tercera fase (1977), encuentro final con los extraterrestres","tecnología, elementos futuristas y especulación científica.","https://www.youtube.com/playlist?list=PLC_WFV0H2WJQt7ObWwmmMRWmbizzWAyU4","Encuentros en la tercera fase escena final"],
  ["Biográfico","Gandhi (1982), discurso de la no violencia","reconstrucción de la vida de un personaje real.","https://www.youtube.com/results?search_query=Gandhi+1982+discurso+no+violencia","Gandhi 1982 discurso no violencia"]
 ];
 const pos=r.findIndex(b=>b[0]==="h"&&/^Los géneros de no ficción en televisión/.test(b[1]));
 r.splice(pos<0?r.length:pos,0,
  ["h","Actividad: ¿de qué género es? Adivina por el vídeo"],
  ["actteo",[
   ["p","Ahora te toca a ti. Verás fragmentos de películas y documentales que <b>no</b> hemos visto en la teoría y que están en un orden mezclado. Tu tarea es reconocer el género de cada uno fijándote en los recursos que has estudiado: ritmo, música, tipo de plano, ambientación y personajes."],
   ["nota","Dos de los vídeos son de la misma película (<i>Gandhi</i>), pero de géneros distintos. Fíjate en qué se cuenta y cómo se cuenta."],
   ["adivina",V],
   ["p","<b>Para entregar:</b> elige tres vídeos y escribe, para cada uno, un recurso audiovisual que te haya ayudado a reconocer el género (el tipo de plano, la música, la ambientación…)."]]]);
})();

// ---- Unidad 2: Actividad A2.4 (continuidad en el montaje) ----
(function(){
 const u=CONTENIDO[2],r=u.rico;
 let i=r.findIndex(b=>b[0]==="act"&&/A2\.3/.test(b[1]));
 if(i<0) i=r.length-1;
 r.splice(i+1,0,["act","Actividad A2.4. Sin palabras: el montaje que cuenta una vida (Continuidad en el montaje)",{
  chip:"Unidad 2 · Imagen y Sonido",
  nota:"un mismo momento puede combinar varios recursos a la vez. Si encuentras uno así, cuéntalo: es un punto extra de análisis.",
  obj:["Identificar, nombrar y explicar los recursos de continuidad del montaje audiovisual: elipsis y transiciones.","Justificar qué aporta cada recurso a la narración y a la emoción del espectador.","Elaborar una memoria ilustrada con fotogramas y minutado."],
  explora:"<p>El cine es el arte de esconder los empalmes: cuando ves una película no notas que has saltado de una habitación a otra, que han pasado diez años en dos segundos o que un plano «rima» visualmente con el siguiente. Tu misión es hacer lo contrario: <b>desmontar el montaje</b> de una secuencia legendaria de <i>Up</i> (Pixar) y sacar a la luz los trucos que usa para contar toda una vida en pocos minutos, sin diálogos.</p><h5>Tu kit de detective</h5><ul><li><b>Elipsis espacial:</b> se omite un desplazamiento o un cambio de lugar; el espectador entiende que el personaje ha ido de un sitio a otro sin verlo.</li><li><b>Elipsis temporal:</b> se omite un tramo de tiempo irrelevante para la historia; el espectador entiende que han pasado minutos, días o años.</li><li><b>Transición por corte:</b> paso directo de un plano al siguiente, sin efecto intermedio.</li><li><b>Transición por encadenado:</b> el final de un plano se superpone con el inicio del siguiente (fundido encadenado o disolvencia).</li><li><b>Match-cut (corte por coincidencia visual):</b> dos planos se unen porque comparten forma, composición, color o movimiento, aunque pertenezcan a momentos o lugares distintos.</li></ul>",
  pasos:["<b>Primer visionado, solo disfrutar.</b> Mira la secuencia de <i>Up</i> sin parar: <a href=\"https://www.youtube.com/watch?v=F2bk_9T482g\" target=\"_blank\" rel=\"noopener\">ver la secuencia en YouTube</a>.","<b>Segundo visionado, modo detective.</b> Vuelve a verla pausando y retrocediendo todas las veces que haga falta. Anota el minutado de lo que encuentres.","<b>Caza de recursos.</b> Localiza un ejemplo de cada uno de estos cinco recursos: elipsis espacial, elipsis temporal, transición por corte, transición por encadenado y transición visual match-cut.","<b>Capturas de pantalla.</b> Para cada ejemplo, saca el fotograma (o los dos fotogramas) exactos a los que te refieres: el último de un plano y el primero del siguiente si se trata de una transición.","<b>Explica y justifica.</b> Para cada hallazgo responde con tus palabras: ¿qué recurso es y cómo lo has reconocido? ¿En qué minuto aparece? ¿Qué efecto narrativo o emocional consigue? (¿Qué nos hace sentir o entender sin que nadie lo diga?)","<b>La memoria.</b> Desarrolla una memoria breve de una o dos páginas (o su equivalente, si eliges un formato no paginado), ilustrada con los fotogramas. Debe incluir: una cabecera con el título de la película, el enlace del vídeo y el minutado de la secuencia; los cinco análisis, cada uno con su fotograma, su minutado y su explicación; y un cierre de 2-3 líneas: ¿cuál te parece el recurso más ingenioso de la secuencia y por qué?","<b>Formato libre.</b> Elige el que mejor te permita lucir tu análisis: documento escrito (Word, Google Docs, LibreOffice…), presentación o storyboard comentado, diseño en Canva u otra plataforma, cómic, infografía o cualquier otra propuesta creativa. Solo hay dos condiciones: que se vean con claridad los fotogramas y que el contenido sea legible y ordenado."],
  entrega:"Sube a AULES un archivo PDF con tu memoria, nombrado «Apellidos, Nombre A2.4». Si has trabajado en Canva o en cualquier otra plataforma que genere un enlace, debes incluir ese enlace dentro del PDF (por ejemplo, en la primera página) y también escribirlo en el apartado de Comentarios de la entrega en AULES. Comprueba antes de entregar que el enlace permite la visualización a cualquier persona que lo reciba: si el profesorado no puede abrirlo, no podrá evaluarlo.",
  rub:[
   ["Identificación","Los cinco recursos están bien localizados y correctamente nombrados","Localiza y nombra cuatro de los cinco recursos","Localiza dos o tres, o confunde algunos","Localiza uno o ninguno, o los nombra mal"],
   ["Explicación","Razona con claridad el efecto narrativo y emocional de cada recurso","Razona el efecto en la mayoría de los casos","Se limita a describir lo que se ve","No explica o la explicación es incorrecta"],
   ["Fotogramas y minutado","Cada análisis incluye la imagen exacta y su minuto","Casi todos los análisis tienen imagen y minuto","Faltan varias imágenes o minutos, o no corresponden","Sin fotogramas ni minutado"],
   ["Vocabulario","Uso preciso de los términos del lenguaje audiovisual","Vocabulario correcto con alguna imprecisión","Vocabulario pobre o impreciso","No usa el vocabulario de la unidad"],
   ["Presentación","Claridad, orden, extensión adecuada y formato cuidado","Presentación correcta con detalles mejorables","Desordenada o con extensión inadecuada","Ilegible o confusa"],
   ["Entrega","PDF bien nombrado y enlace incluido si procede","PDF correcto con un pequeño fallo (nombre o enlace)","Fallos en el nombre y en el enlace","Entrega fuera de formato o sin posibilidad de verla"]],
  amp:["Reto extra: busca en otra película, serie o anuncio un match-cut o una elipsis que te parezca aún más brillante y compárala en un párrafo con la de Up."]}]);
 // sustituir la actividad simple sobre Up por la referencia a A2.4
 const k=u.actividades.findIndex(x=>/Visiona la secuencia de montaje de la película Up/.test(x));
 const t="Realiza la actividad A2.4 (continuidad en el montaje, con la secuencia de Up) y evalúala con su rúbrica.";
 if(k>=0) u.actividades[k]=t; else u.actividades.push(t);
})();

// ---- Material nuevo (Paco Barreda, Valentín Bayarri y blog de otro IES): unidad 2 y vídeos ----
(function(){
 const u1=CONTENIDO[1],u2=CONTENIDO[2],r=u2.rico;
 const idx=(t)=>r.findIndex(b=>b[0]==="h"&&b[1]===t);
 const pon=(u,t,ids)=>{const rr=u.rico;const i=rr.findIndex(b=>(b[0]==="h"||b[0]==="parte")&&b[1]===t);if(i<0)throw new Error(t);rr.splice(i+1,0,["vlink",ids])};
 // 1) Raccord: tipos completos y diferencia con la continuidad narrativa
 let i=idx("Tipos de raccord");
 if(i<0) throw new Error("Tipos de raccord");
 let j=i+1; while(r[j]&&r[j][0]==="ul") j++;
 r.splice(j,0,
  ["ul",["<b>Formal y espacio-temporal:</b> las líneas virtuales, los gestos y las miradas mantienen un espacio y un tiempo coherentes.","<b>De acción e interpretación:</b> los intérpretes cuidan la dirección, el tono de voz y la expresividad para que resulte natural en cada cambio de plano.","<b>De iluminación:</b> no debe haber cambios bruscos de tonalidad dentro de un mismo espacio y secuencia.","<b>De vestuario y atrezo:</b> como se graba sin seguir el orden del guion, la ropa y los objetos del decorado no pueden cambiar sin razón."]],
  ["nota","Truco habitual: en una película de acción, el protagonista pelea sin parar y ni siquiera se despeina. No es lo más natural, pero el raccord de vestuario mantiene su aspecto para que el espectador no note nada «raro». Del mismo modo, si un personaje va de un edificio a otro, la dirección del movimiento se mantiene aunque solo se grabe un fragmento del trayecto: el espectador completa el resto."],
  ["clave","<b>Continuidad narrativa</b> y <b>raccord</b> no son lo mismo. La continuidad narrativa es la unidad del mensaje (un único relato con distintas tomas y planos) y pertenece al <b>guion literario</b>. El raccord es el ajuste técnico que la consigue (posiciones de cámara, acciones, atrezo…) y pertenece al <b>guion técnico</b>."]);
 // 2) Montaje alternado y continuidad temporal
 i=idx("Tipos de continuidad");
 if(i>=0){ j=i+1; while(r[j]&&(r[j][0]==="ul"||r[j][0]==="yt")) j++;
  r.splice(j,0,["def","Montaje alternado","Montaje que alterna vistas de distintas acciones o espacios. En los inicios del cine se respetaba en exceso la cronología para evitar confusiones; el montaje alternado hace menos evidentes los problemas de continuidad porque no obliga a que un único personaje sea el eje de la continuidad. Una misma situación se resuelve de forma más expresiva fragmentándola en unidades de contenido, como en la acción coral de <i>El acorazado Potemkin</i>, que se fragmenta para aumentar el dramatismo. El montaje paralelo de Griffith es una variante de este recurso."]); }
 // 3) Vídeos nuevos de la unidad 2
 const A="A. Antecedentes: Modelo de Representación Primitivo (MRP)",B="B. Montaje clásico o invisible: Modelo de Representación Institucional (MRI)";
 u2.videos.push(["_FrdVdKlxUk","Viaje a la Luna (Méliès, 1902)",A],["dtV5RbziLAg","Mary Jane's Mishap (G. A. Smith, 1903)",A],["vZ871wZd7UY","El nacimiento de una nación (Griffith, 1915)",B]);
 try{pon(u2,A,["_FrdVdKlxUk","dtV5RbziLAg"]);}catch(e){}
 try{pon(u2,B,["vZ871wZd7UY"]);}catch(e){}
 // 4) Vídeos nuevos del videoclip (unidad 1), tal como están en la presentación
 const H="El videoclip: breve historia";
 u1.videos.push(
  ["GB2yiIoEtXw","Años 30 a 60: del cine sonoro al musical",H],
  ["BC2dRkm8ATU","Código de la imagen (vídeo 1)","El videoclip: códigos"],["Qtb11P1FWnc","Código de la imagen (vídeo 2)","El videoclip: códigos"],["djV11Xbc914","Código de la imagen (vídeo 3)","El videoclip: códigos"],
  ["bRNfIcUhllk","Código del espacio: chroma key","El videoclip: códigos"],["YlUKcNNmywk","Código del espacio (vídeo 2)","El videoclip: códigos"],
  ["K4dx42YzQCE","Transición por corte","El videoclip: códigos"],["uvzLRzyGXOM","Fundido encadenado","El videoclip: códigos"],
  ["LWGJA9i18Co","Videoclip tipo A (vídeo 2)","El videoclip: tipos"],["qybUFnY7Y8w","Videoclip tipo A (vídeo 3)","El videoclip: tipos"],["2vjPBrBU-TM","Videoclip tipo B (vídeo 2)","El videoclip: tipos"]);
 try{pon(u1,"Los códigos del videoclip",["BC2dRkm8ATU","Qtb11P1FWnc","djV11Xbc914","bRNfIcUhllk","YlUKcNNmywk","K4dx42YzQCE","uvzLRzyGXOM"]);}catch(e){}
 try{pon(u1,"Tipos de videoclip",["LWGJA9i18Co","qybUFnY7Y8w","2vjPBrBU-TM"]);}catch(e){}
 try{pon(u1,"Breve historia del videoclip",["GB2yiIoEtXw"]);}catch(e){}
})();


// ===== Unidad 2: reorganización del movimiento fílmico y de la continuidad/raccord =====
;(function(){
 const u=CONTENIDO[2],r=u.rico;
 const ix=t=>r.findIndex(b=>b[0]==="h"&&b[1]===t);
 const lead=s=>s.replace(/^([^:<]{1,70}):/,'<b class="t">$1:</b>');
 // ---------- 1) MOVIMIENTO FÍLMICO ----------
 let a=ix("Los movimientos de cámara"),z=ix("Campo y fuera de campo");
 if(a<0||z<0)throw new Error("mov");
 const seg=r.slice(a,z);
 const find=(t,k)=>seg.find(b=>b[0]===t&&(!k||b[1]===k));
 const yt=find("yt"),panUl=seg.find(b=>b[0]==="ul"&&b[1][0].startsWith("Siempre debe estar")),travUl=seg.find(b=>b[0]==="ul"&&b[1][0].startsWith("Descriptivo")),tab=find("tabla"),md=find("movdib"),fo=find("fotos");
 if(!(yt&&panUl&&travUl&&tab&&md&&fo))throw new Error("mov piezas");
 const MOV=[
  ["h","El movimiento fílmico y los movimientos de cámara"],
  ["p","El movimiento es lo que <b>define el cine</b> y lo distingue de otras artes. Se clasifica según <b>dónde se produce</b>: <b>A. interno</b>, dentro de un plano sin cortes, o <b>B. externo</b>, al pasar de un plano a otro por el montaje. Al final del apartado tienes un esquema que lo resume."],

  ["h","A. Movimiento interno: dentro del encuadre"],
  ["p","Es el que vemos <b>dentro de un mismo plano</b>, sin corte. Lo produce lo que hay delante de la cámara (A.1) o la propia cámara (A.2)."],
  ["niv",2,"A.1","Movimiento de personajes y objetos"],
  ["p","La cámara permanece <b>inmóvil</b> (plano fijo) y se mueve lo que aparece en el encuadre: un actor que cruza la habitación, un coche que pasa, unas cortinas que se agitan."],
  ["ej","Un plano fijo de una calle por la que pasa un tranvía. La cámara no se mueve: el movimiento está en el tranvía."],
  ["niv",2,"A.2","Movimiento de la cámara"],
  ["p","La <b>cámara se mueve</b> durante el plano. Puede <b>girar sin desplazarse</b> (rotación, A.2.1), <b>desplazarse</b> (traslación, A.2.2) o, solo en apariencia, acercarse o alejarse con el objetivo (zoom, A.2.3)."],
  yt,
  ["niv",3,"A.2.1","Rotación: la cámara gira sobre su eje"],
  ["p","La cámara <b>gira sobre su propio eje</b>, como cuando giras la cabeza: no cambia de sitio, solo cambia hacia dónde mira. Suele hacerse con la cámara sobre un <b>trípode</b>. Tiene dos variantes: la panorámica (a) y el barrido (b)."],
  ["niv",4,"a)","Panorámica"],
  ["p","Rotación de la cámara sobre su eje, <b>horizontal</b> (paneo o <i>panning</i>), <b>vertical</b> (<i>tilt</i>) u oblicua."],
  ["ul",panUl[1].map(lead)],
  ["ej","Panorámica horizontal: la cámara, fija sobre el trípode, gira de izquierda a derecha para mostrar un paisaje o para seguir a una persona que cruza la plaza."],
  ["niv",4,"b)","Barrido"],
  ["p","<b>Panorámica muy rápida</b> en la que no se distingue la imagen. Se usa como <b>transición</b>."],
  ["niv",3,"A.2.2","Traslación: la cámara se desplaza"],
  ["p","La cámara <b>se desplaza por el espacio</b>: se acerca, se aleja, sube, baja o acompaña al personaje. Es el <b>travelling</b>. Conserva la <b>profundidad de campo</b> y <b>varía la perspectiva</b>. Se consigue con un carro con ruedas o raíles, una grúa, un steadicam o un dron (los soportes se explican en la unidad 4, Grabación)."],
  ["niv",4,"a)","Según la trayectoria"],
  ["ul",["Lateral: la cámara se desplaza hacia un lado, paralela al sujeto.","Vertical: la cámara sube o baja.","Circular: la cámara rodea al sujeto.","De profundidad: la cámara avanza (<i>travelling in</i>) o retrocede (<i>travelling out</i>)."]],
  ["niv",4,"b)","Según su función"],
  ["ul",travUl[1].map(lead)],
  ["ej","Travelling de acompañamiento: la cámara avanza junto a dos personajes que conversan mientras recorren un pasillo."],
  ["niv",3,"A.2.3","Zoom: no es un movimiento de cámara"],
  ["p","Es un <b>objetivo de distancia focal variable</b>. Al cambiar la focal cambia el ángulo de visión, pero <b>la cámara no se mueve</b> y no se conserva la profundidad de campo. Puede ser <i>zoom in</i> (acercar) o <i>zoom out</i> (alejar)."],
  ["clave","<b>Travelling</b>: la cámara se mueve y la perspectiva cambia. <b>Zoom</b>: la cámara está quieta y solo cambia la focal del objetivo."],
  ["niv",3,"A.2.4","Vocabulario y dibujos de los movimientos"],
  tab,md,fo,

  ["h","B. Movimiento externo: lo crea el montaje"],
  ["p","Nace al <b>unir planos</b>: aunque cada plano esté inmóvil, el paso de uno a otro crea sensación de <b>movimiento</b>, de <b>ritmo</b> y de avance de la historia. No se rueda: se <b>construye en el montaje</b>, que ordena planos y secuencias para que el espectador vea los hechos como quiere la dirección."],
  ["ej","Dos planos fijos: en uno, un hombre mira hacia arriba; en el otro, un avión cruza el cielo. Ninguno se mueve, pero al unirlos entendemos que el hombre ve pasar el avión."],
  ["p","Según el relato, el montaje puede ser de dos tipos:"],
  ["niv",2,"B.1","Montaje narrativo"],
  ["p","Une los planos para <b>contar una historia con claridad</b> y fidelidad a la realidad, asegurando la <b>continuidad de la acción</b>. El corte debe pasar inadvertido. Es el montaje del cine clásico (ver «Montaje clásico o invisible», en el apartado 4 de esta unidad)."],
  ["ej","Una mujer sale de casa, camina por la calle y entra en un bar. Los planos siguen el orden lógico de la acción y el espectador no nota los cortes."],
  ["niv",2,"B.2","Montaje expresivo"],
  ["p","Muestra los hechos <b>tal como los ve el realizador</b> y busca <b>impactar al espectador</b>. El corte se nota y crea significado por sí mismo (ver las vanguardias y el montaje de choque, en el apartado 4 de esta unidad)."],
  ["ej","En «El acorazado Potemkin», Eisenstein encadena planos de la escalinata de Odesa para provocar emoción, no solo para informar."],
  ["tabla",["","B.1 Montaje narrativo","B.2 Montaje expresivo"],[["Objetivo","Contar la historia con claridad","Provocar una emoción o una idea"],["El corte","Debe pasar inadvertido","Se nota y tiene significado"],["Prioridad","La continuidad de la acción","El impacto en el espectador"],["Modelo","Cine clásico (Griffith, Hollywood)","Vanguardias soviéticas (Eisenstein)"]]],

  ["h","Esquema global del movimiento fílmico"],
  ["fl",[["Movimiento fílmico","Lo que se mueve en una película",[
    ["A. Interno","Dentro del plano",[
      ["A.1 Personajes y objetos","Con la cámara fija"],
      ["A.2 Cámara","Rotación (panorámica, barrido), traslación (travelling) y zoom"]]],
    ["B. Externo","Entre planos (montaje)",[
      ["B.1 Narrativo","Claridad y continuidad"],
      ["B.2 Expresivo","Impacto y significado"]]]]]],"Esquema global: de lo general a lo particular, de izquierda a derecha."]
 ];
 r.splice(a,z-a,...MOV);
 u.videos.forEach(v=>{if(v[2]==="Los movimientos de cámara")v[2]="El movimiento fílmico y los movimientos de cámara"});

 // ---------- 2) CONTINUIDAD Y RACCORD ----------
 a=ix("La continuidad y el raccord");z=r.findIndex(b=>b[0]==="parte"&&b[1].startsWith("3. Las transiciones"));
 if(a<0||z<0)throw new Error("cont");
 const sg=r.slice(a,z);
 const fy=id=>sg.find(b=>b[0]==="yt"&&b[1]===id),fv=sg.find(b=>b[0]==="vlink"),nota=sg.find(b=>b[0]==="nota");
 const rules=sg.find(b=>b[0]==="ul"&&b[1][0].startsWith("Regla de los 180")),eje=sg.find(b=>b[0]==="eje"),ejeYt=fy("svejkenpjJU"),ejeP=sg.find(b=>b[0]==="p"&&b[1].startsWith("Prueba en la simulaci"));
 const yUp=fy("F2bk_9T482g"),yEl=fy("iy2sguMdbbw");
 if(!(fv&&nota&&rules&&eje&&ejeYt&&ejeP&&yUp&&yEl&&fy("WLNPKVKLuwY")&&fy("JL2RigaAt7M")&&fy("6oy3HmYiLuM")&&fy("PemStpjppJ0")))throw new Error("cont piezas");
 const CON=[
  ["h","Continuidad, raccord y script: qué son"],
  fv,
  ["def","Continuidad","Resultado que busca el espectador: que lo que ocurre en pantalla parezca <b>coherente</b>, como un único flujo de hechos. Afecta a todo lo que debe <b>coincidir entre un plano y el siguiente</b>: posición de los actores, vestuario, objetos, luz y sonido."],
  ["def","Raccord","Palabra francesa que significa «empalme» o «ajuste». Es la <b>técnica concreta</b> que se aplica en el rodaje y en el montaje para lograr la continuidad: <b>ajustar cada detalle</b> de un plano para que empalme con el siguiente. Gracias a él se puede <b>rodar sin seguir el orden cronológico</b> del relato."],
  ["ej","En el plano 1, la protagonista bebe de un vaso lleno. El plano 2, rodado otro día, la muestra con el vaso casi vacío. Es un <b>fallo de raccord</b>: se rompe la continuidad y el espectador lo nota."],
  ["tabla",["","Continuidad","Raccord"],[["Qué es","El resultado: que todo encaje","La técnica para conseguirlo"],["Quién la percibe","El espectador, que no debe notar nada","El equipo de rodaje y de montaje, que la trabaja"],["En el guion","Unidad del relato: guion literario","Ajustes concretos (cámara, acciones, atrezo…): guion técnico"],["Ejemplo","La historia se entiende sin saltos","El vaso tiene la misma bebida en los dos planos"]]],
  fy("WLNPKVKLuwY"),fy("JL2RigaAt7M"),

  ["h","El script: quién vigila la continuidad"],
  ["p","El <b>script</b> (secretario o secretaria de rodaje) es la persona del equipo de dirección <b>responsable de la continuidad durante el rodaje</b>. Observa cada toma y <b>anota con detalle cómo queda todo al final</b>, para que se pueda repetir igual en la toma o en el plano siguiente."],
  ["p","Qué anota:"],
  ["ul",["Posición y movimiento de actores y objetos al terminar la toma.","Vestuario, peinado y maquillaje de cada personaje.","Los objetos de atrezo que hay en la escena y dónde están (el vaso, el teléfono, el libro…).","Diálogos, gestos y hacia dónde mira cada personaje.","Planos y tomas rodados, su duración, cuál se da por buena y por qué lado sale cada personaje del encuadre.","Fotografías de referencia del decorado y de los actores (hoy, casi siempre con el móvil)."]],
  ["p","Antes de rodar el siguiente plano, comprueba que todo coincide («¿con qué mano sostenía el teléfono?») y <b>avisa a la dirección</b> si algo no encaja. Sus anotaciones también ayudan después al montador."],
  ["p","En el rodaje se raccordan muchos elementos de un plano a otro. Se agrupan en dos familias: el <b>raccord de los personajes</b> (actanciales), que cubre lo que hacen los intérpretes, y el <b>raccord de la imagen y del entorno</b> (mecánico-discursivos), que cubre lo que se ve y se oye alrededor. Esta es la lista de comprobación del script:"],
  ["tabla",["Qué se raccorda","Qué se mantiene","Quién lo vigila"],[
   ["De dirección","Los personajes avanzan hacia el mismo lado en planos consecutivos. Si corre hacia la derecha, sigue hacia la derecha.","Script y dirección"],
   ["De mirada","Las miradas se corresponden para que parezca que los personajes se miran (plano y contraplano).","Script y dirección"],
   ["De movimiento","El gesto empezado en un plano continúa a la misma velocidad en el siguiente: abre la puerta en el plano general y la cruza en el plano medio.","Script, dirección e intérpretes"],
   ["De interpretación","Tono de voz, gestos y expresividad se mantienen al cambiar de plano: si llora en un plano, en el siguiente sigue emocionado.","Intérpretes y dirección"],
   ["De luz","Misma tonalidad e iluminación en un mismo espacio y secuencia: no se pasa del mediodía al atardecer entre dos planos de la misma escena.","Dirección de fotografía"],
   ["De vestuario y maquillaje","La ropa, los complementos, el peinado y el maquillaje no cambian sin razón.","Vestuario, maquillaje y peluquería"],
   ["De atrezo y decorado","Los objetos y el espacio no cambian sin razón: el vaso, el reloj de pared, los muebles.","Atrezo y decorado"],
   ["De planificación","Los planos consecutivos cambian lo suficiente de escala y de ángulo (reglas de los 30° y de proporcionalidad, más abajo).","Dirección y montaje"],
   ["Óptico","La imagen es coherente entre planos: tipo de objetivo, enfoque y color.","Dirección de fotografía"],
   ["De sonido","El sonido ambiente y los ruidos se mantienen: si suena un avión en un plano, sigue oyéndose en el siguiente.","Sonido"]]],
  ["p","Después, el <b>montaje</b> une los planos y detecta (o a veces disimula) los fallos que se hayan escapado."],
  ["nota","<b>Vestuario y atrezo no son lo mismo.</b> El vestuario es lo que lleva puesto el personaje; el atrezo (también escrito atrezzo) son los objetos que maneja o que decoran la escena, como un vaso, un libro o un teléfono. Un reloj de pulsera es un complemento del vestuario; un reloj de pared, atrezo."],
  nota,

  ["h","Tipos de continuidad"],
  ["p","La continuidad puede mirarse desde <b>cinco puntos de vista</b>. Los tres primeros (A, B y C) se explican aquí; el temporal (D) y el de acción y dirección (E), en los dos apartados siguientes."],
  ["jer",[
   ["<b class='t'>Narrativa.</b> Relación de contenido que hace avanzar el relato de forma <b>comprensible</b>. Deben existir indicios de relación formal:",["Unidad de ambiente.","Coincidencia en las direcciones.","Coincidencia en las situaciones."]],
   ["<b class='t'>Perceptiva.</b> <b>Ausencia de saltos bruscos</b> de imagen: el espectador puede ser sorprendido, pero nunca confundido. Incluye el fuera de campo:",["Si un personaje sale y vuelve a entrar <b>en el mismo plano</b>, reaparece por el mismo lado.","Si hay un <b>corte</b>, entra por el lado opuesto."]],
   ["<b class='t'>Formal.</b> Coherencia al pasar de una toma, un espacio o una situación a otra para construir un <b>espacio y un tiempo lineales</b>. <i>Ejemplo: si la escena empieza en el salón, los planos siguientes mantienen la misma habitación.</i>"],
   ["<b class='t'>Temporal.</b> Cómo se comprime o se expande el tiempo: la elipsis y el montaje alternado (apartado siguiente)."],
   ["<b class='t'>De acción y de dirección.</b> Reglas que mantienen la orientación del espectador, como la ley del eje (último apartado). En el rodaje se vigilan con el raccord de dirección, de mirada y de movimiento."]]],
  fy("6oy3HmYiLuM"),fy("PemStpjppJ0"),

  ["h","Continuidad temporal: elipsis y montaje alternado"],
  ["p","La continuidad temporal (D) se ocupa de <b>cómo se comprime o se expande el tiempo</b>. Tiene tres herramientas: D.1 la elipsis, D.2 el montaje alternado y D.3 el tiempo perceptivo."],
  ["niv",2,"D.1","Elipsis"],
  ["p","<b>Salto en el tiempo o en el espacio</b> que elimina lo que no aporta información al relato y da <b>agilidad</b>. Es inherente al lenguaje cinematográfico."],
  ["ej","Si un personaje sale de casa y aparece en el cine, entendemos el trayecto sin verlo."],
  ["niv",3,"D.1.1","Elipsis espacial"],
  ["jer",[["<b class='t'>Con continuidad:</b> en campo aparece el mismo espacio o una parte del plano anterior."],["<b class='t'>Con discontinuidad y relación:</b> el nuevo campo se relaciona con el anterior, por ejemplo otra parte de la misma habitación."],["<b class='t'>Con discontinuidad y sin relación:</b> el segundo plano no se puede situar respecto al primero."]].map(x=>x),],
  ["niv",3,"D.1.2","Elipsis temporal"],
  ["p","<b>Omite parte de la acción</b> sin que el espectador pierda el hilo. Es anterior en el lenguaje a la descomposición del espacio en planos próximos. Por ejemplo, las portadas de periódico que muestran los hitos de la carrera de un personaje. Se <b>suaviza</b> de dos maneras:"],
  ["ul",["Plano de espera: un plano de un segundo, como un barco en el mar, completa la elipsis de un largo viaje.","Empalme en la acción: se termina en el segundo campo la acción empezada en el primero. Un niño cae y, al abrirse el campo desde sus ojos, ya vemos a un hombre."]],
  yUp,yEl,
  ["niv",2,"D.2","Montaje alternado"],
  ["p","Montaje que <b>alterna planos de dos o más acciones</b> (o lugares) que ocurren a la vez o que están relacionadas, volviendo de una a otra. Es lo que vemos en una persecución: un plano del perseguido, otro del perseguidor, otra vez el perseguido…"],
  ["p","¿Por qué ayuda a la continuidad? Si en cada plano hay que seguir a un único personaje, cualquier pequeño fallo de raccord (la mano, el objeto, la luz) se nota enseguida. Al alternar entre acciones, el espectador <b>no depende de un solo personaje</b> para entender el espacio y el tiempo, y los fallos <b>se notan menos</b>. Además, permite fragmentar una situación en partes y aumentar la tensión."],
  ["ej","Una mujer corre hacia la estación y, a la vez, un tren se prepara para salir. Alternamos planos de ella y del tren: entendemos que ocurre al mismo tiempo y sentimos la tensión de si llegará."],
  ["p","El <b>montaje paralelo</b> de Griffith es una variante de este recurso (ver apartado 4)."],
  ["niv",2,"D.3","Tiempo perceptivo"],
  ["p","En un cómic, el lector decide cuánto tiempo mira cada viñeta. En el audiovisual no: <b>la duración de cada plano la decide el montaje</b> y el espectador la sigue. Por eso el tiempo que dura un plano crea el <b>ritmo</b> y la sensación de tiempo."],
  ["ej","Un plano de dos segundos se percibe rápido y tenso; uno de diez segundos, lento y contemplativo, aunque muestren lo mismo."],

  ["h","Continuidad de acción y de dirección"],
  ["p","Son las <b>reglas</b> que mantienen la orientación del espectador. Se resumen en nueve:"],
  ["ol",rules[1].map(lead)],
  ejeP,eje,ejeYt,


  ["h","Esquema global de la continuidad y el raccord"],
  ["fl",[["Coherencia entre planos","Que todo encaje",[
    ["Continuidad","El resultado",[
      ["A. Narrativa","Relato comprensible"],
      ["B. Perceptiva","Sin saltos bruscos"],
      ["C. Formal","Espacio y tiempo lineales"],
      ["D. Temporal","Elipsis, montaje alternado y tiempo perceptivo"],
      ["E. Acción y dirección","Ley del eje, regla de los 30°, plano-contraplano…"]]],
    ["Raccord","La técnica",[
      ["De los personajes","Dirección, mirada, movimiento e interpretación"],
      ["De la imagen y el entorno","Luz, objetual (vestuario, atrezo, decorado), planificación, óptico y sonido"]]],
    ["Script","Quien lo vigila en el rodaje",[
      ["Anota cada toma","Y avisa a la dirección"]]]]]],"Esquema global: la continuidad es el resultado, el raccord la técnica y el script quien la vigila."]
 ];
 r.splice(a,z-a,...CON);

 // ---------- 3) GLOSARIO y AUTOEVALUACIÓN ----------
 const quita=new Set(["Movimiento interno y externo","Raccord","Movimiento externo","Movimiento interno","Continuidad"]);
 u.glosario=u.glosario.filter(x=>!quita.has(x[0])).concat([
  ["Continuidad","Coherencia entre planos consecutivos para que los cortes no se noten. Es el resultado que percibe el espectador."],
  ["Movimiento fílmico","Lo que se mueve en una película. Es interno, si ocurre dentro del plano, o externo, si nace del montaje."],
  ["Movimiento interno","El que ocurre dentro del encuadre: lo producen personajes y objetos con la cámara quieta, o la propia cámara (rotación y traslación)."],
  ["Movimiento externo","El que nace del montaje, al unir planos distintos. Puede ser narrativo o expresivo."],
  ["Movimiento de rotación","La cámara gira sobre su eje sin desplazarse: panorámica y barrido."],
  ["Movimiento de traslación","La cámara se desplaza por el espacio: travelling."],
  ["Montaje alternado","Alterna vistas de acciones o espacios distintos; hace menos evidentes los problemas de continuidad."],
  ["Raccord","Técnica que se aplica en rodaje y montaje para lograr la continuidad: ajustar los detalles de un plano para que empalmen con el siguiente."],
  ["Script","Secretario o secretaria de rodaje: persona que vigila la continuidad y anota con detalle cómo queda todo al final de cada toma."],
  ["Atrezo","Objetos que los personajes usan o que hay en la escena (no incluye la ropa, que es vestuario)."],
  ["Fallo de raccord","Error de continuidad que el espectador percibe, como un vaso que cambia de nivel entre dos planos."]
 ]).sort((x,y)=>x[0].localeCompare(y[0],"es"));
 u.quiz.push(
  ["Un plano fijo en el que un coche cruza la calle sin que la cámara se mueva es un ejemplo de…",["Movimiento externo","Movimiento interno","Traslación de la cámara","Zoom"],1,"Ocurre dentro del encuadre y la cámara está quieta: es movimiento interno, de un objeto."],
  ["La cámara gira sobre su eje, sobre un trípode, sin desplazarse. ¿Qué movimiento es?",["Rotación (panorámica)","Traslación (travelling)","Zoom","Movimiento externo"],0,"Gira pero no cambia de sitio: es una rotación, o panorámica."],
  ["¿De dónde nace el movimiento externo?",["Del movimiento de los actores","De la cámara sobre un carro","Del montaje, al yuxtaponer planos","Del cambio de focal"],2,"Se construye al unir unos planos con otros en el montaje."],
  ["¿Qué diferencia al montaje narrativo del expresivo?",["El narrativo cuenta la historia con continuidad; el expresivo busca el impacto","El narrativo usa más planos","El expresivo no tiene cortes","No hay ninguna diferencia"],0,"El narrativo prioriza la claridad y la continuidad; el expresivo, el impacto en el espectador."],
  ["¿Quién anota con detalle cómo queda todo al final de cada toma para evitar errores de continuidad?",["El script o secretario de rodaje","El sonidista","El director de arte","El espectador"],0,"El script vigila la continuidad durante el rodaje."],
  ["¿Cuál es la relación entre continuidad y raccord?",["Son exactamente lo mismo","La continuidad es el resultado y el raccord la técnica para lograrlo","El raccord es el resultado y la continuidad la técnica","Solo se aplican en el montaje"],1,"La continuidad es lo que percibe el espectador; el raccord es el ajuste técnico que la consigue."],
  ["¿Qué es el atrezo?",["La ropa de los personajes","Los objetos que se usan o hay en la escena","La iluminación","El sonido ambiente"],1,"El vestuario es la ropa; el atrezo son los objetos de la escena."]
 );

 // ---------- 4) PALABRAS CLAVE y fotograma de Up ----------
 const kw=(s,L)=>{L.forEach(k=>{const i=s.indexOf(k);if(i>=0&&!s.slice(0,i).endsWith("<b>"))s=s.slice(0,i)+"<b>"+k+"</b>"+s.slice(i+k.length)});return s};
 const byH=t=>r.findIndex(b=>b[0]==="h"&&b[1]===t);
 const K=(i,L,f)=>{const b=r[byH(f)+i];return b};
 const doP=(h,k,L)=>{const j=byH(h);if(j<0)return;for(let i=j+1;i<r.length&&r[i][0]!=="h"&&r[i][0]!=="parte";i++){const b=r[i];if(b[0]==="p"&&b[1].includes(k)){b[1]=kw(b[1],L);return}}};
 const doDef=(n,L)=>{r.forEach(b=>{if(b[0]==="def"&&b[1]===n)b[2]=kw(b[2],L)})};
 const doList=(h,first,L)=>{const j=byH(h);if(j<0)return;for(let i=j+1;i<r.length&&r[i][0]!=="h"&&r[i][0]!=="parte";i++){const b=r[i];if((b[0]==="ul"||b[0]==="ol")&&b[1][0].startsWith(first)){b[1]=b[1].map(x=>kw(x,L));return}}};
 doList("Continuidad de acción y de dirección","<b class",["línea imaginaria","mismo semicírculo","salto de eje","al menos 30°","cambiar claramente de escala","diferir claramente","90°","ejes de mirada","alternancia de planos","escorzo","se mantiene","sigue a la derecha","seguir oyéndose","lado opuesto","mismo sentido"]);
 doP("Signos de puntuación: las transiciones","Para separar",["signos de puntuación","elipsis entre escenas"]);
 doList("Signos de puntuación: las transiciones","Corte:",["instantaneidad","fallos de raccord","se mezclan","paso del tiempo","negro","cambios de espacio","tan rápido","invade y empuja","similitud o contraste"]);
 doP("El montaje y sus teorías a lo largo de la historia","El montaje es la etapa",["se construye el sentido","montaje clásico, o invisible","montaje alternativo, o de choque"]);
 doDef("Hermanos Lumière",["primer montaje","montaje sintético"]);
 doDef("Georges Méliès",["sustituir a una persona por otra","frontalidad"]);
 doDef("Escuela de Brighton",["continuidad narrativa","fragmentación"]);
 doDef("Edwin S. Porter",["western","unidad narrativa"]);
 doP("B. Montaje clásico o invisible: Modelo de Representación Institucional (MRI)","Cuenta los hechos",["signo analítico","borrar la huella de enunciación"]);
 doDef("David W. Griffith",["medio expresivo","montaje paralelo","montaje cruzado"]);
 doDef("André Bazin",["montaje prohibido","transparencia","plano secuencia"]);
 doDef("Dziga Vertov",["cine-ojo","montaje integral"]);
 doDef("Lev Kuleshov",["significados distintos"]);
 doDef("Vsévolod Pudovkin",["se construye"]);
 doDef("Serguéi M. Eisenstein",["montaje como choque","montaje de atracciones","montaje intelectual"]);
 doDef("Nouvelle Vague",["espontaneidad","rodaje en exteriores"]);
 doDef("Dogma 95",["voto de castidad","cámara en mano"]);
 doDef("Montaje posmoderno",["mezcla de géneros","intertextualidad","narración fracturada"]);
 doList("Cómo analizar una escena","Mírala",["sin parar","plano a plano","duración media","raccord","su efecto","conclusión"]);
 const A=r.find(b=>b[0]==="act"&&b[1].startsWith("Actividad A2.4"));
 if(A&&A[2].explora&&!A[2].explora.includes("fa24")){
  const fig="<figure class='fa24'><img src='img/up-a24.jpg' alt='Fotograma de la secuencia de Up (Pixar)' loading='lazy' onerror=\"if(!this.dataset.f){this.dataset.f=1;this.src='https://i.ytimg.com/vi/F2bk_9T482g/hqdefault.jpg'}else{this.parentNode.remove()}\"><figcaption>Miniatura de la secuencia de <i>Up</i> (Pixar) que vas a analizar.</figcaption></figure>";
  A[2].explora=A[2].explora.replace("</p>","</p>"+fig);
 }
})();

// ===== Tips y trucos con estilo propio =====
;(function(){
 const M=[
  ["nota","Truco habitual: ","💡","Truco",""],
  ["nota","Para practicar un travelling con pocos medios","💡","Tip",""],
  ["nota","Los errores más frecuentes en un guion de clase","⚠️","Ojo",""],
  ["nota","El mejor foco de que dispones en un rodaje escolar","💡","Tip",""],
  ["p","Recuerda: el sonido <b>diegético</b>","🧠","Recuerda","Recuerda: "],
  ["p","Un truco profesional es no cortar","🎬","Truco profesional","Un truco profesional es "],
  ["nota","Para practicar, abre un simulador de cámara","💡","Tip",""],
  ["nota","Pasa el ratón unos segundos sobre cualquier herramienta","💡","Tip",""]
 ];
 Object.keys(CONTENIDO).forEach(k=>{const r=CONTENIDO[k].rico;if(!r)return;
  r.forEach((b,i)=>{const m=M.find(x=>b[0]===x[0]&&typeof b[1]==="string"&&b[1].startsWith(x[1]));if(!m)return;
   let tx=b[1];if(m[4])tx=tx.slice(m[4].length);else if(m[1].endsWith(": "))tx=tx.slice(m[1].length);
   tx=tx.charAt(0).toUpperCase()+tx.slice(1);
   r[i]=["tip",m[2],m[3],tx]})});
 const A=(CONTENIDO[2].rico||[]).find(b=>b[0]==="act"&&b[1].startsWith("Actividad A2.4"));
 if(A&&A[2].explora)A[2].explora=A[2].explora.replace("sacar a la luz los trucos que usa","sacar a la luz los <b>trucos</b> que usa");
})();

// ===== Unidad 2: vídeos sobre continuidad y raccord =====
;(function(){
 const u=CONTENIDO[2];
 const ap="Continuidad, raccord y script: qué son";
 const nuevos=[["HwBk9_5_FHs","Cine para Dummies: el raccord o la continuidad",ap],["ew5WzvL-fEk","Elementos del cine: continuidad y errores en películas",ap]];
 nuevos.forEach(v=>{if(!u.videos.some(x=>x[0]===v[0]))u.videos.push(v)});
 const b=u.rico.find(x=>x[0]==="vlink"&&x[1].includes("9WabiiR2Kx0"));
 if(!b)throw new Error("vlink raccord");
 nuevos.forEach(v=>{if(!b[1].includes(v[0]))b[1].push(v[0])});
})();


// ===== Unidad 1: estilo didáctico unificado (palabras clave, subapartados numerados, esquemas globales, tips) =====
;(function(){
 const U=CONTENIDO[1],R=U.rico;
 const ixH=t=>R.findIndex(b=>b[0]==="h"&&b[1]===t);
 const need=(i,m)=>{if(i<0)throw new Error("U1 ancla no encontrada: "+m);return i};
 const find=(f,m)=>need(R.findIndex(f),m);
 // negrita en la primera aparición de cada frase (si no hay ya negrita); en listas, solo después de la etiqueta (primer «:»)
 const kw=(s,L,lista)=>{let pre="",x=s;if(lista){const c=s.indexOf(":");if(c>=0&&c<75){pre=s.slice(0,c+1);x=s.slice(c+1)}}
  L.forEach(k=>{const i=x.indexOf(k);if(i<0)return;if(x.slice(0,i).endsWith("<b>")||x.slice(0,i).lastIndexOf("<b>")>x.slice(0,i).lastIndexOf("</b>"))return;x=x.slice(0,i)+"<b>"+k+"</b>"+x.slice(i+k.length)});return pre+x};
 const defKw=(n,L)=>{const i=find(b=>b[0]==="def"&&b[1]===n,"def "+n);R[i][2]=kw(R[i][2],L)};
 const pKw=(start,L)=>{const i=find(b=>b[0]==="p"&&b[1].startsWith(start),"p "+start);R[i][1]=kw(R[i][1],L)};
 const ulKw=(first,L)=>{const i=find(b=>b[0]==="ul"&&typeof b[1][0]==="string"&&b[1][0].startsWith(first),"ul "+first);R[i][1]=R[i][1].map(x=>kw(x,L,true))};
 const tip=(start,icon,label,txt)=>{const i=find(b=>b[0]==="nota"&&b[1].replace(/<[^>]+>/g,"").startsWith(start),"nota "+start);R[i]=["tip",icon,label,txt]};

 // ---------- PARTE 1: la imagen ----------
 {const i=find(b=>b[0]==="p"&&b[1].startsWith("Las imágenes se dividen en dos grandes grupos"),"p imágenes");
  R[i][1]="Las imágenes se dividen en <b>dos grandes grupos</b>: las <b>imágenes en movimiento</b> producen la ilusión de moverse porque están formadas por muchas imágenes organizadas en secuencias, y las <b>imágenes fijas</b> no se mueven."}
 {const h=need(ixH("Para qué se usan las imágenes"),"h usos");
  const a=find(b=>b[0]==="ul"&&typeof b[1][0]==="string"&&b[1][0].startsWith("Promocionar productos"),"ul usos");
  if(!(R[a+1][0]==="p"&&R[a+2][0]==="ul"&&R[a+2][1][0].startsWith("Narrativo")))throw new Error("U1 estructura de propósitos");
  R.splice(a,3,
   ["p","Las imágenes se pueden clasificar de dos maneras: por el <b>uso</b> que les da la sociedad y por el <b>propósito</b> que persiguen."],
   ["jer",[
    ["<b class='t'>Según su uso.</b> Para qué las utilizamos:",[
     "<b class='t'>Promocionar productos:</b> la publicidad las usa para <b>vender</b>.",
     "<b class='t'>Persuadir:</b> el Estado las usa para que la ciudadanía <b>adopte ciertos comportamientos</b>.",
     "<b class='t'>Identificar:</b> por ejemplo, para <b>reconocer</b> a personas buscadas.",
     "<b class='t'>Expresarse y contar historias:</b> es el uso de las artistas y los artistas."]],
    ["<b class='t'>Según su propósito.</b> Qué quieren conseguir con quien las mira:",[
     "<b class='t'>Narrativo:</b> quieren <b>contar una historia</b>.",
     "<b class='t'>Descriptivo:</b> quieren <b>mostrar cosas</b>.",
     "<b class='t'>Expositivo:</b> quieren <b>exponer ideas</b>.",
     "<b class='t'>Argumentativo:</b> quieren presentar argumentos para <b>convencer</b>."]]]]);
  const p2=find(b=>b[0]==="parte"&&b[1].startsWith("2. La composición"),"parte 2");
  R.splice(p2,0,
   ["h","Esquema global: la imagen"],
   ["fl",[["La imagen","Se clasifica de tres formas",[
     ["Tipos","Según se mueva o no",[["Fijas únicas","Fotografía, pintura, dibujo…"],["Fijas múltiples","Cómic, novela gráfica"],["En movimiento","Cine, vídeo, TV, videojuegos"]]],
     ["Usos","Para qué la usa la sociedad",[["Promocionar","Vender"],["Persuadir","Cambiar conductas"],["Identificar","Reconocer"],["Expresarse","Contar historias"]]],
     ["Propósitos","Qué busca comunicar",[["Narrativo","Contar"],["Descriptivo","Mostrar"],["Expositivo","Exponer ideas"],["Argumentativo","Convencer"]]]]]],
    "Esquema global de la imagen: tipos, usos y propósitos."]);}

 // ---------- PARTE 2: la composición ----------
 defKw("Composición",["Organizar","decidir dónde va cada cosa"]);
 tip("Estos tipos describen","⚠️","Ojo","Estos tipos describen <b>hacia dónde apuntan las líneas y los elementos</b> de la imagen. No los confundas con la forma del cuadro (relación de aspecto: 16:9, 9:16, 1:1), que se trata en la unidad de grabación.");
 {const i=find(b=>b[0]==="p"&&b[1].startsWith("Antes de aplicar las reglas"),"p reglas");
  R[i][1]="Antes de aplicar las reglas necesitas tener claros tres conceptos: el <b>encuadre</b>, el <b>motivo</b> y el <b>fondo</b>."}
 defKw("Encuadre (fotográfico)",["fragmento de realidad","qué queda fuera"]);
 defKw("Motivo",["sujeto principal"]);
 defKw("Fondo",["apoya al motivo"]);
 pKw("Encuadrar es decidir",["Encuadrar es decidir"]);
 // reglas: familias, intro y negritas
 {const c=find(b=>b[0]==="clave"&&b[1].startsWith("Estas reglas son una ayuda"),"clave reglas");
  R[c][1]=kw(R[c][1],["no una obligación"]);
  R.splice(c+1,0,["p","Las diez reglas se agrupan en <b>cuatro familias</b>, según lo que consiguen: <b>A</b> colocar el motivo, <b>B</b> guiar la mirada, <b>C</b> dar ritmo y atmósfera y <b>D</b> separar y enmarcar."]);
  [["1. Centro de interés","A","Colocar el motivo"],["5. Líneas","B","Guiar la mirada"],["7. Repetición y grupos de tres","C","Dar ritmo y atmósfera"],["9. Frente y fondo","D","Separar y enmarcar"]].forEach(([d,l,t])=>{
   const i=find(b=>b[0]==="def"&&b[1]===d,"def "+d);R.splice(i,0,["niv",2,l,t])});}
 defKw("1. Centro de interés",["centro de interés","Es la regla más importante"]);
 defKw("2. Regla del horizonte",["dos tercios","línea más o menos horizontal"]);
 defKw("3. Regla de los tercios",["puntos fuertes","alejado del centro"]);
 defKw("4. Regla de la mirada o espacio activo",["espacio libre","no entiende bien la escena"]);
 defKw("5. Líneas",["dirigir la mirada","líneas convergentes"]);
 defKw("6. Flujo, dirección y movimiento",["flujo","diagonales son más dinámicas","más espacio en la dirección del movimiento"]);
 defKw("7. Repetición y grupos de tres",["grupos de tres","soledad"]);
 defKw("8. Color y contraste",["colores cálidos","colores fríos","contraste"]);
 defKw("9. Frente y fondo",["profundidad de campo","demasiados detalles"]);
 defKw("10. Enmarcado",["encierre","dirige la atención"]);
 tip("Línea de horizonte: cómo colocarla","💡","Tip","Coloca la <b>línea de horizonte</b> sobre una de las líneas de tercios, no en el centro sin intención. Evita el horizonte torcido y los elementos que parecen «nacer» de la cabeza de una persona, como un poste detrás.");
 tip("Líneas dominantes","💡","Tip","Las <b>líneas dominantes</b> son las líneas del entorno (caminos, vallas, edificios, sombras) que dirigen el recorrido de la mirada hacia el centro de interés. Fíjate en cuáles dominan la imagen y colócalas para que lleven al motivo.");
 tip("Diagonal natural de lectura","🧠","Recuerda","La <b>diagonal natural de lectura</b> explica por qué funciona el flujo: en nuestra cultura leemos de izquierda a derecha y de arriba abajo, así que la mirada tiende a entrar por la esquina superior izquierda y recorrer la imagen hacia la esquina inferior derecha. Colocar los elementos siguiendo esa diagonal resulta natural. Es una tendencia, no una norma estricta.");
 pKw("En una imagen, cada elemento",["equilibra esos pesos","desequilibra a propósito","más peso visual"]);
 ulKw("Es más grande",["más grande","más lejos del centro","derecha del encuadre o en la parte alta","más oscuro, más cálido o más saturado","forma regular","también pesa"]);
 {const e=find(b=>b[0]==="ej"&&b[1].startsWith("Un personaje pequeño a la izquierda"),"ej equilibrio");
  R.splice(e+1,0,
   ["h","Esquema global de la composición"],
   ["fl",[["Composición","Organizar la imagen para que se entienda",[
     ["Tipos","Hacia dónde apuntan las líneas",[["Horizontal","Calma"],["Vertical","Fuerza"],["Diagonal","Tensión y acción"],["Cíclica","Dinamismo"]]],
     ["Las diez reglas","Cuatro familias",[["A. Colocar el motivo","1 centro de interés · 2 horizonte · 3 tercios · 4 mirada"],["B. Guiar la mirada","5 líneas · 6 flujo"],["C. Dar ritmo y atmósfera","7 repetición · 8 color y contraste"],["D. Separar y enmarcar","9 frente y fondo · 10 enmarcado"]]],
     ["Equilibrio","Peso visual de cada elemento",[["Equilibrado","Calma"],["Desequilibrado","Tensión"]]]]]],
    "Esquema global de la composición: tipos, reglas y equilibrio."]);}

 // ---------- PARTE 3: la retórica ----------
 pKw("Las imágenes, sobre todo en publicidad",["figuras retóricas","llamar la atención"]);
 ulKw("Comparación",["destacar su parecido","sustituye por otro","sin decirlo","una parte representa el todo","se exagera","rasgos humanos","por convención"]);
 tip("Campañas conocidas para analizar en clase","🎬","Para analizar en clase","Campañas conocidas (búscalas por su nombre): <b>«Red Bull te da alas»</b> (hipérbole), los <b>personajes de M&M's</b> (personificación) y el <b>logotipo de Nike</b> (símbolo). Comprueba siempre el anuncio antes de proyectarlo.");

 // ---------- PARTE 4: géneros ----------
 defKw("Género audiovisual",["rasgos comunes","expectativas"]);
 tip("La frontera no siempre es nítida","⚠️","Ojo","La frontera no siempre es nítida. El <b>falso documental</b> (mockumentary) usa la forma del documental para contar una ficción; la <b>docuficción</b> mezcla hechos reales con escenas dramatizadas; y la <b>telerrealidad</b> (reality) parte de personas reales pero con situaciones preparadas.");
 tip("Los botones abren una búsqueda en YouTube","💡","Tip","Los botones abren una <b>búsqueda en YouTube</b>: elige un resultado oficial o un fragmento breve y comprueba que sea adecuado para tu clase.");
 {const v=need(ixH("El videoclip: concepto, historia, códigos y tipos"),"h videoclip");
  R.splice(v,0,
   ["h","Esquema global de los géneros y formatos"],
   ["fl",[["Géneros y formatos","Se agrupan por rasgos comunes",[
     ["Ficción","Historia inventada o inspirada en hechos",[["Géneros de cine","Biopic, histórico, musical, comedia, western, acción, terror, drama…"],["Otros formatos","Spot, mimo ficción, postal audiovisual, foto relato"]]],
     ["No ficción","Hechos y personas reales",[["Cine y televisión","Documental, noticia, reportaje, entrevista, divulgación"],["Música e imagen","Videoclip (tipos A, B y A + B)"]]]]]],
    "Esquema global: ficción y no ficción, con sus géneros y formatos."]);}

 // ---------- videoclip ----------
 defKw("Videoclip",["ritmo y a la duración de un tema musical","No exige una historia cerrada"]);
 {const i=find(b=>b[0]==="ul"&&typeof b[1][0]==="string"&&b[1][0].startsWith("Radicalidad"),"ul videoclip");
  R[i][1]=["<b>Radicalidad</b> y <b>experimentación</b> con los efectos visuales.","<b>Agilidad</b> en los cortes.","Contornos, filtros y texturas que dan <b>identidad propia</b> a cada videoclip."];}
 {const t=find(b=>b[0]==="tabla"&&b[1][0]==="Tipo"&&b[1][1]==="Cómo es","tabla tipos videoclip");
  if(!(R[t+1][0]==="p"&&R[t+1][1].startsWith("En el tipo B")))throw new Error("U1 p tipo B");
  R.splice(t,2,
   ["niv",2,"A","Tipo A: anarrativo o descriptivo"],
   ["p","<b>Sin programa narrativo</b>: hay cierta cronología en la sucesión de imágenes, pero no se cuenta una historia. Se ve al cantante o al grupo en un escenario, un estudio o un concierto, con imágenes asociadas que mantienen la atención. El objetivo es <b>crear una experiencia</b>."],
   ["niv",2,"B","Tipo B: narrativo"],
   ["p","Presenta una <b>secuencia de hechos</b> con la estructura dramática clásica y puede estar protagonizado por el cantante. Funciona como un <b>mini-relato</b>: tiene elipsis, ritmo y fundidos en negro, aunque suele saltarse convenciones que el cine no se atrevería a tocar. La música y la imagen se pueden relacionar de tres maneras:"],
   ["ol",["<b class='t'>Lineal:</b> la imagen <b>repite</b> lo que dice la canción.","<b class='t'>De adaptación:</b> una <b>trama paralela</b> a partir de la canción.","<b class='t'>De superposición:</b> una <b>historia independiente</b> de la letra, pero que funciona con ella."]],
   ["niv",2,"A+B","Tipo A + B: descriptivo-narrativo"],
   ["p","<b>Mezcla</b> de los dos tipos anteriores. Tiene dos niveles: el <b>diegético</b> (la historia) y el <b>de actuación</b> (el cantante o el grupo actuando). Se usa para contar una historia y, además, crear una imagen del artista."]);}
 {const c=find(b=>b[0]==="clave"&&b[1].startsWith("Para analizar un videoclip"),"clave videoclip");
  R[c][1]="Para analizar un videoclip, fíjate en los <b>siete códigos</b> (imagen, espacio, transición, plano, composición, iluminación y efectos), decide si es de <b>tipo A, B o A + B</b>, y di cómo se relacionan la imagen y la música.";
  const e=need(ixH("Clasificación por edades"),"h edades");
  R.splice(e,0,
   ["h","Esquema global del videoclip"],
   ["fl",[["Videoclip","Formato ligado a un tema musical",[
     ["Historia","De la música visual a la MTV",[["1975","«Bohemian Rhapsody»"],["1981","Nace la MTV"],["1983","«Thriller»"]]],
     ["Códigos","Rasgos de su lenguaje",[["Siete códigos","Imagen, espacio, transición, plano, composición, iluminación y efectos"]]],
     ["Imagen y música","Cómo se relacionan",[["Cuatro relaciones","Yuxtaposición, divagación, coincidencia y complementariedad"]]],
     ["Tipos","Según su narración",[["A. Anarrativo","Una experiencia"],["B. Narrativo","Un mini-relato"],["A + B","Dos niveles"]]]]]],
    "Esquema global del videoclip: historia, códigos, relación con la música y tipos."]);}
 pKw("Las obras se clasifican según",["mayores de 7, de 12, de 16 y de 18 años","violencia, el sexo, el lenguaje"]);

 // ---------- PARTE 5: valores y profesión ----------
 pKw("Valorar una imagen no es solo",["valores estéticos","objetivo comunicativo"]);
 ulKw("Quien crea",["respetar la autoría y la intimidad","no manipular una imagen para engañar","sentido crítico","atención, respeto y participación"]);
 pKw("Todo lo que aprendes en esta materia",["profesiones reales"]);

 // ---------- GLOSARIO ----------
 U.glosario.push(["Imagen fija","Imagen que no se mueve: fotografía, pintura, dibujo, cómic…"],["Imagen en movimiento","Serie de imágenes encadenadas que produce ilusión de movimiento: cine, vídeo, televisión y videojuegos."]);
 U.glosario.sort((x,y)=>x[0].localeCompare(y[0],"es"));
})();


// ===== Unidad 2 (b): estilo didáctico en encuadre, escala, angulación, transiciones e historia del montaje =====
;(function(){
 const r=CONTENIDO[2].rico;
 const E=m=>{throw new Error("u2b: falta ancla: "+m)};
 const hi=t=>{const i=r.findIndex(b=>b[0]==="h"&&b[1]===t);if(i<0)E("h «"+t+"»");return i};
 const after=(i,pred,lim)=>{for(let k=i+1;k<r.length&&r[k][0]!=="h"&&r[k][0]!=="parte";k++)if(pred(r[k]))return k;return -1};
 const need=(k,m)=>{if(k<0)E(m);return k};
 const kw=(s,L)=>{L.forEach(k=>{const i=s.indexOf(k);if(i>=0&&!s.slice(0,i).endsWith("<b>"))s=s.slice(0,i)+"<b>"+k+"</b>"+s.slice(i+k.length)});return s};
 const lab=s=>{const i=s.indexOf(": ");return i<0?s:`<b class="t">${s.slice(0,i+1)}</b>`+s.slice(i+1)};
 const defKw=(n,L)=>{r.forEach(b=>{if(b[0]==="def"&&b[1]===n&&!/<b>/.test(b[2]))b[2]=kw(b[2],L)})};
 const pKw=(h,pre,L)=>{const j=need(after(hi(h),b=>b[0]==="p"&&b[1].startsWith(pre)),"p «"+pre+"»");r[j][1]=kw(r[j][1],L)};
 const ulKw=(h,pre,L)=>{const j=need(after(hi(h),b=>b[0]==="ul"&&b[1][0].startsWith(pre)),"ul «"+pre+"»");r[j][1]=r[j][1].map(x=>kw(x,L))};

 // ---------- PARTE 1 ----------
 // 1) Secuencia, escena, plano y toma: lista numerada de mayor a menor
 {
  const h=hi("El lenguaje audiovisual: secuencia, escena, toma y plano");
  const dS=need(after(h,b=>b[0]==="def"&&b[1]==="Secuencia"),"def Secuencia");
  const n=r.slice(dS,dS+4).map(b=>b[1]);
  if(n.join("|")!=="Secuencia|Escena|Toma|Plano (de edición)")E("orden de defs secuencia/escena/toma/plano: "+n);
  r.splice(dS,4,
   ["p","Una obra audiovisual se divide en unidades cada vez más pequeñas. De mayor a menor:"],
   ["jer",[
    [`<b class="t">Secuencia:</b> unidad del relato en la que se <b>plantea, se desarrolla y se concluye</b> una situación dramática. Puede ocurrir en uno o varios escenarios, sin interrupción, o fragmentarse y mezclarse con otras secuencias intercaladas.`],
    [`<b class="t">Escena:</b> parte del discurso visual que se desarrolla en <b>un solo escenario</b> y que por sí misma no tiene un sentido dramático completo.`],
    [`<b class="t">Plano (de edición):</b> la parte de la toma que se utiliza en el montaje. Es lo que el espectador ve <b>entre dos cortes</b>.`],
    [`<b class="t">Toma:</b> captación de imágenes <b>desde que el operador aprieta el REC hasta que lo para</b>. Cada grabación repetida del mismo plano se llama toma 1, toma 2, toma 3…`]]]);
  const c=need(after(h,b=>b[0]==="clave"&&b[1].startsWith("Plano de edición ≠ plano de encuadre")),"clave plano de edición ≠ encuadre");
  r[c]=["tip","🧠","Recuerda","El <b>plano de edición</b> (el fragmento entre dos cortes) no es lo mismo que el <b>plano de encuadre</b> (la escala). Lo verás con calma en «Cuatro cosas distintas que llamamos «plano»»."];
 }
 // 2) Motivo, fondo y encuadre
 defKw("Motivo",["la persona, el objeto o la acción","atención del espectador"]);
 defKw("Fondo",["detrás del motivo","destacarlo"]);
 {const h=hi("Motivo, fondo y encuadre: los elementos de la imagen");const j=need(after(h,b=>b[0]==="def"&&b[1]==="Encuadre"),"def Encuadre (1)");if(!/<b>/.test(r[j][2]))r[j][2]=kw(r[j][2],["lo que entra en el cuadro","lo que queda fuera"])}
 // 3) Cuatro cosas distintas que llamamos «plano»: ejemplo real (antes en el cuadro «Recuerda»)
 {
  const h=hi("Cuatro cosas distintas que llamamos «plano»");
  const t=need(after(h,b=>b[0]==="tabla"),"tabla de los cuatro significados de plano");
  r.splice(t+1,0,["ej","Grabas a una amiga que camina hacia ti durante diez segundos, sin cortar. La imagen empieza en plano general y acaba en primer plano. Para el montaje es <b>un solo plano de edición</b>, pero ha pasado por varios planos de encuadre. Si al montar cortas en el segundo cinco, tendrás <b>dos planos de edición</b> aunque la cámara no haya cambiado de encuadre."]);
 }
 // 4) El encuadre: una sola definición, tres decisiones numeradas
 {
  const h=hi("El encuadre");
  const d=need(after(h,b=>b[0]==="def"&&b[1]==="Encuadre"),"def Encuadre (2)");
  r.splice(d,1,
   ["p","El encuadre es la <b>selección de la realidad</b>: el límite físico de la imagen, lo que se ve en pantalla. Reúne <b>tres decisiones</b>:"],
   ["jer",[
    [`<b class="t">Plano de encuadre:</b> el cuadro o <i>frame</i>; cuánto se muestra (escala de plano).`],
    [`<b class="t">Posición de la cámara:</b> la angulación.`],
    [`<b class="t">Movimiento:</b> lo que se mueve en el plano y cómo lo sigue la cámara.`]]],
   ["p","Además, al encuadrar se controla:"]);
 }
 // 5) Tipos de plano: escala, con tres grupos numerados y esquema global
 {
  pKw("Tipos de plano: la escala","Los planos se agrupan",["descriptivos o largos","narrativos o medios","expresivos o cercanos"]);
  const h=hi("Tipos de plano: la escala");
  const G=[["Planos descriptivos o largos","1"],["Planos narrativos o medios","2"],["Planos expresivos o cercanos","3"]];
  G.forEach(([nom,num])=>{
   const t=need(after(h,b=>b[0]==="tabla"&&b[1][0]===nom),"tabla «"+nom+"»");
   r[t][1][0]="Plano";
  });
  // índices a partir de los datos de cada tabla
  const firstCells=[["Gran plano general"],["Plano americano"],["Primer plano"]];
  [2,1,0].forEach(g=>{
   const t=need(after(h,b=>b[0]==="tabla"&&b[1][0]==="Plano"&&b[2][0][0]===firstCells[g][0]),"tabla de "+firstCells[g][0]);
   r.splice(t,0,["niv",2,G[g][1],G[g][0]]);
  });
  const t3=need(after(h,b=>b[0]==="tabla"&&b[2][0][0]==="Primer plano"),"tabla expresivos");
  r.splice(t3+1,0,["fl",[["Escala de plano","Cuánto se ve del sujeto y del espacio",[
    ["1. Descriptivos o largos","Muestran el espacio",[["Gran plano general",""],["Plano general",""],["Plano de conjunto",""],["Plano entero",""]]],
    ["2. Narrativos o medios","Cuentan la acción",[["Plano americano",""],["Plano medio",""]]],
    ["3. Expresivos o cercanos","Transmiten emociones",[["Primer plano",""],["Gran primer plano",""],["Primerísimo primer plano",""],["Plano detalle",""]]]]]],"Esquema global de la escala de plano: de los planos más lejanos a los más cercanos."]);
 }
 // 6) La angulación
 {
  pKw("La angulación","La angulación es la posición",["posición de la cámara respecto al sujeto","el vertical","el horizontal"]);
  ulKw("Angulación del eje vertical: la altura de la cámara","Normal:",["a la altura del referente","por encima del referente","por debajo del referente","justo encima","justo debajo","inclinado"]);
  ulKw("Angulación del eje horizontal: respecto al sujeto","Frontal:",["delante del sujeto","unos 45 grados","de perfil","detrás","justo detrás"]);
  const c=hi("El cono de visión: cuánto cabe en el encuadre");
  r.splice(c,0,["fl",[["La angulación","Posición de la cámara respecto al sujeto",[
    ["Eje vertical","Altura de la cámara",[["Normal","A la altura del referente"],["Picado","Por encima"],["Contrapicado","Por debajo"],["Cenital","Justo encima"],["Nadir","Justo debajo"],["Aberrante","Encuadre inclinado"]]],
    ["Eje horizontal","Lado desde el que se mira",[["Frontal",""],["Frontal a 45°",""],["Lateral a 90°","De perfil"],["Lateral trasero a 45°","Escorzo"],["Trasero a 180°","Justo detrás"]]]]]],"Esquema global de la angulación."]);
 }
 // 7) Cono de visión
 {
  pKw("El cono de visión: cuánto cabe en el encuadre","El objetivo determina",["gran angular","teleobjetivo","objetivo normal"]);
  const h=hi("El cono de visión: cuánto cabe en el encuadre");
  const k=need(after(h,b=>b[0]==="cono"),"bloque cono");
  r.splice(k+1,0,["fl",[["Objetivo","Determina el ángulo de visión",[["Gran angular","Abre el cono: mucho espacio"],["Normal","Se parece a lo que abarca nuestra mirada atenta"],["Teleobjetivo","Cierra el cono y aísla al sujeto"]]]],"Esquema global del cono de visión."]);
 }
 // 8) Campo y fuera de campo
 defKw("Campo",["dentro de los bordes de la imagen"]);
 defKw("Fuera de campo",["espaciales y sonoros","sugerir sin mostrar","economía de medios"]);

 // ---------- PARTE 3: transiciones ----------
 {
  const h=hi("Signos de puntuación: las transiciones");
  const u=need(after(h,b=>b[0]==="ul"&&b[1][0].startsWith("Corte:")),"ul de transiciones");
  const it=r[u][1];if(it.length!==8)E("la lista de transiciones ya no tiene 8 elementos ("+it.length+")");
  const P=i=>[lab(it[i])];
  r[u]=["jer",[
   [`<b class="t">Corte, encadenado y fundido.</b> Las transiciones básicas.`,[P(0),P(1),P(2)]],
   [`<b class="t">Desenfoque, barrido y cortinillas.</b> Transiciones con efecto.`,[P(3),P(4),P(5)]],
   [`<b class="t">Match-cut.</b> Unen dos escenas por similitud o contraste.`,[P(6),P(7)]]]];
  const p4=need(r.findIndex(b=>b[0]==="parte"&&b[1].startsWith("4. Teoría e historia del montaje"))+1,"parte 4");
  r.splice(p4-1,0,["fl",[["Transiciones","Signos de puntuación del cine",[
   ["Corte, encadenado y fundido","Las transiciones básicas",[["Corte","Unión directa"],["Encadenado","Mezcla de dos planos"],["Fundido","Pasa por el negro"]]],
   ["Desenfoque, barrido y cortinillas","Transiciones con efecto",[["Desenfoque","Cambios de espacio"],["Barrido","Cámara muy rápida"],["Cortinilla","Un plano empuja al anterior"]]],
   ["Match-cut","Similitud o contraste",[["Visual","Forma, color o movimiento"],["Sonoro y de idea","Un sonido o una idea"]]]]]],"Esquema global de las transiciones."]);
 }

 // ---------- PARTE 4: historia del montaje ----------
 {
  const h=hi("El montaje y sus teorías a lo largo de la historia");
  const p=need(after(h,b=>b[0]==="p"&&b[1].startsWith("El montaje es la etapa")),"p introducción del montaje");
  r.splice(p+1,0,["tip","🧠","Recuerda","Hay dos modelos opuestos. El <b>montaje clásico</b> busca la transparencia: que el corte pase inadvertido. El <b>montaje de choque</b> (Eisenstein) quiere que el montaje se note y genere ideas."]);
  const fl=["fl",[["Teorías del montaje","De los orígenes al siglo XX",[
   ["A. Antecedentes (MRP)","Modelo primitivo",[["Hermanos Lumière","Montaje sintético"],["Georges Méliès","Trucos y sustituciones"],["Escuela de Brighton","Continuidad narrativa"],["Edwin S. Porter","Unidad narrativa y western"]]],
   ["B. Clásico o invisible (MRI)","Modelo institucional",[["David W. Griffith","Montaje paralelo"],["André Bazin","Realismo y transparencia"]]],
   ["C. Alternativo o de choque","Primeras vanguardias",[["Los «ismos» y el cine puro",""],["Dziga Vertov","Cine-ojo"],["Lev Kuleshov","Efecto Kuleshov"],["Vsévolod Pudovkin","El filme se construye"],["Serguéi M. Eisenstein","Montaje como choque"]]],
   ["D. Segunda mitad del siglo XX","Renovación del lenguaje",[["Nouvelle Vague","Espontaneidad"],["Dogma 95","Voto de castidad"],["Montaje posmoderno","Mezcla y parodia"]]]]]],"Esquema global de las teorías del montaje."];
  const e=r.findIndex(b=>b[0]==="enlace"&&String(b[1]).includes("iysahc2bach"));
  const p5=need(r.findIndex(b=>b[0]==="parte"&&b[1].startsWith("5. Cómo analizar una escena")),"parte 5");
  r.splice(e>=0?e:p5,0,fl);
 }

 // ---------- PARTE 5: cómo analizar una escena ----------
 {
  const h=hi("Cómo analizar una escena");
  const o=need(after(h,b=>b[0]==="ol"&&b[1][0].startsWith("Mírala")),"ol de pasos de análisis");
  r.splice(o+1,0,["fl",[["Analizar una escena","Seis pasos",[
   ["1. Mirar","Una vez, sin parar, como espectador"],["2. Anotar","Tamaño, ángulo y movimiento de cada plano"],["3. Contar","Número de planos y duración media"],["4. Revisar cortes","Raccord, eje de acción y elipsis"],["5. Relacionar","Cada decisión con su efecto"],["6. Concluir","Qué quiere conseguir la escena y cómo"]]]],"Esquema global del análisis de una escena."]);
 }
})();


// ===== Unidad 5: estilo didáctico (palabras clave, subapartados, esquemas globales y tips) =====
;(function(){
 const u=CONTENIDO[5],r=u.rico,O=r.slice();
 const used=new Set();
 const get=(pred,desc)=>{const b=O.find(pred);if(!b)throw new Error("U5: no encuentro "+desc);used.add(b);return b};
 const ty=(t,k)=>b=>b[0]===t&&(k===undefined||(typeof b[1]==="string"&&b[1].startsWith(k)));
 const df=k=>get(b=>b[0]==="def"&&b[1]===k,"def "+k);
 const H=t=>get(b=>b[0]==="h"&&b[1]===t,"h "+t);
 const P=t=>get(b=>b[0]==="parte"&&b[1]===t,"parte "+t);
 const tb=k=>get(b=>b[0]==="tabla"&&b[1][0]===k[0]&&b[1][1]===k[1],"tabla "+k);
 const one=(t,dsc)=>get(b=>b[0]===t,dsc||t);

 const pixel=one("pixel"),color=one("color"),ajuste=one("ajuste"),vlink=one("vlink"),act=one("act"),tip0=one("tip");
 const tabRaster=tb(["","Mapa de bits (ráster)"]),tabTam=tb(["Tamaño","Qué indica"]),tabAsp=tb(["Formato","Relación"]),tabFmt=tb(["Formato","Compresión"]),tabProg=tb(["Programa","Para qué sirve"]);
 const ejAsp=get(ty("ej","En 16:9"),"ej 16:9"),claveJpeg=get(ty("clave","Cada vez que guardas un JPEG"),"clave JPEG");
 const claveND=get(ty("clave","El trabajo"),"clave no destructivo"),ejFoto=get(ty("ej","Para integrar a una persona"),"ej fotomontaje"),claveEt=get(ty("clave","Antes de usar una imagen"),"clave ética");
 const pPix=get(ty("p","Mueve el control"),"p píxel"),pRGB=get(ty("p","Prueba el mezclador RGB"),"p RGB");
 const rgb=df("Modo de color RGB"),cmyk=df("Modo de color CMYK");

 const t="<b class='t'>",e="</b>";
 const NEW=[
  // ---------- PARTE 1 ----------
  P("1. La imagen digital"),
  ["h","Imagen digital: mapa de bits y vectorial"],
  ["def","Imagen digital","Imagen codificada como <b>números</b> para que un ordenador pueda almacenarla, mostrarla y modificarla. Hay dos grandes familias: las imágenes de <b>mapa de bits</b> y las <b>vectoriales</b>."],
  tabRaster,
  ["h","El píxel"],
  ["def","Píxel","Cada uno de los cuadraditos que forman una imagen de mapa de bits. Tiene un <b>único color</b>. La palabra viene del inglés <i>picture element</i>."],
  pPix,pixel,

  ["h","Resolución y tamaño"],
  ["ul",["Resolución de pantalla: número de <b>píxeles</b> de ancho por alto (por ejemplo, 1920×1080).","Resolución de impresión: se mide en <b>puntos por pulgada</b> (ppp o dpi). Para imprimir bien se suelen necesitar unos <b>300 ppp</b>.","Para la web y las pantallas importa el <b>número de píxeles</b>, no los ppp: una imagen de 1920×1080 se ve igual con 72 ppp que con 300."]],
  ["tip","⚠️","Ojo","Ampliar una imagen pequeña <b>no añade detalle real</b>: el programa solo inventa píxeles a partir de los vecinos."],

  ["h","Los tres tamaños de una imagen"],
  ["jer",[
   [t+"Tamaño en píxeles."+e+" Cuántas <b>filas y columnas</b> tiene la imagen, o cuántos píxeles en total. <i>Ejemplo: 1600 × 1200 = 1 920 000 píxeles, casi 2 megapíxeles.</i>"],
   [t+"Tamaño superficial (de impresión)."+e+" El tamaño que ocupará <b>impresa</b>. Lo decides tú al elegir la resolución, en píxeles por pulgada (ppp). <i>La misma foto impresa más pequeña tiene más ppp y más nitidez.</i>"],
   [t+"Tamaño informático."+e+" Lo que <b>pesa el archivo</b> (bytes, KB, MB). Depende del número de píxeles y de la profundidad de bits. <i>A más píxeles y más colores, más peso.</i>"]]],

  ["h","Relación de aspecto"],
  ["p","La <b>relación de aspecto</b> es la proporción entre el <b>ancho y el alto</b> de la imagen, y se escribe «X:Y». Cuanto más distintos son los números, más alargada es la imagen."],
  tabAsp,
  ejAsp,

  ["h","Profundidad de color y formatos"],
  ["p","La <b>profundidad de color</b> es el número de <b>bits</b> que se usan para guardar el color de cada píxel. Con 8 bits por canal (24 bits en total en RGB) se pueden representar más de <b>16 millones de colores</b>."],
  tabFmt,
  claveJpeg,

  ["h","La imagen digital de un vistazo"],
  ["fl",[["Imagen digital","Imagen hecha de números",[
    ["Mapa de bits (ráster)","Cuadrícula de píxeles",[["Resolución","Píxeles y ppp"],["Tamaños","Píxeles, superficial e informático"],["Relación de aspecto","Ancho:alto"],["Profundidad de color","Bits por píxel"],["Formatos","JPEG, PNG, GIF, WebP, TIFF, RAW"]]],
    ["Vectorial","Formas matemáticas",[["Formatos","SVG, PDF vectorial, AI"],["Programa libre","Inkscape"]]]]]],"Esquema global: de la familia de imagen a sus características."],

  // ---------- PARTE 2 ----------
  P("2. El color digital"),
  ["h","Modos de color: RGB y CMYK"],
  ["p","Según se mezcle <b>luz</b> o <b>tinta</b>, hay dos modos de color principales:"],
  ["def","Modo de color RGB","Sistema de <b>síntesis aditiva</b> de las pantallas: los colores se forman sumando luz roja (R), verde (G) y azul (B). Los tres al máximo dan <b>blanco</b> y los tres a cero dan <b>negro</b>."],
  ["def","Modo de color CMYK","Sistema de <b>síntesis sustractiva</b> de la impresión: las tintas cian (C), magenta (M), amarillo (Y) y negro (K) <b>absorben luz</b>. Se usa para <b>imprimir</b>."],
  pRGB,color,

  ["h","Tono, saturación y luminosidad"],
  ["ul",["Tono: el <b>color puro</b> (rojo, verde, azul…). Se mide en <b>grados</b> en el círculo cromático.","Saturación: la <b>pureza o intensidad</b> del color. Sin saturación, la imagen es gris.","Luminosidad o brillo: lo <b>claro u oscuro</b> que es el color."]],

  ["h","Brillo, contraste y temperatura"],
  ["p","Además de la saturación (apartado anterior), tres ajustes cambian el aspecto de una imagen:"],
  ["ul",["Brillo: <b>aclara u oscurece</b> toda la imagen.","Contraste: diferencia entre las zonas más claras y las más oscuras. Mucho contraste es una <b>imagen dura</b>; poco, una <b>imagen apagada</b>.","Temperatura y tinte: desplazan la imagen hacia tonos <b>cálidos</b> (naranjas) o <b>fríos</b> (azules), y corrigen el <b>balance de blancos</b>."]],
  ajuste,

  ["h","El histograma: leer la luz de la imagen"],
  ["def","Histograma","Gráfico que muestra <b>cuántos píxeles hay en cada nivel de luminosidad</b>, de las sombras (izquierda) a las luces (derecha). Si el gráfico se amontona a la izquierda, la imagen está <b>oscura</b>; si se amontona a la derecha, está <b>muy clara</b>. Si toca los extremos, hay zonas <b>sin detalle</b>."],

  ["h","El color digital de un vistazo"],
  ["fl",[["Color digital","Cómo se forma y se ajusta",[
    ["Modos de color","Cómo se mezcla",[["RGB","Luz: síntesis aditiva (pantallas)"],["CMYK","Tinta: síntesis sustractiva (impresión)"]]],
    ["Propiedades","Del color",[["Tono","Color puro"],["Saturación","Intensidad"],["Luminosidad","Claro u oscuro"]]],
    ["Ajustes","De la imagen",[["Brillo y contraste",""],["Temperatura y tinte","Balance de blancos"],["Histograma","Reparto de luces y sombras"]]]]]],"Esquema global del color digital."],

  // ---------- PARTE 3 ----------
  P("3. Herramientas de edición y software libre"),
  vlink,
  ["h","Software libre para tratar imágenes"],
  ["p","No hace falta pagar para editar bien. Estos programas son <b>software libre</b>: puedes <b>usarlos, estudiarlos, copiarlos y mejorarlos</b>."],
  tabProg,

  ["h","Conocer la pantalla de GIMP"],
  ["p","<b>GIMP</b> es un programa libre y gratuito de edición de imágenes de <b>mapa de bits</b>. Su pantalla tiene tres zonas:"],
  ["jer",[
   [t+"Caja de herramientas."+e+" A un lado de la pantalla:",["Arriba, las <b>herramientas</b>.","En medio, los colores de <b>primer plano y fondo</b>.","Abajo, las <b>opciones</b> de la herramienta elegida, que cambian al cambiar de herramienta."]],
   [t+"Imagen."+e+" La zona de trabajo, con la barra de menús, las <b>reglas</b> (en píxeles, con el punto 0,0 arriba a la izquierda), el <b>zoom</b> y el modo de color (RGB) en la barra de estado."],
   [t+"Paneles."+e+" De <b>capas, canales, rutas y deshacer</b>, y de pinceles, patrones y degradados."]]],
  ["p","Las herramientas se agrupan en <b>cinco familias</b>:"],
  ["ul",["Selección: elegir una <b>zona</b> de la imagen.","Pintura: retocar con <b>pincel, goma o clonar</b>.","Transformación: <b>mover, rotar y escalar</b>.","Color y otras: ajustes de color y el resto de herramientas."]],
  ["tip","⚠️","Ojo","En versiones recientes las ventanas pueden estar unidas en una sola; los nombres son los mismos."],
  tip0,

  ["h","Las herramientas básicas"],
  ["ul",["Recorte: cambia el <b>encuadre</b> y la proporción. Aplica las reglas de composición de la unidad 1.","Selección (rectángulo, elipse, lazo, varita mágica): marca la <b>zona</b> sobre la que vas a trabajar.","Capas: «hojas de acetato» apiladas que permiten <b>editar sin tocar el original</b>. Cada elemento va en su capa.","Máscara de capa: <b>oculta o muestra</b> partes de una capa sin borrar nada. Lo <b>blanco se ve</b> y lo <b>negro se oculta</b>.","Clonar y curación: <b>copian una zona</b> sobre otra para eliminar imperfecciones.","Pincel, degradado y texto: para pintar, rellenar y rotular.","Filtros: desenfoque, nitidez, ruido, efectos artísticos."]],
  claveND,

  ["h","Un flujo de trabajo ordenado"],
  ["ol",["Haz una <b>copia del original</b> y trabaja siempre sobre la copia.","<b>Recorta y endereza</b> la imagen.","Corrige la <b>exposición, el contraste y el color</b> general.","Retoca zonas concretas con <b>selecciones y máscaras</b>.","Aplica un <b>enfoque final</b> suave.","<b>Guarda el proyecto</b> y exporta el formato y el tamaño adecuados al destino (web, redes o impresión)."]],

  ["h","Fotomontaje y composición"],
  ["p","Un <b>fotomontaje</b> combina partes de varias imágenes en una sola. Para que sea creíble hay que <b>igualar</b> la luz (dirección y dureza), la perspectiva, la escala, el color y el grano de todas las piezas. Un <b>recorte con bordes duros</b> o una sombra que no coincide delata el montaje."],
  ejFoto,

  ["h","Herramientas y flujo de trabajo de un vistazo"],
  ["fl",[["Tratamiento con GIMP","Software libre",[
    ["Pantalla","Tres zonas",[["Caja de herramientas",""],["Imagen",""],["Paneles",""]]],
    ["Herramientas","Edición no destructiva",[["Capas y máscaras","Sin tocar el original"],["Selección y clonado","Zonas concretas"],["Recorte, pincel y filtros",""]]],
    ["Flujo de trabajo","Seis pasos",[["Copia y recorte",""],["Exposición y color",""],["Retoque y enfoque",""],["Guardar y exportar","Proyecto y formato final"]]]]]],"Esquema global: de la pantalla de GIMP al flujo de trabajo."],

  // ---------- PARTE 4 ----------
  P("4. Imágenes generadas y ética del retoque"),
  ["h","Imágenes generadas y ética del retoque"],
  ["p","Hoy se pueden crear imágenes por ordenador: dibujo digital, modelos 3D e <b>inteligencia artificial generativa</b>, que produce imágenes a partir de una <b>descripción escrita</b>. Estas herramientas son potentes, pero obligan a pensar con criterio."],
  ["ul",["Retocar para mejorar: es una práctica <b>normal</b> (recortar, corregir luz, quitar una mancha).","Manipular para engañar: <b>no es ético</b> y puede ser delito (inventar un hecho, cambiar el sentido de una noticia, suplantar a una persona).","Deepfakes: vídeos o imágenes <b>falsos que parecen reales</b>. Se usan para humor, pero también para desinformar y acosar.","Imagen generada o muy modificada: hay que <b>indicarlo</b>."]],
  claveEt,

  ["h","Derechos de autor y licencias"],
  ["p","Casi todas las imágenes tienen un <b>autor</b> y unos <b>derechos</b>. Las licencias <b>Creative Commons</b> permiten reutilizar una obra bajo ciertas condiciones. Las más habituales son:"],
  ["ul",["Reconocimiento: hay que <b>citar al autor</b>.","No comercial: la obra <b>no puede usarse con fines comerciales</b>.","Compartir igual: las obras derivadas deben publicarse con la <b>misma licencia</b>."]],
  ["p","Los bancos de imágenes libres y las obras de dominio público indican cómo pueden usarse."],
  ["tip","💡","Tip","<b>Cita siempre la fuente y la licencia</b> de cada imagen que uses."],
  act
 ];
 // comprobación: no se pierde ningún bloque original
 const falta=O.filter(b=>!used.has(b)&&!NEW.includes(b));
 const perdidos=O.filter(b=>!NEW.includes(b));
 const toler=new Set(["def","ul","p","ol","clave","ej","h","parte","tabla","tip"]);
 const graves=perdidos.filter(b=>!toler.has(b[0]));
 if(graves.length)throw new Error("U5: bloques multimedia perdidos: "+graves.map(b=>b[0]).join(","));
 r.splice(0,r.length,...NEW);
})();


// ===== Unidad 6 (Kdenlive): estilo didáctico unificado (palabras clave, esquemas, tips) =====
;(function(){
 const u=CONTENIDO[6],r=u.rico;
 const kw=(s,L)=>{L.forEach(k=>{const i=s.indexOf(k);if(i>=0&&!s.slice(Math.max(0,i-3),i).endsWith("<b>"))s=s.slice(0,i)+"<b>"+k+"</b>"+s.slice(i+k.length)});return s};
 const find=(t,k)=>{const i=r.findIndex(b=>b[0]===t&&typeof b[1]==="string"&&b[1].startsWith(k));if(i<0)throw new Error("u6: no encuentro "+t+" «"+k+"»");return i};
 const findL=(t,k)=>{const i=r.findIndex(b=>b[0]===t&&Array.isArray(b[1])&&typeof b[1][0]==="string"&&b[1][0].startsWith(k));if(i<0)throw new Error("u6: no encuentro lista "+t+" «"+k+"»");return i};
 const P=(t,k,L)=>{const i=find(t,k);r[i][1]=kw(r[i][1],L)};
 const D=(n,L)=>{const i=r.findIndex(b=>b[0]==="def"&&b[1]===n);if(i<0)throw new Error("u6: def "+n);r[i][2]=kw(r[i][2],L)};
 const LST=(t,k,L)=>{const i=findL(t,k);r[i][1]=r[i][1].map(x=>kw(x,L))};
 const parte=k=>{const i=r.findIndex(b=>b[0]==="parte"&&b[1].startsWith(k));if(i<0)throw new Error("u6: parte "+k);return i};

 // ---- Parte 1 ----
 D("Edición o montaje",["seleccionar, ordenar, cortar y unir","pieza audiovisual final"]);
 P("p","Kdenlive (de",["no lineal"]);

 // ---- Parte 2 ----
 P("p","En la línea de tiempo hay",["se ve por encima"]);
 LST("ul","Selección:",["mueve y selecciona","divide un clip en dos","acorta o alarga","todo lo que hay a la derecha","puntos importantes"]);
 {const i=find("nota","Los atajos de teclado");r[i]=["tip","⚠️","Ojo","Los <b>atajos de teclado</b> y algunos nombres de los menús cambian entre versiones de Kdenlive. Mantén abierta la ayuda de tu versión y personaliza los atajos en la configuración."]}

 // ---- Parte 3 ----
 LST("ol","Abre Kdenlive",["misma resolución","carpeta propia","nombres comprensibles","carpetas por escena"]);
 P("p","Los vídeos pesados",["copias ligeras"]);

 // ---- Parte 4 ----
 LST("ul","Corta en la acción",["mitad de un movimiento","pase desapercibido","ya ha entendido","el eje y los raccords","al ritmo de la música"]);
 {const i=findL("ul","Planos cortos y muchos cortes");
  r.splice(i,1,
   ["jer",[
    ["<b class=\"t\">Ritmo rápido:</b> planos cortos y muchos cortes. Expresa <b>tensión, acción y energía</b>."],
    ["<b class=\"t\">Ritmo pausado:</b> planos largos y pocos cortes. Expresa <b>contemplación, calma</b> o incomodidad."]]],
   ["p","La <b>duración media de plano</b> (ASL) se calcula dividiendo la duración total entre el número de planos. Varía mucho entre épocas y géneros."]);}
 P("p","Ya conoces los signos de puntuación",["transiciones o composiciones"]);
 P("clave","Una transición vistosa",["corte directo bien elegido"]);
 {const i=parte("5. Imagen, sonido y texto");
  r.splice(i,0,
   ["h","Esquema global: montar"],
   ["fl",[["Montar la pieza","De las tomas al corte final",[
     ["1. Del plano al montaje","Entrada, salida, línea de tiempo y corte"],
     ["2. Dónde cortar","En la acción, al entenderse, con continuidad y al ritmo"],
     ["3. Ritmo","Rápido: tensión. Pausado: calma"],
     ["4. Imagen y sonido","Cortes en L y en J"],
     ["5. Transiciones","Cambio entre dos clips",[
       ["Corte","Cambio inmediato"],
       ["Fundido a negro","Final de escena o capítulo"],
       ["Fundido encadenado","Paso del tiempo o de lugar"],
       ["Cortinilla","Recurso de estilo"]]]]]],"Esquema global del montaje: de izquierda a derecha, de lo general a lo concreto."]);}

 // ---- Parte 5 ----
 LST("ul","Coloca los diálogos",["pistas de audio","ajustar cada nivel por separado","fundidos de entrada y de salida","Baja la música cuando hable alguien","saltos de volumen"]);
 P("p","Los planos de una misma escena",["mismo momento","balance de blancos, el brillo y el contraste","«look»"]);
 LST("ul","Usa letras grandes",["buen contraste","dos veces","márgenes de seguridad","todas las personas que han participado"]);
 LST("ul","Cambio de velocidad:",["cámara lenta o rápida","reduce los temblores","a costa de resolución","sustituye un color por otra imagen","luz uniforme"]);
 {const i=parte("6. Exportar y presentar");
  r.splice(i,0,
   ["h","Esquema global: imagen, sonido y texto"],
   ["fl",[["Acabado del montaje","Imagen, sonido y texto",[
     ["Audio","Pistas separadas",[["Diálogos, música y efectos",""],["Fundidos y ducking",""],["Volumen uniforme",""]]],
     ["Corrección de color","Mismo momento",[["Balance de blancos, brillo y contraste",""],["Look de toda la pieza",""]]],
     ["Títulos y créditos","Legibles",[["Contraste y margen de seguridad",""],["Tiempo para leer",""],["Créditos y licencias",""]]],
     ["Efectos y velocidad","Con moderación",[["Velocidad",""],["Estabilización",""],["Recorte y reencuadre",""],["Chroma",""]]]]]],"Esquema global: cada decisión cuida la imagen, el sonido o el texto."]);}

 // ---- Parte 6 ----
 D("Renderizar (exportar)",["calcula todos los cambios","archivo de vídeo final"]);
 LST("ul","Internet y plataformas",["enlace o incrustado","memoria USB o disco","Proyección en sala"]);
 LST("ul","Subtítulos para personas sordas",["Subtítulos","audiodescripción","contraste suficiente"]);
 {const i=parte("7. Analizar una pieza");
  r.splice(i,0,
   ["h","Esquema global: exportar"],
   ["fl",[["Exportar la pieza","Del proyecto al archivo final",[
     ["Renderizar","Genera el archivo; el proyecto se guarda aparte"],
     ["Destino y formato","Según dónde se verá",[["Web y redes",""],["Proyección en el aula",""],["Archivo de calidad (máster)",""],["Pantalla vertical",""]]],
     ["Soportes","Dónde se presenta",[["Internet",""],["USB o disco",""],["Sala o aula",""],["Exposición o evento",""]]],
     ["Accesibilidad","Para todo el público",[["Subtítulos",""],["Audiodescripción",""],["Texto legible",""]]]]]],"Esquema global: antes de entregar, comprueba la pieza completa."]);}

 // ---- Parte 7: sin repetir la tabla en el párrafo ----
 {const i=find("p","Una pieza audiovisual puede analizarse");
  r[i][1]="Una pieza audiovisual puede analizarse en <b>tres niveles</b>, que se resumen en la tabla. Hacerlo con una mirada <b>multicultural y de género</b> ayuda a ver qué representaciones se repiten y cuáles faltan.";
  const j=r.findIndex((b,k)=>k>i&&b[0]==="tabla"&&b[1][0]==="Nivel");if(j<0)throw new Error("u6: tabla niveles");
  const T=r[j][2];const nom={Formal:"A. Formal: cómo está hecha",Semiológico:"B. Semiológico: qué significan los signos",Contextual:"C. Contextual: época, lugar, cultura y público"};
  T.forEach(f=>{if(nom[f[0]])f[0]=nom[f[0]]});}
 LST("ul","¿Cuántos personajes",["diálogo","diversos","estereotipos","punto de vista"]);
 {const i=find("nota","El test de Bechdel");r[i]=["tip","🧠","Recuerda","El <b>test de Bechdel</b> es una prueba sencilla: una obra la supera si aparecen al menos dos mujeres con nombre que hablan entre sí de algo que no sea un hombre. No mide la calidad de la obra ni si es feminista, pero sirve para observar la <b>presencia de personajes femeninos</b>."]}
})();


// ===== Unidad 8 (SdA Cortometraje): mismo estilo didáctico que la unidad 2 =====
;(function(){
 const u=CONTENIDO[8],R=u.rico;
 const g=(t,f,n)=>{const b=R.find(x=>x[0]===t&&f(x));if(!b)throw new Error("u8: no encuentro "+n);return b};
 const sw=s=>x=>typeof x[1]==="string"&&x[1].startsWith(s);
 const pIntro=g("p",sw("Esta Situación de Aprendizaje"),"intro");
 const dSdA=g("def",sw("Situación de Aprendizaje"),"def SdA"),dCorto=g("def",sw("Cortometraje"),"def Cortometraje");
 const tFase=g("tabla",x=>x[1][0]==="Fase","tabla de fases"),tRol=g("tabla",x=>x[1][0]==="Rol","tabla de roles");
 const pEquipo=g("p",sw("En un grupo de trabajo"),"p equipo");
 const pPres=g("p",sw("El cortometraje se proyectará"),"p presentación");
 const pInsp=g("p",sw("Estos cortos están"),"p inspiración");
 const preguntas=g("ul",x=>x[1][0].startsWith("¿Qué querías contar"),"preguntas");
 const enlaces=R.filter(b=>b[0]==="enlace");if(enlaces.length!==9)throw new Error("u8: se esperaban 9 enlaces");
 const act=R.filter(b=>b[0]==="act");if(!act.length)throw new Error("u8: falta la rúbrica (act)");
 const parte=n=>g("parte",x=>x[1].startsWith(n),"parte "+n);

 // La tabla original colocaba el sonido en la unidad 6 y el montaje en la 7; en el curso la 6 es Kdenlive y la 7 es El Sonido.
 const fases=tFase[2].map(f=>f.slice());
 fases.forEach(f=>{if(f[0]==="Sonorizar")f[1]="7";else if(f[0]==="Montar")f[1]="6"});
 const tFase2=["tabla",tFase[1],fases];

 const tl="<b class='t'>";
 const nueva=[
  parte("1."),
  pIntro,
  ["def",dSdA[1],"Propuesta de trabajo en la que el alumnado resuelve un <b>reto real o verosímil</b> movilizando sus conocimientos, destrezas y actitudes, y aplicándolos de forma conjunta. Se evalúa tanto el <b>producto final</b> como el <b>proceso</b>."],
  ["def",dCorto[1],"Obra audiovisual de ficción, documental o animación de corta duración. En los festivales suele considerarse cortometraje una obra de <b>menos de 30 minutos</b>; en el aula, lo normal es de <b>entre 2 y 5 minutos</b>."],
  ["h","De la idea a la proyección: las fases del reto"],
  ["p","El reto se recorre en <b>siete fases</b>. Cada una se apoya en una unidad del curso y produce algo concreto."],
  tFase2,
  ["tip","💡","Tip","Cuando te atasques en una fase, vuelve a la unidad que indica la tabla: ahí tienes la teoría y las actividades que necesitas."],

  parte("2."),
  ["h","Los roles del equipo"],
  ["p","En un grupo de trabajo cada persona asume un <b>rol principal</b>, pero todas ayudan en lo demás. Una sugerencia para equipos de cuatro o cinco personas:"],
  tRol,
  ["h","Calendario sugerido"],
  ["p","El trabajo se reparte en <b>ocho semanas</b> y cuatro bloques:"],
  ["jer",[
   [tl+"Preproducción</b> (semanas 1 a 3)",[
     tl+"Semana 1:</b> <b>idea, premisa y referencias</b>; elección de géneros y roles.",
     tl+"Semana 2:</b> <b>guion literario</b>, guion técnico y storyboard.",
     tl+"Semana 3:</b> desglose, <b>plan de rodaje</b>, permisos y ensayo."]],
   [tl+"Producción</b> (semanas 4 y 5)",[
     tl+"Semanas 4 y 5:</b> <b>rodaje</b> y copias de seguridad."]],
   [tl+"Postproducción</b> (semanas 6 y 7)",[
     tl+"Semana 6:</b> <b>sonido y montaje</b>.",
     tl+"Semana 7:</b> corrección, créditos, subtítulos y <b>exportación</b>."]],
   [tl+"Presentación</b> (semana 8)",[
     tl+"Semana 8:</b> <b>proyección y evaluación</b>."]]]],
  ["tip","⚠️","Ojo","Las fechas dependen de la programación de tu centro y de tu profesora. El calendario debe incluir <b>tiempo de reserva</b> para repetir tomas y corregir."],

  parte("3."),
  ["h","Qué debe tener tu cortometraje"],
  ["jer",[
   [tl+"Historia y duración</b>",[
     "Duración orientativa: entre <b>2 y 5 minutos</b>, créditos incluidos.",
     "Historia con <b>planteamiento, nudo y desenlace</b> claros y con un <b>conflicto</b>."]],
   [tl+"Lenguaje audiovisual</b>",[
     "Uso intencionado de, al menos, <b>cuatro escalas de plano</b>, <b>dos angulaciones</b> distintas y <b>un movimiento de cámara</b>.",
     "Respeto del <b>eje de acción</b> y de la <b>continuidad</b>."]],
   [tl+"Sonido</b>",[
     "Sonido directo limpio y <b>banda sonora</b> con música, ambientes y, si procede, efectos."]],
   [tl+"Imagen y acabado</b>",[
     "Un <b>cartel o una portada</b> creados con tratamiento digital de imagen.",
     "<b>Títulos de crédito</b> completos, con música e imágenes y sus licencias.",
     "<b>Subtítulos o transcripción</b> para garantizar la accesibilidad."]],
   [tl+"Entrega</b>",[
     "Formato de entrega: <b>MP4 (H.264), Full HD, 25 fps</b>, salvo indicación diferente."]]]],
  ["h","Qué se entrega"],
  ["ol",["El <b>cortometraje exportado</b>.","La <b>carpeta de preproducción</b>: premisa, guion literario, guion técnico, storyboard, desglose y plan de rodaje.","El <b>cartel o la portada</b>.","La <b>memoria del proceso</b>: decisiones, dificultades y cómo se resolvieron.","La <b>documentación de derechos</b>: permisos de imagen y licencias de música y de imágenes."]],
  ["h","Cortometrajes para inspirarte"],
  ["p","Estos cortos están recogidos en los materiales de la asignatura. Mira cómo cuentan una historia con pocos medios, en una o pocas localizaciones: el <b>ingenio</b> pesa más que el presupuesto. Al verlos, anota el <b>tipo de plano</b>, el <b>sonido</b> y cómo se resuelve el <b>final</b>."],
  ...enlaces,
  ["tip","⚠️","Ojo","Comprueba cada vídeo antes de proyectarlo en clase: el contenido y la disponibilidad pueden haber cambiado desde que se recopilaron."],

  parte("4."),
  ["h","Cinco reglas para grabar con respeto"],
  ["jer",[
   [tl+"Respeto a las personas</b>",[
     tl+"Derecho a la propia imagen:</b> necesitas el <b>permiso</b> de las personas que aparecen. Si son menores de edad, el de su familia o tutores legales según las normas del centro.",
     tl+"Sin estereotipos:</b> evita estereotipos y escenas que humillen o discriminen. Revisa el guion con <b>mirada de género y diversidad</b>."]],
   [tl+"Permisos y derechos</b>",[
     tl+"Lugares y personas:</b> no grabes en lugares donde no tengas permiso ni a personas que no sepan que las grabas.",
     tl+"Música e imágenes de otros:</b> usa obras propias, de <b>dominio público</b> o con licencia que lo permita (por ejemplo, <b>Creative Commons</b>) y cita siempre la autoría y la licencia.",
     tl+"Publicación:</b> no publiques el cortometraje en internet <b>sin las autorizaciones</b> necesarias."]]]],
  ["tip","⚠️","Ojo","Un buen cortometraje <b>no necesita grabar nada peligroso</b>. Planifica las escenas de acción con seguridad: ensaya, evita riesgos y no uses objetos que parezcan armas reales en lugares públicos."],

  parte("5."),
  ["p","El cortometraje se <b>proyectará en el aula</b>, como en un pequeño festival. Después, cada grupo presentará su proceso y se evaluará con una <b>rúbrica común</b>, en la que también participan la <b>autoevaluación</b> y la <b>coevaluación</b>."],
  ["h","Preguntas para la presentación"],
  ["ul",preguntas[1]],
  ["h","Esquema global del cortometraje"],
  ["fl",[["Cortometraje","Situación de Aprendizaje",[
    ["Preproducción","Unidades 1 a 3",[
      ["Referentes","Unidades 1 y 2"],
      ["Idea y guion","Premisa, guion literario y técnico"],
      ["Storyboard y desglose",""],
      ["Plan de rodaje","Permisos y ensayo"]]],
    ["Producción","Unidad 4",[
      ["Rodaje","Tomas y copias de seguridad"]]],
    ["Postproducción","Unidades 5, 6 y 7",[
      ["Cartel","Tratamiento digital (unidad 5)"],
      ["Montaje","Kdenlive (unidad 6)"],
      ["Sonido","Banda sonora (unidad 7)"]]],
    ["Presentación","Todas las unidades",[
      ["Proyección","Mini festival"],
      ["Memoria","Proceso y decisiones"],
      ["Evaluación","Rúbrica común"]]]]]],"Esquema global: las fases del cortometraje, de izquierda a derecha."],
  ...act
 ];
 R.splice(0,R.length,...nueva);
 u.glosario=u.glosario.slice().sort((x,y)=>x[0].localeCompare(y[0],"es"));
})();

// ===== Unidad 2: mapa conceptual oculto, actividad A2.2, dibujos de reglas y transiciones =====
;(function(){
 const u=CONTENIDO[2],r=u.rico,m=u.mapa;
 // 1) Todos los mapas resueltos, ocultos; solo queda visible el mapa interactivo «Técnicas del lenguaje audiovisual»
 if(m.img){m.sol=[[m.img[0],"Mapa resumen: los elementos del lenguaje audiovisual"]].concat(m.sol||[]);delete m.img}
 if(m.ext){m.sol=(m.sol||[]).concat([[m.ext[0],m.ext[1]]]);delete m.ext}
 // 2) Dibujos de las reglas y de las transiciones
 let i=r.findIndex(b=>b[0]==="h"&&b[1]==="Continuidad de acción y de dirección");
 if(i<0)throw new Error("h reglas");
 let o=r.findIndex((b,k)=>k>i&&b[0]==="ol");
 if(o<0)throw new Error("ol reglas");
 r.splice(o+1,0,["regdib"]);
 const j=r.findIndex(b=>b[0]==="jer"&&String(b[1][0][0]).includes("Corte, encadenado y fundido"));
 if(j<0)throw new Error("jer transiciones");
 r.splice(j+1,0,["transdib"]);
 // 3) Actividad A2.2
 const a3=r.findIndex(b=>b[0]==="act"&&b[1].startsWith("Actividad A2.3"));
 if(a3<0)throw new Error("A2.3");
 r.splice(a3,0,["act","Actividad A2.2. Mapa conceptual del lenguaje audiovisual",{
  chip:"Unidad 2 · Imagen y Sonido",
  nota:"no existe un único mapa correcto. Lo importante es que cada relación tenga sentido y se pueda leer como una frase.",
  obj:["Organizar los conceptos clave del lenguaje audiovisual en un mapa conceptual jerárquico.","Relacionar los conceptos con conectores que expliquen cada vínculo.","Usar con precisión el vocabulario de la unidad."],
  explora:"<p>Un mapa conceptual no es una lista con flechas: es una <b>red de ideas</b> en la que cada conexión se lee como una frase. Tu misión es construir el de <b>«El lenguaje audiovisual»</b> con lo que has aprendido en esta unidad. Cuando lo hayas entregado, la profesora te mostrará un modelo para que compares el tuyo.</p><h5>Cómo se construye un buen mapa</h5><ul><li><b>Concepto central:</b> «Lenguaje audiovisual», arriba o en el centro.</li><li><b>Ramas principales:</b> entre cuatro y seis. Por ejemplo: unidades narrativas (secuencia, escena, plano, toma), el encuadre (escala de plano, angulación), el movimiento (interno y externo), la continuidad (raccord, script, elipsis, reglas del eje), las transiciones y el montaje.</li><li><b>Jerarquía:</b> de lo más general a lo más concreto, con dos o tres niveles de profundidad.</li><li><b>Conectores:</b> escribe sobre cada flecha un verbo o una frase corta («se divide en», «se mide con», «se consigue con»). Si no puedes leerla como frase, la relación no está clara.</li><li><b>Nodos breves:</b> entre una y cuatro palabras. Las explicaciones largas no caben en un mapa.</li><li><b>Enlaces cruzados:</b> añade al menos tres conexiones entre ramas distintas (por ejemplo, el raccord con las transiciones, o el movimiento externo con el montaje).</li><li><b>Color y forma:</b> un color por rama y formas distintas según el nivel.</li></ul>",
  pasos:["<b>Haz una lista de conceptos.</b> Repasa la unidad y apunta todos los términos importantes (mínimo 25).","<b>Agrúpalos en ramas.</b> Junta los que van juntos y busca el concepto que los reúne.","<b>Dibuja un borrador en papel.</b> Ordena de lo general a lo concreto y piensa los conectores.","<b>Pásalo a digital.</b> Puedes usar Canva, CmapTools, draw.io o la herramienta que prefieras.","<b>Añade conectores, colores y enlaces cruzados.</b>","<b>Revísalo con la lista de comprobación:</b> ¿hay concepto central?, ¿hay conectores legibles?, ¿hay al menos tres enlaces cruzados?, ¿los nodos son breves?","<b>Compáralo con el modelo</b> que te enseñe la profesora y anota en tres líneas qué cambiarías."],
  entrega:"Sube a AULES un archivo PDF (y el enlace de Canva u otra plataforma, si es el caso) nombrado «Apellidos, Nombre A2.2». Comprueba que el enlace permite ver el mapa a cualquier persona que lo reciba.",
  rub:[["Estructura y jerarquía","Concepto central claro, ramas bien agrupadas y de lo general a lo concreto, con dos o tres niveles","Estructura clara con algún concepto mal ubicado","Estructura poco jerárquica o con ramas mezcladas","Sin estructura reconocible o es una simple lista"],
       ["Contenido","Recoge los conceptos clave de la unidad (25 o más) con precisión","Recoge casi todos los conceptos clave con alguna imprecisión","Faltan conceptos importantes o hay errores","Contenido muy incompleto o incorrecto"],
       ["Conectores","Todas las relaciones tienen un conector que se lee como frase","La mayoría de las relaciones tienen conector claro","Pocos conectores o poco claros","Sin conectores"],
       ["Enlaces cruzados","Tres o más enlaces cruzados entre ramas, bien justificados","Dos enlaces cruzados correctos","Un enlace cruzado o poco claro","Ninguno"],
       ["Presentación","Legible, con nodos breves, color por rama y buen orden visual","Legible con algún problema de espacio o color","Difícil de leer en algunas zonas","Desordenado o ilegible"]],
  amp:["Reto extra: añade a cada rama un ejemplo de una película o serie con su minutado.","Intercambia tu mapa con un compañero o una compañera y justifica por escrito tres cambios que le propondrías."]
 }]);
 const ai=u.actividades.findIndex(x=>/^Realiza la actividad A2\.4/.test(x));
 u.actividades.splice(ai>=0?ai:0,0,"Realiza la actividad A2.2 (mapa conceptual del lenguaje audiovisual) y compara tu mapa con el modelo que te enseñe la profesora.");
})();

// ===== Unidad 3 (Guiones): estilo didáctico unificado =====
;(function(){
 const u=CONTENIDO[3],r=u.rico;
 const kw=(s,L)=>{L.forEach(k=>{const i=s.indexOf(k);if(i>=0&&!s.slice(Math.max(0,i-3),i).endsWith("<b>"))s=s.slice(0,i)+"<b>"+k+"</b>"+s.slice(i+k.length)});return s};
 const find=(t,k)=>{const i=r.findIndex(b=>b[0]===t&&typeof b[1]==="string"&&b[1].startsWith(k));if(i<0)throw new Error("u3: no encuentro "+t+" «"+k+"»");return i};
 const P=(t,k,L)=>{const i=find(t,k);r[i][1]=kw(r[i][1],L)};
 const D=(n,L)=>{const i=r.findIndex(b=>b[0]==="def"&&b[1]===n);if(i<0)throw new Error("u3: def "+n);r[i][2]=kw(r[i][2],L)};
 const H=k=>{const i=r.findIndex(b=>b[0]==="h"&&b[1].startsWith(k));if(i<0)throw new Error("u3: h "+k);return i};
 D("Guion audiovisual",["de forma ordenada y detallada","lo que se va a ver y oír"]);
 D("Documentación",["investigación"]);
 D("Guion literario",["escena por escena","no da instrucciones de cámara"]);
 D("Guion técnico",["traduce el guion literario a planos"]);
 D("Storyboard",["dibujos en secuencia","antes de rodarlo"]);
 D("Audiodescripción",["accesibilidad","información visual esencial"]);
 P("p","Contar bien una historia",["ordenar la información"]);
 P("p","Esta es la estructura clásica",["no es obligatoria"]);
 P("p","Un buen guion piensa",["lo que se ve y en lo que se oye"]);
 // nota -> tip
 {const i=find("nota","Las proporciones");r[i]=["tip","⚠️","Ojo",r[i][1]]}
 {const i=find("clave","Escribe las indicaciones de sonido");r[i]=["tip","🎧","Truco",r[i][1].replace(/^<b>Escribe/,"Escribe")]}
 // esquemas globales (de abajo arriba para no alterar índices)
 {const i=H("Los diálogos");
  r.splice(i,0,["h","Esquema global: tipos de guion"],
   ["fl",[["Tipos de guion","Cada documento sirve a una fase y a un lector",[
     ["1. Guion literario","Escenas, acciones y diálogos; sin cámara"],
     ["2. Guion técnico","Plano a plano: escala, angulación, movimiento, sonido y duración"],
     ["3. Storyboard","Dibujos de los planos antes de rodar"],
     ["4. Audiodescripción","Narración para personas ciegas o con baja visión"],
     ["5. Otros guiones","Radio y podcast, documental, publicidad"]]]],"De la historia escrita a la imagen planificada."]);}
 {const i=H("Idea, sinopsis y argumento");
  r.splice(i,0,["h","Esquema global: fases del guion"],
   ["fl",[["De la idea al guion","Siete pasos en orden",[
     ["1. Idea","Punto de partida"],
     ["2. Documentación","Investigar"],
     ["3. Argumento","Qué ocurre y por qué"],
     ["4. Sinopsis y escaleta","Resumir y ordenar"],
     ["5. Guion literario","Escenas y diálogos"],
     ["6. Guion técnico y storyboard","Planos"],
     ["7. Revisión","¿Se entiende y se puede rodar?"]]]],"Cada fase se apoya en la anterior."]);}
})();

// ===== Unidad 4 (Grabación): estilo didáctico unificado =====
;(function(){
 const u=CONTENIDO[4],r=u.rico;
 const kw=(s,L)=>{L.forEach(k=>{const i=s.indexOf(k);if(i>=0&&!s.slice(Math.max(0,i-3),i).endsWith("<b>"))s=s.slice(0,i)+"<b>"+k+"</b>"+s.slice(i+k.length)});return s};
 const D=(n,L)=>{const i=r.findIndex(b=>b[0]==="def"&&b[1]===n);if(i<0)throw new Error("u4: def "+n);r[i][2]=kw(r[i][2],L)};
 const LST=(k,L)=>{const i=r.findIndex(b=>b[0]==="ul"&&Array.isArray(b[1])&&typeof b[1][0]==="string"&&b[1][0].startsWith(k));if(i<0)throw new Error("u4: ul "+k);r[i][1]=r[i][1].map(x=>kw(x,L))};
 const H=k=>{const i=r.findIndex(b=>b[0]==="h"&&b[1].startsWith(k));if(i<0)throw new Error("u4: h "+k);return i};
 const PA=k=>{const i=r.findIndex(b=>b[0]==="parte"&&b[1].startsWith(k));if(i<0)throw new Error("u4: parte "+k);return i};
 D("Sensor de imagen",["celdas sensibles a la luz","señal eléctrica"]);
 D("Distancia focal",["ángulo de visión"]);
 D("Claqueta",["sincronizar el sonido"]);
 LST("Diafragma (f/)",["abertura grande","abertura pequeña","congela el movimiento","ruido"]);
 LST("Enfoque automático",["equivocarse de sujeto","habitual en cine"]);
 LST("Frontal:",["aplana el volumen","modela el volumen","silueta","dramático","inquietante"]);
 // esquemas globales (de abajo arriba)
 {const i=r.findIndex(b=>b[0]==="act");
  if(i<0)throw new Error("u4: act");
  r.splice(i,0,["h","Esquema global: preparar la grabación"],
   ["fl",[["Grabar bien","Del ojo a la tarjeta de memoria",[
     ["1. Cámara","Sensor, objetivo y soporte de registro"],
     ["2. Exposición","Diafragma, velocidad e ISO"],
     ["3. Formato","Resolución, fotogramas y códec iguales en todo el proyecto"],
     ["4. Luz","Cualidad, dirección y tres puntos"],
     ["5. Estabilidad","Soporte de cámara y ensayo del movimiento"],
     ["6. Organización","Claqueta, nombres de archivo y tarjetas"]]]],"Antes de grabar, repasa de izquierda a derecha."]);}
 {const i=PA("6. Estabilidad");
  r.splice(i,0,["h","Esquema global: la luz"],
   ["fl",[["Iluminar","Dar forma a lo que se ve",[
     ["1. Cualidad","Dura o suave"],
     ["2. Descripción","Característica, pregunta y ejemplo"],
     ["3. Tres puntos","Principal, de relleno y contraluz"],
     ["4. Dirección","Frontal, lateral, contraluz, cenital y desde abajo"]]]],"Para describir una luz, recorre estos cuatro pasos."]);}
 {const i=H("Pasos de luz");
  r.splice(i,0,["h","Esquema global: el triángulo de la luz"],
   ["fl",[["Exposición","Cantidad de luz que llega al sensor",[
     ["Diafragma (f/)","Entra más o menos luz y cambia la profundidad de campo"],
     ["Velocidad de obturación","Congela o deja estela de movimiento"],
     ["ISO","Más sensibilidad, más ruido"]]]],"Cada ajuste cambia la luz y, a la vez, otro aspecto de la imagen."]);}
})();

// ===== Unidad 7 (El sonido): estilo didáctico unificado =====
;(function(){
 const u=CONTENIDO[7],r=u.rico;
 const kw=(s,L)=>{L.forEach(k=>{const i=s.indexOf(k);if(i>=0&&!s.slice(Math.max(0,i-3),i).endsWith("<b>"))s=s.slice(0,i)+"<b>"+k+"</b>"+s.slice(i+k.length)});return s};
 const D=(n,L)=>{const i=r.findIndex(b=>b[0]==="def"&&b[1]===n);if(i<0)throw new Error("u7: def "+n);r[i][2]=kw(r[i][2],L)};
 const LST=(k,L)=>{const i=r.findIndex(b=>b[0]==="ul"&&Array.isArray(b[1])&&typeof b[1][0]==="string"&&b[1][0].startsWith(k));if(i<0)throw new Error("u7: ul "+k);r[i][1]=r[i][1].map(x=>kw(x,L))};
 const PA=k=>{const i=r.findIndex(b=>b[0]==="parte"&&b[1].startsWith(k));if(i<0)throw new Error("u7: parte "+k);return i};
 D("Sonido",["medio elástico","ondas","En el vacío no hay sonido"]);
 D("Micrófono",["Transductor","señal eléctrica"]);
 D("Banda sonora",["diálogos, música y efectos"]);
 D("Podcast",["Programa de audio"]);
 LST("Altura (tono)",["grave o agudo","fuerte o suave","armónicos"]);
 // esquemas globales (de abajo arriba)
 {const i=PA("6. Accesibilidad");
  r.splice(i,0,["h","Esquema global: editar y mezclar"],
   ["fl",[["Del audio bruto a la mezcla","Cinco pasos en orden",[
     ["1. Limpiar","Quitar errores y ruidos"],
     ["2. Ordenar","Cortar, mover y encadenar fragmentos"],
     ["3. Equilibrar niveles","La voz debe entenderse siempre"],
     ["4. Añadir música y efectos","Sin tapar la voz"],
     ["5. Mezclar y exportar","Revisar con auriculares y con altavoces"]]]],"Proceso de edición de audio."]);}
 {const i=PA("5. Edición");
  r.splice(i,0,["h","Esquema global: la banda sonora"],
   ["fl",[["Banda sonora","Todo lo que se oye en la obra",[
     ["Voz","Narración y diálogo"],
     ["Efectos de sonido","Contextuales o ambientales"],
     ["Música","Ubica, enfatiza y emociona"],
     ["Silencio","Suspende la acción y da peso"]]]],"Los cuatro elementos y su relación con la imagen."]);}
 {const i=PA("4. El lenguaje sonoro");
  r.splice(i,0,["h","Esquema global: del sonido al archivo"],
   ["fl",[["Sonido","Del aire a la señal digital",[
     ["1. Qué es","Vibración con cuatro cualidades: altura, intensidad, timbre y duración"],
     ["2. Cómo se oye","Oído externo, medio e interno"],
     ["3. Cómo se capta","Micrófono, patrón polar y conexiones"],
     ["4. Cómo se digitaliza","Frecuencia de muestreo, bits y niveles sin saturar"]]]],"Recorrido de la parte 1 a la 3."]);}
})();

/* v64: revisión unidades 3, 4 y 7 — duplicados fusionados y etiquetas de lista limpias */
(function(){
 // Etiquetas «<b>Etiqueta:</b>» en listas: la etiqueta se pinta sola (regla de estilo)
 [3,4,7].forEach(n=>{const r=CONTENIDO[n].rico;
  r.forEach(b=>{if(b[0]==="ul"&&Array.isArray(b[1]))b[1]=b[1].map(s=>s.replace(/^<b>([^<:]{2,70}):<\/b>/,"$1:"));});});

 // ---------- Unidad 3: idea y sinopsis se definían dos veces ----------
 (function(){const r=CONTENIDO[3].rico;
  const iUl=r.findIndex(b=>b[0]==="ul"&&/^Idea:/.test(b[1][0]));
  if(iUl>=0){
   r[iUl]=["p","El <b>argumento</b> es el desarrollo de la idea hasta narrar una historia completa. Se cuenta en presente e incluye los acontecimientos esenciales y los personajes principales. La <b>idea</b> puede ser <b>original</b> o <b>adaptada</b> (de un libro, una película, etc.); si es adaptada, está sujeta a la propiedad intelectual y a los derechos de autor. La idea y la <b>sinopsis</b> se definen paso a paso en la tabla «Del tema a la historia», más adelante."];
   const h=r.findIndex(b=>b[0]==="h"&&b[1]==="Idea, sinopsis y argumento"); if(h>=0)r[h][1]="Argumento, escena y secuencia";}
  const t=r.find(b=>b[0]==="tabla"&&b[1][0]==="Paso");
  if(t){const f=t[2].find(x=>x[0]==="4. Sinopsis"); if(f)f[1]="La historia contada con su final y todos los hechos importantes. En un corto, media página (como máximo unas 400 palabras)";}
 })();

 // ---------- Unidad 7: cualidades, oído y elementos de la banda sonora duplicados ----------
 (function(){const r=CONTENIDO[7].rico;
  const rm=b=>{const i=r.indexOf(b);if(i>=0)r.splice(i,1);};
  const f=fn=>r.find(fn);
  // 1) Las cuatro cualidades: una sola vez (tabla), justo antes del simulador
  const bUl3=f(b=>b[0]==="ul"&&/^Altura \(tono\): <b>grave/.test(b[1][0]));
  const bTab=f(b=>b[0]==="tabla"&&b[1][0]==="Cualidad"&&b[1][1]==="De qué depende");
  const bH10=f(b=>b[0]==="h"&&b[1]==="Altura, intensidad, duración y timbre");
  if(bUl3&&bTab&&bH10){
   r[r.indexOf(bUl3)]=bTab; r.splice(r.lastIndexOf(bTab),1); rm(bH10);}
  // 2) El oído: una sola explicación (fases) + datos + umbral
  const bH6=f(b=>b[0]==="h"&&b[1]==="El oído humano");
  const bUl7=f(b=>b[0]==="ul"&&/^Oído externo: la oreja y el conducto/.test(b[1][0]));
  const bT8=f(b=>b[0]==="tabla"&&b[1][0]==="Concepto"&&b[1][1]==="Valor aproximado");
  const bN9=f(b=>b[0]==="nota"&&/pierde sensibilidad a las frecuencias agudas/.test(b[1]));
  const bUl12=f(b=>b[0]==="ul"&&/^Por encima de 20 000 Hz están/.test(b[1][0]));
  const bH13=f(b=>b[0]==="h"&&b[1]==="Cómo oímos, fase a fase");
  const bOl14=f(b=>b[0]==="ol"&&/^<b>Oído externo:<\/b>/.test(b[1][0]));
  if(bH6&&bUl7&&bT8&&bN9&&bUl12&&bH13&&bOl14){
   bH6[1]="El oído humano: cómo oímos";
   bOl14[1][2]="<b>Oído interno:</b> en la <b>cóclea</b> (el caracol), un líquido mueve unas células ciliadas que transforman la vibración en impulsos eléctricos; el nervio auditivo los lleva hasta el cerebro.";
   bT8[2].splice(4,0,["Voz en conversación (banda de frecuencias)","Entre 250 y 3000 Hz; algunos sonidos del habla llegan a 4000-8000 Hz"]);
   r[r.indexOf(bUl12)]=["p","El <b>umbral auditivo</b> es la intensidad mínima que necesitas para empezar a oír. El <b>umbral del dolor</b> está en torno a los 120 dB. Entre ambos queda la zona de <b>confort</b>, donde la escucha es agradable."];
   const bUmbral=r[r.findIndex(b=>b[0]==="p"&&/^El <b>umbral auditivo<\/b>/.test(b[1]))];
   rm(bUl7); rm(bH13); rm(bOl14); r.splice(r.indexOf(bH6)+1,0,bOl14);
   rm(bN9); r.splice(r.indexOf(bUmbral)+1,0,bN9);}
  // 3) Banda sonora: los cuatro elementos se explican una sola vez (voz, efectos, música, silencio)
  const bP39=f(b=>b[0]==="p"&&/cuatro elementos que ya viste en la unidad de guiones/.test(b[1]));
  const bT40=f(b=>b[0]==="tabla"&&b[1][0]==="Elemento"&&b[1][1]==="Funciones");
  const bP52=f(b=>b[0]==="p"&&/^Toda banda sonora se construye con cuatro elementos/.test(b[1]));
  if(bP39&&bT40&&bP52){
   bP39[1]="La <b>banda sonora</b> es la suma de todo lo que se oye en la obra. Primero verás cómo se construye en la práctica y, más abajo, sus <b>cuatro elementos</b>: voz, efectos de sonido, música y silencio.";
   bT40[2][0][0]="Voz";
   rm(bT40); r.splice(r.indexOf(bP52)+1,0,bT40);}
  // 4) Etiqueta larga pintada de azul por error (el primer «:» quedaba a 62 caracteres)
  r.forEach(b=>{if(b[0]==="ul")b[1]=b[1].map(s=>s.replace("importa lo que se dice y también el ritmo: las pausas","importa lo que se dice y también el ritmo; las pausas"));});
 })();
})();

/* v65: subapartados numerados (A, A.1) en las unidades 1, 3, 4, 5, 6, 7 y 8 */
(function(){
 const L="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
 // hijos: títulos que pasan a ser subapartado A.1 del apartado anterior
 const HIJOS={
  1:["Breve historia del videoclip","Los códigos del videoclip","Relación entre la imagen y la música","Tipos de videoclip"],
  3:["El formato del guion literario","Qué lleva cada viñeta del storyboard","Diez funciones del diálogo","Errores frecuentes al escribir diálogos","¿Y una película sin diálogos?"],
  6:["Dónde cortar","Ritmo del montaje","Cortes de imagen y de sonido"],
  7:["La voz: narración y diálogo","Los efectos de sonido","La música","El silencio"]
 };
 // U3: los errores y «sin diálogos» van detrás de «Diez funciones del diálogo», dentro de «Los diálogos»
 (function(){const r=CONTENIDO[3].rico;
  const ini=r.findIndex(b=>b[0]==="h"&&b[1]==="Errores frecuentes al escribir diálogos");
  const fin=r.findIndex(b=>b[0]==="h"&&b[1]==="Resumen: de la idea al guion literario");
  const dest=r.findIndex(b=>b[0]==="parte"&&/^4\./.test(b[1]));
  if(ini>=0&&fin>ini&&dest>fin){const seg=r.splice(ini,fin-ini);const d2=r.findIndex(b=>b[0]==="parte"&&/^4\./.test(b[1]));r.splice(d2,0,...seg);}
 })();
 [1,3,4,5,6,7,8].forEach(n=>{
  const r=CONTENIDO[n].rico,hijos=HIJOS[n]||[];let k=-1,s=0,padre="";
  for(let i=0;i<r.length;i++){const b=r[i];
   if(b[0]==="parte"){k=-1;s=0;continue;}
   if(b[0]!=="h")continue;
   if(/^[A-Z]\.\s/.test(b[1])){k=L.indexOf(b[1][0]);s=0;continue;}
   if(hijos.includes(b[1])&&k>=0){s++;r[i]=["niv",2,L[k]+"."+s,b[1]];continue;}
   k++;s=0;b[1]=L[k]+". "+b[1];}
 });
 // Referencia interna actualizada
 CONTENIDO[3].rico.forEach(b=>{if(b[0]==="p")b[1]=b[1].replace("«Del tema a la historia», más adelante","«Del tema a la historia: idea, log line y story line», más adelante");});
})();

/* v66: unidad 2 — «¿Qué es el montaje?» antes de las teorías, vídeo y actividad A2.5 */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 // 1) Nuevo apartado antes de las teorías e historia
 const iH=r.findIndex(b=>b[0]==="h"&&b[1]==="El montaje y sus teorías a lo largo de la historia");
 if(iH<0)throw new Error("u2 montaje h");
 const nuevo=[
  ["h","¿Qué es el montaje?"],
  ["def","Montaje","<b>Proceso de seleccionar, ordenar y unir</b> los planos y los sonidos grabados para construir una obra audiovisual con su propia <b>duración, ritmo y sentido</b>. Con el mismo material filmado, un montaje distinto cuenta otra historia. En vídeo digital se habla también de <b>edición</b>."],
  ["p","El guion planifica y el rodaje consigue las imágenes y los sonidos, pero es en el <b>montaje</b> donde todo cobra forma. Por eso se suele decir que una película se escribe tres veces: en el guion, en el rodaje y en la sala de montaje. Quien lo hace es el <b>montador</b> o la <b>montadora</b>."],
  ["niv",2,"1","¿Para qué sirve? Funciones del montaje"],
  ["ul",["Seleccionar: elegir las mejores tomas y descartar el resto.","Ordenar: decidir en qué orden se ve cada plano (cronológico, con saltos en el tiempo, con acciones alternadas…).","Dar ritmo: la <b>duración de cada plano</b> y la frecuencia de los cortes marcan si una escena es tranquila, tensa o vertiginosa.","Crear sentido: al unir dos planos aparece un significado que ninguno tiene por separado (es el efecto Kuleshov, que verás más abajo).","Dar continuidad: que los cortes se entiendan y el espectador no se pierda en el espacio ni en el tiempo (apartado 2 de esta unidad).","Manejar el tiempo: comprimirlo (elipsis), alargarlo o repetirlo."]],
  ["niv",2,"2","Dos grandes formas de montar"],
  ["tabla",["","Montaje narrativo","Montaje expresivo"],[["Qué busca","Contar una historia con claridad, asegurando la continuidad de la acción","Provocar una emoción o una idea en el espectador, mostrando los hechos desde la mirada del realizador"],["Cómo une los planos","Uno tras otro, de forma lógica, para que el corte pase inadvertido","Por contraste, por choque o por comparación entre imágenes"],["Ejemplo","Una persecución que seguimos plano a plano sin perder el hilo","La escalera de Odesa de <i>El acorazado Potemkin</i>, que dilata el tiempo y golpea con imágenes"]]],
  ["niv",2,"3","El proceso: del material bruto a la pieza final"],
  ["fl",[["El proceso del montaje","Seis pasos en orden",[["1. Visionar","Ver todo el material y anotar las mejores tomas"],["2. Seleccionar","Elegir las tomas útiles y descartar el resto"],["3. Ordenar","Montaje en bruto: los planos en su orden"],["4. Ajustar","Cortes, ritmo y transiciones"],["5. Sonorizar","Diálogos, música y efectos"],["6. Exportar","Archivo final listo para ver"]]]],"En la unidad 6 lo practicarás paso a paso con Kdenlive."],
  ["tip","🎬","Truco","Mira una escena que conozcas <b>sin sonido</b> y fíjate solo en cuándo cambia el plano: notarás el ritmo del montaje y cuánto dura cada plano."],
  ["vlink",["Xh3PAAGhYg4"]],
  ["yt","eUof3nOK-TI","Lección: qué es el montaje (UMH)",0]
 ];
 r.splice(iH,0,...nuevo);
 // 2) Quitar duplicados del apartado de teorías (la definición ya está arriba)
 const iP=r.findIndex(b=>b[0]==="p"&&/^El montaje es la etapa en la que, a partir de todo el material filmado/.test(b[1]));
 if(iP>=0)r[iP][1]=r[iP][1].replace(/^El montaje es la etapa en la que[^.]*\.[^.]*\. /,"Una vez definido el montaje, veamos cómo lo han entendido los autores a lo largo de la historia, de formas muy distintas y a menudo enfrentadas. ");
 const iY=r.findIndex((b,i)=>b[0]==="yt"&&b[1]==="eUof3nOK-TI"&&i>iH+nuevo.length);
 if(iY>=0)r.splice(iY,1);
 if(!u.videos.some(v=>v[0]==="Xh3PAAGhYg4"))u.videos.push(["Xh3PAAGhYg4","¿Qué es el montaje? Términos y técnicas del cine (ChromaPlay)","¿Qué es el montaje?"]);

 // 3) Actividad A2.5
 const iA=r.findIndex(b=>b[0]==="act"&&/A2\.4/.test(b[1]));
 const act=["act","Actividad A2.5. Creando con la elipsis temporal",{
  chip:"Unidad 2 · Imagen y Sonido",
  nota:"puedes grabar con el móvil, pero el montaje final debe hacerse con un programa de edición. La duración máxima es de 2 minutos.",
  obj:["Escribir y filmar una breve secuencia, de no más de 2 minutos, que involucre una elipsis temporal.","Hacer visible el paso del tiempo con objetos, vestuario, luz, planos y transiciones.","Montar la secuencia con un programa de edición, ordenando los planos en el montaje."],
  explora:"<p>¿Cómo mostrarías todo lo que haces en un día entero (24 horas) en solo 2 minutos? ¿Y cómo contarías a una cocinera o un cocinero hábil que prepara unas ricas empanadas, desde la masa hasta la mesa? La respuesta es la <b>elipsis temporal</b>: omitir lo que no es importante para que el espectador complete el salto por sí mismo. Tu misión es <b>crear tu propia secuencia</b>, de no más de 2 minutos, con la elipsis temporal como protagonista.</p><p>Piensa en acciones o procesos que tarden mucho tiempo en la vida real y luego aplica la elipsis: un día completo, una planta que crece, una habitación que se recoge, una receta, una mañana de instituto, una construcción, una partida, el estudio de una semana de exámenes…</p><h5>Tu caja de herramientas para mostrar el paso del tiempo</h5><ul><li><b>Objetos que cambian:</b> comida que se consume, una vela que se gasta, un vaso que se vacía, un reloj o un calendario, una planta, un montón de papeles.</li><li><b>Vestuario y aspecto:</b> cambios de ropa, de peinado, de cansancio o de suciedad en los personajes.</li><li><b>La luz:</b> amanecer, mediodía, atardecer y noche; sombras que se mueven, lámparas encendidas.</li><li><b>Planos de apoyo:</b> primeros planos y planos detalle de relojes, ventanas o manos que ayudan a «saltar» en el tiempo.</li><li><b>Transiciones:</b> el corte directo, el fundido a negro y el encadenado son los más habituales para marcar un salto temporal.</li><li><b>El sonido:</b> una música que avanza, un despertador, los ruidos de la calle que cambian a lo largo del día.</li></ul><h5>Programas para montar: seguros y sin registro</h5><ul><li><b>Ordenador:</b> <b>Kdenlive</b> es libre y gratuito, no pide cuenta, no pone marca de agua y tus archivos se quedan en tu equipo. Es el que se trabaja en la unidad 6. Otras opciones libres: <b>Shotcut</b> y <b>OpenShot</b>.</li><li><b>iPhone o iPad:</b> <b>iMovie</b>, gratuita y sin crear cuentas nuevas. Se descarga solo desde la tienda oficial.</li><li><b>Android:</b> graba con el móvil y pasa los vídeos al ordenador para montarlos con Kdenlive. No recomendamos instalar editores desconocidos ni archivos APK de fuera de la tienda oficial.</li></ul><p><b>Antes de instalar nada:</b> evita aplicaciones que te obliguen a registrarte, que pongan marca de agua o que pidan permisos que no necesitan. Algunas apps de edición muy populares recopilan datos con fines publicitarios: consulta con tu profesora antes de usarlas. Y recuerda pedir permiso a todas las personas que aparezcan en tu vídeo.</p>",
  pasos:["<b>Escribe una historia breve.</b> Recomendable que no pase de dos párrafos. En ella, mediante imágenes y saltos temporales, se tiene que ver mucho tiempo condensado en pocas palabras.","<b>Prepara el paso del tiempo.</b> Antes de filmar, piensa con cuidado en los objetos que usarás, los cambios de vestuario, el aspecto de los personajes y los cambios de luz que harán evidente el paso del tiempo.","<b>Filma los planos de tu secuencia.</b> Puedes grabarlos en el orden que quieras: será en el montaje donde les des el orden final. Graba también algún plano de apoyo (detalles, relojes, ventanas) por si te hace falta.","<b>Monta tu secuencia final.</b> Con un programa de edición, ordena los planos, ajusta los cortes y elige las transiciones. ¡Recuerda que el paso del tiempo debe ser el protagonista! La pieza no puede superar los 2 minutos.","<b>Revisa y exporta.</b> Mírala entera como si no la conocieras: ¿se entiende que ha pasado tiempo? Evalúate con la rúbrica y exporta el vídeo en formato MP4."],
  entrega:"Sube a AULES el vídeo (máximo 2 minutos, en MP4) y un documento con la historia escrita (máximo dos párrafos), nombrados «Apellidos, Nombre A2.5». Si el vídeo pesa demasiado y lo subes a una plataforma con enlace, incluye ese enlace en el documento y también en el apartado de Comentarios de la entrega en AULES, y comprueba antes que cualquier persona que lo reciba puede verlo.",
  rub:[
   ["Idea e historia escrita","Historia original y clara, en dos párrafos como máximo, pensada para condensar mucho tiempo","Historia correcta, con alguna imprecisión","Historia confusa o que no necesita elipsis","Sin historia escrita"],
   ["Elipsis temporal","Se entiende perfectamente que ha pasado tiempo y se omite lo prescindible","Se entiende el paso del tiempo, con algún salto poco claro","El tiempo se muestra casi entero o los saltos desorientan","No hay elipsis temporal"],
   ["Recursos para marcar el tiempo","Objetos, vestuario, luz y sonido cuidados que refuerzan el paso del tiempo","Usa varios recursos con eficacia irregular","Usa un solo recurso o de forma poco clara","Sin recursos que marquen el tiempo"],
   ["Planos y continuidad","Planos variados, bien encuadrados y con raccord dentro de cada momento","Planos correctos con algún fallo de raccord o encuadre","Planos repetitivos o con varios fallos","Planos inservibles"],
   ["Montaje y transiciones","Cortes limpios, ritmo adecuado y transiciones al servicio de la elipsis","Montaje correcto con algún corte o transición mejorable","Montaje irregular o transiciones sin intención","Montaje confuso"],
   ["Duración y entrega","Dura 2 minutos o menos, en MP4, bien nombrado y con la historia incluida","Entrega correcta con un pequeño fallo","Se pasa de duración o falla el nombre o el formato","Entrega fuera de formato o imposible de ver"]],
  amp:["Reto extra: incluye un match-cut o un encadenado que una dos momentos distintos por su forma, su color o su movimiento."]}];
 if(!r.some(b=>b[0]==="act"&&/A2\.5/.test(b[1])))r.splice(iA>=0?iA+1:r.length,0,act);
 const t="Realiza la actividad A2.5 (creando con la elipsis temporal), un vídeo de dos minutos como máximo, y evalúalo con su rúbrica.";
 const ia=u.actividades.findIndex(x=>/actividad A2\.4/.test(x));
 if(!u.actividades.includes(t))u.actividades.splice(ia>=0?ia+1:u.actividades.length,0,t);
})();

/* v67: unidad 2 — actividad A2.6 «Crucigrama audiovisual» */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 if(r.some(b=>b[0]==="act"&&/A2\.6/.test(b[1])))return;
 const cel="width:24px;height:24px;border:1px solid var(--line);padding:0;text-align:center;font-size:.8rem;position:relative;background:var(--card)";
 // Plantilla en blanco 13 x 13
 let vacia='<div style="overflow-x:auto;margin:.5rem 0"><table style="border-collapse:collapse;table-layout:fixed" aria-label="Cuadrícula en blanco de 13 por 13 casillas"><tbody>';
 for(let i=0;i<13;i++){vacia+="<tr>";for(let j=0;j<13;j++)vacia+=`<td style="${cel}">&nbsp;</td>`;vacia+="</tr>";}
 vacia+="</tbody></table></div>";
 // Ejemplo resuelto: ELIPSIS (vertical), PLANO (horizontal), TOMA (vertical)
 const G=[7,5],L={};const put=(w,r0,c0,dv)=>[...w].forEach((ch,i)=>L[(r0+(dv?i:0))+","+(c0+(dv?0:i))]=ch);
 put("ELIPSIS",0,0,true);put("PLANO",3,0,false);put("TOMA",2,4,true);
 const num={"0,0":1,"2,4":2,"3,0":3};
 let ej='<div style="overflow-x:auto;margin:.5rem 0"><table style="border-collapse:collapse" aria-label="Ejemplo de crucigrama resuelto con tres palabras"><tbody>';
 for(let i=0;i<G[0];i++){ej+="<tr>";for(let j=0;j<G[1];j++){const k=i+","+j,ch=L[k];
  ej+=ch?`<td style="${cel};font-weight:700">${num[k]?`<sup style="position:absolute;left:2px;top:0;font-size:.55rem;font-weight:400">${num[k]}</sup>`:""}${ch}</td>`:`<td style="width:24px;height:24px;border:0"></td>`;}ej+="</tr>";}
 ej+="</tbody></table></div>";
 const plant='<div class="tw"><table><thead><tr><th>Nº</th><th>H / V</th><th>Palabra</th><th>Definición (sin decir la palabra)</th></tr></thead><tbody>'
  +'<tr><td>1</td><td>V</td><td>ELIPSIS</td><td>Salto que omite un trozo de tiempo o de espacio en el relato.</td></tr>'
  +'<tr><td>2</td><td>V</td><td>TOMA</td><td>Cada intento de grabar un mismo plano.</td></tr>'
  +'<tr><td>3</td><td>H</td><td>PLANO</td><td>Lo que ves entre un corte y el siguiente.</td></tr>'
  +'<tr><td>4</td><td></td><td></td><td></td></tr><tr><td>5</td><td></td><td></td><td></td></tr></tbody></table></div>';
 const act=["act","Actividad A2.6. Crucigrama audiovisual",{
  chip:"Unidad 2 · Imagen y Sonido",
  nota:"una buena definición explica sin decir la palabra: si alguien la lee sin la solución, tiene que poder adivinarla.",
  obj:["Repasar y usar con precisión el vocabulario de las unidades 1 y 2.","Redactar definiciones claras y escritas con tus propias palabras.","Diseñar una cuadrícula en la que las palabras se crucen correctamente."],
  explora:"<p>Tu misión es <b>crear un crucigrama</b> con las palabras que ya dominas del lenguaje audiovisual. Quien lo resuelva tendrá que repasar la unidad sin darse cuenta. Puedes <b>ayudarte del glosario</b> de esta unidad (menú lateral) y de tus apuntes para elegir palabras, pero las definiciones deben ir <b>con tus palabras</b>, no copiadas.</p>"
   +"<h5>Mínimos que debe cumplir</h5><ul>"
   +"<li><b>Palabras:</b> al menos <b>15</b>, de 3 letras o más, y <b>12 de ellas cruzadas</b> con otra.</li>"
   +"<li><b>Temas:</b> al menos <b>2 palabras de cada bloque</b>: escala de plano y encuadre · angulación y movimiento · continuidad (raccord, elipsis, eje…) · transiciones y montaje.</li>"
   +"<li><b>Cuadrícula:</b> una letra por casilla, sin tildes, espacios ni guiones, y todas las palabras unidas en un solo bloque.</li>"
   +"<li><b>Definiciones:</b> una por palabra, de <b>15 palabras como máximo</b>, sin incluir la palabra ni otra de su misma familia.</li>"
   +"<li><b>Pistas:</b> numeradas y separadas en <b>Horizontales</b> y <b>Verticales</b>.</li></ul>"
   +"<h5>Cómo se construye un buen crucigrama</h5><ul>"
   +"<li><b>Empieza por lo largo:</b> coloca primero la palabra más larga y ve cruzando las demás por las letras que comparten.</li>"
   +"<li><b>Cruces:</b> las vocales (A, E, I, O) ayudan mucho a cruzar. Evita dejar palabras sueltas.</li>"
   +"<li><b>Definir bien:</b> usa una función («Lo que…», «Cuando…»), un ejemplo o una pista de uso; evita definiciones vagas como «Cosa del cine».</li>"
   +"<li><b>Prueba final:</b> pide a una persona que lo resuelva sin ayuda y corrige las pistas que no entienda.</li></ul>"
   +"<h5>Plantilla 1: ejemplo resuelto</h5><p>Fíjate en los números y en cómo comparten letra: la <b>P</b> de ELIPSIS es también la de PLANO, y la <b>O</b> de PLANO es la de TOMA.</p>"+ej
   +"<h5>Plantilla 2: lista de palabras y definiciones</h5><p>Copia esta tabla y complétala con tus palabras antes de dibujar la cuadrícula.</p>"+plant
   +"<h5>Plantilla 3: cuadrícula en blanco (13 × 13)</h5><p>Puedes copiarla en un documento, en Canva, en una hoja de cálculo o dibujarla en papel y escanearla.</p>"+vacia
   +"<p><b>Herramientas (opcionales):</b> puedes hacerlo a mano o con un generador en línea que no pida cuenta, como <b>Crossword Labs</b> (crosswordlabs.com, en inglés). Ojo: sus crucigramas se publican de forma abierta, así que <b>no pongas datos personales</b> ni tu nombre en el título. Aunque uses un generador, tienes que revisar tú los cruces y las definiciones.</p>",
  pasos:["<b>Elige tus palabras.</b> Repasa el glosario y tus apuntes y selecciona 15 o más, cubriendo los cuatro bloques.","<b>Escribe una definición propia</b> para cada palabra en la lista (plantilla 2), sin decir la palabra.","<b>Construye la cuadrícula.</b> Empieza por la palabra más larga y cruza el resto por letras comunes (plantilla 3 o tu herramienta).","<b>Numera y ordena las pistas</b> en Horizontales y Verticales.","<b>Pruébalo.</b> Que otra persona lo resuelva sin ayuda y mejora lo que no se entienda."],
  entrega:"Sube a AULES un PDF con tres partes: el crucigrama en blanco y numerado, las pistas (Horizontales y Verticales) y la solución. Nómbralo «Apellidos, Nombre A2.6». Si lo haces en Canva u otra plataforma con enlace, incluye el enlace en el documento y en Comentarios de la entrega, y comprueba que cualquiera puede verlo.",
  rub:[
   ["Vocabulario y temas","Más de 15 palabras, bien elegidas y de los cuatro bloques","15 palabras de los cuatro bloques, alguna poco relevante","Menos de 15 palabras o faltan bloques","Pocas palabras o sin relación con la unidad"],
   ["Definiciones","Claras, propias, precisas y sin decir la palabra","Correctas, con alguna imprecisa o demasiado larga","Varias vagas, copiadas del glosario o con la palabra dentro","Incorrectas o ausentes"],
   ["Cruces y cuadrícula","Al menos 12 palabras cruzadas, todo unido y sin errores de letras","Cruces correctos con algún error menor","Varias palabras sueltas o errores de cruce","Cuadrícula inviable"],
   ["Pistas y presentación","Pistas numeradas, ordenadas en H y V y presentación limpia","Pistas correctas con algún fallo de orden o numeración","Numeración confusa o presentación descuidada","No se puede resolver por la presentación"],
   ["Comprobación y entrega","Probado por otra persona, con solución, PDF bien nombrado","Con solución y nombre correcto; sin prueba","Falta solución o el nombre no es el pedido","Entrega incompleta o fuera de formato"]],
  amp:["Reto extra: marca varias casillas y haz que, leídas en orden, formen una <b>palabra secreta</b> relacionada con el montaje.","Reto extra: define algunas palabras con un ejemplo de una película o serie que conozcas."]}];
 const iA=r.findIndex(b=>b[0]==="act"&&/A2\.5/.test(b[1]));
 r.splice(iA>=0?iA+1:r.length,0,act);
 const t="Realiza la actividad A2.6 (crucigrama audiovisual) con al menos 15 palabras de las unidades 1 y 2 y evalúalo con su rúbrica.";
 const ia=u.actividades.findIndex(x=>/actividad A2\.5/.test(x));
 if(!u.actividades.includes(t))u.actividades.splice(ia>=0?ia+1:u.actividades.length,0,t);
})();

/* v68: unidad 2 — montaje narrativo/expresivo (cuándo y vídeos), MRP/MRI explicados, historia del montaje detallada, vídeos sustituidos */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 const ix=fn=>r.findIndex(fn);
 const rep=(fn,nb)=>{const i=ix(fn);if(i<0)throw new Error("v68: no encontrado "+nb);return i;};
 const H=t=>b=>b[0]==="h"&&b[1].startsWith(t);
 const DEF=t=>b=>b[0]==="def"&&b[1]===t;

 // ===== 1) Dos grandes formas de montar: cuándo se usa cada una + vídeos =====
 let i=rep(b=>b[0]==="tabla"&&b[1][1]==="Montaje narrativo","tabla");
 r.splice(i,1,
  ["tabla",["","Montaje narrativo","Montaje expresivo"],[
   ["Qué busca","Contar una historia con claridad, asegurando la continuidad de la acción","Provocar una emoción o una idea en el espectador, mostrando los hechos desde la mirada del realizador"],
   ["Cómo une los planos","Uno tras otro, de forma lógica, para que el corte pase inadvertido","Por contraste, por choque o por comparación entre imágenes"],
   ["¿Cuándo se usa?","En casi todo el cine y la televisión de ficción, en series, noticias, documentales informativos o tutoriales: siempre que lo importante sea que el espectador <b>entienda</b> qué pasa, dónde y cuándo","Cuando se quiere <b>emocionar, impactar o transmitir una idea</b> más que contar los hechos: el clímax de una película, un videoclip, un anuncio, un tráiler, el cine de autor o de vanguardia, un recuerdo o un sueño"],
   ["Pregunta de quien monta","«¿Se entiende lo que pasa?»","«¿Qué quiero que sienta o piense quien lo ve?»"],
   ["Ejemplo","Una persecución que seguimos plano a plano sin perder el hilo","La escalera de Odesa de <i>El acorazado Potemkin</i>, que dilata el tiempo y golpea con imágenes"]]],
  ["tip","⚠️","Ojo","No son excluyentes. Una misma película usa el <b>montaje narrativo</b> la mayor parte del tiempo y reserva el <b>expresivo</b> para los momentos clave. Para decidir cuál usar, pregúntate: <b>¿necesito que se entienda o que se sienta?</b>"],
  ["p","<b>Mira y compara.</b> Primero una persecución montada para que no te pierdas, y después una escena montada para que sientas."],
  ["yt","SXThMXxnNMU","Montaje narrativo: la persecución de «Bullitt» (1968)",0],
  ["ul",["Qué observar: siempre sabes dónde está cada coche y hacia dónde va.","Los cortes pasan inadvertidos: cada plano continúa la acción del anterior.","Se alternan planos del interior y del exterior de los coches para contar con claridad quién persigue a quién."]],
  ["yt","JecXKK2rmCc","Montaje expresivo: la escalera de Odesa (El acorazado Potemkin, Eisenstein, 1925)",0],
  ["ul",["Qué observar: los planos <b>chocan</b> (botas que avanzan frente a rostros aterrados) y el tiempo se <b>dilata</b>: la escena dura más que en la realidad.","No importa tanto «qué pasa» como lo que provoca: horror, indignación, injusticia.","Eisenstein lo llama <b>montaje de atracciones</b>: lo verás con detalle en el apartado de teorías."]],
  ["p","<b>Una versión más moderna.</b> En <i>Los intocables</i> (Brian De Palma, 1987), la escena de la estación de tren es un homenaje directo a la escalera de Odesa: un cochecito de bebé baja las escaleras mientras el tiempo se ralentiza y los planos se alargan para aumentar la tensión."],
  ["yt","oxc0FiwY5dY","Montaje expresivo actual: la estación de «Los intocables» (1987)",0]
 );

 // ===== 2) Vídeos no disponibles: quitar cajas duplicadas y sustituir =====
 const a0=ix(H("A. Antecedentes")),a1=ix(b=>b[0]==="parte"&&/^5\./.test(b[1]));
 if(a0<0||a1<0)throw new Error("v68 limites");
 for(let k=a1-1;k>a0;k--)if(r[k][0]==="vlink")r.splice(k,1);
 u.videos=u.videos.filter(v=>!["_FrdVdKlxUk","vZ871wZd7UY"].includes(v[0]));
 const AP="A. Antecedentes: Modelo de Representación Primitivo (MRP)",BP="B. Montaje clásico o invisible: Modelo de Representación Institucional (MRI)";
 u.videos.push(["MTb_s0LNFmI","Viaje a la Luna (Méliès, 1902)",AP],["FoLxNeBI6BM","The Great Train Robbery (Porter, 1903)",AP],["A0qdqWHvq9k","La villa solitaria (D. W. Griffith, 1909)",BP]);
 const swap=(oldId,nid,tit)=>{const k=ix(b=>b[0]==="yt"&&b[1]===oldId);if(k>=0){r[k][1]=nid;r[k][2]=tit;}};
 swap("5_xcB0-y10E","MTb_s0LNFmI","Viaje a la Luna (Georges Méliès, 1902)");
 swap("r0oBQIWAfe4","FoLxNeBI6BM","The Great Train Robbery (Edwin S. Porter, 1903)");
 swap("YisiBXOWM8Y","A0qdqWHvq9k","La villa solitaria (D. W. Griffith, 1909): montaje paralelo");

 // ===== 3) A. Antecedentes: el MRP explicado =====
 const hA=ix(H("A. Antecedentes"));
 r.splice(hA+1,0,
  ["p","Entre 1895 y 1910, más o menos, el cine se parece mucho al <b>teatro filmado</b>. Los estudiosos (sobre todo Noël Burch) llaman a esta forma de contar <b>Modelo de Representación Primitivo (MRP)</b>. Estos son sus rasgos; en el apartado B verás cómo el modelo clásico los va dejando atrás."],
  ["ul",[
   "Frontalidad: los personajes actúan de cara a la cámara, como ante el público de un teatro; la cámara es una butaca fija.",
   "Exterioridad: el espectador mira desde fuera; ve lo que hacen los personajes, pero no entra en sus emociones.",
   "Distancia: la cámara se queda lejos (planos generales) y casi nunca se acerca a un rostro o a un objeto.",
   "Platitud visual: la imagen es plana, sin sensación de volumen ni de profundidad: decorados pintados, personajes alineados y luz uniforme.",
   "Autarquía: cada plano se basta a sí mismo; contiene una escena entera y se entiende sin el anterior ni el siguiente.",
   "Imagen centrífuga: la imagen «se escapa» hacia los lados; la acción no se organiza hacia el centro, los personajes entran y salen por los bordes del encuadre y la mirada no está guiada.",
   "Falta de cierre: las escenas terminan sin concluir con claridad y sin conectar causa y efecto con la siguiente; el relato queda «abierto»."]],
  ["tip","💡","Tip","Para reconocer el MRP, piensa en una obra de teatro grabada con una cámara fija desde el patio de butacas: todo se ve entero, de frente y de lejos."]);

 const set=(fn,txt)=>{const k=ix(fn);if(k<0)throw new Error("v68 def");r[k][2]=txt;};
 set(DEF("Hermanos Lumière"),"Auguste y Louis Lumière inventaron el cinematógrafo (1895). Cada película era <b>un solo plano fijo</b> de menos de un minuto, sin cortes, que registraba un trozo de realidad: obreros saliendo de una fábrica, un tren llegando a la estación. En 1896 Louis Lumière unió cuatro películas y se considera el <b>primer montaje</b>. Era un <b>montaje sintético</b>: toda la acción cabe dentro de un mismo plano y no hay control sobre ella.<br><b>Cómo reconocerlo:</b> cámara fija, frontal y lejana; cada plano es una escena completa (autarquía).<br><b>Para ver:</b> <i>La llegada del tren a la estación</i> (1896), justo aquí debajo.");
 set(DEF("Georges Méliès"),"Mago y director de teatro. Descubrió que si paraba la cámara, cambiaba algo en la escena y seguía grabando, al verlo una persona o un objeto se transformaba o desaparecía: es el <b>truco de sustitución</b>. Añadió sobreimpresiones, dobles exposiciones, maquetas, fundidos y encadenados. Sus películas son una sucesión de «cuadros» como en una obra de teatro: cada escena es un plano fijo, de frente y distante (<b>frontalidad</b>), con decorados pintados.<br><b>Cómo reconocerlo:</b> magia, fantasía y decorados teatrales.<br><b>Obra clave:</b> <i>Viaje a la Luna</i> (1902). <b>Hoy:</b> es el origen de los efectos especiales; Martin Scorsese le rinde homenaje en <i>La invención de Hugo</i> (2011).");
 set(DEF("Escuela de Brighton"),"Grupo de pioneros ingleses (James Williamson, G. A. Smith, A. Collings y Alfred Darling). A diferencia de Méliès, <b>cortaron la acción en varios planos</b>: movieron la cámara, la acercaron y la colocaron en distintos ángulos. Inventaron recursos que seguimos usando: el <b>primer plano</b> y el <b>plano detalle</b>, el <b>plano-contraplano</b>, el travelling dramático y el plano subjetivo (lo que ve el personaje). Así nace la <b>continuidad narrativa por medio de la fragmentación</b>: una escena se cuenta con varios planos que el espectador entiende como una sola acción.<br><b>Cómo reconocerlo:</b> primeros planos y cambios de plano dentro de una misma escena.<br><b>Ejemplo clásico:</b> <i>La lupa de la abuela</i> (Smith, 1900), donde se corta a lo que ve la niña con la lupa.");
 set(DEF("Edwin S. Porter"),"Operador y director de la productora de Edison. En <i>The Great Train Robbery</i> (1903) montó escenas filmadas en momentos y lugares distintos para formar una <b>unidad narrativa</b>: asalto, huida y persecución con intriga. Con ella inició el género del <b>western</b>. Alterna acciones que ocurren a la vez (<b>montaje alternado</b>) y usa la panorámica y el primer plano.<br><b>Detalle curioso:</b> la película acaba con un primer plano del bandido disparando directamente al espectador. Es una clara <b>huella de enunciación</b> (ver apartado B): el modelo clásico las eliminará.<br><b>Duración aproximada:</b> unos 12 minutos.");

 // ===== 4) B. Montaje clásico: MRP frente a MRI, huella de enunciación =====
 set(DEF("David W. Griffith"),"Cineasta estadounidense, figura clave del paso del MRP al MRI, y el primero en usar el montaje como <b>medio expresivo</b>. Alterna puntos de vista según la tensión dramática y usa el primer plano para mostrar emociones. Su gran aportación es el <b>montaje paralelo</b>: alternar dos acciones simultáneas en lugares distintos (unos ladrones asaltan una casa mientras el marido corre a salvarla) para crear <b>suspense</b>. Cuando las dos acciones acaban encontrándose, se habla de <b>montaje cruzado</b>, que subraya las relaciones de causa y de tiempo.<br><b>Para ver:</b> <i>La villa solitaria</i> (1909), unos 10 minutos.<br><b>Hoy:</b> el bautizo de <i>El Padrino</i> (1972) alterna la ceremonia con los asesinatos encargados por Michael Corleone; la persecución con rescate «en el último minuto» sigue siendo un clásico.");
 const nGr=ix(DEF("David W. Griffith"));
 r.splice(nGr+1,0,["nota","<i>El nacimiento de una nación</i> (1915), su obra más famosa, es técnicamente muy influyente, pero es una película <b>racista</b> que idealiza al Ku Klux Klan. Por eso el ejemplo para ver es otro. Conviene conocer las dos cosas: lo que aportó al lenguaje del cine y lo que la película defiende."]);
 set(DEF("André Bazin"),"Teórico francés (revista <i>Cahiers du cinéma</i>). Defiende que lo más valioso del cine es mostrar la realidad con respeto, en su espacio y su tiempo reales. Se apoya en tres ideas:<br><b>1. Montaje prohibido:</b> cuando lo esencial de una situación depende de que dos o más elementos estén <b>a la vez</b> en el mismo plano, no se debe cortar (si cortas, el espectador podría pensar que hay truco).<br><b>2. Transparencia:</b> si hay que cortar, que los planos discontinuos queden lo más disimulados posible mediante el raccord.<br><b>3. Plano secuencia y profundidad de campo:</b> un plano largo, sin cortes, con elementos nítidos tanto cerca como lejos de la cámara, deja que el espectador elija dónde mirar.<br><b>Ejemplo:</b> <i>Ciudadano Kane</i> (Orson Welles, 1941), con personajes nítidos en primer y último término. <b>Hoy:</b> <i>1917</i> (2019), que simula un único plano secuencia.");
 i=ix(b=>b[0]==="p"&&/^Cuenta los hechos de forma cronológica/.test(b[1]));
 r[i][1]="Cuenta los hechos de forma cronológica o con saltos al futuro (<b>flash-forward</b>) y al pasado (<b>flashback</b>), siempre con forma narrativa. Su rasgo principal es el <b>signo analítico</b>: dividir la escena en planos distintos (general, medio, primer plano…) unidos con continuidad. Su objetivo es <b>borrar la huella de enunciación</b>.";
 r.splice(i+1,0,
  ["clave","<b>Huella de enunciación.</b> Toda película la cuenta alguien: la cámara, el director, el montador. Las <b>huellas de enunciación</b> son las señales que delatan a ese «narrador»: un personaje que mira a cámara, un movimiento de cámara sin motivo, un corte brusco, un texto que explica. El montaje clásico las <b>esconde</b> para que el espectador sienta que la historia se cuenta sola y se olvide de la cámara, sentado «cómodamente» dentro de la historia."],
  ["ej","En una conversación clásica nadie mira a cámara y los cortes siguen las miradas de los personajes (plano-contraplano). Si un personaje se dirigiera al público, como en la serie <i>Fleabag</i> o en <i>Deadpool</i>, la huella de enunciación sería evidente. Recuerda también el disparo final de Porter."]);
 i=ix(b=>b[0]==="tabla"&&b[1][0]==="Modelo primitivo (MRP)");
 r[i]=["tabla",["Modelo primitivo (MRP)","Modelo institucional (MRI)","Qué cambia"],[
  ["Frontalidad","Supresión de frontalidad (escorzos)","Los personajes se colocan de perfil, de espaldas o en posición oblicua (<b>escorzo</b>): se gana volumen y se hace posible el plano-contraplano"],
  ["Exterioridad","Escalaridad (plano medio, primer plano y plano detalle)","Hay varios tamaños de plano y la cámara entra en la escena: vemos rostros, gestos y detalles"],
  ["Platitud visual","Mejoras técnicas (luz y objetivos)","La luz modelada y los objetivos dan volumen y profundidad a la imagen"],
  ["Autarquía","Continuidad","Los planos dependen unos de otros: el raccord enlaza acción, espacio y tiempo"],
  ["Distancia","Proximidad","La cámara se acerca para que el espectador se implique con los personajes"],
  ["Imagen centrífuga","Imagen centrípeta (centrado)","La composición se organiza hacia el centro del encuadre y guía la mirada hacia lo importante"],
  ["Falta de cierre","Clausura","Cada escena y la película terminan con sentido: causa, consecuencia y un final que cierra la historia"]]];

 // ===== 5) C. Vanguardias: explicar cada corriente y cada autor =====
 i=ix(b=>b[0]==="ul"&&/^Los ismos:/.test(b[1][0]));
 r[i][1]=[
  "Los ismos (cubismo y futurismo): vanguardias artísticas de principios del siglo XX que inspiraron a los cineastas. El <b>cubismo</b> rompe la perspectiva única y muestra un objeto desde varios puntos de vista a la vez (en el cine, fragmentar la realidad en planos). El <b>futurismo</b> exalta la velocidad, la máquina y el movimiento (en el cine, ritmo rápido y cortes veloces).",
  "Film d'Art (primera vanguardia francesa): Marcel L'Herbier, Louis Delluc, Abel Gance y Jean Epstein defienden que el cine es un arte con <b>lenguaje propio</b>, distinto del teatro y de la literatura, y que ese lenguaje está en el <b>montaje</b>, el <b>ritmo</b>, la <b>música</b> y la <b>poesía visual</b>. No la confundas con la productora Film d'Art de 1908, que filmaba obras de teatro. Para ver: <i>La glace à trois faces</i> (Epstein, 1927).",
  "Cine puro o filmes abstractos: Viking Eggeling, Hans Richter, Walter Ruttmann y Fernand Léger hacen películas <b>sin historia ni personajes</b>, solo con formas, líneas, luz y ritmo, como «música para los ojos» (Léger, <i>Ballet mécanique</i>, 1924). Trabajan la <b>arbitrariedad del significante</b>: el significante es la imagen o el sonido y el significado, lo que quiere decir; aquí no hay relación obligada, una forma significa lo que el autor decida y no tiene que parecerse a nada real.",
  "Formativismo teórico: Rudolf Arnheim y Béla Balázs son <b>teóricos</b>, no cineastas. Defienden que el cine es arte precisamente porque <b>no copia la realidad</b>, sino que la transforma con el encuadre, el montaje o el blanco y negro. Arnheim sostiene que las «limitaciones» del cine mudo (sin color ni sonido) obligan a crear; Balázs destaca el <b>primer plano</b> como descubrimiento de la expresión del rostro y de los objetos. Es la postura opuesta a la de Bazin."];
 set(DEF("Dziga Vertov"),"Cineasta soviético que defiende un cine sin actores, sin guion y sin decorados: el <b>cine-ojo</b>. Para él la cámara es un ojo más perfecto que el humano, capaz de captar la vida «desprevenida». Su manifiesto de los kinoks propone un <b>montaje integral</b> que organiza el material rodado en tres fases: inventario del material, observaciones del ojo humano sobre el tema y montaje central.<br><b>Cómo reconocerlo:</b> ciudades en movimiento, sobreimpresiones, cámara lenta y rápida, pantalla dividida y cortes muy rápidos.<br><b>Obra clave:</b> <i>El hombre de la cámara</i> (1929).");
 set(DEF("Lev Kuleshov"),"Cineasta y profesor soviético que fundó la primera escuela de montaje. Su <b>efecto Kuleshov</b> demuestra que un mismo plano adquiere <b>significados distintos</b> según el plano al que se une.<br><b>El experimento:</b> unió el mismo primer plano de un actor, con expresión neutra, con tres imágenes distintas: un plato de sopa, un ataúd y una mujer en un diván. El público creyó ver en su cara hambre, tristeza y deseo. El sentido nace de la <b>unión</b> de los planos y no de cada plano por separado (se cuenta así, aunque la película original se perdió).<br><b>Hoy:</b> es lo que hacemos al montar un vídeo: el orden de los planos cambia lo que el espectador entiende.");
 set(DEF("Vsévolod Pudovkin"),"El más narrativo de los directores soviéticos. Para él el montaje es la máxima expresión del cine y el filme no se rueda, sino que <b>se construye</b>: cada plano es un ladrillo que se coloca para levantar la historia. Usa el montaje para guiar la emoción y la atención del espectador con contrastes, paralelismos y símbolos, sin perder claridad (por eso es más «continuista» que Eisenstein).<br><b>Obra clave:</b> <i>La madre</i> (1926).");
 set(DEF("Serguéi M. Eisenstein"),"Convierte la vanguardia en una teoría sistemática. Concibe el <b>montaje como choque</b>: dos planos distintos chocan y producen un significado nuevo, frente al montaje transparente de Bazin.<br><b>Montaje de atracciones:</b> unir imágenes fuertes y agresivas que golpean la emoción del espectador (el «cine-puño», frente al «cine-ojo» de Vertov).<br><b>Montaje intelectual:</b> el sentido no está en los planos sino en las relaciones entre ellos; en <i>Octubre</i> compara a un político con un pavo real mecánico para que el espectador deduzca una idea.<br><b>Ejemplo:</b> en <i>El acorazado Potemkin</i> (1925), la escalera de Odesa alarga el tiempo y alterna las botas de los soldados con los rostros de la multitud; tres planos de leones de piedra parecen levantarse como símbolo de la rebelión.");
 i=ix(b=>b[0]==="tabla"&&b[1][0]==="Montaje institucional (MRI)");
 r[i]=["tabla",["Montaje institucional (MRI)","Eisenstein","Qué significa"],[
  ["Búsqueda de transparencia","Intervención directa","El montaje clásico se esconde; Eisenstein quiere que se note y que influya en el espectador"],
  ["Protagonista individual: el héroe","Protagonista colectivo: el pueblo","Un héroe con nombre (Griffith) frente al pueblo como protagonista (los marineros y los ciudadanos de <i>Potemkin</i>)"],
  ["Naturalización","Desnaturalización","Presentar lo que se cuenta como algo natural y sin costuras, frente a mostrar que está construido"],
  ["Sutura","Ausencia de sutura","La <b>sutura</b> es la «costura» que mantiene al espectador dentro de la historia: al ocultar los cortes y seguir las miradas, te identificas con los personajes. Sin sutura, los cortes se notan y te mantienen como espectador crítico"],
  ["Linealidad","Conflicto","Una historia que avanza en línea de causa y efecto frente a choques entre planos y entre ideas"],
  ["Clausura: fin de la historia en sí misma","Clausura relativa: esperanza de futuro","Un final cerrado que lo resuelve todo frente a un final que deja la esperanza o la tarea para el futuro"]]];

 // ===== 6) D. Segunda mitad del siglo XX =====
 set(DEF("Nouvelle Vague"),"Estilo emblemático de los años sesenta, surgido entre jóvenes cineastas franceses, muchos procedentes de la crítica o del documental. Rechazaban el cine académico y defendían la <b>espontaneidad</b>, el <b>rodaje en exteriores</b>, la improvisación y los actores nuevos. Destacan Truffaut, Rohmer y Godard.<br><b>Cómo reconocerlo:</b> cámara en mano, calles reales, luz natural y cortes que rompen el raccord a propósito.<br><b>Ejemplos:</b> en <i>Al final de la escapada</i> (Godard, 1960) aparece el <b>jump cut</b>, un corte que salta unos segundos dentro de un mismo plano; <i>Los 400 golpes</i> (Truffaut, 1959) termina con el protagonista mirando a cámara en un fotograma congelado. <b>Hoy:</b> el jump cut es el corte típico de los vídeos de YouTube.");
 set(DEF("Dogma 95"),"Movimiento danés nacido en Copenhague en 1995, con Lars von Trier y Thomas Vinterberg. Propone «luchar contra ciertas tendencias del cine actual» y ve en las nuevas tecnologías una democratización del cine. Su <b>voto de castidad</b> impone, entre otras, estas reglas: rodar en exteriores sin decorados ni accesorios añadidos, no separar sonido e imagen, <b>cámara en mano</b>, color sin iluminación especial, sin trucajes ni filtros, sin acción superficial, sin cambios temporales ni geográficos, sin cine de género, formato de 35 mm y sin que el director aparezca en los créditos.<br><b>Cómo reconocerlo:</b> imagen temblorosa, luz natural y sonido directo, con aspecto casi de documental.<br><b>Ejemplos:</b> <i>La celebración</i> (Vinterberg, 1998) y <i>Los idiotas</i> (Von Trier, 1998).");
 set(DEF("Montaje posmoderno"),"Nace a principios de los ochenta. Mezcla corrientes revisionistas y nuevos discursos como el videojuego, el cómic, el spot, el videoclip o la televisión. Se caracteriza por la <b>mezcla de géneros</b>, la <b>intertextualidad</b> (citar y homenajear otras obras), la parodia y la <b>narración fracturada</b> en el espacio y el tiempo.<br><b>Cómo reconocerlo:</b> ritmo muy rápido, saltos en el tiempo y guiños a otras películas.<br><b>Ejemplos:</b> <i>Pulp Fiction</i> (1994) cuenta su historia desordenada en el tiempo; <i>Scott Pilgrim contra el mundo</i> (2010) mezcla cine, cómic y videojuego.");

 // ===== 7) Glosario =====
 const G=u.glosario,has=t=>G.some(g=>g[0].toLowerCase()===t.toLowerCase());
 [["Autarquía","En el montaje primitivo, cualidad del plano que se basta a sí mismo: contiene una escena entera y no depende del anterior ni del siguiente."],
  ["Clausura","En el montaje clásico, cierre coherente de la escena y de la película, con causa, consecuencia y un final que resuelve la historia."],
  ["Falta de cierre","Rasgo del modelo primitivo: las escenas terminan sin concluir con claridad ni conectar causa y efecto con la siguiente."],
  ["Frontalidad","Colocación de los personajes de cara a la cámara, como ante el público de un teatro."],
  ["Huella de enunciación","Señal que delata que alguien cuenta la historia: mirada a cámara, movimiento sin motivo, corte brusco o texto explicativo. El montaje clásico las oculta."],
  ["Imagen centrífuga","Imagen en la que la acción se dispersa hacia los bordes del encuadre, con personajes que entran y salen, sin guiar la mirada hacia el centro."],
  ["Imagen centrípeta","Imagen compuesta hacia el centro del encuadre, que guía la mirada hacia lo importante."],
  ["Platitud visual","Imagen plana, sin volumen ni profundidad, propia del cine primitivo."],
  ["Sutura","En el montaje clásico, efecto de «costura» que mantiene al espectador dentro de la historia al ocultar los cortes y seguir las miradas de los personajes."],
  ["Montaje paralelo","Alternancia de dos acciones simultáneas en lugares distintos para crear suspense."],
  ["Jump cut","Corte que salta unos instantes dentro de un mismo plano y rompe el raccord; típico de la Nouvelle Vague."]
 ].forEach(g=>{if(!has(g[0]))G.push(g);});
 G.sort((a,b)=>a[0].localeCompare(b[0],"es"));
})();

/* v69: unidad 2 — vídeos: Viaje a la Luna alternativo, Odesa sin repetir, fragmento corto de Vertov */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 // Viaje a la Luna: otra versión + enlace de respaldo a Internet Archive
 const iL=r.findIndex(b=>b[0]==="yt"&&b[1]==="MTb_s0LNFmI");
 if(iL>=0){r[iL][1]="QYNMOrp8rO8";
  if(!r.some(b=>b[0]==="enlace"&&/LeVoyageDansLaLun/.test(b[1])))r.splice(iL+1,0,["enlace","https://archive.org/details/LeVoyageDansLaLun","Ver «Viaje a la Luna» (1902) en Internet Archive"]);}
 u.videos.forEach(v=>{if(v[0]==="MTb_s0LNFmI")v[0]="QYNMOrp8rO8";});
 // Odesa: ya está arriba; quitar el segundo vídeo
 const iO=r.findIndex(b=>b[0]==="yt"&&b[1]==="8ORUQvD6qyQ");
 if(iO>=0)r.splice(iO,1);
 u.videos=u.videos.filter(v=>v[0]!=="8ORUQvD6qyQ");
 const e=r.find(b=>b[0]==="def"&&b[1]==="Serguéi M. Eisenstein");
 if(e&&!/Para ver:/.test(e[2]))e[2]+="<br><b>Para ver:</b> la escalera de Odesa, en el apartado «¿Qué es el montaje?», más arriba.";
 // Vertov: fragmento corto en lugar de la película completa (más de 1 hora)
 const iV=r.findIndex(b=>b[0]==="yt"&&b[1]==="UDHgm-PpY2w");
 if(iV>=0){r[iV][1]="kIdZ8AD3jFQ";r[iV][2]="Fragmento de El hombre de la cámara (Vertov, 1929)";r[iV][3]=0;}
})();

/* v70: unidad 2 — Viaje a la Luna: vídeo aportado por Ana */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 const i=r.findIndex(b=>b[0]==="yt"&&b[1]==="QYNMOrp8rO8");
 if(i>=0)r[i][1]="tMOheYcb6MU";
 u.videos.forEach(v=>{if(v[0]==="QYNMOrp8rO8")v[0]="tMOheYcb6MU";});
})();

/* v75: actividad A2.5 — historia individual, vídeo en equipo de 2-3 personas, entrega y autoría */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 const b=r.find(x=>x[0]==="act"&&/A2\.5/.test(x[1]));
 if(!b)throw new Error("A2.5 no encontrada");
 const a=b[2];
 a.nota="la historia se escribe de forma individual, pero el vídeo se hace en equipo de 2 o 3 personas. Puedes grabar con el móvil, pero el montaje final debe hacerse con un programa de edición. La duración máxima es de 2 minutos.";
 a.obj=[
  "Escribir de forma individual una historia breve que condense mucho tiempo con una elipsis temporal.",
  "Compartir tu idea con tu equipo y elegir entre todos la mejor, incorporando ideas de las demás personas.",
  "Grabar y montar en equipo un vídeo de no más de 2 minutos en el que el paso del tiempo sea el protagonista.",
  "Hacer visible el paso del tiempo con objetos, vestuario, luz, planos y transiciones, y dejar en el vídeo una evidencia de vuestra autoría."];
 const marca='<h5>Tu caja de herramientas';
 const bloque='<h5>Cómo se trabaja: de la idea individual al vídeo en equipo</h5><ol>'
  +'<li><b>Fase individual.</b> Cada persona escribe su historia (dos párrafos como máximo) y la <b>entrega en AULES</b>.</li>'
  +'<li><b>Fase de equipo.</b> Os juntáis en equipos de <b>2 o 3 personas</b>. Cada integrante presenta su idea y, <b>entre todos, elegís la mejor</b>, añadiendo lo que os guste de las ideas de las demás personas.</li>'
  +'<li><b>Fase de producción.</b> Escribís la versión final, grabáis los planos y montáis el vídeo final (máximo 2 minutos).</li>'
  +'<li><b>Entrega del vídeo.</b> La sube a AULES <b>solo una persona del equipo: la primera por orden de lista</b>. En la entrega debe escribir los <b>nombres de las demás personas del equipo</b>.</li></ol>'
  +'<h5>Evidencia de autoría</h5><p>El vídeo tiene que demostrar que lo habéis hecho vosotros. Incluye <b>al menos una evidencia de autoría propia</b>: por ejemplo, <b>salir como personaje</b> (aunque sea de espaldas, con las manos o con la voz), un plano con un objeto o un lugar vuestro reconocible, o unos créditos finales con los nombres del equipo. Si alguien no quiere salir en imagen, puede aportar la voz, la música original o un elemento propio. Recuerda pedir permiso a todas las personas que aparezcan en el vídeo.</p>';
 if(!a.explora.includes("Evidencia de autoría")&&a.explora.includes(marca))a.explora=a.explora.replace(marca,bloque+marca);
 a.pasos=[
  "<b>Escribe tu historia (individual).</b> Recomendable que no pase de dos párrafos. Mediante imágenes y saltos temporales, se tiene que ver mucho tiempo condensado en pocas palabras. Súbela a AULES.",
  "<b>Poned las ideas en común (equipo de 2 o 3).</b> Leed las historias, elegid la mejor y mejoradla con ideas de todas las personas del equipo.",
  "<b>Preparad el paso del tiempo.</b> Antes de filmar, pensad con cuidado en los objetos, los cambios de vestuario, el aspecto de los personajes y los cambios de luz que harán evidente el paso del tiempo.",
  "<b>Filmad los planos de vuestra secuencia.</b> Podéis grabarlos en el orden que queráis: será en el montaje donde les deis el orden final. Grabad también algún plano de apoyo (detalles, relojes, ventanas) por si hace falta.",
  "<b>Montad el vídeo final.</b> Con un programa de edición, ordenad los planos, ajustad los cortes y elegid las transiciones. ¡Recordad que el paso del tiempo debe ser el protagonista! La pieza no puede superar los 2 minutos y debe incluir una evidencia de vuestra autoría.",
  "<b>Entregad.</b> La persona del equipo que aparezca primera por orden de lista sube el vídeo y anota en la entrega los nombres del resto del equipo."];
 a.entrega="Hay dos entregas en AULES. <b>1) Individual:</b> tu historia escrita (máximo dos párrafos), nombrada «Apellidos, Nombre A2.5 historia». <b>2) De equipo:</b> el vídeo (máximo 2 minutos, en MP4), que sube <b>solo la primera persona del equipo por orden de lista</b>, nombrado «Apellidos, Nombre A2.5 vídeo» con sus propios apellidos y nombre, e indicando en el texto de la entrega los <b>nombres de las demás personas del equipo</b>. Si el vídeo pesa demasiado y lo subes a una plataforma con enlace, incluye ese enlace en el apartado de Comentarios de la entrega en AULES, y comprueba antes que cualquier persona que lo reciba puede verlo.";
 const ru=a.rub;
 const ie=ru.findIndex(x=>x[0]==="Idea e historia escrita");
 if(ie>=0)ru[ie]=["Idea e historia escrita (individual)","Historia original y clara, en dos párrafos como máximo, pensada para condensar mucho tiempo, entregada en plazo","Historia correcta, con alguna imprecisión","Historia confusa o que no necesita elipsis","Sin historia escrita o fuera de plazo"];
 const id=ru.findIndex(x=>x[0]==="Duración y entrega");
 if(id>=0)ru[id]=["Duración y entrega","Dura 2 minutos o menos, en MP4, bien nombrado, lo sube la persona indicada y se indican los nombres del equipo","Entrega correcta con un pequeño fallo","Se pasa de duración o falla el nombre, el formato o la lista del equipo","Entrega fuera de formato o imposible de ver"];
 if(!ru.some(x=>x[0]==="Autoría y trabajo en equipo"))ru.splice(id>=0?id:ru.length,0,["Autoría y trabajo en equipo","Incluye una evidencia clara de autoría y se nota que integra ideas de todo el equipo","Hay evidencia de autoría, con poca integración de ideas","La autoría es dudosa o solo se refleja la idea de una persona","Sin evidencia de autoría"]);
 const t="Realiza la actividad A2.5 (creando con la elipsis temporal): escribe tu historia de forma individual y, después, graba y monta en equipo de 2 o 3 personas un vídeo de dos minutos como máximo; evalúalo con su rúbrica.";
 const ia=u.actividades.findIndex(x=>/actividad A2\.5/.test(x));
 if(ia>=0)u.actividades[ia]=t;
})();

/* v76: actividad A2.6 — se comparte por OneDrive y se entrega en blanco + resuelto de otra persona */
(function(){
 const u=CONTENIDO[2];
 const b=u.rico.find(x=>x[0]==="act"&&/A2\.6/.test(x[1]));
 if(!b)throw new Error("A2.6 no encontrada");
 const a=b[2];
 const bloque='<h5>Cómo se comparte y se resuelve</h5><ol>'
  +'<li><b>Guarda tu crucigrama en blanco</b> (cuadrícula numerada y pistas, sin la solución) en <b>OneDrive</b>.</li>'
  +'<li><b>Compártelo con permiso de edición</b> con otra persona de la clase, para que pueda escribir las respuestas en él. Lo más sencillo es hacerlo por parejas cruzadas: tú resuelves el suyo y esa persona resuelve el tuyo. Asegúrate de que todos los crucigramas tienen quien los resuelva.</li>'
  +'<li><b>Resuelve el crucigrama</b> que te hayan compartido, sin mirar el glosario más de lo necesario, y avisa a su autor o autora si alguna pista no se entiende.</li>'
  +'<li><b>Mejora tu crucigrama</b> con lo que te cuente quien lo ha resuelto: pistas confusas, cruces con errores o palabras que no ha podido encontrar.</li></ol>';
 const marca='<h5>Plantilla 1: ejemplo resuelto</h5>';
 if(!a.explora.includes("Cómo se comparte y se resuelve")&&a.explora.includes(marca))a.explora=a.explora.replace(marca,bloque+marca);
 a.explora=a.explora.replace("<li><b>Prueba final:</b> pide a una persona que lo resuelva sin ayuda y corrige las pistas que no entienda.</li>","<li><b>Prueba final:</b> otra persona de la clase lo resuelve sin ayuda (lo compartes por OneDrive) y corriges las pistas que no entienda.</li>");
 a.pasos=[
  "<b>Elige tus palabras.</b> Repasa el glosario y tus apuntes y selecciona 15 o más, cubriendo los cuatro bloques.",
  "<b>Escribe una definición propia</b> para cada palabra en la lista (plantilla 2), sin decir la palabra.",
  "<b>Construye la cuadrícula.</b> Empieza por la palabra más larga y cruza el resto por letras comunes (plantilla 3 o tu herramienta).",
  "<b>Numera y ordena las pistas</b> en Horizontales y Verticales. Guarda una copia en blanco (sin solución).",
  "<b>Compártelo en OneDrive con permiso de edición</b> con otra persona de la clase, para que lo resuelva.",
  "<b>Resuelve el crucigrama de otra persona</b> y mejora el tuyo con sus comentarios.",
  "<b>Entrega en AULES</b> tu crucigrama en blanco y el crucigrama que has resuelto de otra persona."];
 a.entrega="Sube a AULES <b>dos archivos</b> (PDF o el formato en que lo hayas hecho). <b>1) Tu crucigrama en blanco:</b> cuadrícula numerada y pistas (Horizontales y Verticales), sin la solución, nombrado «Apellidos, Nombre A2.6 en blanco». <b>2) El crucigrama que has resuelto de otra persona:</b> con las respuestas escritas, nombrado «Apellidos, Nombre A2.6 resuelto» e indicando en el texto de la entrega <b>de quién es</b>. Si lo has hecho en Canva u otra plataforma con enlace, escribe el enlace en el apartado de <b>Comentarios</b> de la entrega y comprueba que cualquiera puede verlo.";
 const ru=a.rub;
 const i=ru.findIndex(x=>x[0]==="Comprobación y entrega");
 if(i>=0)ru[i]=["Comprobación y entrega","Compartido en OneDrive, resuelto por otra persona, mejorado con sus comentarios; sube el crucigrama en blanco y el resuelto de otra persona, bien nombrados","Entrega correcta con un pequeño fallo (nombre, de quién es o falta el enlace)","Falta alguno de los dos archivos, o el resuelto está sin completar","Entrega incompleta o fuera de formato"];
 const ia=u.actividades.findIndex(x=>/actividad A2\.6/.test(x));
 if(ia>=0)u.actividades[ia]="Realiza la actividad A2.6 (crucigrama audiovisual) con al menos 15 palabras de las unidades 1 y 2, compártelo en OneDrive con otra persona para que lo resuelva, resuelve el suyo y evalúalo con su rúbrica.";
})();

/* v77: vídeos «Cómo se hicieron» (unidad 2) */
(function(){
 const u=CONTENIDO[2],v=u.videos,ap="Cómo se hicieron: el cine por dentro";
 const nuevos=[
  ["n_6OWFON7ZU","Titanic (1997): así se hizo",ap],
  ["Grh9x4mfXis","Titanic (1997): composición de efectos digitales (sub. español)",ap],
  ["YlDHdLT36Dw","Matrix (1999): el «bullet time»",ap],
  ["xN70T8qCcFM","Jurassic Park (1993): construyendo el animatronic de Rexy",ap],
  ["5Fr6MuZ0eFM","La guerra de las galaxias (1977): cómo se hizo",ap],
  ["z2h4qg0215Y","El Señor de los Anillos (2001): la perspectiva forzada que hizo pequeños a los hobbits",ap],
  ["OJ1JzYPjcj0","Avatar (2009): captura de movimiento",ap],
  ["vtRjKSiwv5U","Origen (2010): making of",ap],
  ["YjqViXJPvog","Gravity (2013): cómo se filmó",ap],
  ["yEULlTitcek","Mad Max: Furia en la carretera (2015): detrás de las cámaras",ap],
  ["mrzr9GRnBEI","1917 (2019): cómo se hizo el falso plano secuencia",ap]];
 nuevos.forEach(n=>{if(!v.some(x=>x[0]===n[0]))v.push(n)});
})();

/* v78: «Cómo se hicieron»: se quitan los vídeos no disponibles o antiguos y se ponen otros recientes */
(function(){
 const u=CONTENIDO[2],ap="Cómo se hicieron: el cine por dentro";
 const quitar=["Grh9x4mfXis","z2h4qg0215Y","yEULlTitcek","YjqViXJPvog","YlDHdLT36Dw","xN70T8qCcFM","5Fr6MuZ0eFM","OJ1JzYPjcj0","vtRjKSiwv5U"];
 u.videos=u.videos.filter(x=>!quitar.includes(x[0]));
 const nuevos=[
  ["7DDEvcMK3wY","Misión Imposible: Sentencia mortal (2023): detrás de las escenas",ap],
  ["5bPy4_F2kCo","El reino del planeta de los simios (2024): el detrás de cámaras",ap],
  ["oLnV8p_dIsU","Lo imposible (2012): efectos especiales del tsunami",ap],
  ["H8XUbh6Wtus","Lo imposible (2012): cómo se rodó el tsunami (corto)",ap],
  ["ESu5chHAvfA","La sociedad de la nieve (2023): detrás de cámaras de la avalancha",ap],
  ["0ca9EiA3wMo","Top Gun: Maverick (2022): cómo se rodaron las escenas de vuelo",ap],
  ["MH--BhQW24Y","Dune: Parte dos (2024): detrás de las cámaras en el desierto",ap],
  ["gHB6xAE1tmI","Oppenheimer (2023): la bomba atómica sin efectos digitales",ap],
  ["OADqt6KPf2o","Avatar: El camino del agua (2022): detrás de cámaras",ap]];
 nuevos.forEach(n=>{if(!u.videos.some(x=>x[0]===n[0]))u.videos.push(n)});
})();

/* v79: «Cómo se hicieron» (se quitan 2, se añaden vídeos de animación) y actividad A2.7 de cine fórum */
(function(){
 const u=CONTENIDO[2],ap="Cómo se hicieron: el cine por dentro";
 const quitar=["H8XUbh6Wtus","OADqt6KPf2o"];
 u.videos=u.videos.filter(x=>!quitar.includes(x[0]));
 [["VZ__r7MEFBs","Avatar: El camino del agua (2022): el detrás de cámaras",ap],
  ["pEAc1y_I1jE","Klaus (2019): un juego de luces en animación 2D",ap],
  ["PITNvuEV0Co","Spider-Man: Cruzando el Multiverso (2023): cómo se animó",ap],
  ["yASq1C7LSDI","Pinocho de Guillermo del Toro (2022): detrás de cámaras del stop motion",ap],
  ["kHnSjWFr6ec","¿Cómo se hacen las películas de animación 3D? (Disney y Pixar)",ap]
 ].forEach(n=>{if(!u.videos.some(x=>x[0]===n[0]))u.videos.push(n)});

 const r=u.rico;
 if(r.some(b=>b[0]==="act"&&/A2\.7/.test(b[1])))return;
 const ficha='<div class="tw"><table><thead><tr><th>Apartado</th><th>Qué tienes que anotar</th></tr></thead><tbody>'
  +'<tr><td><b>1. Ficha</b></td><td>Título, año y dirección. Género y, si lo ves, subgénero. ¿Ficción o no ficción? ¿Qué propósito tiene (narrativo, descriptivo, expositivo o argumentativo)?</td></tr>'
  +'<tr><td><b>2. Composición</b></td><td>Elige <b>una imagen</b> que recuerdes. Indica el motivo, el fondo y una regla de composición que se vea (centro de interés, tercios, espacio activo, líneas, enmarcado…). ¿Qué tipo de composición predomina y qué transmite?</td></tr>'
  +'<tr><td><b>3. Planos y ángulos</b></td><td>Elige <b>un plano</b> que te haya impactado: su escala (general, medio, primer plano…), su angulación (picado, contrapicado…) y el efecto que consigue en quien mira.</td></tr>'
  +'<tr><td><b>4. Movimiento y montaje</b></td><td>Un movimiento de cámara que recuerdes (panorámica, travelling, zoom…). ¿El montaje es más narrativo o más expresivo? ¿Notaste elipsis, transiciones o un montaje alternado? ¿Viste algún fallo de raccord?</td></tr>'
  +'<tr><td><b>5. Mensaje</b></td><td>Una figura retórica, un símbolo o una metáfora visual. ¿Qué quiere conseguir la película y cómo lo consigue?</td></tr>'
  +'<tr><td><b>6. Opinión crítica</b></td><td>¿Qué valores transmite? ¿Qué te ha parecido y por qué? Razona tu respuesta con al menos <b>dos conceptos</b> de las unidades 1 y 2.</td></tr></tbody></table></div>';
 const act=["act","Actividad A2.7. Cine fórum: analizo la película que hemos visto",{
  chip:"Unidades 1 y 2 · Imagen y Sonido",
  nota:"esta actividad sirve para cualquier película o cortometraje que veamos en clase. Mientras la ves, apunta ideas; al terminar, escribe tu reflexión con los conceptos de las unidades 1 y 2.",
  obj:["Aplicar a una película real los conceptos de las unidades 1 y 2: género, composición, planos, ángulos, movimiento y montaje.","Justificar con ejemplos concretos de la película lo que dices, en lugar de limitarte a «me gusta» o «no me gusta».","Desarrollar el sentido crítico: qué cuenta la película, cómo lo cuenta y qué valores transmite."],
  explora:"<p>Al final de la sesión de cine, dedica los últimos 10-15 minutos a rellenar esta <b>ficha de análisis</b>. No hace falta recordarlo todo: elige <b>una imagen</b> y <b>un plano</b> y analízalos bien. Es mejor un ejemplo claro que muchos vagos.</p>"+ficha
   +"<h5>Consejos para anotar mientras ves la película</h5><ul>"
   +"<li><b>Apunta tiempos:</b> si puedes, anota el minuto aproximado en el que ocurre lo que te llama la atención, para encontrarlo después.</li>"
   +"<li><b>Escribe palabras clave:</b> «contrapicado, rey», «panorámica, paisaje»… bastan dos o tres palabras que te recuerden la escena.</li>"
   +"<li><b>Mira cómo se cuenta:</b> no solo qué pasa, sino con qué plano, desde qué ángulo y con qué corte.</li></ul>"
   +"<h5>Cómo se hace una buena reflexión</h5><ul>"
   +"<li><b>Describe, interpreta, valora.</b> Primero qué ves, después qué significa y por último qué opinas.</li>"
   +"<li><b>Usa el vocabulario de la unidad</b> (consulta el glosario si lo necesitas), pero explícalo con tus palabras.</li>"
   +"<li><b>Argumenta.</b> Cada opinión lleva un «porque» y un ejemplo de la película.</li></ul>",
  pasos:["<b>Durante la película</b>, apunta en un papel palabras clave de las imágenes, planos y escenas que te llamen la atención.","<b>Al terminar</b>, elige una imagen y un plano y rellena los seis apartados de la ficha.","<b>Revisa</b> que has usado al menos dos conceptos de la unidad 1 y dos de la unidad 2, bien explicados.","<b>Comparte</b> con la clase, si hay tiempo, una de tus ideas: ¿coincide con la de tus compañeros y compañeras?"],
  entrega:"Entrega la ficha en el formato que indique el profesorado: en papel al terminar la sesión o en AULES, nombrada «Apellidos, Nombre A2.7» y con el título de la película. Extensión orientativa: una página.",
  rub:[
   ["Uso de los conceptos","Aplica con precisión al menos cuatro conceptos de las unidades 1 y 2","Aplica tres conceptos, con alguna imprecisión","Aplica uno o dos, con errores","No usa conceptos de la unidad"],
   ["Ejemplos de la película","Cada idea se apoya en un ejemplo concreto y bien descrito","La mayoría de ideas tienen ejemplo","Ejemplos vagos o genéricos","Sin ejemplos"],
   ["Opinión crítica","Razona su opinión y los valores de la película con argumentos propios","Opinión razonada, pero poco desarrollada","Opinión sin argumentos","Sin opinión"],
   ["Claridad y presentación","Ficha completa, ordenada y bien redactada","Completa, con algún fallo de orden o redacción","Incompleta o confusa","No se entiende o no se entrega"]],
  amp:["Reto extra: compara esta película con otra que hayamos visto y dime qué hace diferente el lenguaje audiovisual de cada una.","Reto extra: busca un fotograma de la película y analiza su composición con las diez reglas de la unidad 1."]}];
 const iA=r.findIndex(b=>b[0]==="act"&&/A2\.6/.test(b[1]));
 r.splice(iA>=0?iA+1:r.length,0,act);
 const t="Realiza la actividad A2.7 (cine fórum): tras ver una película en clase, rellena la ficha de análisis con los conceptos de las unidades 1 y 2 y evalúala con su rúbrica.";
 const ia=u.actividades.findIndex(x=>/actividad A2\.6/.test(x));
 if(!u.actividades.includes(t))u.actividades.splice(ia>=0?ia+1:u.actividades.length,0,t);
})();

/* v80: A2.5 — ajustes del móvil, editores para Android y tutoriales; A2.6 — PDF pesado */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 const a5=r.find(b=>b[0]==="act"&&/A2\.5/.test(b[1]));
 if(a5){
  const a=a5[2];
  const tips='<h5>Antes de grabar: ajustes básicos de la cámara del móvil</h5><ul>'
   +'<li><b>Limpia la lente</b> con un paño suave: una huella en el objetivo estropea todos los planos.</li>'
   +'<li><b>Graba en horizontal.</b> En vertical aparecen bandas negras a los lados al verlo en el ordenador o en clase.</li>'
   +'<li><b>Resolución y fotogramas:</b> en los ajustes de la cámara de vídeo elige <b>Full HD (1080p) a 30 fps</b>. El 4K pesa mucho y se hace lento al montar. Usa los <b>mismos ajustes en todos los planos</b>.</li>'
   +'<li><b>Activa la cuadrícula</b> (rejilla) para aplicar la regla de los tercios y mantener recto el horizonte.</li>'
   +'<li><b>Enfoque y exposición:</b> toca la pantalla sobre el motivo y, si tu móvil lo permite, mantén pulsado para <b>bloquear el enfoque y la luz</b>. Así no cambian a mitad del plano.</li>'
   +'<li><b>No uses el zoom digital:</b> pierde calidad. Acércate tú o usa la lente del móvil pensada para acercar.</li>'
   +'<li><b>Estabilidad:</b> apoya el móvil en una superficie, usa un trípode o pega los codos al cuerpo. Activa la estabilización de vídeo si existe.</li>'
   +'<li><b>Luz:</b> mejor luz natural y con la luz de lado o desde atrás de la cámara. Evita el contraluz si no lo buscas a propósito. Apaga el flash y los filtros de belleza.</li>'
   +'<li><b>Sonido:</b> acércate a quien habla, evita el viento y graba unos segundos de silencio para poder limpiar el ruido al montar.</li>'
   +'<li><b>Antes de empezar:</b> comprueba la batería y el espacio libre, y activa «No molestar» para que ninguna llamada interrumpa.</li>'
   +'<li><b>Margen de montaje:</b> empieza a grabar unos segundos antes de la acción y para unos segundos después. Graba también planos de apoyo.</li></ul>'
   +'<p>Más consejos de rodaje y montaje, de la secuencia «Producir, montar y compartir» del INTEF y Red.es: <a href="https://descargas.intef.es/recursos_educativos/RED_ES/04_Bachillerato/1/B_1_067_2025_1055/producir_montar_y_compartir_dar_vida_a_la_pieza_audiovisual.html" target="_blank" rel="noopener">abrir la guía</a>.</p>';
  const marca='<h5>Tu caja de herramientas';
  if(!a.explora.includes("ajustes básicos de la cámara del móvil")&&a.explora.includes(marca))a.explora=a.explora.replace(marca,tips+marca);
  const ini=a.explora.indexOf("<h5>Programas para montar");
  const prog='<h5>Programas para montar: gratuitos y sin registro</h5><ul>'
   +'<li><b>Ordenador:</b> <b>Kdenlive</b> es libre y gratuito, no pide cuenta, no pone marca de agua y tus archivos se quedan en tu equipo. Es el que se trabaja en la unidad 6. Otras opciones libres: <b>Shotcut</b> y <b>OpenShot</b>.</li>'
   +'<li><b>iPhone o iPad:</b> <b>iMovie</b>, gratuita y sin crear cuentas nuevas. Se descarga solo desde la tienda oficial.</li></ul>'
   +'<h5>Editores para móvil Android</h5>'
   +'<div class="tw"><table><thead><tr><th>App</th><th>Gratis</th><th>¿Pide cuenta?</th><th>Marca de agua</th><th>Cuidado con…</th></tr></thead><tbody>'
   +'<tr><td><b>VN Editor de vídeo</b></td><td>Sí</td><td>No es necesaria para editar</td><td>No</td><td>Si te ofrece iniciar sesión, omítelo.</td></tr>'
   +'<tr><td><b>CapCut</b></td><td>Sí, con funciones de pago</td><td>No es necesaria para editar</td><td>No</td><td>No inicies sesión con TikTok ni con Google, y no subas proyectos a su nube. Rechaza las plantillas y efectos premium.</td></tr>'
   +'<tr><td><b>InShot</b></td><td>Sí, con anuncios</td><td>No es necesaria</td><td>Sí, salvo que veas un anuncio o pagues</td><td>Es la opción menos cómoda: úsala solo si no puedes instalar las otras.</td></tr>'
   +'<tr><td><b>Editor de la galería</b></td><td>Sí, ya viene instalado</td><td>No</td><td>No</td><td>Solo para cortes sencillos; no sirve para montar varios planos con transiciones.</td></tr></tbody></table></div>'
   +'<p><b>Recomendamos empezar por VN.</b> Estos datos se han comprobado en las webs oficiales y en reseñas, pero las apps cambian sus condiciones: <b>mira lo que te pide al abrirla</b> antes de aceptar nada.</p>'
   +'<p><b>Normas para instalar:</b> descarga solo desde <b>Google Play</b>, nunca archivos APK ni versiones «Mod» o «Pro gratis» de otras webs, porque suelen llevar virus. No aceptes permisos que no necesitas (contactos, ubicación…). Si el vídeo pesa mucho para subirlo a AULES, expórtalo en <b>1080p o 720p a 30 fps</b>.</p>'
   +'<h5>Tutoriales para aprender a montar</h5><ul>'
   +'<li><a href="https://www.youtube.com/results?search_query=VN+video+editor+tutorial+espa%C3%B1ol+principiantes" target="_blank" rel="noopener">Tutoriales de VN en español</a></li>'
   +'<li><a href="https://www.youtube.com/results?search_query=CapCut+tutorial+espa%C3%B1ol+principiantes+m%C3%B3vil" target="_blank" rel="noopener">Tutoriales de CapCut en español</a></li>'
   +'<li><a href="https://www.youtube.com/results?search_query=InShot+tutorial+espa%C3%B1ol+principiantes" target="_blank" rel="noopener">Tutoriales de InShot en español</a></li>'
   +'<li><a href="https://www.youtube.com/results?search_query=Kdenlive+tutorial+espa%C3%B1ol+principiantes" target="_blank" rel="noopener">Tutoriales de Kdenlive en español</a></li></ul>'
   +'<p>Hay más en <a href="#/interes">Páginas de interés</a>. Busca tutoriales de pocos minutos y recientes: las apps cambian mucho el aspecto de los menús.</p>'
   +'<p><b>Antes de instalar nada,</b> evita aplicaciones que te obliguen a registrarte o que pidan permisos que no necesitan, y consulta con tu profesora si dudas. Y recuerda pedir permiso a todas las personas que aparezcan en tu vídeo.</p>';
  if(ini>=0)a.explora=a.explora.slice(0,ini)+prog;
 }
 const a6=r.find(b=>b[0]==="act"&&/A2\.6/.test(b[1]));
 if(a6&&!/PDF24/.test(a6[2].entrega))a6[2].entrega+=' <b>Si el PDF pesa demasiado para AULES,</b> puedes reducirlo con la herramienta «Comprimir PDF» de <a href="https://tools.pdf24.org/es/" target="_blank" rel="noopener">PDF24 Tools</a> (no subas documentos con datos personales).';
})();

/* v81: A2.5 — el reto extra suma 0,5 puntos (bonificación, máximo 10) */
(function(){
 const a5=CONTENIDO[2].rico.find(b=>b[0]==="act"&&/A2\.5/.test(b[1]));
 if(!a5)return;
 const a=a5[2];
 a.amp=["Reto extra (+0,5 puntos): incluye un match-cut o un encadenado que una dos momentos distintos por su forma, su color o su movimiento. Es voluntario: suma <b>0,5 puntos</b> a la nota de la actividad, sin pasar de 10, y no entra en la rúbrica. Un encadenado sin esa relación entre las dos imágenes no cuenta."];
})();

/* v82 (renumerada A3.6 en v84): unidad 3 — actividad A3.6 «Storyboard de una persecución» */
(function(){
 const u=CONTENIDO[3],r=u.rico;
 if(r.some(b=>b[0]==="act"&&/A3\.6/.test(b[1])))return;
 const celda="border:1px solid var(--line);padding:.4rem;vertical-align:top";
 const vacio='<div style="min-height:70px"></div>';
 const filas=[
  ['1','Ejemplo: el protagonista camina por el pasillo con la maleta','Plano entero','Normal','Travelling de acompañamiento','Pasos y ruedas de la maleta. Ambiente de aeropuerto.','Corte'],
  ['2',vacio,'','','','',''],['3',vacio,'','','','',''],['4',vacio,'','','','','']];
 const tabla='<div class="tw"><table><thead><tr><th>Nº</th><th>Dibujo</th><th>Plano (escala)</th><th>Ángulo</th><th>Movimiento</th><th>Acción y sonido</th><th>Transición</th></tr></thead><tbody>'
  +filas.map(f=>'<tr><td style="'+celda+'">'+f[0]+'</td><td style="'+celda+'">'+f[1]+'</td>'+f.slice(2).map(x=>'<td style="'+celda+'">'+(x||"&nbsp;")+'</td>').join("")+'</tr>').join("")
  +'</tbody></table></div>';
 const guion='<div class="box ej"><b>GUION</b><br><b>SECUENCIA 1. PASILLOS AEROPUERTO EXT. / DÍA</b><br>'
  +'El protagonista va andando por el pasillo con una maleta en la mano, se detiene y saca del bolsillo interior de la chaqueta un billete de avión, le da un beso sonriendo y se lo vuelve a guardar. El protagonista sigue caminando, le parece oír unos pasos tras él, se gira pero no ve a nadie. Acelerando el paso sube las escaleras, tropieza y se le cae la maleta escaleras abajo; se levanta, se ha hecho daño en el tobillo. Renqueante baja y recoge su maleta, algo le hace mirar hacia arriba, a unos metros de él está el antagonista observándole. El protagonista echa a correr como puede escaleras arriba, el antagonista le persigue. Tras unos instantes de persecución el protagonista llega al final de un pasillo, la única puerta que hay está cerrada y aunque intenta abrirla le resulta imposible. El antagonista gira la esquina y comienza a acercarse lentamente con cara de satisfacción; el protagonista, acorralado contra la pared, espera con desesperación la resolución inevitable.<br><b>FUNDE A NEGRO.</b></div>';
 const act=["act","Actividad A3.6. Storyboard de una persecución: el montaje narrativo",{
  chip:"Unidad 3 · Imagen y Sonido",
  nota:"un storyboard no es un dibujo bonito: es la forma de decidir, antes de rodar, qué plano pones, desde dónde y con qué corte. Si se entiende sin explicarlo, está bien hecho.",
  obj:["Convertir un guion literario en una secuencia de planos pensada para contar la historia con claridad (montaje narrativo).","Aplicar lo aprendido en las unidades 1, 2 y 3: composición, escala de plano, angulación, movimiento, continuidad y ritmo.","Reflejar la intención del montaje en dibujos, iconos y textos, de forma que cualquiera entienda la secuencia sin que se la expliques."],
  explora:"<p>A partir del <b>guion literario</b> de esta página, realiza <b>sobre papel el montaje narrativo de la secuencia</b>: lee el guion y elabora el <b>storyboard</b>, dibujando cada uno de los planos con los que tú contarías la historia. Toma como pauta lo aprendido en las unidades 1, 2 y 3 (recursos expresivos, técnicas del lenguaje audiovisual y guiones audiovisuales). Se utilizará la <b>plantilla facilitada por el profesorado</b> y se tendrán en cuenta las pautas y elementos explicados en las unidades, de modo que la intención del montaje quede reflejada en los dibujos, los iconos y los textos. Puedes usar <b>tantas páginas como necesites</b> para narrar la historia.</p>"
   +guion
   +"<h5>Antes de dibujar, decide</h5><ul>"
   +"<li><b>¿Cuántos planos necesitas?</b> Cada cambio de acción, de lugar o de punto de vista suele pedir un plano nuevo. No hay un número fijo: lo importante es que la historia se entienda.</li>"
   +"<li><b>¿Qué escala y qué ángulo cuentan mejor cada momento?</b> Piensa qué quieres que sienta quien mira: ¿cómo harías que el antagonista parezca amenazante? ¿Y que el protagonista parezca débil o acorralado?</li>"
   +"<li><b>¿Cómo muestras lo que no se ve?</b> El guion dice que el protagonista oye pasos, pero se gira y no ve a nadie. ¿Qué haces con el <b>fuera de campo</b> y el sonido?</li>"
   +"<li><b>¿Cómo mueves la cámara?</b> Un <b>travelling</b>, una <b>panorámica</b> o un plano fijo no transmiten lo mismo. Piensa cuándo conviene cada uno.</li>"
   +"<li><b>¿Cómo marcas el ritmo?</b> En una persecución, los planos suelen ser más cortos y los cortes más rápidos. ¿Cómo lo harías aquí? ¿Usarías un <b>montaje alternado</b> entre perseguido y perseguidor?</li>"
   +"<li><b>¿Cómo mantienes la continuidad?</b> Respeta la <b>ley del eje</b> y la dirección del movimiento: si el protagonista sale por un lado del encuadre, entra por el opuesto. Cuida los objetos: la maleta, el billete, la puerta.</li>"
   +"<li><b>¿Qué detalles cuentan más que una frase?</b> Fíjate en los objetos y gestos del guion (el billete, la maleta, el tobillo, la puerta cerrada) y piensa si merecen un plano detalle.</li></ul>"
   +"<h5>Plantilla orientativa</h5><p>Usa la plantilla facilitada por el profesorado. Si no la tienes, copia esta tabla en papel: una fila por plano, con el dibujo y las anotaciones. La primera fila es solo un ejemplo del formato.</p>"+tabla
   +"<h5>Cómo se dibuja un storyboard</h5><ul>"
   +"<li><b>Dibujos sencillos:</b> basta con figuras simples y claras. Se valora que se vea el encuadre, no el arte.</li>"
   +"<li><b>Marco rectangular</b> en cada viñeta, con la proporción de la pantalla (horizontal).</li>"
   +"<li><b>Flechas</b> para los movimientos de la cámara (una flecha dentro de la viñeta) y de los personajes.</li>"
   +"<li><b>Iconos y textos</b> debajo: número de plano, escala, ángulo, movimiento, sonido y transición.</li>"
   +"<li><b>Mismo personaje, mismo aspecto</b> en todos los planos: la ropa y los objetos deben coincidir.</li></ul>",
  pasos:["<b>Lee el guion dos veces.</b> La primera, para entender la historia. La segunda, para marcar cada acción y cada cambio de lugar o de punto de vista.","<b>Haz una lista de planos.</b> Decide cuántos necesitas y qué cuenta cada uno.","<b>Elige para cada plano</b> la escala, el ángulo y el movimiento de cámara, pensando en el efecto que buscas.","<b>Dibuja las viñetas</b> en la plantilla, con flechas para los movimientos.","<b>Escribe debajo de cada viñeta</b> el número de plano, la escala, el ángulo, el movimiento, la acción, el sonido y la transición.","<b>Revisa la continuidad:</b> eje, dirección de los movimientos, objetos y ropa. ¿Se entiende la secuencia sin explicarla?","<b>Entrega</b> todas las páginas en orden."],
  entrega:"Entrega todas las páginas del storyboard en un <b>único PDF</b> en AULES, nombrado «Apellidos, Nombre A3.6». Haz una foto o un escaneo con el móvil de cada hoja, <b>en orden y con buena luz</b>, de forma que se lea bien. Si el PDF pesa demasiado para AULES, puedes reducirlo con la herramienta «Comprimir PDF» de <a href=\"https://tools.pdf24.org/es/\" target=\"_blank\" rel=\"noopener\">PDF24 Tools</a> (no subas documentos con datos personales).",
  rub:[
   ["Interpretación del guion","Cubre todas las acciones del guion, en orden y sin añadir ni quitar nada importante","Cubre casi todas las acciones, con algún fallo menor","Omite varias acciones o cambia el orden","No se corresponde con el guion"],
   ["Escala y angulación","Elige cada escala y cada ángulo con intención y se entiende por qué","Escala y ángulo correctos, con poca justificación","Escalas y ángulos repetidos o poco coherentes","Sin escala ni ángulo indicados"],
   ["Movimiento y montaje narrativo","Aplica ritmo, alternancia de planos y movimientos de cámara que cuentan la persecución con claridad","Usa algún recurso de montaje, con ritmo irregular","Plano a plano sin una intención de montaje clara","No se aprecia montaje"],
   ["Continuidad","Respeta ley del eje, direcciones, objetos y vestuario","Continuidad correcta con algún fallo","Fallos de continuidad que confunden","No hay continuidad"],
   ["Dibujos, iconos y textos","Dibujos claros, con flechas e iconos, y anotaciones completas en cada plano","Dibujos y anotaciones correctos, con algún plano incompleto","Dibujos poco claros o anotaciones escasas","Sin dibujos o sin anotaciones"],
   ["Presentación y entrega","PDF ordenado, legible y bien nombrado","Entrega correcta con un fallo pequeño","Desordenado o con partes ilegibles","Entrega incompleta o fuera de formato"]],
  amp:["Reto extra: cuenta con una música o un sonido ambiente, e indica en cada plano qué suena y por qué.","Reto extra: haz un <b>animatic</b>. Fotografía tus viñetas y móntalas con un editor de vídeo, con la duración de cada plano y un sonido de ambiente."]}];
 const ix=r.findIndex(b=>b[0]==="act");
 r.splice(ix>=0?ix:r.length,0,act);
 const t="Realiza la actividad A3.6 (storyboard de una persecución): a partir del guion literario, dibuja los planos con los que contarías la historia y evalúala con su rúbrica.";
 if(!u.actividades.includes(t))u.actividades.unshift(t);
})();

/* v83: unidad 2 — actividad A2.8 «Modelos de montaje frente al MRP» (exposición en equipo) */
(function(){
 const u=CONTENIDO[2],r=u.rico;
 if(r.some(b=>b[0]==="act"&&/A2\.8/.test(b[1])))return;
 const celda="border:1px solid var(--line);padding:.4rem;vertical-align:top";
 const modelos=[
  ["Montaje clásico o invisible (MRI) y D. W. Griffith","Apartado B","Escalaridad, proximidad, continuidad y clausura. ¿Qué hace Griffith con la cámara que el MRP no hacía?","«La villa solitaria» (1909), en el apartado B"],
  ["André Bazin: realismo y transparencia","Apartado B","Distancia y autarquía. El plano largo de Bazin y el plano fijo del MRP ¿son lo mismo?","«Ciudadano Kane» (1941) o «1917» (2019)"],
  ["Dziga Vertov y el cine-ojo","Apartado C","Frontalidad y exterioridad. ¿Qué cambia cuando la cámara sale a la calle y se mueve?","«El hombre de la cámara» (1929), en el apartado C"],
  ["Lev Kuleshov y su efecto","Apartado C","Autarquía. En el MRP cada plano se basta solo; para Kuleshov el sentido nace de unir planos.","«El efecto Kuleshov», en el apartado C"],
  ["Vsévolod Pudovkin: el filme se construye","Apartado C","Autarquía y falta de cierre. ¿Qué papel tiene cada plano al «construir» la historia?","«La madre» (1926)"],
  ["Serguéi M. Eisenstein: el montaje como choque","Apartado C","Exterioridad y autarquía. ¿Cómo se provoca la emoción al chocar dos planos?","La escalera de Odesa («El acorazado Potemkin», 1925), en «¿Qué es el montaje?»"],
  ["Primeras vanguardias: «ismos», Film d'Art y cine puro","Apartado C","Platitud visual y teatro filmado. ¿Cómo defienden un lenguaje propio frente al teatro?","«Ballet mécanique» (1924) o «La glace à trois faces» (1927)"],
  ["Nouvelle Vague","Apartado D","Continuidad, raccord y final cerrado. ¿Qué reglas del cine clásico rompe a propósito?","«Los 400 golpes» (1959), en el apartado D, o «Al final de la escapada» (1960)"],
  ["Dogma 95","Apartado D","Cámara fija frente a cámara en mano, trucajes de Méliès frente a «sin trucajes». ¿Vuelve al origen o lo contrario?","«La celebración» (1998)"],
  ["Montaje posmoderno","Apartado D","Distancia, ritmo y clausura. ¿Cómo mira hoy el espectador comparado con el del MRP?","«Pulp Fiction» (1994) o «Scott Pilgrim contra el mundo» (2010)"]];
 const tModelos='<div class="tw"><table><thead><tr><th>Nº</th><th>Modelo</th><th>Dónde está</th><th>Pista para compararlo con el MRP</th><th>Ejemplo para analizar</th></tr></thead><tbody>'
  +modelos.map((m,i)=>'<tr><td style="'+celda+'">'+(i+1)+'</td><td style="'+celda+'"><b>'+m[0]+'</b></td><td style="'+celda+'">'+m[1]+'</td><td style="'+celda+'">'+m[2]+'</td><td style="'+celda+'">'+m[3]+'</td></tr>').join("")
  +'</tbody></table></div>';
 const act=["act","Actividad A2.8. Un modelo de montaje frente al cine primitivo: exposición en equipo",{
  chip:"Unidad 2 · Imagen y Sonido · En equipo",
  nota:"el MRP duró solo unos quince años (1895-1910), pero en ese tiempo el cine pasó de un solo plano fijo a contar historias con varios planos. Todo lo que viene después se entiende mejor si sabes de dónde partía.",
  obj:["Explicar con rigor un modelo o corriente de la teoría e historia del montaje (apartado 4 de esta unidad).","Compararlo con el Modelo de Representación Primitivo (MRP) a partir de sus rasgos y razonar qué cambia y por qué.","Ilustrarlo con un fragmento audiovisual analizado y exponerlo oralmente en equipo, con apoyo visual y en el tiempo asignado."],
  explora:"<p>Cada equipo (de <b>tres o cuatro</b> personas) recibe un <b>modelo</b> del apartado 4 y prepara una <b>exposición de 4 a 6 minutos</b> para la clase. La idea es que expliquéis el modelo y lo <b>comparéis con el MRP</b>: ¿qué rasgos del cine primitivo conserva, cuáles rompe y qué aporta de nuevo?</p>"
   +"<h5>Los modelos entre los que se elige</h5><p>Se reparten por sorteo o por elección, sin repetir. Lumière, Méliès, la Escuela de Brighton y Porter no se asignan: son el propio MRP (apartado A) y os servirán para comparar.</p>"+tModelos
   +"<h5>Cómo es la exposición (unos 5 minutos)</h5><ol>"
   +"<li><b>Presentación (30 s):</b> quiénes sois y qué modelo traéis.</li>"
   +"<li><b>El modelo (1 min 30 s):</b> época, personas o corriente, idea central sobre el montaje y recursos.</li>"
   +"<li><b>Comparación con el MRP (1 min 30 s):</b> al menos <b>cuatro rasgos</b> (frontalidad, exterioridad, distancia, platitud visual, autarquía, imagen centrífuga, falta de cierre). Para cada uno: cómo era en el MRP y qué cambia.</li>"
   +"<li><b>Ejemplo audiovisual (1 min):</b> un fragmento de <b>1 o 2 minutos</b> en el que se vea el modelo. Señalad dos o tres momentos concretos (un plano, un corte, un movimiento).</li>"
   +"<li><b>Conclusión (30 s):</b> qué aportó el modelo al lenguaje del cine y dónde lo vemos hoy.</li></ol>"
   +"<div class=\"box ej\"><b>💡 Tip:</b> si dudas de un rasgo del MRP, vuelve al apartado A de esta unidad. Para reconocerlo, piensa en una obra de teatro grabada con una cámara fija desde el patio de butacas.</div>"
   +"<h5>Cómo se evalúa</h5><p>La exposición se evalúa en equipo con la rúbrica de esta actividad (contenido, comparación con el MRP, ejemplo, expresión oral, soporte visual y trabajo en equipo). La profesora puede valorar de forma individual los aspectos orales.</p>",
  pasos:["<b>Reparto.</b> Elegid o sortead el modelo y repartid roles: coordinación y tiempo, contenido del modelo, comparación con el MRP y ejemplo audiovisual. <b>Todas las personas hablan</b> en la exposición.","<b>Estudiad el modelo</b> en el apartado 4 y anotad: época y lugar, personas o corriente, idea central sobre el montaje, recursos y una obra clave.","<b>Repasad el MRP</b> (apartado A) y completad la tabla de comparación de abajo con <b>al menos cuatro rasgos</b>.","<b>Elegid el fragmento</b> (1 o 2 minutos). Comprobad que se ve en YouTube y apuntad título, enlace y minutado. Anotad dos o tres cosas concretas que se vean (escala de plano, movimiento, corte) y relacionadlas con el modelo.","<b>Preparad la presentación en Canva</b>: como máximo 8 diapositivas, poco texto, imágenes y fotogramas con la <b>fuente citada</b>. La tabla de comparación va en una diapositiva.","<b>Ensayad con cronómetro</b> una vez, sin leer. Cuidad la voz, la mirada y el reparto de turnos.","<b>Exponed y responded</b> a las preguntas de la clase. Mientras escucháis a otros equipos, apuntad qué rasgo del MRP cambia cada modelo.","<b>Cierre de clase:</b> entre todos se completa una línea del tiempo con los modelos expuestos, de 1895 a hoy."],
  tabla:["Rasgo del MRP","Qué significa","En el modelo de vuestro equipo"],
  tablaF:[["Frontalidad","Los personajes actúan de cara a la cámara, como en el teatro",""],["Exterioridad","El espectador mira desde fuera, sin entrar en las emociones",""],["Distancia","La cámara está lejos y casi no se acerca",""],["Platitud visual","Imagen plana, sin volumen ni profundidad",""],["Autarquía","Cada plano se basta solo",""],["Imagen centrífuga","La acción se escapa por los bordes del encuadre",""],["Falta de cierre","Las escenas y el relato quedan abiertos",""]],
  entrega:"Un solo envío por equipo en AULES: el <b>PDF de la presentación</b> de Canva (con la tabla de comparación y el fragmento con su enlace y minutado) nombrado «Apellidos de los miembros A2.8», y el enlace de Canva en los comentarios si lo hay. La exposición se hace en clase el día indicado por la profesora.",
  rub:[
   ["Dominio y rigor del modelo (2 puntos)","Explica con precisión el contexto, la idea central y los recursos del modelo, con ejemplos fieles al apartado 4 y sin errores conceptuales","Explica bien el modelo aunque omite algún dato o recurso secundario","Explicación incompleta o superficial, con ideas importantes que faltan o errores","Desconocimiento profundo del modelo o se limita a leer el texto de la unidad"],
   ["Comparación con el MRP (2 puntos)","Compara con al menos cuatro rasgos del MRP, explica qué cambia en cada uno y por qué, y concluye qué aportó el modelo","Compara cuatro rasgos pero alguna comparación se queda en describir sin explicar qué cambia","Compara solo dos o tres rasgos o las comparaciones son vagas o confusas","No distingue el MRP del modelo o la comparación falta o es incorrecta"],
   ["Ejemplo audiovisual (1,5 puntos)","Fragmento adecuado de 1 o 2 minutos con título y minutado, y señala momentos concretos donde se ve el modelo","Fragmento adecuado con pocos momentos concretos señalados o algún dato sin indicar","El fragmento se relaciona poco con el modelo o se muestra sin análisis","El fragmento no corresponde al modelo o no se puede ver"],
   ["Claridad, estructura y transmisión (1,5 puntos)","Estructura clara (presentación, modelo, comparación, ejemplo y conclusión) y con palabras propias: la clase lo entiende y lo recuerda","Estructura correcta, con alguna transición brusca o detalles secundarios de más","Estructura confusa que cuesta seguir, o depende de leer","Sin estructura lógica: la clase no entiende la explicación"],
   ["Expresión oral y comunicación no verbal (1 punto)","Voz clara y modulada, contacto visual constante, sin apoyarse en notas y con postura segura","Tono y expresión correctos, aunque a ratos decae el volumen o se apoya demasiado en las notas","Volumen bajo o monótono, poco contacto visual, lectura continuada o inseguridad evidente","Expresión ininteligible o lectura total, sin preparación comunicativa"],
   ["Soporte visual y tiempo (1 punto)","Presentación de Canva con poco texto, imágenes claras y fuentes citadas, y se ajusta a los 4-6 minutos","Soporte correcto con exceso de texto o alguna imagen sin fuente, o ligero desajuste de tiempo","El soporte se lee literalmente o aporta poco, o se excede o se queda muy corto","No hay soporte visual utilizable o se ignora el tiempo asignado"],
   ["Trabajo en equipo y reparto (1 punto)","Todas las personas intervienen de forma equilibrada con roles claros y se nota el ensayo","Intervienen todas, con cierto desequilibrio, y coordinación correcta","Una o dos personas llevan casi todo el peso y hay descoordinación","Trabajo prácticamente individual o sin reparto"]],
  amp:["Prepara dos preguntas tipo test sobre tu modelo para que la clase las responda al final (en papel o con Kahoot).","Monta con un editor de vídeo un fragmento de 30 segundos que imite el estilo de tu modelo (por ejemplo, un plano fijo y frontal como en el MRP, o un jump cut como en la Nouvelle Vague)."]}];
 act[2].tabla=[act[2].tabla,act[2].tablaF];delete act[2].tablaF;
 const ix=r.findIndex(b=>b[0]==="act");
 r.splice(ix>=0?ix:r.length,0,act);
 const t="Realiza la actividad A2.8 (exposición en equipo): explica un modelo de la historia del montaje, compáralo con el MRP y evalúala con su rúbrica.";
 if(!u.actividades.includes(t))u.actividades.unshift(t);
})();

/* v84: actividades complementarias — AC1 «La bola negra» (página propia #/complementarias) */
var COMPLEMENTARIAS=(function(){
 const celda="border:1px solid var(--line);padding:.4rem;vertical-align:top";
 const tab=(cab,filas)=>'<div class="tw"><table><thead><tr>'+cab.map(x=>'<th>'+x+'</th>').join("")+'</tr></thead><tbody>'+filas.map(f=>'<tr>'+f.map(x=>'<td style="'+celda+'">'+x+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
 const calendario=tab(["Cuándo","Qué se hace","Cómo"],[
  ["Antes del cine","Carnet de espectador y caza del fallo","Individual"],
  ["Cine","Se ve la película. En la sala no se escribe ni se graba","Individual"],
  ["Al salir (24 h)","Ficha de memoria","Individual"],
  ["Sesión 1","Primera impresión, mapa de las tres épocas y elección del producto","Equipo"],
  ["Sesión 2","Autopsia de una escena","Equipo"],
  ["Sesión 3","Taller: creamos el producto","Equipo"],
  ["Sesión 4","Festival de la clase, premios y crítica personal","Equipo e individual"]]);
 const roles=tab(["Rol","Te fijas en…"],[
  ["👁️ Ojo","Escalas de plano, ángulos y composición: ¿qué planos se repiten y cuáles recuerdas?"],
  ["🎨 Pincel","Color, luz, vestuario y decorados de cada época."],
  ["✂️ Tijeras","Montaje: cómo se pasa de una época a otra, qué objetos o gestos conectan tiempos y cómo es el ritmo."],
  ["🎧 Oído","Música, silencios y sonidos de ambiente."],
  ["🔎 Detective","Símbolos: ¿qué representa la bola negra? ¿Qué objetos o colores significan algo más?"],
  ["📝 Guionista","Personajes, conflicto y estructura del relato en cada época."]]);
 const autopsia=tab(["Aspecto","Lo que observáis"],[
  ["Escena elegida (máximo 2 min) y minuto",""],["Número de planos y duración media",""],["Tres planos: escala, ángulo y movimiento",""],["Composición (regla, tipo de composición, color)",""],["Transiciones y continuidad (corte, encadenado, <i>match-cut</i>, raccord)",""],["Sonido y música (diegético o extradiegético; silencios)",""],["Efecto que busca la escena en quien mira",""],["Vuestro veredicto: ¿funciona y por qué?",""]]);
 const act=["Actividad AC1. «La bola negra»: del patio de butacas a la sala de montaje",{
  chip:"Complementaria · Imagen y Sonido · Individual y en equipo",
  nota:"«La bola negra» (Javier Calvo y Javier Ambrossi, España, 2026, 155 min) cuenta tres épocas —1931-32, 1937 y 2017— a partir de una obra inacabada de Federico García Lorca. Es una buena película para ver cómo el color, el sonido y el montaje cambian de una época a otra.",
  obj:["Ver la película con una misión de observación y analizarla con el vocabulario de las unidades 1 y 2.","Descubrir cómo están hechas las escenas: planos, composición, color, sonido y montaje.","Defender una opinión con argumentos y presentarla en equipo en el festival de la clase."],
  explora:"<p>Sois la <b>redacción de una revista de cine</b>. Después de ver la película tenéis que contestar a tres preguntas: <b>¿qué cuenta?</b>, <b>¿cómo lo cuenta?</b> y <b>¿merece la pena?</b> (con argumentos, no con «me ha gustado»).</p>"
   +"<h5>Calendario del proyecto</h5>"+calendario
   +"<div class=\"box ej\"><b>Normas de la sala y del debate:</b> móvil guardado y en silencio; en la sala no se graba ni se escribe (se memoriza y se anota al salir); se critica la idea y no a la persona; y no se cuenta el final a quien no la haya visto.</div>"
   +"<h5>1. Antes del cine: carnet de espectador</h5><p>Elige <b>un rol de observación</b> para ver la película y escribe dos expectativas: algo que esperas y algo que te da miedo que falle.</p>"+roles
   +"<div class=\"box ej\"><b>🔎 Reto secreto: la caza del fallo.</b> Los <b>fallos de raccord</b> (un objeto que cambia de sitio, una luz que no cuadra, un peinado distinto) existen en casi todas las películas. En «La bola negra» puede haber uno… o ninguno. Estate atento a un fallo de raccord o a un <b>anacronismo</b> (algo que no encaja con la época). No lo apuntes en sala: al salir anota <b>el minuto aproximado, qué ves en el plano A y qué cambia en el plano B</b>. Sin pruebas no cuenta. Premio: el «Ojo de lince» en el festival. Si nadie encuentra nada, también puntúa un informe razonado sobre un raccord <b>bien resuelto</b>.</div>"
   +"<h5>2. Al salir: ficha de memoria (en 24 horas)</h5><ul><li>La imagen que más me impactó (describe el plano).</li><li>El momento que más me emocionó o incomodó, y por qué.</li><li>Lo que he visto desde mi rol.</li><li>Caza del fallo: minuto, plano A y plano B.</li><li>Una pregunta para los directores.</li></ul>"
   +"<h5>3. Sesión 1: primera impresión y mapa de las tres épocas</h5><p>Se debaten frases polémicas en el <b>gradiómetro de opiniones</b> y cada equipo completa un mural con una columna por época (1931-32, 1937 y 2017): <b>color y luz, planos y movimiento, ritmo del montaje, sonido y música, y objeto o gesto que conecta</b>. Después anotad dos transiciones entre épocas y qué significan, y elegid vuestro producto.</p>"
   +"<h5>4. Sesión 2: autopsia de una escena</h5><p>Tres visionados de una escena de un máximo de 2 minutos: el primero para <b>mirar</b>, el segundo para <b>anotar plano a plano</b> y el tercero para <b>solo escuchar</b>, con la pantalla tapada.</p>"+autopsia
   +"<h5>5. Sesión 3: elegid el producto</h5><ul>"
   +"<li><b>A. La reseña:</b> vídeo o podcast de 1 min 30 s a 2 min, con 3 argumentos de lenguaje audiovisual, 1 sobre el mensaje o los valores y un veredicto claro.</li>"
   +"<li><b>B. La escena que falta:</b> guion de 1 página y storyboard de 6 viñetas (o vídeo de 2 min) con una misma situación en dos tiempos, recursos distintos en cada uno y un elemento que los conecte (un objeto, un gesto o un <i>match-cut</i>).</li>"
   +"<li><b>C. Así está hecha:</b> dossier en Canva de 6 a 8 páginas con ficha técnica, mapa de épocas, autopsia anotada de una escena, símbolos y mensaje, conclusión y fuentes.</li></ul>"
   +"<h5>6. Sesión 4: festival de la clase</h5><p>Cada equipo presenta en 3-4 minutos; se vota en papel (mejor idea, mejor sonido, mejor análisis, mejor trabajo en equipo y «Ojo de lince»; no se vota al propio equipo) y se cierra con una <b>crítica personal de 120-150 palabras</b>: una frase para enganchar, dos argumentos de lenguaje audiovisual con ejemplo, un argumento sobre el mensaje y tu veredicto de 0 a 5.</p>"
   +"<div class=\"box ej\"><b>📘 Mini glosario:</b> <b>raccord</b> es la continuidad entre planos (posición, vestuario, luz, movimiento, sonido). <b>Match-cut</b> es el corte que une dos planos por su forma, color o movimiento. <b>Elipsis</b> es un salto en el tiempo sin contarlo. <b>Diegético</b> es el sonido que existe en la historia y <b>extradiegético</b>, la música o voz que solo oímos nosotros.</div>"
   +"<p>📄 <a href=\"descargas/La-bola-negra-cuadernillo-alumnado.pdf\" target=\"_blank\" rel=\"noopener\">Descarga el cuadernillo del alumnado (PDF)</a> con las fichas para imprimir y rellenar.</p>"
   +"<div class=\"box ej\"><b>Si no puedes ir al cine:</b> el proyecto, la rúbrica y los plazos son los mismos para todo el mundo. Tu profesora te indicará cómo ver la película o sus fragmentos principales y trabajarás en un equipo mixto con el resto.</div>",
  pasos:["<b>Antes del cine:</b> elige tu rol, escribe tus dos expectativas y recuerda la caza del fallo.","<b>Al salir:</b> completa la ficha de memoria y entrégala por AULES en 24 horas.","<b>Sesión 1:</b> participa en el gradiómetro, completa con tu equipo el mapa de las tres épocas y elegid el producto A, B o C.","<b>Sesión 2:</b> haced la autopsia de una escena con los tres visionados y redactad el veredicto en cinco líneas.","<b>Sesión 3:</b> repartid roles (dirección, guion y documentación, imagen y edición, voz y portavoz) y cread el producto. Preparad una pregunta para los directores.","<b>Sesión 4:</b> presentad, coevaluad a los demás equipos y escribe tu crítica personal y tu autoevaluación."],
  entrega:"Cada persona entrega en AULES su <b>carnet y ficha de memoria</b> y, al final, su <b>crítica personal</b>. Cada equipo entrega <b>un solo envío</b> con el producto (PDF o enlace) y el mapa y la autopsia; lo sube la primera persona de la lista e indica los nombres del resto. Los fotogramas deben ser breves, con la fuente citada; no se sube la película. Pide permiso a quien aparezca en un vídeo o foto, y usa música propia o con licencia abierta.",
  rub:[
   ["Lenguaje audiovisual","Usa con precisión al menos 4 conceptos de las unidades 1 y 2, con ejemplos de la película","Usa 3 conceptos, con alguna imprecisión","Usa 1 o 2 conceptos, con errores","No usa vocabulario de la materia"],
   ["Argumentación","Defiende su opinión con argumentos razonados y ejemplos de la película","Opinión razonada, con pocos ejemplos","Opinión sin argumentos","Sin opinión"],
   ["Creatividad y calidad","Original, cuidado y con intención en imagen, sonido y diseño","Correcto, con poca originalidad","Descuidado o poco claro","No se entiende o no se entrega"],
   ["Trabajo en equipo","Reparto equilibrado y roles cumplidos","Colaboración correcta con algún desequilibrio","Colaboración irregular","Trabajo casi individual"],
   ["Presentación","Clara, en tiempo y atractiva","Correcta, con algún fallo","Confusa o fuera de tiempo","No presenta"],
   ["Fuentes y respeto","Fuentes citadas, permisos y derechos cuidados","Fuentes citadas con algún fallo","Citas incompletas","Sin citar o sin permisos"]],
  amp:["Reto extra: un fallo de raccord demostrado con minuto, plano A y plano B recibe una mención especial («Ojo de lince»)."]}];
 return [act];
})();

/* v85: unidad 3 — actividad A3.7 «Idea de cortometraje y regla de South Park» */
(function(){
 const u=CONTENIDO[3],r=u.rico;
 if(r.some(b=>b[0]==="act"&&/A3\.7/.test(b[1])))return;
 const celda="border:1px solid var(--line);padding:.4rem;vertical-align:top";
 const temas=["El amor y el desamor","La amistad y la traición","La libertad frente a la opresión","La justicia y la venganza","La muerte y el duelo","La soledad y la pertenencia","La identidad y la búsqueda de uno mismo","La familia y los secretos","El poder y la corrupción","La superación y el miedo","La desigualdad y la injusticia social","La naturaleza frente a la sociedad","La guerra y la paz","El paso del tiempo y la memoria","La ambición y sus consecuencias","El destino y el libre albedrío"];
 const preg=[["¿Qué mensaje te gustaría transmitir al espectador?","«Ante la adversidad la unión hace la fuerza», «la belleza física es temporal», «la amistad lo es todo»."],["¿Qué te gustaría expresar sobre la naturaleza humana?","«No sobrevive el más fuerte, sino el que mejor se adapta», «el ser humano no es malo por naturaleza», «las personas que no tienen nada que perder son peligrosas»."],["¿Qué preguntas te sueles hacer una y otra vez?","«¿Merecemos el amor verdadero?», «¿existe el libre albedrío o todo está determinado?», «¿los hombres y las mujeres pueden ser solo amigos?»"]];
 const tPreg='<div class="tw"><table><thead><tr><th>Pregunta para empezar</th><th>Ejemplos</th></tr></thead><tbody>'+preg.map(p=>'<tr><td style="'+celda+'"><b>'+p[0]+'</b></td><td style="'+celda+'">'+p[1]+'</td></tr>').join("")+'</tbody></table></div>';
 const ej=[["ORIGINAL","Ana se mira en el espejo de su dormitorio: a pesar de los nervios está satisfecha. Se gusta con el ajustado vestido negro. Mira la hora en el móvil. «Ha llegado el taxi», grita la compañera de piso. Ya en el taxi, de camino a la cita, Ana sonríe viendo a las parejas en la calle.","Es un planteamiento correcto, pero se queda plano: no hay obstáculos."],
  ["INICIO","Ana se mira en el espejo: a pesar de los nervios está satisfecha. Se gusta con el vestido negro. No le quita la etiqueta, la esconde como puede. Mira la hora en el móvil.",""],
  ["PERO","El taxi que había pedido aún no ha llegado.",""],["POR TANTO","Pide a la compañera de piso que le preste el coche.",""],
  ["PERO","La amiga advierte: el coche no está bien últimamente.",""],["POR TANTO","Le cuesta arrancar. Ana cree que no subirá la rampa del garaje, pero consigue ponerse en camino hacia la cita. Para ahorrar tiempo se dispone a cruzar el polígono industrial.",""],
  ["PERO","El coche la deja tirada en medio de la nada, en una calle solitaria.",""],["POR TANTO","Un conductor se para y la confunde con otra persona. Ana tiene una idea: le dice que su piso está cerca. El hombre acepta. Ana le da indicaciones hasta que ve la oportunidad de bajar del coche en un semáforo en rojo.",""],
  ["POR TANTO","Huye a la carrera, con el vestido ajustado y con tacones.",""],["POR TANTO","Cae al suelo y se rompe el vestido.",""],["POR TANTO","No podrá cambiarlo, pero ya lo arreglará más tarde. No muy lejos ve una parada de taxis…",""]];
 const tEj='<div class="tw"><table><thead><tr><th>Conector</th><th>Qué pasa</th></tr></thead><tbody>'+ej.map(e=>'<tr><td style="'+celda+'"><b>'+e[0]+'</b></td><td style="'+celda+'">'+e[1]+(e[2]?'<br><i>'+e[2]+'</i>':'')+'</td></tr>').join("")+'</tbody></table></div>';
 const act=["act","Actividad A3.7. Idea de cortometraje y regla de South Park (pero / por tanto)",{
  chip:"Unidad 3 · Imagen y Sonido · Individual",
  nota:"los creadores de la serie «South Park», Trey Parker y Matt Stone, dicen que entre dos escenas de una historia nunca debería ir «y entonces…». Deberían ir «<b>pero</b>» o «<b>por tanto</b>». Si cada escena es consecuencia de la anterior o la contradice, la historia no se detiene.",
  obj:["Formular la idea o sinopsis de un cortometraje a partir de un tema universal y de una intención propia.","Estructurar la idea en tres actos: planteamiento, nudo y desenlace.","Aplicar la regla «pero / por tanto» para convertir una secuencia plana en una cadena de conflictos y peripecias."],
  explora:"<p>Esta actividad se hace en <b>un único documento</b> con dos partes. En la primera creas tu <b>idea de cortometraje</b>; en la segunda aplicas a esa idea la <b>regla de South Park</b> para crear <b>nudos, conflictos, peripecias y catástrofes</b>.</p>"
   +"<h5>Parte 1. Idea de cortometraje</h5><p>Elige <b>un tema universal principal</b> de la lista y, si quieres, <b>uno o dos secundarios</b>. Con ellos escribe una <b>idea o sinopsis</b> de la historia que te gustaría contar.</p>"
   +"<ul>"+temas.map(t=>"<li>"+t+"</li>").join("")+"</ul>"
   +"<p>Puedes plantearte estas preguntas:</p>"+tPreg
   +"<div class=\"box ej\"><b>Estructura:</b> la sinopsis debe tener <b>tres actos</b> (tres párrafos): <b>planteamiento</b> de la idea principal, <b>nudo</b> y <b>desenlace</b>.</div>"
   +"<h5>Parte 2. Regla de South Park («pero… por tanto»)</h5><p>Entre un hecho y el siguiente, sustituye el «y entonces» por un <b>PERO</b> (algo se opone, aparece un obstáculo) o por un <b>POR TANTO</b> (consecuencia directa de lo anterior). Así la historia avanza por causas y efectos en lugar de ser una lista de sucesos.</p>"
   +"<h5>Ejemplo resuelto: una secuencia antes y después</h5>"+tEj
   +"<div class=\"box ej\"><b>💡 Tip:</b> escribe cada escena de tu sinopsis en una línea y pon entre ellas la palabra <b>PERO</b> o <b>POR TANTO</b>. Si solo te sale «y luego», esa escena aún no empuja la historia. Cambia el orden, añade un obstáculo o elimina la escena.</div>",
  pasos:["<b>Elige el tema universal principal</b> de la lista (y, si quieres, uno o dos secundarios) y apunta qué quieres decir sobre él, con ayuda de las tres preguntas.","<b>Escribe la sinopsis en tres actos</b> (tres párrafos): planteamiento, nudo y desenlace.","<b>Aplica la regla «pero / por tanto»</b> a tu idea: escribe la cadena de acontecimientos de un acto (o de toda la historia) con un conector entre cada dos hechos.","<b>Subraya o marca</b> los conflictos, las peripecias y el momento de mayor dificultad (la «catástrofe») que han aparecido al aplicar la regla.","<b>Revisa:</b> ¿hay algún «y entonces»? Sustitúyelo por un «pero» o un «por tanto». Si hace falta, ajusta la sinopsis de la parte 1."],
  entrega:"Entrega en AULES <b>un único documento</b> (PDF o Word) con la parte 1 y la parte 2, nombrado «Apellidos, Nombre A3.7». Esta idea te servirá como punto de partida para el guion de tu cortometraje.",
  rub:[
   ["Idea y tema universal","El tema universal está claro y la idea expresa un mensaje propio, original y bien definido","El tema y la idea son claros, aunque poco personales","La idea es confusa o no se relaciona bien con el tema","No hay idea o no se identifica el tema"],
   ["Estructura en tres actos","Planteamiento, nudo y desenlace bien diferenciados y proporcionados en tres párrafos","Los tres actos están, con algún desequilibrio","Faltan o se confunden dos de los actos","No se aprecia estructura"],
   ["Aplicación de la regla pero / por tanto","Todos los hechos se enlazan con «pero» o «por tanto» con sentido, sin «y entonces»","La mayoría de los conectores son correctos, con algún «y entonces»","Pocos conectores o usados sin causalidad","No aplica la regla"],
   ["Conflictos y peripecias","Aparecen obstáculos, giros y un momento de máxima dificultad que mantienen el interés","Hay obstáculos y algún giro, aunque poco desarrollados","Los conflictos son escasos o previsibles","La historia no tiene conflicto"],
   ["Redacción y presentación","Redacción clara, correcta y ordenada, en un único documento bien nombrado","Redacción correcta con fallos menores o algún detalle de entrega","Redacción poco clara o con muchos errores","Documento incompleto o fuera de formato"]],
  amp:["Reescribe una escena de tu película favorita con «pero / por tanto» y comprueba qué conectores usa realmente.","Aplica la regla a la idea de un compañero o una compañera y proponedle un «pero» que no haya pensado."]}];
 const ix=r.findIndex(b=>b[0]==="act");
 r.splice(ix>=0?ix:r.length,0,act);
 const t="Realiza la actividad A3.7 (idea de cortometraje y regla de South Park): escribe una sinopsis en tres actos y aplícale la regla «pero / por tanto».";
 if(!u.actividades.includes(t))u.actividades.unshift(t);
})();

/* v86: unidad 3 — vídeos nuevos, herramientas, planta de cámara, guion a una o dos columnas y fases de producción */
(function(){
 const u=CONTENIDO[3],r=u.rico;
 if(r.some(b=>b[0]==="h"&&/^B\. Las tres fases de una producción/.test(b[1])))return;
 const ix=f=>r.findIndex(f);
 // 1) vídeos
 const V=[["xKdz5Vp1D8g","Amar el cine 2: el guion","1. De la idea al guion"],["e6DzBapSXXI","Guion técnico para vídeo y planta de cámara (tutorial)","3. Tipos de guion: C. El guion técnico"],["U9XodE-rxe0","Cómo escribir un guion de cine en 6 pasos (curso de guion 1)","6. Cómo escribir tu guion paso a paso"]];
 V.forEach(v=>{if(!u.videos.some(x=>x[0]===v[0]))u.videos.push(v);});
 // 2) herramientas
 let i=ix(b=>b[0]==="p"&&/^Programas que se usan para guiones y storyboards/.test(b[1]));
 if(i>=0)r.splice(i,1,
  ["p","Para empezar basta con <b>papel y lápiz</b> o una plantilla de viñetas. Si prefieres hacerlo en digital, estas son opciones frecuentes:"],
  ["ul",["<b>Canva:</b> permite montar tu propia plantilla de storyboard con viñetas, imágenes y texto, y exportarla en PDF.","<b>Storyboard That:</b> web en inglés para crear storyboards arrastrando escenas, personajes y globos de texto. Su versión gratuita es limitada (unos dos storyboards por semana y solo las funciones básicas) y puede pedir una cuenta.","<b>Celtx:</b> programa para escribir guiones con el formato habitual del cine y desglose de escenas. Tiene una versión básica gratuita y otras funciones de pago.","Programas profesionales como <b>Final Draft</b> o <b>Fade In</b> suelen ser de pago: no los necesitas para esta unidad."]],
  ["tip","⚠️","Ojo","Las condiciones de estas herramientas cambian con frecuencia. Comprueba qué ofrece la versión gratuita antes de empezar y no subas datos personales ni imágenes de otras personas sin su permiso."]);
 // 3) guion a una o dos columnas (tras la tabla de formato del guion literario)
 i=ix(b=>b[0]==="tabla"&&b[1]&&b[1][0]==="Aspecto"&&b[1][1]==="Norma habitual");
 if(i>=0)r.splice(i+1,0,["def","Guion a una columna y a dos columnas","El <b>modelo americano</b> usa <b>una columna</b>: acciones y diálogos se escriben seguidos a lo largo de la página, y es el más habitual en el cine. El <b>modelo europeo</b> usa <b>dos columnas</b>: en una se escribe la imagen (acción) y en la otra el sonido (diálogos, música y ambientes). Se ve mucho en televisión, publicidad y guiones técnicos."]);
 // 4) planta de cámara (tras el guion técnico)
 i=ix(b=>b[0]==="h"&&b[1]==="C. El guion técnico");
 if(i>=0){const k=r.findIndex((b,j)=>j>i&&b[0]==="clave");
  r.splice(k+1,0,["def","Planta de cámara","Dibujo del escenario visto desde arriba, como el plano de una casa, en el que se marcan con iconos la posición de la <b>cámara</b>, de los <b>personajes</b> y del <b>micrófono</b>. Se añaden flechas para los desplazamientos y números para el orden de los planos. Sirve para decidir antes del rodaje dónde colocar cada cosa y para respetar el <b>eje de acción</b>."],
   ["tip","💡","Tip","No hace falta saber dibujar: con cuadrados, círculos y flechas basta. Tras dibujar la planta, comprueba que las cámaras quedan todas del mismo lado del eje."]);}
 // 5) fases de una producción (antes de la parte 6)
 i=ix(b=>b[0]==="parte"&&/^6\. Cómo escribir tu guion/.test(b[1]));
 if(i>=0)r.splice(i,0,
  ["h","B. Las tres fases de una producción"],
  ["p","Un audiovisual no empieza cuando se enciende la cámara. Pasa por tres fases, y el guion está en la primera."],
  ["tabla",["Fase","Qué se hace","Ejemplos"],[["<b>1. Preproducción</b>","Se define el proyecto, se calcula el presupuesto, se busca al equipo, las localizaciones y los permisos, y se planifica todo por escrito. Termina con el plan de rodaje.","Idea, guion, desglose, plan de rodaje, storyboard"],["<b>2. Producción</b>","Se rueda o graba siguiendo el plan y se vigila que todo vaya según lo previsto.","Rodaje, hoja de llamada, registro de tomas"],["<b>3. Postproducción</b>","Se monta la imagen, se sonoriza y se ajusta el color; después se entrega la obra y se hace un balance de plazos, costes y calidad.","Montaje (unidad 6), sonido (unidad 7), entrega"]]],
  ["clave","La preproducción es la fase más importante: lo que no se prevé en el papel se paga después en tiempo y esfuerzo durante el rodaje."]);
 // glosario
 [["Planta de cámara","Dibujo del escenario visto desde arriba con la posición de cámaras, personajes y micrófonos."],["Preproducción","Primera fase de una producción: planificación del proyecto antes del rodaje."],["Postproducción","Última fase de una producción: montaje, sonido, color y entrega."]].forEach(g=>{if(!u.glosario.some(x=>x[0]===g[0]))u.glosario.push(g);});
 u.glosario.sort((a,b)=>a[0].localeCompare(b[0],"es"));
})();

/* v88: unidad 3 reorganizada (hilo conductor, sin repeticiones, regla de South Park en el temario) + bloque oculto de actividades de aula */
(function(){
 const u=CONTENIDO[3],r=u.rico;
 if(r.some(b=>b[0]==="def"&&b[1]==="Regla de South Park (pero / por tanto)"))return;
 const F=f=>r.findIndex(f),T=x=>String(x).replace(/<[^>]+>/g,'');
 const s1=F(b=>b[0]==="parte"&&/^1\. De la idea/.test(b[1])),s3=F(b=>b[0]==="parte"&&/^3\. Tipos de guion/.test(b[1]));
 if(s1<0||s3<0)return;
 const seg=r.slice(s1,s3),G=f=>seg.find(f);
 const parte1=seg[0],p1=seg[1],defGuion=seg[2];
 const ol7=G(b=>b[0]==="ol"&&/^Idea\. El punto de partida/.test(T(b[1][0]))),fl7=G(b=>b[0]==="fl"&&b[1][0][0]==="De la idea al guion");
 const clave5=G(b=>b[0]==="clave"&&/^La idea temática no es lo mismo/.test(T(b[1]))),defDoc=G(b=>b[0]==="def"&&b[1]==="Documentación"),buscar=G(b=>b[0]==="buscar");
 const p12=G(b=>b[0]==="p"&&/^El argumento es el desarrollo de la idea/.test(T(b[1]))),clave13=G(b=>b[0]==="clave"&&/^La escena es un fragmento/.test(T(b[1])));
 const p14=G(b=>b[0]==="p"&&/^No todas las producciones necesitan/.test(T(b[1])));
 const parte2=G(b=>b[0]==="parte"&&/^2\. La estructura/.test(b[1])),p16=seg[seg.indexOf(parte2)+1],def17=G(b=>b[0]==="def"&&b[1]==="Estructura en tres actos"),actos=G(b=>b[0]==="actos"),tip19=G(b=>b[0]==="tip"&&/Las proporciones/.test(b[3]||""));
 const hA=G(b=>b[0]==="h"&&/^A\. Personajes y conflicto/.test(b[1])),hB=G(b=>b[0]==="h"&&/^B\. Tiempo, espacio/.test(b[1])),hD=G(b=>b[0]==="h"&&/^D\. Los tres actos/.test(b[1])),hE=G(b=>b[0]==="h"&&/^E\. Punto de vista/.test(b[1]));
 const iA=seg.indexOf(hA),iB=seg.indexOf(hB),iD=seg.indexOf(hD),iE=seg.indexOf(hE),iC=seg.findIndex(b=>b[0]==="h"&&/^C\. Del tema/.test(b[1]));
 const personajes=seg.slice(iA+1,iB),tiempo=seg.slice(iB+1,iC),nota28=G(b=>b[0]==="nota"&&/cortometraje/.test(b[1])),tresActos=seg.slice(iD+1,iE),punto=seg.slice(iE+1);
 if([ol7,fl7,clave5,defDoc,p12,clave13,p14,def17,hA,hB,hD,hE].some(x=>!x)||iC<0)return;
 const tiempoUl=tiempo.map(b=>b[0]==="ul"?["ul",b[1].filter(x=>!/^Punto de vista:/.test(T(x)))]:b);
 const celda="";
 const S=(t)=>["p","➡️ <b>Y ahora…</b> "+t];
 const ejemplo=["tabla",["Fase","Qué es","Ejemplo: «el reloj de la mentira»"],[
  ["1. Idea","La chispa inicial: una imagen, una situación o una pregunta","Un reloj que se para cada vez que alguien miente"],
  ["2. Tema","De qué trata la historia en el fondo","La honestidad"],
  ["3. Premisa (log line)","Una o dos frases con protagonista, objetivo y obstáculo; sirve para «vender» la historia","«Una alumna descubre un reloj que se para cuando alguien miente y debe decidir si usarlo para averiguar quién ha filtrado un secreto»"],
  ["4. Argumento (estructura)","Qué ocurre y por qué, en tres actos con sus puntos de giro","Acto 1: encuentra el reloj. Acto 2: lo usa y descubre más mentiras de las que quería saber. Acto 3: decide afrontar la verdad sin el reloj"],
  ["5. Sinopsis","La historia completa, con su final, en unas líneas. En un corto, hasta media página (unas 400 palabras)","Un párrafo con los tres actos, los personajes principales y el desenlace"],
  ["6. Tratamiento","La sinopsis ampliada con bloques de acción y rasgos de los personajes. En un corto, de 1 a 4 folios","Narración detallada, en presente, de cada bloque de acción"],
  ["7. Escaleta","Lista de escenas en orden, cada una en una frase, con lugar y momento del día","1. INT. AULA – DÍA: la alumna encuentra el reloj…"]]];
 const tEj=["tabla",["Conector","Qué indica","Ejemplo"],[
  ["«Y entonces…»","No hay relación entre los hechos: la historia se detiene","Ana se mira en el espejo. Y entonces llega el taxi. Y entonces Ana sonríe viendo a las parejas por la calle."],
  ["«Por tanto…»","El hecho siguiente es consecuencia directa del anterior","El taxi no llega, <b>por tanto</b> Ana pide a su compañera que le preste el coche."],
  ["«Pero…»","Aparece un obstáculo o una contradicción que cambia el rumbo","La amiga le advierte: <b>pero</b> el coche no está bien últimamente."]]];
 const cad=["tabla",["Conector","Qué pasa (ejemplo: la cita de Ana)"],[
  ["Inicio","Ana se mira en el espejo: a pesar de los nervios está satisfecha con su vestido negro. No le quita la etiqueta, la esconde como puede. Mira la hora en el móvil."],
  ["<b>PERO</b>","El taxi que había pedido aún no ha llegado."],["<b>POR TANTO</b>","Pide a su compañera de piso que le preste el coche."],
  ["<b>PERO</b>","La amiga advierte: el coche no está bien últimamente."],["<b>POR TANTO</b>","Le cuesta arrancar, pero consigue ponerse en camino hacia la cita. Para ahorrar tiempo, cruza un polígono industrial."],
  ["<b>PERO</b>","El coche la deja tirada en medio de la nada, en una calle solitaria."],["<b>POR TANTO</b>","Un conductor se para y la confunde con otra persona. Ana tiene una idea: le dice que su piso está cerca. Cuando el coche se detiene en un semáforo en rojo, baja y huye."],
  ["<b>POR TANTO</b>","Corre con el vestido ajustado y con tacones, cae al suelo y se rompe el vestido."],["<b>POR TANTO</b>","No podrá cambiarse, pero ya lo arreglará más tarde. No muy lejos ve una parada de taxis…"]]];
 const nuevo=[
  parte1,p1,defGuion,
  ["p","Esta unidad sigue el camino real de un guion: primero nace la idea (apartado 1), después se construye la historia (2), se escribe en los documentos adecuados (3), se piensa lo que se ve y se oye (4), se convierte en obra con un equipo (5) y, por último, tienes una guía para escribir el tuyo (6)."],
  ["fl",[["Recorrido de la unidad","De la idea a la obra",[["1. De la idea al guion","Fases y argumento"],["2. La estructura narrativa","Personajes, tres actos y conflicto"],["3. Tipos de guion","Literario, técnico y storyboard"],["4. Imagen y sonido","Qué se ve y qué se oye"],["5. El equipo humano","Quién lo hace realidad"],["6. Tu guion paso a paso","Guía para escribir el tuyo"]]]],"Sigue este orden: de la idea al guion y del guion a la obra."],
  ["h","A. Las fases para crear un guion"],
  ["p","Un guion no se escribe de golpe: se construye por capas, y cada fase parte de la anterior. Son siete, en este orden:"],
  ol7,fl7,
  S("las cuatro primeras fases (idea, documentación, argumento y sinopsis) dan forma a la historia antes de escribir una sola escena. Las vemos con un mismo ejemplo para que se aprecie cómo se va concretando."),
  ["h","B. De la idea a la sinopsis: un ejemplo paso a paso"],
  ejemplo,
  nota28,clave5,defDoc,buscar,
  ["h","C. Argumento, escena y secuencia"],
  ["p","El argumento es el desarrollo de la idea hasta narrar una historia completa. Se cuenta en presente e incluye los acontecimientos esenciales y los personajes principales. La idea puede ser original o adaptada (de un libro, una película, etc.); si es adaptada, está sujeta a la propiedad intelectual y a los derechos de autor."],
  clave13,
  S("ya sabes cómo pasa una idea a convertirse en una historia ordenada. En el apartado 2 vemos cómo se estructura esa historia para que el espectador sienta curiosidad, tensión y satisfacción."),
  parte2,
  ["p",p16[1]+" En este apartado verás primero los ingredientes (personajes y conflicto, tiempo y espacio), después la estructura (los tres actos, la trama y el arco de transformación) y, por último, una técnica para encadenar las escenas: la regla de South Park."],
  def17,actos,tip19,
  ["h","A. Personajes y conflicto"],...personajes,
  ["h","B. Tiempo y espacio"],...tiempoUl,
  ["h","C. Los tres actos"],...tresActos,
  ["h","D. Punto de vista, trama, subtrama y arco de transformación"],...punto,
  ["h","E. Cómo encadenar las escenas: la regla de South Park"],
  ["p","Una historia no es una lista de cosas que pasan, sino una cadena en la que cada escena empuja a la siguiente. Los creadores de la serie «South Park», Trey Parker y Matt Stone, lo resumen así: entre dos escenas nunca debería ir «y entonces…»; debería ir «<b>pero</b>» o «<b>por tanto</b>»."],
  ["def","Regla de South Park (pero / por tanto)","Técnica para encadenar los hechos de una historia con relaciones de causa y efecto. «Por tanto» marca una consecuencia directa de lo anterior; «pero» marca un obstáculo o una contradicción que cambia el rumbo. Si entre dos escenas solo puedes poner «y entonces», la historia se detiene."],
  tEj,
  ["p","<b>Ejemplo resuelto.</b> Esta secuencia empieza como una escena correcta pero plana: Ana se mira en el espejo, llega el taxi y sonríe en el camino a la cita. Al aplicar la regla, cada hecho se convierte en consecuencia u obstáculo del anterior:"],
  cad,
  ["tip","💡","Tip","Escribe cada escena de tu sinopsis en una línea y pon entre ellas la palabra PERO o POR TANTO. Si solo te sale «y luego», esa escena aún no empuja la historia: cámbiala de sitio, añádele un obstáculo o elimínala. Alterna consecuencias y obstáculos para que la historia avance y se complique."],
  S("con la historia estructurada y encadenada, toca escribirla. El apartado 3 explica los documentos en los que se escribe un guion y qué función tiene cada uno. Lo practicarás en las actividades A3.6 y A3.7.")
 ];
 r.splice(s1,s3-s1,...nuevo);
 // apartado 3: tipos de producción al inicio
 let i=F(b=>b[0]==="parte"&&/^3\. Tipos de guion/.test(b[1]));
 if(i>=0){const j=i+1;r.splice(j+1,0,["p","Además, no todas las producciones necesitan un guion igual de cerrado: la ficción exige un guion completo; el documental, uno parcial; y los programas de actualidad o con sucesos al azar usan una <b>escaleta</b>, un esquema numerado de secuencias con su duración estimada."]);}
 // apartado 5: primero fases, luego documentos
 const hDoc=F(b=>b[0]==="h"&&/^A\. Documentos de producción/.test(b[1])),hFas=F(b=>b[0]==="h"&&/^B\. Las tres fases de una producción/.test(b[1])),p6=F(b=>b[0]==="parte"&&/^6\. Cómo escribir/.test(b[1]));
 if(hDoc>=0&&hFas>hDoc&&p6>hFas){
  const docs=r.slice(hDoc+1,hFas),fas=r.slice(hFas+1,p6);
  r.splice(hDoc,p6-hDoc,["h","A. Las tres fases de una producción"],...fas,["h","B. Documentos de producción"],["p","En la preproducción se preparan documentos que organizan el trabajo del equipo. Estos son los principales:"],...docs);
 }
 i=F(b=>b[0]==="parte"&&/^6\. Cómo escribir/.test(b[1]));
 if(i>=0)r.splice(i+1,0,["p","Ya conoces todas las piezas: la idea y sus fases, la estructura en tres actos, la regla de South Park, los tipos de guion, el sonido y el equipo. Esta guía las pone en orden para que escribas tu propio guion; después lo practicarás en las actividades A3.6 y A3.7."]);
 // A3.7 remite a la teoría
 const a7=r.find(b=>b[0]==="act"&&/A3\.7/.test(b[1]));
 if(a7){const e=a7[2].explora,k=e.indexOf("<h5>Parte 2");
  if(k>0)a7[2].explora=e.slice(0,k)+"<h5>Parte 2. Regla de South Park («pero… por tanto»)</h5><p>Repasa la regla en el apartado <b>2.E</b> de esta unidad y aplícala a tu idea: entre un hecho y el siguiente, sustituye el «y entonces» por un <b>PERO</b> (obstáculo) o por un <b>POR TANTO</b> (consecuencia) para crear nudos, conflictos, peripecias y catástrofes. Fíjate en el ejemplo resuelto de la cita de Ana y haz lo mismo con tu historia.</p>";}
 // glosario y resumen
 [["Regla de South Park","Técnica que enlaza las escenas con «pero» (obstáculo) o «por tanto» (consecuencia) en lugar de «y entonces»."],["Premisa (log line)","Una o dos frases con protagonista, objetivo y obstáculo que resumen la historia."]].forEach(g=>{if(!u.glosario.some(x=>x[0]===g[0]))u.glosario.push(g);});
 u.glosario.sort((a,b)=>a[0].localeCompare(b[0],"es"));
 const sec=u.secciones.find(x=>x[0]==="Estructura narrativa");if(sec&&typeof sec[1]==="string"&&!/South Park/.test(sec[1]))sec[1]+=" Para encadenar las escenas se usa la regla de South Park: «pero» y «por tanto» en lugar de «y entonces».";
 // bloque oculto de actividades de aula (solo profesorado)
 u.profeEnc={s:"mAyHmTtAoARkwkHsqsAl7w==",i:"bMcMGyq8UVeWcPjN",d:"NYPqvYnoK1tteJT3WVntXYp6lx8DVBo6WXOm40YSc7Zr+9w34rJ/zxC03YZ+Igvx0QyKBhqVUrCVm1M+ufs3lOLQzdSYGNR9Ly38Rzu8iRfle6/kV7spJzBZ8OQWAizOp/lfEcca5Fe+LZSZGzGDEc9jiKIvNOc6Y1TWc+N+23WtahMwD1ZsdKVS2E3OA37yLjhH9Q1V1uBmdZ3SF/kjSSObYfL4Y3LFYwJLGB6XHMuZAUcsQrPb1D7nN7pnM8GePoIePeE3ooTNpFl+a8xhCjFx96ttPBowogOVPFeqofdWs5DEGRkexycUu3YuHBmQeI8kARmX2Jma8Ih6cHd0Jr4DbKODhKi75Y4DwcDgRvuRrPu6Mzd9PQwkjLrqYjSBlnZTDph49V2TQmDU8Momweyq52bXa2YcAsR2USO5qYi5aAlMvyZic1O9moCmUbPhCknJlQh3qELYgfL8ELsf6fZrsppNhiG1HTc9enY8FdPynAPGHonJfhz/zUUJI/RC6L/+Wl/INEZBmwfIEAAkVvonY6mSmUPLqs/MJGW5AkWZlxapRBk1XP51RnGRbQB75bWNqEX01t8wtB5eWH+vEwOJ4Z+TzcAwnia8joPA/fteAbZysp/ewOOgrmX8yBq1/bJo/KpXEQvb+GNd8N2hs8NGsLfKAXSPuosdFDnhwkwTEExCWNWWu0aZ9lZrsnMa+l/0SqZoj4aYGxjigTPtbfb0wMYj0WEOq1veEVbEqEEK0iX0EDDn7WqunFwbtkR/4bVF1Urhj8C9SWOBHspV1/sQhmrkNYkfTcBSg3K6wcOOXGxKZQLO1yErUUqNDuUICRnkygk9IELkTxiUI/TErlE1e0hGHc0uhqgCNWyDA4lh3bu/cbMcKxYHAqSNJBqHN0+PE4tOb3ht3BSDNCXvSU5FajzPbczpB+1zvKppiXIQfI8qKrQXgGhii238LLlhBV3uvwPpVcBCqFikWIwFtrGaCP/B1fRqsIrahW116BS6wXEUG4n0W4JUJXwzp3srvIuLZaBtngdOYxPmxm4RketPqnCxGf6BOaldmTvo8626GAP2EtGtFJb1ADBbMIODXOSQKhkzd4ZppQlz8roD9iXMbNcKBq9ItdC5tssxWAKGdvKDTTPbZ+FyaPi2Rb0zB9Fha4h5Jx8OGPMRKy6mGCgcwU4IG7QCSM39DQmNjchWzCtiwr+yy3VP7ymvre1SPX9CVXbq4qtsNZYQsTrgw/ximSr6PEiTPYwsyfw/IcyGHrUmV/9a6he5h98Etks9H26fmdUmvT5dH3xf8zGSWuxOuu5W97sWq6pkcTPAM7TRwJ51ZI1qMc/lmOXLGGv2XwqYt0PwWOR0Iv6OWcRQAYQ2SUs1l2uxQ32iUvK6meSdRiF6ZcYsPGxMZHV+o9ylvoThlf5Ghbck5gb7afnigMJzpcpFJ3ZOX4/l9zj60QZ/jWzpgg45T1TJAgdokBa2BScocY/LtQPpX7MQ0CbktpxmX6ZPIhkxkFN/lqsoFfRIQvxd9HS09YVOPv3G/lOgla6wanekXmPoGPL+YPjvU5XKkMF2TrFuqfkJ6W0ngIQxV9LtId/uj1H3z4OUsN3NlsQ2zBrzB+xJ4DcAqxy1DdAyKP+SVa/Ipga9+STRuk12vcEoNHNhkCW6MfMTeZp0CSJs81Kwcpqjsg0VuRUATHWBZt9hUSIbmqveOjSBArFMqCzU+NV3/9EmbdxYcTUoeWZQJWje8eljHMrhzI1kSSyU+hww+515lHiqF4CdN7agZypcRtMWDPJek49nz3OxYwSuZFn7ruy79uexr67FCArVZePbnalKAcNPJSYGzpgdrqOu1/YO8GI3XJSdjl/VskjltRaNs0Dp2b9Y+o9edfRAUeLNjR/jy4J7pwEV8zsJ4RX4QjrF1IN8nReoxsyNwGFQ82TSF+Euq4q6i9jz2R0yiB7EQDvb7qSDeXyjTVOwrFJDoZHmsSeNMz0+oKyvtv4ZcbdqrgoPMofX8nGj+1LxtQHfxjMhckzDEUckDF1502JOHF5pLLL/JlcDs2Z3ArRUo8x1zt99LwSKGspl6BzJVnA9i8WW9EXDSNEsRMx+Vp/rGJCMPviZYGrSrk5YlGSlhJ4AtWZg1dZbOcBS6ZXcOQyU2DkjsbCnPh8er+vRhmCdnrptKuZF/QrNO/09RN060kRHrgPPugFG0Bau3KrCcmB84HPLLAnyVhdpPNHPh8ZWGSazfDLqganjntKN1uqJ9qvQFi+nLXPRR4kgGb05JZoYAX79M4RcuLKl3G7UQ+dXStLgAdqWWUpur13rSpFFtbBAOetu4BWkILOBllkhGPd4XSfLtDvRuStRfqHl96KxU4wFqXxVZ/aKF/iH8LCFWQjNXDAloBvFYBVw/Jnx2rywQt0QGXFMg9O6YyN+/1VvHZnqgnwmJkZyPJDnmChYSAtuzD6yqAD38jK/1ElQP4RQgKWaiqnsQkF8PPjerdoKXTwqPE8YE6RxJ8XhsoGnG534/zSinLmljdCrtUUu9D6YdqgRmJhvEuGHUZaa+9Wm3WdLQ1kr+XUXebrBr8xwYJwpN5JPvetp0fm143YIkytSXFOhpgLKv0i01t1s4crg/9AaPwAxu65g2XsBAV9+GjrHmTqrjC6J2al7+R6XK3VsPmIE0YWhgeTdE+2wPiTZzCTas7XJSeUXQ8qI/CEDsPoDsDPp4/QCZv6j5qxRQH745Hz8LrD6KYGkhARaIGvbOgdA0gA9ESK2hW0FMv7CU46bf+0E54wtxl4/uWIUosTurQpHD0iKEBBiKfJIqeD0XgIqvgNakevcjhppNjW6aySP2BEwb3Ea2ZOVQzMqAThweh42fcV1FZk+xAi6Djfa/LnTYakreWoY60wOt42sNo0nK2+QvcsMu2j/VEj/DSh3qERHZc56jlqFiNvXgkcPXNc6iLyMtMX4Umw98tl5ajI4V2OzEFtinHYcn1zopbGE9PM54vGg0ceRh6lko061o+mASTWsNhqhRuGkj2uPtJvW/xIwcjSZjMWHnd52p53Wb1k0lIKavDweW7yiLY/2bEa09Z8Ams9YLrieWxQFUBh4N17aLWTbcBbAVS99BTkkZuFAx2xZ1gK5fOCIrmFP/opvtcW5kP6n37YTREwytMZ4MnH3baOUydSPBZVhjd19xswMSYX4id9wJ4zbJZbKaykG1A8BG0FuW1j/uQ3R2h/H1aqG2oJhbomD3ddmciT7K5cIc828AiBtbucuuZ2EmJswdPYRR8qINNNcE9L7RlyQbUv9iCqDtQsAUTIFkxRB0QSLBWxS3sSHijIw55oYNj6uVpfLXE5JacpzpxD8FMwjzmxB/fJe+y95ErQqa3pUt9LN3qBLtrNwaOB+4d7pzVDX8OU/43cPD3nVPpaMQwyB/M+0MOfaEhMo3+WVyu9tptijxaFi7b8BTKvw3U1fgAIasemXBFqupZpXiydSeSMn6OAWt9YGKup4Bvp79mi7Cj4AhTsTKrlrMNsCktRa5g0MJto0ZtZeBtAH5M6YnIKFlAe7vlHrjZqnY5D5R7c0/g8fNAryKMFYwLUWTGj0sTKqcr6IgW9N+Hu2hj2VI1R/txlDTsrVniYwPj+GfVcNo9Eko4kA46xAdtJmw4bfTbjmZQCPZH0OCw5gLcrvM/uUI5dONPPoh1mTLEzDW10G7b6V+UvJGIZtxJmZkge5ngIZvFV6LxGesmT7MsyxwJpabhTsTKsjBnjEK8UiWALcRoSdoTCQW1npOBBUGMKzndUQ32iIzwffYRzSGMHJrRpCIg2ng1k25GqZ3zshbNXl718nqezW13peAqHbWeuy52aAOTuQXRvqMb8gSKANWXEMt9pcfJcSR/URatZ4vfKKFuaU/w4cYAjuY4cJtRapxAf818BW9fFkNpQaiBd8kcFxkcBaF4vVfwsGjGtgR5LFkgPBjboN5o6HEAn8oR64woZe/5mY5SEVLZFTN3cV57cYcs1opjLABWzxDY+/wA=="};
})();

/* v89: storyboard: apartado D.2 (utilidad y ejemplos) y D.3 (plantilla y entrega), plantilla descargable y entrega papel + AULES en la A3.6 */
(function(){
 const u=CONTENIDO[3],r=u.rico;
 if(r.some(b=>b[0]==="niv"&&b[2]==="D.2"))return;
 const ix=r.findIndex(b=>b[0]==="h"&&/^E\. El guion de audiodescripci/.test(String(b[1])));
 if(ix<0)return;
 r.splice(ix,0,...[["niv", 2, "D.2", "Para qué sirve y ejemplos reales"], ["p", "Un storyboard no es un trabajo extra: es la herramienta que <b>ahorra tiempo y dinero</b> en un rodaje. Se hace antes de grabar y sirve para tres cosas:"], ["ol", ["<b>Decidir.</b> Probar en papel qué plano, desde dónde y con qué corte cuenta mejor cada momento.", "<b>Compartir.</b> Que dirección, fotografía, sonido y actores vean lo mismo y no cada uno su película.", "<b>Detectar problemas.</b> Un fallo de continuidad, un salto de eje o un plano que sobra se corrige con una goma, no con otra jornada de rodaje."]], ["tabla", ["Dónde se usa", "Para qué sirve ahí"], [["Cine de acción y efectos", "Coreografiar persecuciones, peleas y escenas peligrosas plano a plano antes de rodarlas"], ["Animación", "Es imprescindible: la película se dibuja casi entera en viñetas antes de animar un solo fotograma"], ["Publicidad", "Enseñar la idea del anuncio al cliente antes de producirlo"], ["Videojuegos y vídeos de empresa", "Planificar escenas cinemáticas y explicar cómo será el vídeo antes de grabar"]]], ["clave", "Un storyboard está bien hecho si alguien que no ha leído el guion entiende <b>qué ocurre, qué se ve y qué se oye</b> solo con mirarlo."], ["p", "<b>Qué mirar en uno bueno</b> (y qué cuidar en el tuyo):"], ["ul", ["<b>Encuadre claro:</b> se ve qué entra en el plano y qué queda fuera.", "<b>Flechas y señales</b> para los movimientos de cámara y de los personajes.", "<b>Anotaciones completas</b> bajo cada viñeta: escala, ángulo, movimiento, acción, sonido y transición.", "<b>Continuidad:</b> el mismo personaje y los mismos objetos de un plano a otro, y la misma dirección del movimiento.", "<b>Ni un plano de más:</b> cada viñeta aporta algo nuevo a la historia."]], ["h5", "Ejemplos para verlos de verdad"], ["p", "Aquí tienes tres sitios con storyboards de películas conocidas. Son páginas de terceros (en inglés): fíjate sobre todo en las <b>imágenes</b>, que no necesitan traducción. Los dibujos pertenecen a sus autores; aquí solo te llevamos a ellos."], ["ul", ["<a href=\"https://www.openculture.com/2014/02/who-directed-the-psycho-shower-scene.html\" target=\"_blank\" rel=\"noopener\"><b>Psicosis (1960): la escena de la ducha.</b></a> Los storyboards de Saul Bass puestos junto a la escena de la película. Fíjate en cuánto del montaje ya está decidido en los dibujos.", "<a href=\"https://www.slashfilm.com/storyboards-compared-to-movies/\" target=\"_blank\" rel=\"noopener\"><b>Storyboards frente a película.</b></a> Comparaciones lado a lado de <i>El caballero oscuro</i>, <i>El Imperio contraataca</i> y <i>Sin lugar para los débiles</i>. Mira qué cambia entre el dibujo y la película final.", "<a href=\"https://www.studiobinder.com/blog/storyboard-examples-film/\" target=\"_blank\" rel=\"noopener\"><b>Colección de storyboards.</b></a> Decenas de películas, series y animaciones (por ejemplo <i>Alien</i>, <i>Parque Jurásico</i>, <i>Origen</i> o <i>Up</i>). Elige una y mira cómo organiza una escena en viñetas."]], ["tip", "🎯", "Mini-ejercicio", "Elige una viñeta de uno de los ejemplos y descríbela con tu tabla: escala, ángulo, movimiento y qué crees que suena. Después compárala con la escena final, si la tienes. Así entrenas el ojo antes de dibujar el tuyo."], ["niv", 2, "D.3", "Plantilla y entrega: del papel a AULES"], ["p", "Para la actividad A3.6 tienes una <b>plantilla lista para imprimir</b>: una hoja A4 con 6 viñetas en formato de pantalla y, bajo cada una, espacio para escala, ángulo, movimiento, acción y sonido, y transición. El guion de la A3.6 suele pedir entre 12 y 20 planos, así que imprime <b>3 o 4 copias</b> (18-24 viñetas), solo por una cara: así el escaneo es más limpio y no se transparenta. Si necesitas más planos, imprime otra copia; si te sobran, no hace falta entregar las viñetas vacías."], ["p", "<a class=\"btn\" href=\"descargas/Plantilla-storyboard-A3.6.pdf\" target=\"_blank\" rel=\"noopener\">📄 Descargar la plantilla de storyboard (PDF)</a>"], ["p", "La actividad se entrega <b>en papel, en clase</b>, y también <b>en AULES</b>. Para que el PDF se vea bien y se pueda evaluar con comodidad:"], ["ol", ["<b>Antes de escanear:</b> dibuja con lápiz firme y repasa con <b>rotulador negro fino</b>. Si el trazo es muy flojo, se pierde al escanear. Numera las hojas y pon tu nombre en cada una.", "<b>Usa una app de escáner, no la cámara normal:</b> «Notas» en iPhone (Escanear documentos), «Google Drive» en Android (Escanear) o apps como Microsoft Lens o Adobe Scan. Recortan y enderezan la hoja solas.", "<b>Luz y posición:</b> luz natural o una lámpara que dé de frente, el móvil <b>paralelo a la hoja</b> (sin inclinar), sin la sombra de tu mano ni brillos, y la hoja ocupando casi todo el encuadre.", "<b>Un único PDF, en orden:</b> junta todas las hojas en el mismo archivo y llámalo «Apellidos, Nombre A3.6».", "<b>Compruébalo antes de subirlo:</b> ábrelo, amplíalo y mira si se lee la anotación más pequeña. Si no se lee, vuelve a escanear esa hoja.", "<b>Peso:</b> con calidad media suele bastar. Si AULES no lo admite por tamaño, redúcelo con «Comprimir PDF» de PDF24 sin bajar la calidad al mínimo (no subas documentos con datos personales)."]], ["tip", "💡", "Truco", "Si el lápiz sale pálido en el escaneo, repasa más fuerte o pasa el escáner a modo «color» en lugar de «blanco y negro». Pruébalo con una hoja antes de escanear todo."]]);
 const act=r.find(b=>b[0]==="act"&&/A3\.6/.test(b[1]));
 if(act){const z=act[2];
  z.explora=z.explora.replace("Se utilizará la <b>plantilla facilitada por el profesorado</b>","Se utilizará la <b>plantilla de storyboard</b> (la tienes para descargar en el apartado 3.D.3 de esta unidad)").replace("Usa la plantilla facilitada por el profesorado. Si no la tienes, copia esta tabla en papel: una fila por plano, con el dibujo y las anotaciones. La primera fila es solo un ejemplo del formato.","Descarga e imprime la <a href=\"descargas/Plantilla-storyboard-A3.6.pdf\" target=\"_blank\" rel=\"noopener\"><b>plantilla de storyboard (PDF)</b></a>: 6 viñetas por hoja, con espacio para escala, ángulo, movimiento, acción y sonido, y transición. Si prefieres otro formato, puedes copiar esta tabla en papel: una fila por plano, con el dibujo y las anotaciones. La primera fila es solo un ejemplo.");
  z.pasos=z.pasos.map(p=>/^<b>Entrega<\/b>/.test(p)?"<b>Entrega</b> las hojas originales en papel y un único PDF en AULES (pautas de escaneo en el apartado 3.D.3).":p);
  z.entrega="<b>Doble entrega.</b> (1) <b>En papel, en clase:</b> las hojas originales, numeradas y con tu nombre. (2) <b>En AULES:</b> todas las páginas en un <b>único PDF</b>, en orden, nombrado «Apellidos, Nombre A3.6». Escanéalo con una app de escáner del móvil (no con una foto suelta), con buena luz, la hoja recta y bien encuadrada, y <b>comprueba que se lee la anotación más pequeña</b> antes de subirlo. Tienes la guía paso a paso en el apartado 3.D.3. Si el PDF pesa demasiado, puedes reducirlo con «Comprimir PDF» de <a href=\"https://tools.pdf24.org/es/\" target=\"_blank\" rel=\"noopener\">PDF24 Tools</a> (no subas documentos con datos personales).";
 }
})();

/* v90: storyboard: el apartado teórico se queda en la teoría (D.2 con ejemplos) y la plantilla y la entrega pasan, en corto, a la actividad A3.6 */
(function(){
 const u=CONTENIDO[3],r=u.rico;
 const i3=r.findIndex(b=>b[0]==="niv"&&b[2]==="D.3");
 if(i3<0)return;
 const e=r.findIndex((b,k)=>k>i3&&b[0]==="h");
 r.splice(i3,e-i3,["nota","Cuando quieras practicarlo, tienes la actividad A3.6 (storyboard de una persecución) al final de la unidad."]);
 const act=r.find(b=>b[0]==="act"&&/A3\.6/.test(b[1]));
 if(!act)return;const z=act[2];
 z.explora=z.explora
  .replace(" (la tienes para descargar en el apartado 3.D.3 de esta unidad)"," (la tienes para descargar más abajo)")
  .replace("en todos los planos: la ropa y los objetos deben coincidir.</li>","en todos los planos: la ropa y los objetos deben coincidir.</li><li><b>Trazo firme y oscuro:</b> lápiz blando (HB o 2B) o rotulador o bolígrafo negro o azul oscuro. Lo muy claro se pierde al escanear.</li>");
 z.pasos=z.pasos.map(p=>/^<b>Entrega<\/b>/.test(p)?"<b>Entrega</b> las hojas originales en papel y un único PDF en AULES.":p);
 z.entrega="<b>Doble entrega:</b> en papel, en clase (hojas numeradas y con tu nombre) y en AULES, en un <b>único PDF</b> con todas las páginas en orden, nombrado «Apellidos, Nombre A3.6».<ul><li>Escanéalo con una <b>app de escáner</b> (Notas en iPhone, Google Drive en Android, Microsoft Lens…) en lugar de hacer una foto suelta.</li><li>Con buena luz, la hoja recta y bien encuadrada.</li><li><b>Antes de subirlo, amplía el PDF</b> y comprueba que se lee la anotación más pequeña.</li></ul>Si pesa demasiado, puedes reducirlo con «Comprimir PDF» de <a href=\"https://tools.pdf24.org/es/\" target=\"_blank\" rel=\"noopener\">PDF24 Tools</a> (no subas documentos con datos personales).";
})();

/* v91: «La bola negra»: cuaderno individual y dossier del equipo, línea de opiniones solo para profesorado (cifrada), sin coevaluación */
(function(){
 const z=COMPLEMENTARIAS[0][1];
 if(z.pasos&&/24 horas siguientes/.test(z.pasos[1]||""))return;
 z.obj=["Ver la película con una misión de observación y analizarla con el vocabulario de las unidades 1 a 3.", "Descubrir cómo están hechas las escenas: planos, composición, color, sonido y montaje.", "Defender una opinión con argumentos y presentarla en equipo, como una revista de cine, en el festival de la clase."];
 z.explora="<p>Sois la <b>redacción de una revista de cine</b>. Después de ver la película tenéis que contestar a tres preguntas: <b>¿qué cuenta?</b>, <b>¿cómo lo cuenta?</b> y <b>¿merece la pena?</b> (con argumentos, no con «me ha gustado»).</p><div class=\"box ej\"><b>Dos documentos:</b> el <b>cuaderno individual</b> (lo rellena cada persona) y el <b>dossier del equipo</b> (uno por equipo, lo rellenáis juntos). Los dos se entregan <b>al final</b> del proyecto.</div><p>📄 <a href=\"descargas/La-bola-negra-cuaderno-individual-alumnado.pdf\" target=\"_blank\" rel=\"noopener\">Cuaderno individual (PDF)</a> · <a href=\"descargas/La-bola-negra-dossier-equipo-alumnado.pdf\" target=\"_blank\" rel=\"noopener\">Dossier del equipo (PDF)</a></p><h5>Calendario del proyecto</h5><div class=\"tw\"><table><thead><tr><th>Cuándo</th><th>Qué se hace</th><th>Quién y dónde</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Antes del cine</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Carnet de espectador y reto «caza del fallo»</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual · Cuaderno individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Cine</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Se ve la película. En la sala no se escribe ni se graba</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">24 horas siguientes</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Ficha de memoria (se hace al día siguiente y se entrega al final)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual · Cuaderno individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 1</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Nombre de la revista, roles, cuadro de las tres épocas y elección del producto</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 2</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Autopsia del tráiler</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 3</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Taller: portada con premisa y producto</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 4</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Presentaciones, premios simbólicos y crítica personal</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo e individual</td></tr></tbody></table></div><div class=\"box ej\"><b>Normas de la sala y del debate:</b> móvil guardado y en silencio; en la sala no se graba ni se escribe (se memoriza y se anota al salir); se critica la idea y no a la persona; y no se cuenta el final a quien no la haya visto.</div><h5>1. Antes del cine: carnet de espectador</h5><p>Elige <b>un rol de observación</b> para ver la película y escribe dos expectativas: algo que esperas y algo que te da miedo que falle.</p><div class=\"tw\"><table><thead><tr><th>Rol</th><th>Te fijas en…</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">👁️ Ojo</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Escalas de plano, ángulos y composición: ¿qué planos se repiten y cuáles recuerdas?</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🎨 Pincel</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Color, luz, vestuario y decorados de cada época.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">✂️ Tijeras</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Montaje: cómo se pasa de una época a otra, qué objetos o gestos conectan tiempos y cómo es el ritmo.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🎧 Oído</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Música, silencios y sonidos de ambiente.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🔎 Detective</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Símbolos: ¿qué representa la bola negra? ¿Qué objetos o colores significan algo más?</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">📝 Guionista</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Personajes, conflicto y estructura del relato en cada época.</td></tr></tbody></table></div><div class=\"box ej\"><b>🔎 Reto secreto: la caza del fallo.</b> Los <b>fallos de raccord</b> (un objeto que cambia de sitio, una luz que no cuadra, un peinado distinto) existen en casi todas las películas. En «La bola negra» puede haber uno… o ninguno. Estate atento a un fallo de raccord o a un <b>anacronismo</b> (algo que no encaja con la época). No lo apuntes en sala: al salir anota <b>el minuto aproximado, qué ves en el plano A y qué cambia en el plano B</b>. Sin pruebas no cuenta. Premio: el «Ojo de lince» en el festival. Si nadie encuentra nada, también puntúa un informe razonado sobre un raccord <b>bien resuelto</b>.</div><h5>2. Al salir: ficha de memoria (en las 24 horas siguientes)</h5><p>Hazla al día siguiente de ver la película, sin buscar nada en internet. <b>No hace falta entregarla ese día:</b> va con tu cuaderno al final.</p><ul><li><b>Una viñeta</b> con la imagen que más te impactó, con su escala y su ángulo.</li><li>El momento que más me emocionó o incomodó, y por qué.</li><li>Lo que he visto desde mi rol.</li><li>Caza del fallo: minuto, plano A y plano B.</li><li>Una pregunta para los directores.</li></ul><h5>3. Sesión 1: nuestra revista y el cuadro de las tres épocas</h5><p>Equipos de 4: elegid el <b>nombre de vuestra revista de cine</b> y repartid roles (dirección, guion y documentación, imagen y edición, voz y portavoz). Completad entre todos un <b>cuadro de las tres épocas</b> (1931-32, 1937 y 2017): <b>color y luz, planos y movimiento, ritmo del montaje, sonido y música, y objeto o gesto que conecta</b>. Después anotad dos transiciones entre épocas y qué significan, y elegid vuestro producto.</p><div class=\"box ej\"><b>💡 Objeto o gesto que conecta.</b> Cuando una película salta de una época a otra, a menudo lo hace con algo que <b>se repite</b> y sirve de puente: un objeto, un gesto, una música, una luz o un color. Es el <i>match-cut</i> de la unidad 2. <b>Ejemplo muy claro:</b> en <i>2001: una odisea del espacio</i>, un simio lanza un hueso al aire y, en el siguiente plano, el hueso se convierte en una nave espacial. Tienen una forma parecida, y por eso saltamos millones de años sin darnos cuenta. <b>Tu pregunta:</b> en «La bola negra», ¿qué se repite al pasar de una época a otra y qué quiere decir?</div><div class=\"tw\"><table><thead><tr><th>Ejemplo de otra película</th><th>Qué conecta</th><th>Qué significa</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"><i>2001: una odisea del espacio</i></td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Un hueso lanzado al aire se convierte en una nave espacial (forma parecida)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Millones de años de historia humana se resumen en un solo corte</td></tr></tbody></table></div><h5>4. Sesión 2: autopsia del tráiler</h5><p>Analizamos el <b>tráiler oficial</b> (unos 2 minutos), que se puede repetir en clase. <b>1.er visionado:</b> solo mirar. <b>2.º:</b> anotar plano a plano. <b>3.º:</b> solo escuchar, con la pantalla tapada. Después añadid lo que <b>recordáis de la película</b> y no sale en el tráiler. Si tu profesora tiene un fragmento de la película, se verá un rato por turnos de equipos.</p><div class=\"tw\"><table><thead><tr><th>Aspecto</th><th>Lo que observáis en el tráiler</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Número de planos y duración media</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Tres planos: escala, ángulo y movimiento</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Composición (regla, tipo de composición, color)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Transiciones y continuidad (corte, encadenado, <i>match-cut</i>, raccord)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sonido y música (diegético o extradiegético; silencios)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Efecto que busca en quien mira</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"><b>Lo que recordamos de la película y no sale en el tráiler</b></td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Vuestro veredicto: ¿funciona y por qué?</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr></tbody></table></div><h5>5. Sesión 3: elegid el producto</h5><div class=\"box ej\"><b>✏️ La portada de vuestro producto</b> lleva el <b>nombre de la revista</b>, vuestra <b>premisa en una frase</b> y los integrantes. La <b>premisa</b> (o «log line», unidad 3) es una frase que cuenta <b>quién quiere qué y qué se lo impide</b>: «[Personaje] quiere [objetivo], pero [obstáculo]». Ejemplo: «Un pez payaso sobreprotector cruza el océano para rescatar a su hijo, pero…» (<i>Buscando a Nemo</i>). En la película: «Tres épocas y una obra inacabada de Lorca: ¿y si alguien la acabara?»</div><ul><li><b>A. La reseña:</b> un <b>vídeo de crítica de cine</b> de 1 min 30 s a 2 min (o un <b>audio</b>, como si fuerais colaboradores de la revista: una crítica o una entrevista entre dos personas), con 3 argumentos de lenguaje audiovisual, 1 sobre el mensaje y un veredicto claro.</li><li><b>B. La escena que falta:</b> inventáis una escena nueva que podría añadirse a la película: <b>guion de 1 página y storyboard de 6 viñetas</b>, o un <b>vídeo de 2 minutos como máximo</b>. Una misma situación en dos épocas, con recursos distintos y un elemento que las conecte.</li><li><b>C. Así está hecha:</b> un <b>dossier en Canva</b> de 4 a 6 páginas: <b>1.</b> portada, <b>2.</b> ficha técnica (título, dirección, año, duración y reparto), <b>3.</b> cuadro de las tres épocas, <b>4.</b> una escena analizada con 3 capturas del tráiler anotadas, <b>5.</b> símbolos (por ejemplo, la bola negra) y <b>6.</b> fuentes.</li></ul><h5>6. Sesión 4: presentamos y celebramos</h5><p>Cada equipo se presenta en 3-4 minutos: <b>1 minuto hablado</b> (nombre de la revista, premisa y quién ha hecho qué) y después enseña su producto; el producto es la presentación, no hacen falta diapositivas aparte. Luego votáis los <b>premios simbólicos</b> con los nombres de las revistas (mejor idea, mejor sonido, mejor análisis, mejor trabajo en equipo y «Ojo de lince»; no se vota a la propia revista y no hay nota). Se cierra con una <b>crítica personal de 120-150 palabras</b>: una frase para enganchar, dos argumentos de lenguaje audiovisual con ejemplo, un argumento sobre el mensaje y tu veredicto de 0 a 5.</p><div class=\"box ej\"><b>📘 Mini glosario:</b> <b>raccord</b> es la continuidad entre planos (posición, vestuario, luz, movimiento, sonido). <b>Match-cut</b> es el corte que une dos planos por su forma, color o movimiento. <b>Elipsis</b> es un salto en el tiempo sin contarlo. <b>Diegético</b> es el sonido que existe en la historia y <b>extradiegético</b>, la música o voz que solo oímos nosotros.</div><div class=\"box ej\"><b>Si no puedes ir al cine:</b> el proyecto, la rúbrica y los plazos son los mismos para todo el mundo. Tu profesora te indicará cómo ver la película o sus fragmentos principales y trabajarás en un equipo mixto con el resto.</div>";
 z.pasos=["<b>Antes del cine:</b> elige tu rol, escribe tus dos expectativas y recuerda la caza del fallo.", "<b>En las 24 horas siguientes:</b> completa la ficha de memoria con tu viñeta (se entrega al final, con tu cuaderno).", "<b>Sesión 1:</b> con tu equipo, elegid el nombre de la revista, completad el cuadro de las tres épocas y escoged el producto A, B o C.", "<b>Sesión 2:</b> haced la autopsia del tráiler con los tres visionados y redactad el veredicto en cinco líneas.", "<b>Sesión 3:</b> repartid tareas, preparad la portada (nombre de revista y premisa) y cread el producto. Preparad una pregunta para los directores.", "<b>Sesión 4:</b> presentad, votad los premios y escribe tu crítica personal y tu autoevaluación."];
 z.entrega="Cada persona entrega en AULES su <b>cuaderno individual</b> completo al final del proyecto (carnet, ficha de memoria, votos, crítica y autoevaluación). Cada equipo entrega <b>un solo envío</b> con el <b>dossier del equipo</b> y el producto (PDF o enlace); lo sube la primera persona de la lista e indica los nombres del resto. Si escaneas las hojas, usa una app de escáner del móvil y comprueba que se lee bien. Los fotogramas deben ser breves, con la fuente citada; no se sube la película. Pide permiso a quien aparezca en un vídeo o foto, y usa música propia o con licencia abierta.";
 z.rub[0][1]="Usa con precisión al menos 4 conceptos de las unidades 1 a 3 (plano, raccord, premisa, estructura…), con ejemplos de la película";z.rub[4][1]="Clara, en tiempo y atractiva; empieza con el nombre de la revista y la premisa";
 COMPLEMENTARIAS.profeEnc={s:"ZdRIVmhHXhi8uZ0Z/sUOFQ==",i:"v7Q1QqOD/JB3T/Eg",d:"vQpYuGaD9cYOjvblGm2PwX2k5WHybac2jkYqyUrQFYcN8IClWLkWNrUllhQoy9dv20uvfU/tS7Mc5e+oCqYeV35RaqoBy6Cai1LKDLzeNuNHIgkDKMZmDFey0Kw09cHLZto50U2eJpmyiSCd6BQUrKVYE3VyQulKS6B+w7r+8myBYEXZ+0KHx4BibLVFWSj/M21Y6oOnHjVzgyth09emrn4IehyH23UZZJv31pDASZGMV96Q9L8a2sidCYgPW4qv4buovUA2moLIr9AN4Ot+JFz+uvX7FMka2AZVcEXT4Gv6zzijIRqrwCHeNi+i5BFwz2BSnFFWt55mYCGmGUiKT8NNA3x+2K31zEkad5u2eKc4ZpJb2YD+di1EnjKfRzzDtKyTIvV2E4TeHb/+ClVZWE4e4Q57nHgsCwW1mVR3m49NWiPNu6i2EAEmAE1JyFdCZId8gx+WG+YmlS3pXxnd4unscbISGWNEv/IT12H9yyANrODvqU5H5yKUWNh3DCqNHNeYI6NKVtUbrX/AO23kUF4FQKkNv25o2zBg47Hq4/jesDFzRzLD/6kEqY8BDM3bljiRJdYn2SOGI+0y312o4X8FGK3kjSo+oeDWUF6VlvVtDTzaL+aZXLS5cWMPX5rj4w44il/M5Birc0rD8yG6dyoOLkZV5bd0bh9pnpCz1mq6pzUogRny0GVw5Gc8mQofAqptctxx1TpVwIk1I6RJurE1nKVhY8K/XulPAgAqb0ZFjuV63iYVZmYTLJvLiYJNYIh+37fxnoKy1NEkQ+ovAJXdxpAxfm2zG3pgdKv0zD39JYZhrLL4sF6aiJ3kReUZwlANwh3IJAKlyh9aCFTacydtXm8+AQBY/Ed5mDjwcaH+n9QYkjJrFXoJFiz/CQFhDo29/5zGw9zw9JljvsN0tdmk+x29sWkBNG+c5zTq4zo6U79mIVNsQmC0r8tAXPLyGjMAJJy34Q4lR1O/+TYHwet0OTnJsowB8C+MxLikffjwMDuWI9TYNP4PPmuqv4RiSBvNUKi70/Sn4bGQfAUDN01lEBWueNx2TpvQoRG4h3l5rSXMWVceLBtEUQe3/t2TVeKKvrkX/Uj/RJGWnj7klpQD2eC7Euvk04DQD3Xsb1qoWmONC2BTsSnP6NgX9d4allZVozEPXlXD2CxEq4w53SlwbgqKJxLOppB6tcPLjd69I/+et75wjqMxHKObuMbDv5dTVINUnNxu1oCoUb8Fd2kGH+sJl2bobDO7yrjXJIqgQpMd3vKtnRKVzWi2MC6tlkk3f1Vymwh1VdDmoriNa/sD5C7gsKJZxzyTgrkKYqd4j8ldeS7LhiyPuCyvZdJeF5Jw1B40O5GpobCAfQzF4POeCmoIarqPHd7Ib0tLH+euGNPX8xGI5bStNVn+GdX9wPekzBazmoaV/0+gcZ90HB8sS3BeV42PdStyoBS3V6ahbT8bDU5auNP9EN1ie1XcXWN+rOJEh5CxQ0aP6BPKYPIHpwyVTtTJa/9UcooArpJYx9nnlpvV5V3eC4E6eWkuEMtZScRt78ZERlUTGgseuJoJ3j02sCO373R/nTQQkowSyVF5TstgdMTg7bauqkqfc8x1R3NPqrOJ71WV81PWlpHcex1AER2o8+Q/NhNxDP9wLZbx7xuYY6bRMSBy83Yubpbsm/Aym8d+HCXepnvTDvOpN2WqdQx0qudyyhFGXpHuiAzIatL+Q3yARrvOECDdrcF+9fmEufH18IvaLxxKiQiQ3pMVLyhOaWwj+J31v0JOVdwll+62NgfQySch0AQehTXZ+n6/1uZkkI3MHtSRD7nugSsc3AG61vUMJTwnggnvfsDwmueUNeUlZshNG97Htr1gxORxVt1HvB7tcFXZQ7Lh3CAcQQrYPwXVVJCy2kTl9x+CyUulKQ/uT0leN/T/CFLv42zfbWte5/9zlqX2jMzAR6WMIeqAu2/CqBOBd8rCsd/scd2QjxojEPBqhkt6SM3R+v+m69oStZXKBP+N6u8YeFCn6exgK2d5z7oFFXvM9gsXWkig1osEjH2ghEkatacBPl92HvW5nhUNxX0L4vMgHaDP6bp8xzyQnQ9RWhDIfFhQd53FaNJiYY2+xYYuZzlSqdM1v51Ed1pTFa+6QUVFuYvhNFzTOhT3ZLFlqkBO2A4WrCWyBkG6+MRtsYPJ/npKJiIllMalHRUOCywarA/CYueWsMFlpq9Y7aAYgmj3hb7jOoNElVF7udNC2grHv69PxAOO5sT9DFkRpZNA0NizDwsfZKhkKzhvp2nbFW+uACSuu2AU0Z61wfi+NISEJwaqQnuT+fZjfVjT+9k8wQkJT7UYsm31uzYcpTbQUjOaVebDQOWibctQPF8tfoNY6VPFN8h9SPLE+Rsz4pH1uZzYYPgxX1XjTx9+wLlXV2IoSofxFGI173ck/RJFZeQu2qkYY5KySvO1iwpHSCcHd+7qdIlqCYSNJzxXTNyLaKTsY8ISc281RoF0jeD8uxgfAg/R4t/DwUsUEwBbyvaEQHLlAgF9oMyaQHiaSgUX3JbJTYHmp6qKaCsB3Nx1xtMrzn61pZHw9jFIQ/z4MIZlnGlkmug8O99AvmiCr65xLqVs09t1innI/gLNNL15IaXlPqQuqN3k5o82Ymnk05hHmPmuQ1sO4pGsCzU9nklJkw/OC7ULxIGSnFwMouM3+BYDOkt3a6bQHdfDzLPk9/5zN/+xs9tnLt9Ip2vbAb/Ekzkk8/kL+MSHMf/HGSHAfI9Er27mj5cLvxQLwasEkpeilsDpu53Qpdv5oK+vYcgRRX1W3ipLwx2G1fyLk8BsUs4CTyoYpzxHHB/xTP4B4qLg1+zcAKu8wD5eOHB7S/u2JejTSV+td7J3TgWy/41uPkBpo8XMTNPcvtIymYMiJ8Yhbks3iuh93yIFkEMRHxQrb7F8jnlqgkSAGJQxE9KLO69MztEC6wIvmuE6gKYlkBbDpNn85lQ932Kp1hc2teWBTv6W4MWOiNax5SIlrM4zERJDbKxrwO6ZpPw7kM5P/PrgYULmNC6V1NQVZaBG6YbQQCtwVf6Pp0Y439DaO6QUd9mtsmStb0lPKf7kd7Lf3wFNdzGp4LuXULpwp3JEZgCE9AzsnZXPCfG0wVwA0rfX4wz+IXOGoIUtGTjLqdDR4EX41cBFlfR482p8475it5/q+LlbmVB/UFs2EYsBfzioX/NH+fs+tH3FE0QajX9UGl1TJdk55d1N2WDj9Pw1llZgL47KpQqfoNYt44BkXe64Ic5OmkTJPDalHP9fnHLfd39rH4bGRYNjFRCxBWYTjfOnoRBMFW9Hmg/OKtkl//fq19xQz+cJPLSmXg3Ft1C5QTjuG1GuA2H4Px9H+bmDHxvCtw=="};
})();

/* v92: «La bola negra»: cuaderno individual y dossier del equipo, línea de opiniones solo para profesorado (cifrada), sin coevaluación */
(function(){
 const z=COMPLEMENTARIAS[0][1];
 if(z.pasos&&/repartid los roles/.test(z.pasos[2]||""))return;
 z.obj=["Ver la película con una misión de observación y analizarla con el vocabulario de las unidades 1 a 3.", "Descubrir cómo están hechas las escenas: planos, composición, color, sonido y montaje.", "Defender una opinión con argumentos y presentarla en equipo, como una revista de cine, en el festival de la clase."];
 z.explora="<p>Sois la <b>redacción de una revista de cine</b>. Después de ver la película tenéis que contestar a tres preguntas: <b>¿qué cuenta?</b>, <b>¿cómo lo cuenta?</b> y <b>¿merece la pena?</b> (con argumentos, no con «me ha gustado»).</p><div class=\"box ej\"><b>Dos documentos:</b> el <b>cuaderno individual</b> (lo rellena cada persona) y el <b>dossier del equipo</b> (uno por equipo, lo rellenáis juntos). Los dos se entregan <b>al final</b> del proyecto.</div><p>📄 <a href=\"descargas/La-bola-negra-cuaderno-individual-alumnado.pdf\" target=\"_blank\" rel=\"noopener\">Cuaderno individual (PDF)</a> · <a href=\"descargas/La-bola-negra-dossier-equipo-alumnado.pdf\" target=\"_blank\" rel=\"noopener\">Dossier del equipo (PDF)</a></p><h5>Calendario del proyecto</h5><div class=\"tw\"><table><thead><tr><th>Cuándo</th><th>Qué se hace</th><th>Quién y dónde</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Antes del cine</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Carnet de espectador y reto «caza del fallo»</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual · Cuaderno individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Cine</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Se ve la película. En la sala no se escribe ni se graba</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">24 horas siguientes</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Ficha de memoria (se hace al día siguiente y se entrega al final)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual · Cuaderno individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 1</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Nombre de la revista, roles, cuadro de las tres épocas y transiciones</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 2</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Autopsia del tráiler o de una escena e historia con ojos de guionista</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 3</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Elección del producto, portada con premisa y producción</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 4</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Presentaciones, votación de premios y crítica personal</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo e individual</td></tr></tbody></table></div><div class=\"box ej\"><b>Normas de la sala y del debate:</b> móvil guardado y en silencio; en la sala no se graba ni se escribe (se memoriza y se anota al salir); se critica la idea y no a la persona; y no se cuenta el final a quien no la haya visto.</div><h5>1. Antes del cine: carnet de espectador</h5><p>Elige <b>un rol de observación</b> para ver la película y escribe tus expectativas: qué esperas de la película y qué te gustaría descubrir. Al repartir los roles de trabajo del equipo, <b>todas las personas tienen al menos uno</b>.</p><div class=\"tw\"><table><thead><tr><th>Rol</th><th>Te fijas en…</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">👁️ Ojo</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Escalas de plano, ángulos y composición: ¿qué planos se repiten y cuáles recuerdas?</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🎨 Pincel</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Color, luz, vestuario y decorados de cada época.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">✂️ Tijeras</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Montaje: cómo se pasa de una época a otra, qué objetos o gestos conectan tiempos y cómo es el ritmo.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🎧 Oído</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Música, silencios y sonidos de ambiente.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🔎 Detective</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Símbolos: ¿qué representa la bola negra? ¿Qué objetos o colores significan algo más?</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">📝 Guionista</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Personajes, conflicto y estructura del relato en cada época.</td></tr></tbody></table></div><div class=\"box ej\"><b>🔎 Reto secreto: la caza del fallo.</b> Los <b>fallos de raccord</b> (un objeto que cambia de sitio, una luz que no cuadra, un peinado distinto) existen en casi todas las películas. En «La bola negra» puede haber uno… o ninguno. Estate atento a un fallo de raccord o a un <b>anacronismo</b> (algo que no encaja con la época). No lo apuntes en sala: al salir anota <b>el minuto aproximado, qué ves en el plano A y qué cambia en el plano B</b>. Sin pruebas no cuenta. Premio: el «Ojo de lince» en el festival. Si nadie encuentra nada, también puntúa un informe razonado sobre un raccord <b>bien resuelto</b>.</div><h5>2. Al salir: ficha de memoria (en las 24 horas siguientes)</h5><p>Hazla al día siguiente de ver la película, sin buscar nada en internet. <b>No hace falta entregarla ese día:</b> va con tu cuaderno al final.</p><ul><li><b>Una viñeta</b> con la imagen que más te impactó, con su escala y su ángulo.</li><li>El momento que más me emocionó o incomodó, y por qué.</li><li>Lo que he visto desde mi rol.</li><li>Caza del fallo: minuto, plano A y plano B.</li><li>Una pregunta para los directores.</li></ul><h5>3. Sesión 1: nuestra revista y el cuadro de las tres épocas</h5><p>Equipos de 3-4 (también parejas): elegid el <b>nombre de vuestra revista de cine</b> y repartid los <b>roles de trabajo</b> (dirección, guion y documentación, imagen y edición, voz y portavoz), de modo que todas las personas tengan al menos uno (en parejas, dos cada una). Los <b>roles de observación</b> del carnet se reflejan en el cuadro: cada cual rellena su fila. Completad entre todos un <b>cuadro de las tres épocas</b> (1931-32, 1937 y 2017): <b>color y luz, planos y movimiento, ritmo del montaje, sonido y música, y objeto o gesto que conecta</b>. Después anotad las <b>transiciones entre épocas</b> (corte, fundido o encadenado, objeto o gesto repetido, música continua, cambio de color) y qué significan.</p><div class=\"box ej\"><b>💡 Objeto o gesto que conecta.</b> Cuando una película salta de una época a otra, a menudo lo hace con algo que <b>se repite</b> y sirve de puente: un objeto, un gesto, una música, una luz o un color. Es el <i>match-cut</i> de la unidad 2. <b>Ejemplo muy claro:</b> en <i>2001: una odisea del espacio</i>, un simio lanza un hueso al aire y, en el siguiente plano, el hueso se convierte en una nave espacial. Tienen una forma parecida, y por eso saltamos millones de años sin darnos cuenta. <b>Tu pregunta:</b> en «La bola negra», ¿qué se repite al pasar de una época a otra y qué quiere decir?</div><div class=\"tw\"><table><thead><tr><th>Ejemplo de otra película</th><th>Qué conecta</th><th>Qué significa</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"><i>2001: una odisea del espacio</i></td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Un hueso lanzado al aire se convierte en una nave espacial (forma parecida)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Millones de años de historia humana se resumen en un solo corte</td></tr></tbody></table></div><h5>4. Sesión 2: autopsia del tráiler o de una escena</h5><p>Elegid el <b>tráiler oficial</b> o <b>una escena de la película</b> (2 minutos como máximo) que podáis ver en una plataforma oficial; se puede repetir en clase. <b>1.er visionado:</b> solo mirar. <b>2.º:</b> anotar plano a plano. <b>3.º:</b> solo escuchar, con la pantalla tapada. Después añadid lo que <b>recordáis de la película</b> y no sale en el tráiler.</p><div class=\"tw\"><table><thead><tr><th>Aspecto</th><th>Lo que observáis en el tráiler</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Número de planos y duración media</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Tres planos: escala, ángulo y movimiento</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Composición (regla, tipo de composición, color)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Transiciones y continuidad (corte, encadenado, <i>match-cut</i>, raccord)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sonido y música (diegético o extradiegético; silencios)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Efecto que busca en quien mira</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"><b>Lo que recordamos de la película y no sale en el tráiler</b></td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Vuestro veredicto: ¿funciona y por qué?</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr></tbody></table></div><h5>La historia con ojos de guionista</h5><p>Aplicamos la unidad 3 a la película. En el dossier completáis: el <b>tema universal</b> y la <b>premisa</b>; la <b>estructura en tres actos</b> con sus puntos de giro; los <b>personajes</b> (protagonista, antagonista y secundarios, con objetivo, conflicto y arco); preguntas rápidas sobre <b>voz en off, subtrama y punto de vista</b>; y una <b>escaleta de 5 escenas</b> unidas por <i>PERO</i> o <i>POR TANTO</i>. <b>Reto opcional:</b> escribir una escena clave en guion literario, un guion técnico breve de 3 planos o una audiodescripción.</p><h5>5. Sesión 3: elegid el producto y haced la portada</h5><div class=\"box ej\"><b>✏️ La portada es escrita</b>: es la primera hoja o pantalla de vuestro producto (en un vídeo o audio, el título inicial) y la leéis en voz alta al presentar. Lleva el <b>nombre de la revista</b>, vuestra <b>premisa en una frase</b> y los integrantes. La <b>premisa</b> (o «log line», unidad 3) es una frase que cuenta <b>quién quiere qué y qué se lo impide</b>: «[Personaje] quiere [objetivo], pero [obstáculo]». Ejemplo: «Un pez payaso sobreprotector cruza el océano para rescatar a su hijo, pero…» (<i>Buscando a Nemo</i>). En la película: «Tres épocas y una obra inacabada de Lorca: ¿y si alguien la acabara?»</div><ul><li><b>A. La reseña:</b> un <b>vídeo de crítica de cine</b> de 1 min 30 s a 2 min (o un <b>audio</b>, como si fuerais colaboradores de la revista: una crítica o una entrevista entre dos personas), con 3 argumentos de lenguaje audiovisual, 1 sobre el mensaje y un veredicto claro.</li><li><b>B. La escena que falta:</b> inventáis una escena nueva que podría añadirse a la película: <b>guion de 1 página y storyboard de 6 viñetas</b>, o un <b>vídeo de 2 minutos como máximo</b>. Una misma situación en dos épocas, con recursos distintos y un elemento que las conecte.</li><li><b>C. Así está hecha:</b> un <b>dossier en Canva</b> de 4 a 6 páginas: <b>1.</b> portada, <b>2.</b> ficha técnica (título, dirección, año, duración y reparto), <b>3.</b> cuadro de las tres épocas, <b>4.</b> una escena analizada con 3 capturas del tráiler anotadas, <b>5.</b> símbolos (por ejemplo, la bola negra) y <b>6.</b> fuentes.</li></ul><h5>6. Sesión 4: presentamos y celebramos</h5><p>Cada equipo se presenta en 3-4 minutos: <b>1 minuto hablado</b> (nombre de la revista, premisa y quién ha hecho qué) y después enseña su producto; el producto es la presentación, no hacen falta diapositivas aparte. Luego votáis los <b>premios simbólicos</b> con los nombres de las revistas (mejor idea, mejor argumentación, mejor imagen o diseño y mejor presentación), que votáis cada uno en vuestro cuaderno cuando todos los equipos han presentado; no se vota a la propia revista y no hay nota. El «Ojo de lince» lo anuncia tu profesora si alguien demuestra un fallo de raccord. Se cierra con una <b>crítica personal de 120-150 palabras</b>: una frase para enganchar, dos argumentos de lenguaje audiovisual con ejemplo, un argumento sobre el mensaje y tu veredicto de 0 a 5.</p><div class=\"box ej\"><b>📘 Mini glosario:</b> <b>raccord</b> es la continuidad entre planos (posición, vestuario, luz, movimiento, sonido). <b>Match-cut</b> es el corte que une dos planos por su forma, color o movimiento. <b>Elipsis</b> es un salto en el tiempo sin contarlo. <b>Diegético</b> es el sonido que existe en la historia y <b>extradiegético</b>, la música o voz que solo oímos nosotros.</div><div class=\"box ej\"><b>Si no puedes ir al cine:</b> el proyecto, la rúbrica y los plazos son los mismos para todo el mundo. Tu profesora te indicará cómo ver la película o sus fragmentos principales y trabajarás en un equipo mixto con el resto.</div>";
 z.pasos=["<b>Antes del cine:</b> elige tu rol, escribe tus expectativas y recuerda la caza del fallo.", "<b>En las 24 horas siguientes:</b> completa la ficha de memoria con tu viñeta (se entrega al final, con tu cuaderno).", "<b>Sesión 1:</b> con tu equipo, elegid el nombre de la revista, repartid los roles y completad el cuadro de las tres épocas y las transiciones.", "<b>Sesión 2:</b> haced la autopsia del tráiler o de una escena, redactad el veredicto y completad la historia con ojos de guionista.", "<b>Sesión 3:</b> elegid el producto A, B o C, preparad la portada (nombre de revista y premisa) y cread el producto.", "<b>Sesión 4:</b> presentad, votad los premios y escribe tu crítica personal y tu autoevaluación."];
 z.entrega="Cada persona entrega en AULES su <b>cuaderno individual</b> completo al final del proyecto (carnet, ficha de memoria, crítica, autoevaluación y votos), escaneado en un único PDF. Cada equipo entrega <b>un solo envío</b>: lo sube la primera persona de la lista e indica los nombres del resto. <b>A:</b> el vídeo o audio, o un enlace con permiso de visualización. <b>B:</b> el PDF escaneado con guion y storyboard, o el vídeo. <b>C:</b> el dossier de Canva exportado en PDF y su enlace («cualquiera con el enlace puede ver»). Se añade siempre el dossier del equipo escaneado. Si escaneas las hojas, usa una app de escáner del móvil y comprueba que se lee bien. Los fotogramas deben ser breves, con la fuente citada; no se sube la película. Pide permiso a quien aparezca en un vídeo o foto, y usa música propia o con licencia abierta.";
 z.rub[0][1]="Usa con precisión al menos 4 conceptos de las unidades 1 a 3 (plano, raccord, premisa, estructura…), con ejemplos de la película";z.rub[4][1]="Clara, en tiempo y atractiva; empieza con el nombre de la revista y la premisa";
 COMPLEMENTARIAS.profeEnc={s:"cEIQx25FHRFE7eqgTu168A==",i:"t87AtwqFS4J33UVz",d:"/mYV0hoNdT9AbNq4HBvWb4MHMoS59Hy5Vd9/MtFxnzQ8OsZRykIFiUROqU/vGnc5YZuYDZUHKMoea2rjgkdhpiB/2wnLJGS/nO8hZvq1tCOeBMPgAS6joaTdTOlWbvl37cwZchvEBUI5VlR1MQuuufjqnefNCL+oZcQEqIxID0EWG2YUiqrJVUOgLzbMNEHtZrCtPDwru/j8yToUF5Um/jG9bR+RQwlgTt7n7saN9tAyLY1zDf3Xz5A602pSO2uTmoViI+sNfsaB6OiMcVSAVrPMzYzNZPD6R0+1cNDREo8IkI8vSttZJRi2IzPErys0ZYSHpBYOyhNZzifiglB8bDQKFTjmtfsboxmfEis3l5ZBb8pYnM+Ba9HdsF33I4uV9bRLd0pdb/vH0s7fjubyWLf4s+JDW0Z7lGjpLOpOQN5aENPLBsps5A1XSoxrwFbCLnNuoAeAo8YPbdOww6Ap6L56g7t4TkkRDh5JXvg7wnLfTHBpQN9nnjpUalo3kavJARtAnf82PcNv1eE55oCH7yW4uXo3obsWKBVh5ZSjS+PcFD64TTHv3lb6MeOwOoE3DTSLILhOZ3Jyke17R7rtZImR/vNtxL1j8me5tAdATLRVFuLmFp1U54INT0d/7ZsdGylK2w+vG592c3AXMVkCzHs41cfW9NF3hIt0cxiVI+guy6NFEEzKMVsvthCSZFFieZkonS+B28TAD+YwUA5zi4TSh1/lS1dMrf42HNBko9bdz1EUmczXxLZNy1bHBga9V1luQ3drgcjumA8YXiVWYTjtMueiLhXgH1dvvU9jqunxdIY4VpmvHinnYbZMYUKlMDhsIloFOUTeif8QABqtO1IRTN14YoA7AWwQneMU730WyakS5unCBt+GmoPKc0VP8IDqjS/grpzd3R6ZeIUPYHkIrwn2bMK8UrbE6sr5fjeSWN4GpsSimxBefBTWOZgMNoQufZe0z9e5vWixqbPgo38QLjcDyGHoGyqHfb+dJm7yzb/A/w6sAdIb2H6k3qSn9naL56YFBIgD01ivZtilQcDgfERloodZ7SLHE+DnPDQf3ni/mxXs5NpZJS/ocUA47FtX+pSx58MI36wUaC+kMJD/h2oS+TWWji1jwYFep20Ic6itzbi19iUHqF+bQUhJuDv4UZhHfa/jAMtucHVad5WOxQ0ha4354dbFjqxBl5LXMdvxoe2FdBGqjjkLtbWQLjEK4jHyOhYIC3v/dFQ85K4UuUR0kEvWmcUWyR8eMyA8fjOJc4RTjco1/Q/aK/Uy6hYZ4g2lEr88S5Ep9hTjJn0Jx9XM7wgd9uIortcX7mbiqvB1PI7uTRTXTCUjZy9smeBnLPPYZn9qYCDQF/bYmJ4QIGOvoTotF/DYO3uKTFwHneQtFz8MSpYZq30Gt+Dwoj0NUVwn/b/+N4B7kRoaClrH22VIvPr8e0PKCt9wWdwEnogip2E93UdR6yx1vNInCom+gcdZdav1ee052HoZNGN2OeDZYfe2/NH1dSkCkSuYzEw8w604RpnJfWYlsFj1SkpmYlKShYbWxTRMrqBxPGLyCNfvEDtVCv0JeZVfGEIJRZbnbYnwQTR7RqVb5bxGXuimDo2JBkuHeVBEnvYRcca/lVyoYJ6VII1f3mzsEmDNaLBgWu6GYz/VA7TBzUoArJUenLlb/Q6ltIpfpeIR90NSpERrTxJCKcGONz5GvUPFJcI52QikR6ljWI+f09mkmrDE41zCD4XXNV/sPtJkn+pyAfSzL4ThU6WmuThqreSLIFpW3OYH2zSMVRBcsbjXq2fqX/LazQadJWou1xNaRKniI/pb5CsiVdL/C8ohYKPxGlgNPLWyj1vJ8bEMwQk8a5N01RDsIXKdFDpExYIBPGOScXZZzhikenSmJ6yRqwNOWgoFjvRS6uI6eAfi9IDQ1e4ToZ3qle3V2kQwRrX+SH9X59tdW2ShHdLKvMhpiscwsdVrPoX1QwrYzIpSh3QAjkgNc6jwgCvPK39cPFcXDQ4ggJemv3My3tN8wLMvgUm86ZOV1E/m7JQuDbOBPTgQtIkr/k9J9N2K0aCPvCEFIrp0IXZ/vHU5TXuxOdCwDUHjqlgnVfnpGgd7jh6fBq+BVXf+LeqsuM0Cd+++SVHatHIkR5uj+gib1DRGNx/mYKkGjhVMJdvAztFqlo29/Jjba/lRMz6XQO9h3fIbBH7RuGiRUyqf8VbseBGUUMbiT7rd4V7eXIKOUxSMn7/E6c4prJDSesiwczWlYLdxNugcAepev8JTgVRIBBDK5ivjdIu3JIJhTJBObPPVMHk0KDEJSzC/dc7XuGnYYgboVQQYE9dzslwqkuUscj1KerISutZWsWBMuYO6oTXOjVZ+UZF4O6+EpCK4L8UVJD2jhGleC3eleOM3ZibQA692GUrw7YbvXl4YHmjKVck2ZbUrtdjLTIU683KTX8NcX3Ch+SIa/RYKipKajLh1HOGv8V5mHIBroa11c5QbgO2GJ1Ul3VDteK4fCXA82o6z2tb3e6L0Q8ihIj6SsHyIoOAvUHLHhywTM4RaXILLUJVjd+PyT9aRoXhWPu9yz+Um9xI3BxexQ8uxbRJDcNNAp/Nmko3pcS6v+1yegVVJmq6k+whv9W2otoJwxY7WVDz+Jjo13OYtsKvQyqJ/19S6J/ZRmRrJKZzk8C2YWLcQ6rdgLB6GBMmNTJklTO8xAcWfZmjoU3BpUikZA85ed1cDAMwd6eBZXcP15Xn+Mr1P89gut3+o9kld2nTZk+iSrDHOap3YSvReXBAym9S4AdDvYFMW/Ekqv1GtNglIy2miwPw+T/InSz7axjg2ZuAZP+Ye3O9uXg/zi5cJFWPdjbCYIiL6ik8/0Q98fJDJuVNKhwnGwDwwaipC6zFU4jIf98OS8B7vCVZ8IFSw2CNMxMo7w74P3nLIiON8svQFdpD9egTA5DR1lBCDeahgBx/MNq/ZNOKCOYSY1jaHkaggRmomWNIC5RAsh1ouhRlEZxkWMbOpmP9p5/yghDu+h05YwHEv2WLVePl8KUlR3Kp+lfbjHQqNy4YSPvro+TXOlypkCl/Dh5OXvNGFisQ2i73eR5MuScPv0f7SAOkekPJu+cY0+JWA7llCQwnLIDqZFnPM30yPS715M59boV/hDfGIdOclyRbqQAfBB9Sx+Eln6qC7ljMY9ur9pmyCrkmDRAJ/oeRbCCnpFi6Eo8zuEuXGEI/oSu/eERdsm9GrqJdoV9BevvBDA0VSNIi3sNLL5cmjiQsIoQq6JFOEpcDBAmh1ZRTWR+oadLB3c21tZggPEcuvNLoAoHWcUc6R7p+sSOxquzcdgNwEUWaRBCUMGx64nnflWubipzO3UjjHh+hhSdstWE7L9vJkvxrnQiCgYVe0uZp+psYBTL6xI7KKywnf+7OML1oueFXpH9BzHupvFy2vpGi2nn8YnxgEMRDK0GL0gUd8mh4nU/0VNWTxLITTOJbOtkHp357b+xiGeG1DjzyU7fNjVDPWbFBUEoVEB0dNyEn8oNYXIYw7UGqi06IJFbnTR09Eek03J9z1Ej55GBwKUGHwd/XfuBs="};
})();

/* v93: «La bola negra»: cuaderno individual y dossier del equipo, línea de opiniones solo para profesorado (cifrada), sin coevaluación */
(function(){
 const z=COMPLEMENTARIAS[0][1];
 if(z.v93)return;z.v93=1;
 z.obj=["Ver la película con una misión de observación y analizarla con el vocabulario de las unidades 1 a 3.", "Descubrir cómo están hechas las escenas: planos, composición, color, sonido y montaje.", "Defender una opinión con argumentos y presentarla en equipo, como una revista de cine, en el festival de la clase."];
 z.explora="<p>Sois la <b>redacción de una revista de cine</b>. Después de ver la película tenéis que contestar a tres preguntas: <b>¿qué cuenta?</b>, <b>¿cómo lo cuenta?</b> y <b>¿merece la pena?</b> (con argumentos, no con «me ha gustado»).</p><div class=\"box ej\"><b>Dos documentos:</b> el <b>cuaderno individual</b> (lo rellena cada persona) y el <b>dossier del equipo</b> (uno por equipo, lo rellenáis juntos). Los dos se entregan <b>al final</b> del proyecto.</div><p>📄 <a href=\"descargas/La-bola-negra-cuaderno-individual-alumnado.pdf\" target=\"_blank\" rel=\"noopener\">Cuaderno individual (PDF)</a> · <a href=\"descargas/La-bola-negra-dossier-equipo-alumnado.pdf\" target=\"_blank\" rel=\"noopener\">Dossier del equipo (PDF)</a></p><h5>Calendario del proyecto</h5><div class=\"tw\"><table><thead><tr><th>Cuándo</th><th>Qué se hace</th><th>Quién y dónde</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Antes del cine</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Carnet de espectador y reto «caza del fallo»</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual · Cuaderno individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Cine</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Se ve la película. En la sala no se escribe ni se graba</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">24 horas siguientes</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Ficha de memoria (se hace al día siguiente y se entrega al final)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Individual · Cuaderno individual</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 1</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Nombre de la revista, roles, cuadro de las tres épocas y transiciones</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 2</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Autopsia del tráiler o de una escena e historia con ojos de guionista</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 3</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Elección del producto, portada con premisa y producción</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo · Dossier del equipo</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sesión 4</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Presentaciones, votación de premios y crítica personal</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Equipo e individual</td></tr></tbody></table></div><div class=\"box ej\"><b>Normas de la sala y del debate:</b> móvil guardado y en silencio; en la sala no se graba ni se escribe (se memoriza y se anota al salir); se critica la idea y no a la persona; y no se cuenta el final a quien no la haya visto.</div><h5>1. Antes del cine: carnet de espectador</h5><p>Elige <b>un rol de observación</b> para ver la película y escribe tus expectativas: qué esperas de la película y qué te gustaría descubrir. Al repartir los roles de trabajo del equipo, <b>todas las personas tienen al menos uno</b>.</p><div class=\"tw\"><table><thead><tr><th>Rol</th><th>Te fijas en…</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">👁️ Ojo</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Escalas de plano, ángulos y composición: ¿qué planos se repiten y cuáles recuerdas?</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🎨 Pincel</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Color, luz, vestuario y decorados de cada época.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">✂️ Tijeras</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Montaje: cómo se pasa de una época a otra, qué objetos o gestos conectan tiempos y cómo es el ritmo.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🎧 Oído</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Música, silencios y sonidos de ambiente.</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">🔎 Detective</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Símbolos: ¿qué representa la bola negra? ¿Qué objetos o colores significan algo más?</td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">📝 Guionista</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Personajes, conflicto y estructura del relato en cada época.</td></tr></tbody></table></div><div class=\"box ej\"><b>🔎 Reto secreto: la caza del fallo.</b> Los <b>fallos de raccord</b> (un objeto que cambia de sitio, una luz que no cuadra, un peinado distinto) existen en casi todas las películas. En «La bola negra» puede haber uno… o ninguno. Estate atento a un fallo de raccord o a un <b>anacronismo</b> (algo que no encaja con la época). No lo apuntes en sala: al salir anota <b>el minuto aproximado, qué ves en el plano A y qué cambia en el plano B</b>. Sin pruebas no cuenta. Premio: el «Ojo de lince» en el festival. Si nadie encuentra nada, también puntúa un informe razonado sobre un raccord <b>bien resuelto</b>.</div><h5>2. Al salir: ficha de memoria (en las 24 horas siguientes)</h5><p>Hazla al día siguiente de ver la película, sin buscar nada en internet. <b>No hace falta entregarla ese día:</b> va con tu cuaderno al final.</p><ul><li>La <b>imagen que más te impactó</b>, descrita con su escala y su ángulo.</li><li>El momento que más me emocionó o incomodó, y por qué.</li><li>Lo que he visto desde mi rol de observación (indica cuál era).</li><li>Una <b>elipsis</b> (salto en el tiempo que no se cuenta) que hayas encontrado.</li><li>Caza del fallo: minuto, plano A y plano B.</li><li>Una pregunta para los directores.</li></ul><h5>3. Sesión 1: nuestra revista y el cuadro de las tres épocas</h5><p>Equipos de 3-4 (también parejas): elegid el <b>nombre de vuestra revista de cine</b> y repartid los <b>roles de trabajo</b> (dirección, guion y documentación, imagen y edición, voz y portavoz), de modo que todas las personas tengan al menos uno (en parejas, dos cada una). Los <b>roles de observación</b> del carnet se reflejan en el cuadro: cada cual rellena su fila. Completad entre todos un <b>cuadro de las tres épocas</b> (1931-32, 1937 y 2017): <b>color y luz, planos y movimiento, ritmo del montaje, sonido y música, y objeto o gesto que conecta</b>. Después anotad las <b>transiciones entre épocas</b> (corte, fundido o encadenado, objeto o gesto repetido, música continua, cambio de color) y qué significan.</p><div class=\"box ej\"><b>💡 Objeto o gesto que conecta.</b> Cuando una película salta de una época a otra, a menudo lo hace con algo que <b>se repite</b> y sirve de puente: un objeto, un gesto, una música, una luz o un color. Es el <i>match-cut</i> de la unidad 2. <b>Ejemplo muy claro:</b> en <i>2001: una odisea del espacio</i>, un simio lanza un hueso al aire y, en el siguiente plano, el hueso se convierte en una nave espacial. Tienen una forma parecida, y por eso saltamos millones de años sin darnos cuenta. <b>Tu pregunta:</b> en «La bola negra», ¿qué se repite al pasar de una época a otra y qué quiere decir?</div><div class=\"tw\"><table><thead><tr><th>Ejemplo de otra película</th><th>Qué conecta</th><th>Qué significa</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"><i>2001: una odisea del espacio</i></td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Un hueso lanzado al aire se convierte en una nave espacial (forma parecida)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Millones de años de historia humana se resumen en un solo corte</td></tr></tbody></table></div><h5>4. Sesión 2: autopsia del tráiler o de una escena</h5><p>Elegid el <b>tráiler oficial</b> o <b>una escena de la película</b> (2 minutos como máximo) que podáis ver en una plataforma oficial; se puede repetir en clase. <b>1.er visionado:</b> solo mirar. <b>2.º:</b> anotar plano a plano. <b>3.º:</b> solo escuchar, con la pantalla tapada. Después añadid lo que <b>recordáis de la película</b> y no sale en el tráiler.</p><div class=\"tw\"><table><thead><tr><th>Aspecto</th><th>Lo que observáis en el tráiler</th></tr></thead><tbody><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Número de planos y duración media</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Tres planos: escala, ángulo y movimiento</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Composición (regla, tipo de composición, color)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Transiciones y continuidad (corte, encadenado, <i>match-cut</i>, raccord)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Sonido y música (diegético o extradiegético; silencios)</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Efecto que busca en quien mira</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"><b>Lo que recordamos de la película y no sale en el tráiler</b></td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr><tr><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\">Vuestro veredicto: ¿funciona y por qué?</td><td style=\"border:1px solid var(--line);padding:.4rem;vertical-align:top\"></td></tr></tbody></table></div><h5>La historia con ojos de guionista</h5><p>Aplicamos la unidad 3 a la película. En el dossier completáis: el <b>tema universal</b> y la <b>premisa</b>; la <b>estructura en tres actos</b> con sus puntos de giro; los <b>personajes</b> (protagonista, antagonista y secundarios, con objetivo, conflicto y arco); preguntas rápidas sobre <b>voz en off, subtrama y punto de vista</b>; y una <b>escaleta de 5 escenas</b> unidas por <i>PERO</i> o <i>POR TANTO</i>. <b>Reto de escritura:</b> elegid una escena clave y escribidla en guion literario, en guion técnico breve de 3 planos y en audiodescripción (hay un espacio para cada uno en el dossier).</p><h5>5. Sesión 3: elegid el producto y haced la portada</h5><div class=\"box ej\"><b>✏️ La portada es escrita</b>: es la primera hoja o pantalla de vuestro producto (en un vídeo o audio, el título inicial) y la leéis en voz alta al presentar. Lleva el <b>nombre de la revista</b>, vuestra <b>premisa en una frase</b> y los integrantes. La <b>premisa</b> (o «log line», unidad 3) es una frase que cuenta <b>quién quiere qué y qué se lo impide</b>: «[Personaje] quiere [objetivo], pero [obstáculo]». Ejemplo: «Un pez payaso sobreprotector cruza el océano para rescatar a su hijo, pero…» (<i>Buscando a Nemo</i>). En la película: «Tres épocas y una obra inacabada de Lorca: ¿y si alguien la acabara?»</div><ul><li><b>A. La reseña:</b> un <b>vídeo de crítica de cine</b> de 1 min 30 s a 2 min (o un <b>audio</b>, como si fuerais colaboradores de la revista: una crítica o una entrevista entre dos personas), con 3 argumentos de lenguaje audiovisual, 1 sobre el mensaje y un veredicto claro.</li><li><b>B. La escena que falta:</b> inventáis una escena nueva que podría añadirse a la película: <b>guion de 1 página y storyboard de 6 viñetas</b>, o un <b>vídeo de 2 minutos como máximo</b>. Una misma situación en dos épocas, con recursos distintos y un elemento que las conecte.</li><li><b>C. Así está hecha:</b> un <b>dossier en Canva</b> de 4 a 6 páginas: <b>1.</b> portada, <b>2.</b> ficha técnica (título, dirección, año, duración y reparto), <b>3.</b> cuadro de las tres épocas, <b>4.</b> una escena analizada con 3 capturas del tráiler anotadas, <b>5.</b> símbolos (por ejemplo, la bola negra) y <b>6.</b> fuentes.</li></ul><h5>6. Sesión 4: presentamos y celebramos</h5><p>Cada equipo se presenta en 3-4 minutos: <b>1 minuto hablado</b> (nombre de la revista, premisa y quién ha hecho qué) y después enseña su producto; el producto es la presentación, no hacen falta diapositivas aparte. Luego votáis los <b>premios simbólicos</b> con los nombres de las revistas (mejor idea, mejor argumentación, mejor imagen o diseño y mejor presentación), que votáis <b>en equipo</b>, en el dossier, cuando todos los equipos han presentado; no se vota a la propia revista y no hay nota. El «Ojo de lince» lo anuncia tu profesora si alguien demuestra un fallo de raccord. Se cierra con una <b>crítica personal de 120-150 palabras</b>, en un único texto argumentativo (sin responder por apartados): una idea que enganche, dos argumentos de lenguaje audiovisual con ejemplo, un argumento sobre el mensaje y tu veredicto de 0 a 5. Después, tu <b>autoevaluación</b> en preguntas: qué has aprendido y qué es lo más importante.</p><div class=\"box ej\"><b>📘 Mini glosario:</b> <b>raccord</b> es la continuidad entre planos (posición, vestuario, luz, movimiento, sonido). <b>Match-cut</b> es el corte que une dos planos por su forma, color o movimiento. <b>Elipsis</b> es un salto en el tiempo sin contarlo. <b>Diegético</b> es el sonido que existe en la historia y <b>extradiegético</b>, la música o voz que solo oímos nosotros.</div><div class=\"box ej\"><b>Si no puedes ir al cine:</b> el proyecto, la rúbrica y los plazos son los mismos para todo el mundo. Tu profesora te indicará cómo ver la película o sus fragmentos principales y trabajarás en un equipo mixto con el resto.</div>";
 z.pasos=["<b>Antes del cine:</b> elige tu rol, escribe tus expectativas y recuerda la caza del fallo.", "<b>En las 24 horas siguientes:</b> completa la ficha de memoria con tu viñeta (se entrega al final, con tu cuaderno).", "<b>Sesión 1:</b> con tu equipo, elegid el nombre de la revista, repartid los roles y completad el cuadro de las tres épocas y las transiciones.", "<b>Sesión 2:</b> haced la autopsia del tráiler o de una escena, redactad el veredicto y completad la historia con ojos de guionista.", "<b>Sesión 3:</b> elegid el producto A, B o C, preparad la portada (nombre de revista y premisa) y cread el producto.", "<b>Sesión 4:</b> presentad, votad los premios y escribe tu crítica personal y tu autoevaluación."];
 z.entrega="Cada persona entrega en AULES su <b>cuaderno individual</b> completo al final del proyecto (carnet, ficha de memoria, crítica, autoevaluación y mini glosario), escaneado en un único PDF. Cada equipo entrega <b>un solo envío</b>: lo sube la primera persona de la lista e indica los nombres del resto. <b>A:</b> el vídeo o audio, o un enlace con permiso de visualización. <b>B:</b> el PDF escaneado con guion y storyboard, o el vídeo. <b>C:</b> el dossier de Canva exportado en PDF y su enlace («cualquiera con el enlace puede ver»). Se añade siempre el dossier del equipo escaneado, que incluye los votos. Si escaneas las hojas, usa una app de escáner del móvil y comprueba que se lee bien. Los fotogramas deben ser breves, con la fuente citada; no se sube la película. Pide permiso a quien aparezca en un vídeo o foto, y usa música propia o con licencia abierta.";
 z.rub[0][1]="Usa con precisión al menos 4 conceptos de las unidades 1 a 3 (plano, raccord, premisa, estructura…), con ejemplos de la película";z.rub[4][1]="Clara, en tiempo y atractiva; empieza con el nombre de la revista y la premisa";
 COMPLEMENTARIAS.profeEnc={s:"s83yr4n+q37Cvubp2xLolA==",i:"tYMyIwE6rYMhfW7j",d:"gtf+hDi2ycwawOxT6/GYcM4wd7Yb47s8SioaTZ0kdmTBMdjqitnYMQ9jG+RRQt5Nz34D5WCdf/obv6Os/xkQgmIjAPJZuWr49wy3eyUHIjeuDQ0H1WJRD9pfd7PfTDmXhfMTzgdiP/kl9ehSdNsUqP7K52zoH83ilkj83RjdJATePy7mmVTY/Rdq4q2nsio1/vlWZgFmVwgDbZW8hxFp4CwwSnlCvoZo5X12l/PLFK1tfqTxNHFZ0FAE1Q0XmLpj1TxiTRqaEIdhtTbEF4z7FEejZyqrpXytQACaDhQqv3X6wI+rrMyv8pIemMTkWx05fm7pwYblI0GGf7w8UTyt6lwdLdPUoUzEuhaarH2qwl5e0qSAvOOpZZctLq+CDxIdcASFpGsV7WiQTXtQ4ms/sC/Fek0GhZ0vkxnrL3aKBljALoo6nBZy4K5iQYmyeEjXh1M5oLkOHYnmqB0v/m7T1RuLFZ6fQNaRn5EfGwIlmZlWPxd5zWLX9h/wNdWTXcHZijsoNfjLEtf3XUbmauH8oq3eVEX6L9AhJl5sbLecssDWfaPyn3aQG0iQ2NwNfcdsR46kQOvLrS76dvdz3wQk8Os5k4ErEaVFC/63NNq4wcoWkMHd+65AkEwq3ReTWGN0cXkvjTE67l80vQhB89J+Q27r6G/NWW3h1Bl5FXQFb6cO5hPbH8S3woJgxrhr5v6HC6+DL0aVxj18WtkKU4TwRkEfVuXiTpRsGjjGTNoINvF5NqEdkjOk7y8i7+Q/35bMezZSCRueHLiqAfq3Mm/EW8JqSDYrXxUCxBiCCXgFmuShLQLXgQuTBGwUbaLS3rLI0pwHAN18+UWBYwpF15vG7zOiF09MEMNKZ3lv/7L0nujTJsJnKBxJ3CIISaDznTqIJvL2AWlyUYI3ZmcmyPbSoU4LPVh+flpHh19nj6hujQawK1MOV0GPmT3TuIqphpyiuXsj9BerupJnwM3nrBXrv04ygbRm1EFHLhvMfCRiBknfkrHfYxeQR93/Q9UM907Ux+Jo93IPhKywjkzaBAI+ZVg3PbTP+DRnFGuez43JPn9im6VFa8TJ9qWOo+I/0/IW7SJUVBFl32JOEar/Il6USYtPaNRQ4UGmkDe1w7jg1L8xc25EMVYysLdki4g7txCTHYWSfBoz69bhZziKnPofjUh+zJP7fGeWAslxQBvsKzecD4AZei0qbMia/JxH8jeALmH0DyZFRMKC/XEnm8kkS/YLJQqCJcRPkV0gweO7wHy5IeCyDKVJdlQV90vMd5UycLK5JZGV3lo8TIj6jCSCmdRVLLBom+dEqHDfjbrYw9fj7YJWpVVg3tOB8qNoWH90ho2GG2VKTzdDf8o/R+DUjZMllq9xt5BT0G7/eLKoiZtW6ZNAO2716RDju77UOmx9cHy8rNzxpEBS3GHUrpscuWsjBDHwjQ/OmnYftO+z8tiisdkhcguLIU2a6uJU7y/aK/NUYQRnuhha11hskD+W1A5020MzTbNSHZ7zR77mLsWUJa2R6+inNadc8YFI3GNkg4zPKKBmiRFy7M65jAP2ZrzkezwHv/fDX954qEYxUROHZ3ke9XSulbl2l+aq96zVi199NAB5G1jcQJPvyqvg1X4fSyebFwGXJJG84+szKsdVoVsphSgT6WfVi8WcTxZaOJhrX0grVzw/+3Zy3RFMk2+qX/FYmeXJ5ei4jBcXvkz21Imjp7ASKjtljkYQl505SvV4JXEY/LYYzoF/lw7+Uen+CDobh5P9p+dxqiYjS8v11nqpmIRRTk2jD0l5IGfsnzy0hkxp0+KOjwKQ059o6mUB+AP7ChxTtSICM6eWA3Aeb8njL2Q6zfwIbf1K2yfaJnyHxyp434vWbYQWoGAGC/ubqnHI6xAV47h4d0nFxWFIt2NaIJa7lKYfQMhXmDveUqPbWcbs+HzsHOvJ1EgctEwqItvKfRZeJKJRTZM7Xzf5MneGf8a2XdyOHRsb6ePhazPH7U0apsLW0vNRtC6Cmgj+J7YHRJ9gpI2FVk1EOvjZddL1dXmdmSdIFOgS/W6KsScue8zYX3OxsIzgdafRIyIxRGUnsHV7GCdNPg60p7ntyAKNKDznkVbjQKwfqLVOwE7cz2LhRnRGzalT/PAb3wlnvoVzghPjKN4BqNrWyEptqqkvtA1w72so97xjms/M3p95bpPJ05d/uSFMfCWNAw+vFZm8CIGO+l7KqxJleyXYSdMdnN0LzhlyhVwwXTN579J+7mDZI51uW61QI7fwa2yoKVssfcAjhCPs2fTHoLnVhbDGNLnu0HsamQ7mb4BsniMs4hMOdsdTWeBefZjau82tKfF3lkxeHKSekEPeGTc5wIgx+Wbaett1wyzZ7sW0B81otFnv6oEycNuS8BgLH7VUJvo0s5b8zs4jMzAOsDYocbSYLLr5kQxAbJfA4sWiYj2p1m3RZX6dT8xDmV24AX2KkFVVWkZw4PxSF4D+Y0mPQxh3vGrk+HU2PtwK0xx3iHKeiM9OcvJRRR3b40gmn8KVU1IkKHFr+Buvsg2JWHOho8pHWx6rDRPW+bE8p4xXtchsEDl3DKgoYO/SiC2R5CwnRBzTXZefW6DGXV/r7VrZehPBLcRudQ71X2lfkK/3evG4x1h45LcUPY43odqvTbtXfs79JyzJ5WRzSRa6K1vXFbeOdwqOM9WlLZBbpi5u++YEwpoxio8ahmE2r9JWmE53osGUTeaxRUePAOEzfL0g159zaF+tU1DZ8gLY8GTgBKe63vy0+9+wUyh2ZJ6fnOdwrFvVHwBeajdOwi79uwRoEJUmXwSF5uvpWAldCbdI627vUhsNQ0mFl/0NNBJqRXyXiMP3JMzUduFRzVPGmNjfgKfB/3MkWbXCg/0+dTaYaxIF201dF6bJ5TCHzp4WhqIrcG8xuIdHJ3GHTLLca6W9C/MoaxwACbLrdUl2INtQGXvBiBWk7v1k4bxwm55KrSoJ2Zo1VBs7DHsLr3nSPASgqVf0egWsvzj1dNey7n9V6VQ81fUtYD9V4bcCu3G9fMgLACtwk7coxPvUlwg5U1GGBqv0Sg4Ds+4P1CR2idNU2tKmHGZlm0+2cZw8bAn0OL9I6i9cMikkHS4IV6tDkds2hB+F3uqGGuBc5Al8XFSqcMYIkhpxdTc1K4ioPp5OzqwsKxKCFqQp4DDXI7kzHdf1Jit8cp997T1iBy7NOPNxQjNw2QMqallBBpTD78+7wucKeH/lZOBA6hctBEoCPtRIv+Nbm6zr43cGk66+V/ItUl5KF8jD95v+lMgHUtY+Hm8ng5VJduDDUOSrpS5WIYi943k5z8OWx6pTiqwlNm93K8BnpmXA/N9UouQw1aybbzrL8veAXL03KlD1rIsHb4Jkz5v5D8531zHorO0khkIJayw2qV1QF/0ZHTPq8RFsAl8pgK/O0QcdevU7twEkl6JErjsudHCuaftjxJCCzrD3saZlp287z2kTdtEvrwUMAfkds7FwmOe1viaPIRsQYbDJeloWKGKFDKODFaW9U+M/pBmpzpHApwpsTh/SbFwxdq2bbQb+ZjQKA0JEhAGJ"};
})();

/* v94: teoría del storyboard reorganizada */
(function(){
 const r=CONTENIDO[3].rico;
 const i=r.findIndex(b=>b[0]==="h"&&b[1]==="D. El storyboard");
 const j=r.findIndex((b,k)=>k>i&&b[0]==="h");
 if(i<0||j<0||r.some(b=>b[0]==="sbdib"))return;
 const keepLinks=r.slice(i,j).filter(b=>b[0]==="ul"&&/openculture/.test(JSON.stringify(b)))[0];
 const keepTools=r.slice(i,j).filter(b=>b[0]==="ul"&&/Canva:/.test(JSON.stringify(b)))[0];
 const N=[
 ["h","D. El storyboard"],
 ["def","Storyboard","Serie de <b>dibujos en secuencia</b>, como un cómic, que muestran cómo se verá cada plano <b>antes de rodarlo</b>. Cada viñeta lleva debajo unas líneas de texto, el <b>pie de viñeta</b>, con la información técnica esencial."],
 ["story",[[0,"general","normal","fijo","goteo del grifo"],[45,"americano","normal","fijo","zumbido del frigorífico"],[88,"primer plano","normal","travelling in lento","silencio y respiración"]]],
 ["niv",2,"D.1","Para qué sirve"],
 ["p","Un storyboard no es un trabajo extra: <b>ahorra tiempo y dinero</b> en un rodaje. Se hace antes de grabar y sirve para tres cosas:"],
 ["ol",["<b>Decidir.</b> Probar en papel qué plano, desde dónde y con qué corte cuenta mejor cada momento.","<b>Compartir.</b> Que dirección, fotografía, sonido y actores vean lo mismo y no cada uno su película.","<b>Detectar problemas.</b> Un fallo de continuidad, un salto de eje o un plano que sobra se corrige con una goma, no con otra jornada de rodaje."]],
 ["tabla",["Dónde se usa","Para qué sirve ahí"],[["Cine de acción y efectos","Coreografiar persecuciones, peleas y escenas peligrosas plano a plano antes de rodarlas"],["Animación","Es imprescindible: la película se dibuja casi entera en viñetas antes de animar un solo fotograma"],["Publicidad","Enseñar la idea del anuncio al cliente antes de producirlo"],["Videojuegos y vídeos de empresa","Planificar escenas cinemáticas y explicar cómo será el vídeo antes de grabar"]]],
 ["niv",2,"D.2","Qué se escribe bajo cada viñeta"],
 ["p","El dibujo muestra <b>qué se ve</b>; el pie de viñeta explica <b>todo lo demás</b>. Son pocas líneas, siempre en el mismo orden, para que cualquiera del equipo las encuentre al instante. Estas son las líneas, con un ejemplo de cada una:"],
 ["tabla",["Línea","Qué se escribe","Ejemplo"],[
  ["<b>ESC</b>","Número de la escena (un mismo lugar y momento).","1"],
  ["<b>IDENT</b>","Identificación: interior o exterior, lugar y momento del día. Se escribe como en el guion.","INT. PASILLO · NOCHE"],
  ["<b>P</b>","Número de plano dentro de la escena: 1.2 es el plano 2 de la escena 1.","1.2"],
  ["<b>PLANO</b>","Escala, angulación y movimiento de cámara, con las palabras de la unidad 2.","Plano medio · normal · dolly in lento"],
  ["<b>ACCIÓN</b>","Qué ocurre, en presente y en una línea. Solo lo que se ve.","Marta saca la llave y abre la puerta."],
  ["<b>AUDIO</b>","Lo que se oye: diálogo (con quién habla), música, efectos o silencio.","Llave en la cerradura (efecto). MARTA: «¿Hay alguien?»"],
  ["<b>OBS.</b>","Observaciones: transición hasta el plano siguiente, duración aproximada o aviso de continuidad.","Corte directo · 3 s · la llave va en la mano derecha"]]],
 ["clave","Regla de oro: <b>frases cortas, en presente y solo con lo que se ve o se oye</b>. «Marta está nerviosa» no se puede dibujar ni grabar; «Marta mira el reloj dos veces y se muerde el labio» sí."],
 ["p","Mira cómo queda en tres viñetas seguidas: un personaje recorre un pasillo y entra por una puerta. Es un ejemplo original, hecho para esta unidad."],
 ["sbdib","secuencia"],
 ["tip","🎯","Fíjate","Entre la viñeta 1 y la 2 hay un <b>corte directo</b> (no se anota nada); entre la 2 y la 3 se escribe «fundido a negro» porque no es un corte. Las flechas del dibujo se explican en el siguiente apartado."],
 ["niv",2,"D.3","El lenguaje de las flechas"],
 ["p","Las flechas permiten ver el movimiento <b>sin tener que escribirlo</b>. Hay un reparto sencillo: las <b>flechas finas y discontinuas, dentro del dibujo</b>, son lo que se mueve en la escena (personajes, coches, objetos); las <b>flechas gruesas, sobre el borde de la viñeta</b>, son lo que hace la cámara."],
 ["sbdib","flechas"],
 ["tabla",["Transición o movimiento","Cómo se indica"],[["Corte directo","No se indica"],["Travelling o panorámica (lateral), tilt (vertical)","Flecha gruesa hacia donde va el movimiento"],["Dolly in o dolly out (hacia o desde el tema)","Flecha diagonal en la dirección del movimiento"],["Zoom","Cuatro flechas dentro de la viñeta, hacia dentro o hacia fuera"],["Encadenado","Dos líneas curvas cruzadas en forma de X entre las viñetas"],["Fundido, barrido, cortinilla","Se escribe el nombre entre las viñetas"],["Movimiento de un personaje u objeto","Flecha fina discontinua dentro del dibujo"]]],
 ["niv",2,"D.4","Cómo hacerlo en la práctica"],
 ["p","Para empezar basta con <b>papel y lápiz</b> o una plantilla de viñetas. No hace falta dibujar bien: bastan figuras sencillas, lo importante es el encuadre y la composición. Un <b>animatic</b> es un storyboard montado en vídeo, con sonido y tiempos, para comprobar el ritmo antes de rodar. Si prefieres hacerlo en digital, estas son opciones frecuentes:"],
 keepTools,
 ["tip","⚠️","Ojo","Las condiciones de estas herramientas cambian con frecuencia. Comprueba qué ofrece la versión gratuita antes de empezar y no subas datos personales ni imágenes de otras personas sin su permiso."],
 ["niv",2,"D.5","Cómo saber si está bien hecho"],
 ["clave","Un storyboard está bien hecho si alguien que no ha leído el guion entiende <b>qué ocurre, qué se ve y qué se oye</b> solo con mirarlo."],
 ["ul",["<b>Encuadre claro:</b> se ve qué entra en el plano y qué queda fuera.","<b>Flechas y señales</b> para los movimientos de cámara y de los personajes.","<b>Pies de viñeta completos:</b> ESC, IDENT, P, plano, acción, audio y observaciones.","<b>Continuidad:</b> el mismo personaje y los mismos objetos de un plano a otro, y la misma dirección del movimiento.","<b>Ni un plano de más:</b> cada viñeta aporta algo nuevo a la historia."]],
 ["h5","Ejemplos reales para verlos de verdad"],
 ["p","Aquí tienes tres sitios con storyboards de películas conocidas. Son páginas de terceros (en inglés): fíjate sobre todo en las <b>imágenes</b>, que no necesitan traducción. Los dibujos pertenecen a sus autores; aquí solo te llevamos a ellos."],
 keepLinks,
 ["tip","🎯","Mini-ejercicio","Elige una viñeta de uno de los ejemplos y descríbela con las líneas de D.2: escala, ángulo, movimiento, acción y qué crees que suena. Después compárala con la escena final, si la tienes."],
 ["nota","Cuando quieras practicarlo, tienes la actividad A3.6 (storyboard de una persecución) al final de la unidad."]
 ];
 r.splice(i,j-i,...N);
})();

/* v94b: plantilla A3.6 con el pie de viñeta (ESC, IDENT, P, plano, acción, audio, obs.) */
(function(){
 const a=CONTENIDO[3].rico.find(b=>b[0]==="act"&&/A3\.6/.test(b[1]));if(!a)return;const z=a[2];
 const f=t=>typeof t==="string"?t.replace("con espacio para escala, ángulo, movimiento, acción y sonido, y transición","con el pie de viñeta completo (ESC, IDENT, P, escala, ángulo, movimiento, acción, audio y observaciones; el apartado D.2 de la teoría explica qué escribir en cada línea)"):t;
 ["explora","entrega","obj"].forEach(k=>{if(z[k])z[k]=f(z[k])});
 if(z.pasos)z.pasos=z.pasos.map(f);
})();
