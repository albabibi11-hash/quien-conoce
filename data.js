/* Contenido del concurso. Las 15 preguntas son las originales, sin cambiar la redacción. */
window.QDATA = {
  PLAYERS: ['Cristina', 'Jorge', 'Alba'],
  COLORS: { Cristina: '#ff4fa3', Jorge: '#22d3ee', Alba: '#ffd23f' },
  LETTERS: ['A', 'B', 'C', 'D'],
  TIME_CLOSED: 45,   // segundos de cuenta atrás en preguntas con opciones
  TIME_OPEN: 90,     // segundos en preguntas abiertas
  TIME_FLASH: 10,    // ronda final
  TIME_TIE: 15,      // desempate
  ROUNDS: [
    { who: 'Cristina', q: [
      { t: 'Cristina está en una cena y alguien dice: «Yo mañana madrugo, me voy ya». ¿Qué hace ella?', o: [
        'Le dice que se quede, que todavía es pronto.',
        'Se apunta a irse… pero acaba siendo la última.',
        'Dice que ella también se va y desaparece sin despedirse de nadie.',
        'Propone cambiar de sitio y alargar la noche.'] },
      { t: 'Si Cristina tuviera que participar en un reality, ¿en cuál duraría más?', o: [
        'MasterChef.', 'Supervivientes.', 'La isla de las tentaciones.', 'Gran Hermano.'] },
      { t: 'Cristina tiene una tarde libre, se arregla y sale de casa. ¿Qué es lo más probable que pase?', o: [
        'Que vuelva con un plan nuevo para el fin de semana.',
        'Que termine cenando fuera aunque no estaba previsto.',
        'Que se encuentre con alguien y se le alargue la tarde.',
        'Que vuelva contando una historia que no se cree nadie.'] },
      { t: 'Si Cristina tuviera un programa de televisión, ¿cómo se llamaría y de qué trataría?', open: true },
      { t: '¿Qué frase podría decir Cristina en cualquier situación y que todos reconoceríamos inmediatamente como suya?', open: true }
    ] },
    { who: 'Jorge', q: [
      { t: 'Jorge sale de casa diciendo que vuelve pronto. ¿Qué es lo más probable que ocurra?', o: [
        'Acaba en un sitio que no estaba en los planes.',
        'Se encuentra con alguien y cambia toda la noche.',
        'Vuelve a casa cuando ya nadie está despierto.',
        'Vuelve pronto, pero al día siguiente está desaparecido recuperándose.'] },
      { t: 'Jorge tiene que elegir un superpoder para sobrevivir a su vida diaria. ¿Cuál escogería?', o: [
        'Poder teletransportarse para no perder tiempo en desplazamientos.',
        'Saber siempre qué está pensando la gente.',
        'Parar el tiempo cuando tiene algo que estudiar.',
        'Poder escuchar cualquier canción en su cabeza con calidad de concierto.'] },
      { t: 'Jorge tiene que ir a un evento donde no conoce absolutamente a nadie. ¿Qué hace?', o: [
        'Se queda con el móvil hasta que aparece alguien conocido.',
        'Encuentra a alguien con quien hablar en cinco minutos.',
        'Se convierte en el que pone la música.',
        'Se quiere ir, pero termina siendo de los últimos.'] },
      { t: 'Si Jorge se hiciera famoso mañana, ¿por qué creéis que sería y qué titular aparecería sobre él?', open: true },
      { t: 'Si tuviera que borrar una aplicación del móvil para siempre, ¿cuál creéis que le dolería más eliminar?', open: true }
    ] },
    { who: 'Alba', q: [
      { t: 'Te ofrecen un trabajo increíble, pero tienes que mudarte mañana a otra ciudad. ¿Qué haces?', o: [
        'Digo que sí y ya resolveré el resto después.',
        'Necesito organizarlo todo antes de dar una respuesta.',
        'Llamo a mi familia y amigas para pedir opinión.',
        'Me emociono muchísimo, pero empiezo a pensar en todo lo que dejo aquí.'] },
      { t: 'Estás preparando una maleta para un viaje de tres días y no cabe todo. ¿Qué sacrificas?', o: [
        'Los zapatos de repuesto.', 'Los productos de belleza.',
        'La ropa para posibles planes improvisados.',
        'Algo que no necesitaba llevar, pero que he metido por si acaso.'] },
      { t: 'Te despiertas y descubres que durante las próximas 24 horas eres invisible. ¿Qué haces?', o: [
        'Escucho conversaciones que normalmente no podría escuchar.',
        'Entro en sitios a los que normalmente no tendría acceso.',
        'Me dedico a hacer bromas y desaparecer.',
        'Aprovecho para observar qué hace la gente cuando cree que nadie la ve.'] },
      { t: 'Si tuvieras que protagonizar un reality sobre tu vida, ¿cómo se llamaría?', open: true },
      { t: '¿Qué pequeña tontería podría arruinarte completamente un día que iba genial?', open: true }
    ] }
  ],
  /* Ronda final «El todo o nada». Las 4 opciones de cada pregunta son inventadas (se pueden cambiar aquí). */
  FLASH: {
    Cristina: { t: '¿Qué elegiría Cristina si tuviera que cancelar uno de sus planes favoritos?', o: [
      'El gimnasio, sin pensárselo dos veces.',
      'La cena con las amigas (y lo sufriría muchísimo).',
      'El plan de sofá, manta y serie.',
      'Ninguno: los cambia todos de día y se apunta a todo igual.'] },
    Jorge: { t: '¿Qué haría Jorge si le regalaran un viaje mañana mismo?', o: [
      'Hace la maleta en diez minutos y se va.',
      'Primero pregunta quién se apunta.',
      'Se lo piensa tanto que pierde el vuelo.',
      'Lo cambia por las entradas de un festival.'] },
    Alba: { t: '¿Qué sería lo primero que haría Alba si le tocara un premio de 10.000 euros?', o: [
      'Reservar un viaje esa misma noche.',
      'Guardarlo todo y no contárselo a nadie.',
      'Invitar a toda la familia a una cena por todo lo alto.',
      'Irse de compras y volver con la mitad.'] }
  },
  /* Desempate: opciones ordenadas de menos a más, para poder medir quién se acerca más. {P} = protagonista. */
  TIE: [
    { t: '¿Cuánto tarda {P} en arreglarse para una cena importante?', o: ['Menos de 15 minutos', 'Media hora', 'Una hora', 'Más de una hora… y aun así llega tarde'] },
    { t: 'Si {P} dice «llego en cinco minutos», ¿cuánto tarda de verdad?', o: ['Cinco minutos, ni uno más', 'Un cuarto de hora', 'Media hora larga', 'Más de una hora'] },
    { t: '¿Cuántas veces mira {P} el móvil durante una cena familiar?', o: ['Ninguna', 'De 1 a 5', 'De 6 a 15', 'No lo suelta en toda la cena'] },
    { t: '¿Cuántas alarmas se pone {P} para levantarse un lunes?', o: ['Una y se levanta', 'Dos o tres', 'De cuatro a seis', 'Más de seis'] },
    { t: '¿A qué hora se iría {P} a dormir en Nochevieja?', o: ['Antes de la una', 'Entre la una y las tres', 'Entre las tres y las seis', 'Desayuna churros y luego ya se verá'] },
    { t: '¿Cuántos audios de WhatsApp manda {P} en un día normal?', o: ['Ninguno, solo escribe', 'Uno o dos', 'De tres a diez', 'Es un pódcast andante'] }
  ],
  INTRO: 'Bienvenidos al concurso en el que vamos a descubrir quién presta atención, quién vive en su propio mundo y quién conoce a su familia bastante menos de lo que presume.',
  SUB: 'En esta familia se sabe demasiado... o eso creemos.'
};
