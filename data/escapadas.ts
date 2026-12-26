import type { Escapada } from "@/lib/types";

// Contenido inicial. Se usa cuando Supabase no está configurado
// y también lo carga `npm run seed` en la tabla `escapadas`.
export const escapadasSeed: Escapada[] = [
  // Fotografía original y licencia: https://unsplash.com/es/fotos/ciudad-con-edificios-de-gran-altura-bajo-cielo-azul-con-nubes-blancas-durante-el-dia-8kswg5VOq2k
  {
    slug: "jerez-2027-02-19",
    ciudad: "Jerez de la Frontera",
    emoji: "🇪🇸",
    pais: "España",
    iata: "XRY",
    foto: {
      url: "https://images.unsplash.com/photo-1608580962147-dc17c01d987c",
      autor: "inma santiago",
      pie: "Arcoíris sobre los tejados de Jerez de la Frontera"
    },
    gancho: "Tabancos, plazas del casco histórico y una mañana entre el Alcázar y la catedral.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Jerez",
      salida: "12:15",
      llegada: "13:35",
      aerolinea: "Wizz Air Malta (W47539)"
    },
    vuelta: {
      origen: "Jerez",
      destino: "Madrid",
      salida: "15:30",
      llegada: "16:40",
      aerolinea: "Wizz Air Malta (W47540)"
    },
    precio_vuelos: 63.005,
    alojamiento: {
      nombre: "Hotel El Coloso",
      tipo: "hotel",
      habitacion: "Habitación doble o con dos camas y baño privado",
      precio: null,
      precio_doble: 130,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado. IVA incluido.",
      booking_path: "es/el-coloso"
    },
    plan: {
      viernes: "Tras aterrizar a las 13:35, toma un taxi al centro. El hotel admite el registro desde las 12:00. Guarda las maletas y empieza a las 15:45 por la plaza del Arenal. Sigue a la plaza de la Asunción y a San Miguel. Hacia las 19:30, reserva una mesa en un tabanco del centro.",
      sabado: "A las 11:00, haz la Visita guiada por el Alcázar y Catedral de Jerez desde plaza del Arenal. El recorrido de dos horas termina en la plaza de la Encarnación. Come hacia las 13:30 cerca de la plaza de la Yerba y recorre a media tarde el barrio de Santiago. Por libre, enlaza el exterior del Alcázar, el entorno de la catedral y la plaza de la Asunción.",
      domingo: "Desayuna hacia las 09:30 y recorre la plaza de Las Angustias y San Miguel antes de hacer la salida. Deja el equipaje listo y reserva un taxi sobre las 12:45 para estar en la terminal hacia las 13:10."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Alcázar y Catedral de Jerez",
        precio: 34,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en la plaza del Arenal y final en la plaza de la Encarnación. Incluye la entrada al Alcázar y a la catedral.",
        url: "https://www.civitatis.com/es/jerez/visita-guiada-alcazar-catedral/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 en el casco histórico. Tras el taxi y el registro, el paseo empieza con el equipaje resuelto.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por San Miguel o por la plaza de la Asunción?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/silhouettes-of-two-people-on-a-sunlit-curved-wall-BgcXi2RwjDA
  {
    slug: "vigo-2027-02-19",
    ciudad: "Vigo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "VGO",
    foto: {
      url: "https://images.unsplash.com/photo-1785619147184-5ef7770b0be8",
      autor: "Clara García",
      pie: "Luces y sombras en el Halo de Vigo"
    },
    gancho: "Un fin de semana para recorrer el Casco Vello y ver la ría desde O Castro.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Vigo",
      salida: "07:10",
      llegada: "08:30",
      aerolinea: "Iberia (IB465)"
    },
    vuelta: {
      origen: "Vigo",
      destino: "Madrid",
      salida: "17:45",
      llegada: "19:00",
      aerolinea: "Iberia (IB1132)"
    },
    precio_vuelos: 70.935,
    alojamiento: {
      nombre: "Hotel Celta",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado",
      precio: null,
      precio_doble: 86.59,
      nota: "Promoción pública de Booking.com con pago en línea, no reembolsable. Incluye impuestos y cargos.",
      booking_path: "es/celta-vigo"
    },
    plan: {
      viernes: "Tras aterrizar, toma la línea A o un taxi hacia Urzáiz. El hotel tiene consigna y admite el registro desde las 14:00. A partir de las 15:00, con las maletas guardadas, recorre el Halo y la rúa do Príncipe. Baja por la Praza da Constitución hasta el Náutico y quédate a cenar en el Casco Vello.",
      sabado: "A las 11:00, empieza el Free tour por Vigo bajo El Sireno, en Porta do Sol. Tras unas dos horas por el Casco Vello y el Náutico, come hacia las 13:30 en O Berbés y sube por la tarde al mirador de O Castro. Por libre, recorre la Concatedral, la Praza da Constitución y la Estación Marítima antes de comer.",
      domingo: "Tras desayunar, haz la salida antes de las 12:00 y deja las maletas en la consigna. Pasea por la Alameda y vuelve a comer cerca de Urzáiz. Recoge el equipaje hacia las 14:30 y toma un taxi para estar en la terminal hacia las 15:15."
    },
    actividades: [
      {
        nombre: "Free tour por Vigo",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro bajo El Sireno, en la plaza Porta do Sol. Paseo a pie por el Casco Vello y el Náutico. Propina voluntaria.",
        url: "https://www.civitatis.com/es/vigo/free-tour-vigo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:00 con el equipaje en la habitación, tras el registro desde las 14:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué vista de la ría prefieres, la del Náutico o la de O Castro?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/white-boat-on-dock-near-buildings-during-daytime-CKSpHJNR93U
  {
    slug: "agadir-2027-02-19",
    ciudad: "Agadir",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "AGA",
    foto: {
      url: "https://images.unsplash.com/photo-1630172006681-a0b1d335c9e3",
      autor: "Hamza Yasri",
      pie: "Embarcaciones amarradas en la Marina de Agadir"
    },
    gancho: "La Corniche y la Marina, con una mañana entre la kasbah y el mercado.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Agadir",
      salida: "09:55",
      llegada: "11:15",
      aerolinea: "Ryanair (FR3430)"
    },
    vuelta: {
      origen: "Agadir",
      destino: "Madrid",
      salida: "17:35",
      llegada: "20:50",
      aerolinea: "Ryanair (FR3429)"
    },
    precio_vuelos: 70.135,
    alojamiento: {
      nombre: "Résidence Hotelière Fleurie",
      tipo: "alojamiento",
      habitacion: "Estudio estándar privado con baño y desayuno",
      precio: null,
      precio_doble: 134.35,
      nota: "Promoción pública con pago en línea, no reembolsable. Impuestos y cargos incluidos.",
      booking_path: "ma/residence-fleurie-agadir"
    },
    plan: {
      viernes: "Aterriza a las 11:15. Reserva margen para pasaportes y un taxi al alojamiento, que admite el registro desde las 15:00. A las 15:45, ya sin equipaje, ve por la plaza Al Amal hacia la Corniche. Recorre el paseo hasta la Marina y cena después de ver atardecer junto al puerto.",
      sabado: "A las 10:00, haz el Tour por Agadir con recogida y regreso en el alojamiento. La visita de unas tres horas pasa por la zona de la kasbah y el Souk El Had. Tras el regreso, come en Talborjt y baja hacia la playa sobre las 15:30. Por libre, toma un taxi a Agadir Oufella por la mañana y vuelve a Talborjt para comer antes de pasear por la Corniche.",
      domingo: "Desayuna y haz la salida antes de las 11:00. Deja las maletas en la consigna y da un paseo entre la plaza Al Amal y la playa. Regresa hacia las 13:00 a por el equipaje y toma un taxi sobre las 13:20 para llegar a la terminal hacia las 14:30."
    },
    actividades: [
      {
        nombre: "Tour por Agadir",
        precio: 12,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Recogida y regreso en el alojamiento de Agadir. Confirma la hora de recogida indicada para tu hotel.",
        url: "https://www.civitatis.com/es/agadir/visita-guiada-agadir/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 21:00, después del control de entrada, el taxi y el registro en el alojamiento desde las 15:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por la playa o por la Marina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/black-and-white-cityscape-with-cloudy-sky-NzL_69EXMTg
  {
    slug: "tanger-2027-02-19",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1757946710793-5c1b2356e2da",
      autor: "Richard Vanlerberghe",
      pie: "Tejados de la medina de Tánger y el mar, en blanco y negro"
    },
    gancho: "Una tarde en la medina y un sábado entre la kasbah y el paseo marítimo.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "13:15",
      llegada: "13:45",
      aerolinea: "Ryanair (FR3876)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 35.75,
    alojamiento: {
      nombre: "Dar Rif Kebdani",
      tipo: "alojamiento",
      habitacion: "Habitación doble Rif con baño privado y desayuno",
      precio: null,
      precio_doble: 124.76,
      nota: "Promoción pública de Booking.com con pago en línea, no reembolsable. Impuestos y cargos incluidos.",
      booking_path: "ma/dar-rif"
    },
    plan: {
      viernes: "Tras aterrizar, pasa el control de entrada y toma un taxi a la medina. El registro del alojamiento abre a las 14:00. A las 16:15, ya sin maletas, pasa por el Zoco Chico, cruza el Gran Zoco y vuelve por la plaza de la Kasbah. Cena en la medina hacia las 19:00 y termina la tarde junto al paseo del puerto.",
      sabado: "A las 10:30, empieza la Visita guiada por Tánger junto a la Gran Mezquita. Tras unas tres horas, quédate en el entorno de la kasbah para comer. Hacia las 15:30, baja al paseo de la Marina. Por libre, recorre Bab Al Bahr, la plaza de la Kasbah y las calles de la medina antes de bajar al puerto.",
      domingo: "Acuerda la salida anticipada y la entrega de las llaves con la recepción el sábado. Reserva un taxi y sal hacia las 03:15 para estar en la terminal alrededor de las 04:00. El vuelo despega a las 07:05."
    },
    actividades: [
      {
        nombre: "Visita guiada por Tánger",
        precio: 19,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro junto a la Gran Mezquita de Tánger. Termina en la terraza Borj al-Hajouir.",
        url: "https://www.civitatis.com/es/tanger/visita-guiada-tanger/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 16:15 a 21:15 por la medina y el puerto, después del taxi y el registro. La recepción indica atención las 24 horas.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por el Zoco Chico o por la kasbah?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-crowd-of-people-in-a-city-square-HcW3qvCaYBc
  {
    slug: "marrakech-2027-02-19",
    ciudad: "Marrakech",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "RAK",
    foto: {
      url: "https://images.unsplash.com/photo-1664346288114-ee72907d2c52",
      autor: "Polina Kocheva",
      pie: "La plaza Jemaa el-Fna, en la medina de Marrakech"
    },
    gancho: "Los zocos y Jemaa el-Fna, con una mañana para descubrir la medina a pie.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Marrakech",
      salida: "09:25",
      llegada: "10:30",
      aerolinea: "Ryanair (FR6791)"
    },
    vuelta: {
      origen: "Marrakech",
      destino: "Madrid",
      salida: "05:55",
      llegada: "09:00",
      aerolinea: "Ryanair (FR6722)"
    },
    precio_vuelos: 71.915,
    alojamiento: {
      nombre: "Hotel Atlas",
      tipo: "hotel",
      habitacion: "Habitación doble Deluxe con cama doble y baño privado",
      precio: null,
      precio_doble: 104.5,
      nota: "Tarifa pública no reembolsable. Incluye impuestos y cargos.",
      booking_path: "ma/hotel-atlas"
    },
    plan: {
      viernes: "Tras pasar pasaportes, toma un taxi al acceso más próximo al hotel en la medina. El registro abre a las 14:30. Hacia las 15:30, deja la habitación lista y empieza por los jardines exteriores de la Kutubía. Continúa por el zoco Semmarine y vuelve a Jemaa el-Fna a media tarde. Cena en el entorno de la plaza hacia las 19:00.",
      sabado: "A las 10:00, haz el Free tour por Marrakech desde el Hotel Alí. La ruta de unas cuatro horas regresa a Jemaa el-Fna, donde puedes buscar un sitio para comer hacia las 14:15. Por la tarde, acércate a la plaza Rahba Kedima. Por libre, enlaza el exterior de la Kutubía, los zocos y la plaza antes de comer.",
      domingo: "Acordad la entrega de llaves el sábado. Reserva un taxi de madrugada y sal a un punto accesible para el coche hacia las 02:10. Calcula la llegada a Menara hacia las 02:55 para el vuelo de las 05:55."
    },
    actividades: [
      {
        nombre: "Free tour por Marrakech",
        precio: 0,
        duracion: "4 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en el Hotel Alí y final en Jemaa el-Fna. Propina voluntaria. Las entradas a monumentos se pagan aparte.",
        url: "https://www.civitatis.com/es/marrakech/free-tour-marrakech/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:30 a 20:30, después del control de entrada, el taxi y el registro a partir de las 14:30.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por la Kutubía o por los zocos?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-luton-2027-01-08",
    ciudad: "Londres (Luton)",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "LTN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Una noche junto a los canales de King’s Cross y un sábado a pie por la City.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Londres-Luton",
      salida: "12:40",
      llegada: "14:15",
      aerolinea: "Wizz Air UK (W95372)"
    },
    vuelta: {
      origen: "Londres-Luton",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:25",
      aerolinea: "Wizz Air UK (W95371)"
    },
    precio_vuelos: 71.305,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 129.1,
      nota: "Tarifa pública no reembolsable con IVA y cargos incluidos.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Después de pasaportes, toma el DART y el tren desde Luton Airport Parkway hacia St Pancras. Ve en metro a Bow Road y registra el equipaje en el hotel hacia las 17:30. De vuelta en King’s Cross, empieza a las 18:20 por Granary Square, sigue por el canal y Coal Drops Yard y cena hacia las 20:00 en The Lighterman. Toma el metro de vuelta después de las 22:55.",
      sabado: "Llega a Tower Hill un cuarto de hora antes del Free tour por La City de Londres de las 10:00. La visita de unas tres horas termina cerca de San Pablo. Cruza el Millennium Bridge y come a las 13:45 en Borough Market. Hacia las 16:00, recorre Bankside hasta el exterior de la Tate Modern. Por libre, une el exterior de la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Acuerda la salida nocturna con recepción el sábado. Reserva un taxi directo a Luton para las 03:15 y deja hasta una hora y cuarto para llegar hacia las 04:30. El vuelo sale a las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:20 a 22:55 en King’s Cross, después del tren, el registro en Bow y la vuelta al centro sin las maletas.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por los canales o por el Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-luton-2027-01-22",
    ciudad: "Londres (Luton)",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "LTN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Una noche junto a los canales de King’s Cross y un sábado a pie por la City.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Londres-Luton",
      salida: "12:40",
      llegada: "14:15",
      aerolinea: "Wizz Air UK (W95372)"
    },
    vuelta: {
      origen: "Londres-Luton",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:25",
      aerolinea: "Wizz Air UK (W95371)"
    },
    precio_vuelos: 65.42,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 129.1,
      nota: "Tarifa pública no reembolsable con IVA y cargos incluidos.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Después de pasaportes, toma el DART y el tren desde Luton Airport Parkway hacia St Pancras. Ve en metro a Bow Road y registra el equipaje en el hotel hacia las 17:30. De vuelta en King’s Cross, empieza a las 18:20 por Granary Square, sigue por el canal y Coal Drops Yard y cena hacia las 20:00 en The Lighterman. Toma el metro de vuelta después de las 22:55.",
      sabado: "Llega a Tower Hill un cuarto de hora antes del Free tour por La City de Londres de las 10:00. La visita de unas tres horas termina cerca de San Pablo. Cruza el Millennium Bridge y come a las 13:45 en Borough Market. Hacia las 16:00, recorre Bankside hasta el exterior de la Tate Modern. Por libre, une el exterior de la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Acuerda la salida nocturna con recepción el sábado. Reserva un taxi directo a Luton para las 03:15 y deja hasta una hora y cuarto para llegar hacia las 04:30. El vuelo sale a las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:20 a 22:55 en King’s Cross, después del tren, el registro en Bow y la vuelta al centro sin las maletas.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por los canales o por el Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-luton-2027-02-05",
    ciudad: "Londres (Luton)",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "LTN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Una noche junto a los canales de King’s Cross y un sábado a pie por la City.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Londres-Luton",
      salida: "12:40",
      llegada: "14:15",
      aerolinea: "Wizz Air UK (W95372)"
    },
    vuelta: {
      origen: "Londres-Luton",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:25",
      aerolinea: "Wizz Air UK (W95371)"
    },
    precio_vuelos: 55.425,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 155.4,
      nota: "Tarifa pública no reembolsable con IVA y cargos incluidos.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Después de pasaportes, toma el DART y el tren desde Luton Airport Parkway hacia St Pancras. Ve en metro a Bow Road y registra el equipaje en el hotel hacia las 17:30. De vuelta en King’s Cross, empieza a las 18:20 por Granary Square, sigue por el canal y Coal Drops Yard y cena hacia las 20:00 en The Lighterman. Toma el metro de vuelta después de las 22:55.",
      sabado: "Llega a Tower Hill un cuarto de hora antes del Free tour por La City de Londres de las 11:00. La visita de unas tres horas termina cerca de San Pablo. Cruza el Millennium Bridge y come a las 14:30 en Borough Market. Hacia las 16:00, recorre Bankside hasta el exterior de la Tate Modern. Por libre, une el exterior de la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Acuerda la salida nocturna con recepción el sábado. Reserva un taxi directo a Luton para las 03:15 y deja hasta una hora y cuarto para llegar hacia las 04:30. El vuelo sale a las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:20 a 22:55 en King’s Cross, después del tren, el registro en Bow y la vuelta al centro sin las maletas.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por los canales o por el Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/silhouettes-of-two-people-on-a-sunlit-curved-wall-BgcXi2RwjDA
  {
    slug: "vigo-2027-01-15",
    ciudad: "Vigo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "VGO",
    foto: {
      url: "https://images.unsplash.com/photo-1785619147184-5ef7770b0be8",
      autor: "Clara García",
      pie: "Luces y sombras en el Halo de Vigo"
    },
    gancho: "Del Halo al Casco Vello, con tiempo para ver la ría desde O Castro.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Vigo",
      salida: "07:10",
      llegada: "08:30",
      aerolinea: "Iberia (IB465)"
    },
    vuelta: {
      origen: "Vigo",
      destino: "Madrid",
      salida: "13:30",
      llegada: "14:45",
      aerolinea: "Iberia (IB468)"
    },
    precio_vuelos: 60.18,
    alojamiento: {
      nombre: "Hotel Celta",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado",
      precio: null,
      precio_doble: 86.59,
      nota: "Promoción pública de Booking.com. Tarifa no reembolsable con IVA incluido.",
      booking_path: "es/celta-vigo"
    },
    plan: {
      viernes: "Desde el aeropuerto, toma la línea A o un taxi hacia Urzáiz. El hotel anuncia consigna y registro desde las 14:00. A partir de las 15:00, ya sin maletas, baja por el Halo, recorre la rúa do Príncipe y asómate a la ría desde el Náutico. Cena sobre las 19:30 en el entorno de la Praza da Constitución.",
      sabado: "A las 11:00, empieza el Free tour por Vigo bajo El Sireno, en Porta do Sol. El paseo recorre el Casco Vello y el Náutico en unas dos horas. Come hacia las 13:30 en O Berbés y sube a media tarde al mirador de O Castro. Por libre, recorre la Praza da Constitución, la Concatedral y la Estación Marítima.",
      domingo: "Desayuna cerca de Urzáiz hacia las 09:00 y haz la salida. Toma un taxi sobre las 10:40 para llegar a la terminal hacia las 11:10, con margen para el vuelo de las 13:30."
    },
    actividades: [
      {
        nombre: "Free tour por Vigo",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro bajo El Sireno, en la plaza Porta do Sol. Paseo a pie por el Casco Vello y el Náutico. Propina voluntaria.",
        url: "https://www.civitatis.com/es/vigo/free-tour-vigo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:00. El hotel guarda el equipaje antes del registro y puedes dejarlo en la habitación al instalarte.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué vista de la ría prefieres, la del Náutico o la de O Castro?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/people-walking-on-bridge-near-high-rise-buildings-during-daytime-l1V64DzCpGw
  {
    slug: "manchester-2027-01-22",
    ciudad: "Mánchester",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "MAN",
    foto: {
      url: "https://images.unsplash.com/photo-1614009257023-b56580786a04",
      autor: "Fran Serra",
      pie: "Un puente peatonal en el barrio de Castlefield, Mánchester"
    },
    gancho: "Whitworth, Castlefield y una tarde de cultura y música en el centro.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Mánchester",
      salida: "06:50",
      llegada: "08:25",
      aerolinea: "Ryanair (FR3186)"
    },
    vuelta: {
      origen: "Mánchester",
      destino: "Madrid",
      salida: "12:40",
      llegada: "16:15",
      aerolinea: "Ryanair (FR6814)"
    },
    precio_vuelos: 54.06,
    alojamiento: {
      nombre: "Verdene",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 155.4,
      nota: "Tarifa pública no reembolsable. Incluye los impuestos y cargos de la estancia.",
      booking_path: "gb/verdene"
    },
    plan: {
      viernes: "Tras aterrizar a las 08:25, toma el tren a Manchester Piccadilly. Si quieres aprovechar la mañana, utiliza la consigna de la estación. Haz el registro en Verdene desde las 15:00. A las 15:45, ya sin maletas, recorre Whitworth Park y su entorno. Sigue por Wilmslow Road y reserva la cena en Curry Mile hacia las 19:00.",
      sabado: "Pasea junto al canal de Castlefield hacia las 10:30 y come cerca de St Peter’s Square a las 12:45. A las 14:30, empieza el Tour por el Mánchester alternativo junto a la Biblioteca Central. El paseo dura unas dos horas y media y pasa por Afflecks. Quédate en el Northern Quarter para merendar. Por libre, recorre St Peter’s Square, el exterior del Free Trade Hall y los murales de Stevenson Square.",
      domingo: "Desayuna cerca de Oxford Road hacia las 08:30 y deja lista la salida. Toma un taxi sobre las 09:40 para llegar a la terminal hacia las 10:15 y tomar el vuelo de las 12:40."
    },
    actividades: [
      {
        nombre: "Tour por el Mánchester alternativo",
        precio: 19.13,
        duracion: "2 horas y 30 minutos",
        dia: "sabado",
        horario: "14:30",
        detalle: "Encuentro junto a la Biblioteca Central. Termina en el centro tras el paso por Afflecks.",
        url: "https://www.civitatis.com/es/manchester/tour-manchester-alternativo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 entre Whitworth Park y Curry Mile, con el equipaje en la habitación tras el registro de las 15:00.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Te quedas con los canales de Castlefield o los murales del Northern Quarter?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-city-street-lined-with-palm-trees-and-buildings--wFSmzjkEBA
  {
    slug: "las-palmas-de-gran-canaria-2027-01-22",
    ciudad: "Las Palmas de Gran Canaria",
    emoji: "🇪🇸",
    pais: "España",
    iata: "LPA",
    foto: {
      url: "https://images.unsplash.com/photo-1677174629923-a8d03c038b9b",
      autor: "Liga Brolisa",
      pie: "Una calle de Las Palmas de Gran Canaria flanqueada por palmeras"
    },
    gancho: "Las Canteras el viernes y los patios de Vegueta el sábado.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Gran Canaria",
      salida: "08:45",
      llegada: "10:40",
      aerolinea: "Iberia, operado por Iberia Express (IB1605)"
    },
    vuelta: {
      origen: "Gran Canaria",
      destino: "Madrid",
      salida: "20:10",
      llegada: "23:55",
      aerolinea: "Iberia, operado por Iberia Express (IB1622)"
    },
    precio_vuelos: 72.48,
    alojamiento: {
      nombre: "Hotel Valencia",
      tipo: "hotel",
      habitacion: "Habitación privada con dos camas y baño privado",
      precio: null,
      precio_doble: 146.56,
      nota: "Promoción pública de Booking.com no reembolsable, con impuestos incluidos.",
      booking_path: "es/valencia-las-palmas-de-gran-canaria"
    },
    plan: {
      viernes: "Aterriza a las 10:40 y toma la guagua 60 hacia Las Palmas. Come cerca del Mercado Central y haz el registro desde las 14:00. A partir de las 15:00, con las maletas en el hotel, pasea por Las Canteras desde Playa Chica hasta La Puntilla y cena junto al paseo.",
      sabado: "A las 10:30, recorre la calle Mayor de Triana. A las 12:30, haz la Visita guiada por el barrio de Vegueta desde la Tasca La Picadita. Tras hora y media, termina en Santa Ana. Come en Vegueta y dedica la tarde al entorno de la Casa de Colón y la plaza del Espíritu Santo. Por libre, une el Gabinete Literario, Santa Ana y los patios de Vegueta.",
      domingo: "Tras la salida, deja el equipaje en una consigna confirmada cerca de Santa Catalina. A media mañana, recorre el entorno del Castillo de la Luz y vuelve al paseo de Las Canteras para comer. Recupera las maletas hacia las 16:15 y toma la guagua 60 o un taxi para estar en la terminal hacia las 17:45."
    },
    actividades: [
      {
        nombre: "Visita guiada por el barrio de Vegueta",
        precio: 9,
        duracion: "1 hora y 30 minutos",
        dia: "sabado",
        horario: "12:30",
        detalle: "Salida junto a la entrada de la Tasca La Picadita. La visita a pie termina en la plaza de Santa Ana.",
        url: "https://www.civitatis.com/es/las-palmas-de-gran-canaria/visita-guiada-barrio-vegueta/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:15 junto a Las Canteras. El registro del hotel está disponible desde las 14:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Prefieres Vegueta o el paseo de Las Canteras?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2027-02-19",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "El Campo de San Francisco, el Fontán y una comida en Gascona.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 38.825,
    alojamiento: {
      nombre: "Uría 25 rooms",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 80,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado. Impuestos incluidos.",
      booking_path: "es/habitaciones-con-bano-incorporado-uria-25"
    },
    plan: {
      viernes: "Aterriza a las 11:10 y toma el autobús de ALSA hacia Oviedo. La calle Uría queda a mano desde la estación. Come por la zona y haz el registro desde las 16:00. De 16:40 a 21:40, ya sin maletas, recorre el Campo de San Francisco, cruza la Escandalera y cena cerca de Trascorrales.",
      sabado: "Desayuna hacia las 10:00 cerca del Fontán. A las 11:30, haz la Visita guiada por Oviedo desde la plaza de Alfonso II el Casto. Tras unas dos horas, vuelve al entorno de la catedral y come en Gascona. Por la tarde, visita la plaza del Paraguas y el entorno de San Isidoro. Por libre, enlaza el Fontán, la plaza del Ayuntamiento y la catedral.",
      domingo: "Desayuna hacia las 08:15 y deja el alojamiento hacia las 09:00. Reserva un taxi o comprueba el autobús de ALSA para estar en Asturias hacia las 09:40, con margen para el vuelo de las 11:50."
    },
    actividades: [
      {
        nombre: "Visita guiada por Oviedo",
        precio: 12,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:30",
        detalle: "El paseo empieza y termina en la plaza de Alfonso II el Casto, frente a la catedral.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-oviedo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 16:40 a 21:40 en el centro después del registro de las 16:00 y con las maletas en el alojamiento.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Por dónde empezarías, el Fontán o el Campo de San Francisco?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-02-19",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado en la Magdalena y un domingo entero hasta media tarde junto a la bahía.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "20:15",
      llegada: "21:25",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 45.185,
    alojamiento: {
      nombre: "Hotel San Glorio",
      tipo: "hotel",
      habitacion: "Habitación privada con dos camas y baño privado",
      precio: null,
      precio_doble: 88.09,
      nota: "Promoción pública con pago en línea, no reembolsable e impuestos incluidos.",
      booking_path: "es/san-glorio"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Toma el S4 o un taxi hacia la zona de la estación. Haz el registro y deja el equipaje antes de salir hacia las 20:30 a cenar por la calle Castilla o la calle Burgos.",
      sabado: "A las 09:45, ve hacia la península de la Magdalena en autobús urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. El itinerario de dos horas acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero hacia las 13:45 y sigue hasta los jardines de Piquío hacia las 15:30. Por libre, recorre la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja las maletas en la consigna del hotel al hacer la salida. Empieza hacia las 10:00 en los Jardines de Pereda, sigue por el paseo a Puertochico y come hacia las 13:45. Vuelve por la plaza Porticada y recoge el equipaje a las 16:30. Toma el S4 o un taxi para llegar al aeropuerto hacia las 18:00."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Domingo de 10:00 a 16:15 en el centro, con la maleta en la consigna del hotel. Recogida a las 16:30.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿La Magdalena o un paseo largo por la bahía?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-02-19",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Playa de Palma, la Seu y los patios del casco antiguo.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "05:25",
      llegada: "06:55",
      aerolinea: "Wizz Air Malta (W47401)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "16:10",
      llegada: "17:40",
      aerolinea: "Wizz Air Malta (W47404)"
    },
    precio_vuelos: 41.38,
    alojamiento: {
      nombre: "Mallorca Suites Playa De Palma",
      tipo: "alojamiento",
      habitacion: "Estudio privado con cocina y baño",
      precio: null,
      precio_doble: 139.32,
      nota: "Promoción pública no reembolsable de Booking.com. El precio incluye impuestos y cargos.",
      booking_path: "es/mallorca-suites-playa-de-palma"
    },
    plan: {
      viernes: "Aterriza a las 06:55. Desayuna tras salir de la terminal y ve a Playa de Palma. El registro abre a las 15:00, así que si llevas maleta, resuelve antes dónde dejarla o conserva la mochila hasta instalarte. A las 15:45, ya sin equipaje, recorre el paseo hacia s’Arenal y cena cerca del mar hacia las 20:00.",
      sabado: "Ve al centro y llega a plaza de España para el Free tour por Palma de Mallorca de las 11:00. La caminata de dos horas acaba junto a la catedral. Come en el entorno de la plaza de Cort y a las 15:30 recorre los patios de Sant Feliu y baja a la Lonja. Por libre, enlaza plaza Mayor, la fachada de la Seu y el Parc de la Mar.",
      domingo: "Desayuna y pasea por Playa de Palma antes de hacer la salida. Come temprano cerca del alojamiento y deja la recogida de equipaje resuelta antes de las 13:15. Reserva un taxi para llegar a la terminal hacia las 14:00, con margen para el vuelo de las 16:10."
    },
    actividades: [
      {
        nombre: "Free tour por Palma de Mallorca",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en plaza de España y final junto a la catedral de Palma. Propina voluntaria.",
        url: "https://www.civitatis.com/es/palma-mallorca/free-tour-palma-mallorca/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 en Playa de Palma, con el equipaje en el estudio tras el registro desde las 15:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por la Seu o por la bahía?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-beautiful-cityscape-of-lisbon-portugal-under-a-blue-sky-M0ywxxUOIkE
  {
    slug: "lisboa-2027-02-19",
    ciudad: "Lisboa",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "LIS",
    foto: {
      url: "https://images.unsplash.com/photo-1744580162134-b9b64645f7c8",
      autor: "Get Golden Visa",
      pie: "Tejados de Alfama y el Panteón Nacional de Lisboa"
    },
    gancho: "Chiado, miradores de Alfama y un domingo junto al Tajo.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Lisboa",
      salida: "19:25",
      llegada: "19:50",
      aerolinea: "Ryanair (FR9440)"
    },
    vuelta: {
      origen: "Lisboa",
      destino: "Madrid",
      salida: "21:00",
      llegada: "23:30",
      aerolinea: "TAP Air Portugal (TP1022)"
    },
    precio_vuelos: 72.275,
    alojamiento: {
      nombre: "Anjo Azul",
      tipo: "alojamiento",
      habitacion: "Habitación doble estándar con baño privado",
      precio: null,
      precio_doble: 136,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado. IVA y tasa municipal incluidos.",
      booking_path: "pt/anjo-azul"
    },
    plan: {
      viernes: "Aterriza a las 19:50 y toma el metro o un taxi hasta Bairro Alto. Deja las maletas en el alojamiento y cena cerca de la Praça Luís de Camões hacia las 21:45.",
      sabado: "A las 10:00, empieza el Free tour por Lisboa junto al obelisco de Restauradores. La visita de hasta tres horas termina en Praça do Comércio. Come en Baixa hacia las 13:30 y sube a media tarde a los miradores de Santa Luzia y Portas do Sol. Por libre, recorre Rossio, los soportales de Praça do Comércio y el paseo junto al Tajo.",
      domingo: "Al hacer la salida, deja las maletas en las taquillas del metro de Rossio. A las 10:30, sube hacia el mirador de São Pedro de Alcântara y sigue por Chiado. Come cerca de Cais do Sodré hacia las 13:30 y recorre la Ribeira das Naus. Recoge el equipaje hacia las 17:30 y toma el metro con tiempo para llegar al aeropuerto hacia las 18:30."
    },
    actividades: [
      {
        nombre: "Free tour por Lisboa",
        precio: 0,
        duracion: "2 horas y 30 minutos a 3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Salida desde el obelisco de la Praça dos Restauradores y final en Praça do Comércio. Propina voluntaria.",
        url: "https://www.civitatis.com/es/lisboa/free-tour-lisboa/",
        incluida: false
      }
    ],
    notas: [
      "Domingo de 10:30 a 17:15 con el equipaje en las taquillas del metro de Rossio. Recogida hacia las 17:30.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué prefieres, los miradores o el paseo junto al Tajo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-02-19",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "La ría, las Siete Calles y un domingo con tiempo para el Ensanche.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "21:35",
      llegada: "22:45",
      aerolinea: "Iberia (IB440)"
    },
    precio_vuelos: 67.035,
    alojamiento: {
      nombre: "Pensión Arias",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 108.49,
      nota: "Promoción pública no reembolsable de Booking.com. IVA incluido.",
      booking_path: "es/pension-arias"
    },
    plan: {
      viernes: "Tras aterrizar a las 08:30, toma el A3247 a Bilbao Intermodal. Si quieres salir antes del registro, guarda allí el equipaje. Tras instalarte desde las 16:00, recorre el parque de Doña Casilda y la ribera de Abandoibarra, y cena hacia las 20:30 por Indautxu.",
      sabado: "A las 10:30, empieza el Free tour por Bilbao desde la plaza del Arriaga. Dedica hasta dos horas y media al Casco Viejo y el entorno de la Ribera. Come en las Siete Calles y, a partir de las 15:30, cruza hacia el parque de Etxebarria. Por libre, recorre la catedral de Santiago, la plaza Nueva y el paseo de la Ribera.",
      domingo: "Al hacer la salida, deja el equipaje en Bilbao Intermodal. A las 11:15, enlaza los jardines de Albia con el Zubizuri. Come sobre las 14:00 en el Ensanche y recorre la Gran Vía hacia Moyúa. Vuelve a Intermodal a las 17:45 para recoger las maletas y tomar el A3247, con margen para llegar a la terminal hacia las 19:00."
    },
    actividades: [
      {
        nombre: "Free tour por Bilbao",
        precio: 0,
        duracion: "2 horas a 2 horas y 30 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro anunciado en la plaza del Arriaga. El paseo discurre por el Casco Viejo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/bilbao/free-tour-bilbao/",
        incluida: false
      }
    ],
    notas: [
      "Domingo de 11:15 a 17:30 con el equipaje en la consigna de Bilbao Intermodal. Recogida a las 17:45.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué verías primero, el Guggenheim o las Siete Calles?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-2027-02-19",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "STN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Shoreditch el viernes y un sábado a pie entre la City y Bankside.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Londres-Stansted",
      salida: "13:15",
      llegada: "14:45",
      aerolinea: "Ryanair (FR348)"
    },
    vuelta: {
      origen: "Londres-Stansted",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:15",
      aerolinea: "Ryanair (FR2628)"
    },
    precio_vuelos: 54.39,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 188.87,
      nota: "Tarifa pública no reembolsable. Incluye IVA y cargos obligatorios.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:45. Deja una hora y cuarenta minutos hasta el A9 de las 16:25, que tiene parada en Bow Church a las 17:20. Haz el registro y guarda las maletas en el hotel antes de tomar la District line hasta Aldgate East. A partir de las 18:15, enlaza Brick Lane con Redchurch Street, cena en Dishoom Shoreditch y deja tiempo para All Star Lanes antes de las 22:55.",
      sabado: "A las 10:00, empieza el Free tour por La City de Londres desde la estación de Tower Hill. Acaba tras unas tres horas junto a San Pablo. Cruza el Millennium Bridge y come a las 13:45 en Borough Market. A media tarde, regresa por Bankside hasta la Tate Modern. Por libre, enlaza la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Deja pactada la salida y el equipaje listo la víspera. Ve a las 03:05 a la parada A de Bow Church para tomar el A9 de las 03:20. La llegada prevista a Stansted es hacia las 04:25, con margen para el vuelo de las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:15 a 22:55 tras el autocar del aeropuerto y el registro en Bow.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Callejearías primero por Shoreditch o junto al Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-sandy-beach-with-buildings-in-the-background-CEpZb5INBzg
  {
    slug: "arrecife-2027-02-19",
    ciudad: "Arrecife",
    emoji: "🇪🇸",
    pais: "España",
    iata: "ACE",
    foto: {
      url: "https://images.unsplash.com/photo-1674405979203-e163d04df4ff",
      autor: "Lothar Boris Piltz",
      pie: "Playa urbana de Arrecife con la ciudad al fondo"
    },
    gancho: "Arrecife a pie y una mañana entre los paisajes volcánicos de Timanfaya.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Lanzarote",
      salida: "06:20",
      llegada: "08:05",
      aerolinea: "Ryanair (FR2015)"
    },
    vuelta: {
      origen: "Lanzarote",
      destino: "Madrid",
      salida: "08:35",
      llegada: "12:10",
      aerolinea: "Ryanair (FR2018)"
    },
    precio_vuelos: 64.46,
    alojamiento: {
      nombre: "Hostal Residencia Cardona",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño privado",
      precio: null,
      precio_doble: 180,
      nota: "Tarifa pública flexible, con impuestos incluidos. Consulta la fecha límite de cancelación en la reserva.",
      booking_path: "es/residencia-cardona"
    },
    plan: {
      viernes: "Tras aterrizar a las 08:05, toma un taxi a Arrecife. Haz el registro en el hostal desde las 14:00. A partir de las 15:00, con el equipaje en la habitación, sigue desde El Reducto hasta el Puente de las Bolas, rodea el Castillo de San Gabriel y cena cerca del Charco de San Ginés.",
      sabado: "Haz la Excursión al Parque Nacional de Timanfaya. Para Arrecife, el operador publica recogida hacia las 08:30 y vuelta orientativa a las 13:45. Sigue el punto y la hora confirmados en el bono. Después del regreso, come junto al Charco de San Ginés y recorre la plaza de Las Palmas a media tarde. Por libre, enlaza Marina Lanzarote con el exterior del Castillo de San José y regresa al Charco para comer.",
      domingo: "Deja la salida acordada la víspera. Reserva un taxi hacia las 06:00 para llegar a la terminal sobre las 06:25 y tomar el vuelo de las 08:35."
    },
    actividades: [
      {
        nombre: "Excursión al Parque Nacional de Timanfaya",
        precio: 59,
        duracion: "4 a 6 horas",
        dia: "sabado",
        horario: "08:30 desde Arrecife, aprox.",
        detalle: "La ficha del operador publica recogida en Arrecife hacia las 08:30 y regreso orientativo a las 13:45. El bono confirma el punto y la hora de recogida.",
        url: "https://www.civitatis.com/es/arrecife/excursion-expres-sur-lanzarote/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:00 entre El Reducto y el Charco de San Ginés. El registro desde las 14:00 deja el equipaje resuelto.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué te apetece más, Timanfaya o el paseo junto al Charco?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-02-19",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "La Alcazaba, el litoral de La Malagueta y un paseo por el puerto.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "05:45",
      llegada: "06:50",
      aerolinea: "Wizz Air Malta (W47851)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "20:15",
      llegada: "21:25",
      aerolinea: "Wizz Air Malta (W47548)"
    },
    precio_vuelos: 72.985,
    alojamiento: {
      nombre: "Apartamentos Océanos",
      tipo: "alojamiento",
      habitacion: "Apartamento de un dormitorio con ventana, cocina y baño privado",
      precio: null,
      precio_doble: 136.59,
      nota: "Promoción pública de Booking.com, no reembolsable y con impuestos incluidos.",
      booking_path: "es/apartamento-pacifico-malaga"
    },
    plan: {
      viernes: "Tras aterrizar a las 06:50, toma el Cercanías C1 a Málaga Centro-Alameda. Si llevas maleta, localiza una consigna para la mañana o conserva la mochila hasta el registro de las 15:00. A las 15:45, ya instalado, cruza el Guadalmedina y recorre la Alameda, el Palmeral de las Sorpresas y Muelle Uno. Cena hacia las 20:00 por La Malagueta.",
      sabado: "A las 10:30, haz la Visita guiada por la Alcazaba y el teatro romano desde la Pirámide de Cristal, en calle Alcazabilla. Acaba de nuevo en el centro entre una hora y media y una hora y 45 minutos después. Come hacia las 13:15 por la plaza de la Merced y dedica la tarde al paseo de La Malagueta. Por libre, enlaza la calle Alcazabilla, la plaza del Obispo y la avenida de Cervantes.",
      domingo: "Al hacer la salida, guarda el equipaje en una consigna confirmada cerca de Centro-Alameda. A las 10:30 empieza en el Parque de Málaga y sube hacia el entorno del mirador de Gibralfaro. Vuelve a comer por el centro y recupera las maletas hacia las 16:30. Toma el C1 con margen para estar en la terminal hacia las 18:00."
    },
    actividades: [
      {
        nombre: "Visita guiada por la Alcazaba y el teatro romano",
        precio: 20,
        duracion: "1 hora y 30 minutos a 1 hora y 45 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro en la Pirámide de Cristal, en calle Alcazabilla. El recorrido vuelve al centro de Málaga.",
        url: "https://www.civitatis.com/es/malaga/visita-alcazaba-teatro-romano/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 en el centro y el puerto, con el equipaje ya en el apartamento.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué prefieres, la Alcazaba o el paseo de La Malagueta?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-luton-2027-01-29",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "LTN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "King’s Cross el viernes, con un sábado a pie entre la City y el Támesis.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Londres-Luton",
      salida: "12:40",
      llegada: "14:15",
      aerolinea: "Wizz Air UK (W95372)"
    },
    vuelta: {
      origen: "Londres-Luton",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:25",
      aerolinea: "Wizz Air UK (W95371)"
    },
    precio_vuelos: 58.555,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 129.1,
      nota: "Tarifa pública no reembolsable con IVA y cargos incluidos.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Tras el control de entrada, toma el DART y un tren desde Luton Airport Parkway hacia St Pancras. Ve en metro a Bow Road y deja el equipaje en el hotel hacia las 17:30. Reserva hasta las 18:20 para regresar a King’s Cross por la Hammersmith & City. Recorre Granary Square y Coal Drops Yard, cena hacia las 20:00 en The Lighterman y quédate en la zona hasta las 22:55 antes de regresar al hotel.",
      sabado: "Toma la District line hasta Tower Hill y llega hacia las 09:45 para el Free tour por La City de Londres de las 10:00. El recorrido de tres horas acaba junto a San Pablo. Cruza el Millennium Bridge y come a las 13:45 en Borough Market. A las 15:30, recorre Bankside hasta la Tate Modern. Por libre, enlaza el exterior de la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Acuerda el registro de salida con recepción el sábado y reserva un taxi directo a Luton para las 03:20. Cuenta con hasta una hora y cuarto de traslado para estar en la terminal hacia las 04:35. El vuelo sale a las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:20 a 22:55 en King’s Cross, tras el tren del aeropuerto, el registro en Bow y el regreso en metro.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por Granary Square o por la orilla del Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-luton-2027-02-19",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "LTN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "King’s Cross el viernes, con un sábado a pie entre la City y el Támesis.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Londres-Luton",
      salida: "12:40",
      llegada: "14:15",
      aerolinea: "Wizz Air UK (W95372)"
    },
    vuelta: {
      origen: "Londres-Luton",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:25",
      aerolinea: "Wizz Air UK (W95371)"
    },
    precio_vuelos: 50.77,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 188.87,
      nota: "Tarifa pública no reembolsable con IVA y cargos incluidos.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Tras el control de entrada, toma el DART y un tren desde Luton Airport Parkway hacia St Pancras. Ve en metro a Bow Road y deja el equipaje en el hotel hacia las 17:30. Reserva hasta las 18:20 para regresar a King’s Cross por la Hammersmith & City. Recorre Granary Square y Coal Drops Yard, cena hacia las 20:00 en The Lighterman y quédate en la zona hasta las 22:55 antes de regresar al hotel.",
      sabado: "Toma la District line hasta Tower Hill y llega hacia las 09:45 para el Free tour por La City de Londres de las 10:00. El recorrido de tres horas acaba junto a San Pablo. Cruza el Millennium Bridge y come a las 13:45 en Borough Market. A las 15:30, recorre Bankside hasta la Tate Modern. Por libre, enlaza el exterior de la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Acuerda el registro de salida con recepción el sábado y reserva un taxi directo a Luton para las 03:20. Cuenta con hasta una hora y cuarto de traslado para estar en la terminal hacia las 04:35. El vuelo sale a las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:20 a 22:55 en King’s Cross, tras el tren del aeropuerto, el registro en Bow y el regreso en metro.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por Granary Square o por la orilla del Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-2027-02-05",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "STN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Murales de Shoreditch y un sábado entre San Pablo y Borough Market.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Londres-Stansted",
      salida: "13:15",
      llegada: "14:45",
      aerolinea: "Ryanair (FR348)"
    },
    vuelta: {
      origen: "Londres-Stansted",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:15",
      aerolinea: "Ryanair (FR2628)"
    },
    precio_vuelos: 51.165,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 155.4,
      nota: "Tarifa pública no reembolsable con IVA y cargos incluidos.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:45. Deja una hora y cuarenta minutos hasta el A9 de las 16:25, que tiene parada en Bow Church a las 17:20. Haz el registro y guarda las maletas en el hotel antes de tomar la District line hasta Aldgate East. A partir de las 18:15, enlaza Brick Lane con Redchurch Street, cena en Dishoom Shoreditch y deja tiempo para All Star Lanes antes de las 22:55.",
      sabado: "A las 10:00, empieza el Free tour por La City de Londres desde la estación de Tower Hill. Acaba tras unas tres horas junto a San Pablo. Cruza el Millennium Bridge y come a las 13:45 en Borough Market. A media tarde, regresa por Bankside hasta la Tate Modern. Por libre, enlaza la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Deja pactada la salida y el equipaje listo la víspera. Ve a las 03:05 a la parada A de Bow Church para tomar el A9 de las 03:20. La llegada prevista a Stansted es hacia las 04:25, con margen para el vuelo de las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:15 a 22:55 tras el autocar del aeropuerto y el registro en Bow.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué barrio te apetece más, Shoreditch o Bankside?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-with-a-body-of-water-in-the-background-5tq-orrVVuI
  {
    slug: "ibiza-2027-02-19",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza"
    },
    gancho: "Paseo por ses Figueretes y un sábado por las murallas de Dalt Vila.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "07:10",
      llegada: "08:25",
      aerolinea: "Iberia, operado por Iberia Express (IB1691)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "16:00",
      llegada: "17:15",
      aerolinea: "Iberia, operado por Iberia Express (IB1700)"
    },
    precio_vuelos: 60.36,
    alojamiento: {
      nombre: "Apartamentos Green Line Bon Sol – AB Group",
      tipo: "alojamiento",
      habitacion: "Estudio con cocina, baño y balcón",
      precio: null,
      precio_doble: 128.2,
      nota: "Tarifa pública flexible. Incluye IVA y tasa turística. El registro es desde las 15:00.",
      booking_path: "es/apartamentos-bon-sol"
    },
    plan: {
      viernes: "Tras aterrizar, ve a Platja d’en Bossa. Desayuna en la zona y deja el equipaje en una consigna confirmada si quieres salir antes del registro de las 15:00. A partir de las 15:45, ya instalado, camina hacia ses Figueretes y sigue hasta el paseo de Vara de Rey. Cena hacia las 19:45 cerca de la Marina.",
      sabado: "Llega a Vara de Rey antes del Free tour por Ibiza Ciudad de las 10:07. La caminata de dos horas y media sube a Dalt Vila. Al bajar, come hacia las 13:15 en el entorno de la Marina y, a media tarde, regresa por el paseo de ses Figueretes. Por libre, entra por el Portal de ses Taules y recorre los baluartes y la plaza de la Catedral.",
      domingo: "Desayuna sobre las 09:00 y haz la salida. Recorre el tramo de playa cercano al alojamiento. Recoge el equipaje hacia las 13:10 y toma un taxi para estar en la terminal hacia las 13:45."
    },
    actividades: [
      {
        nombre: "Free tour por Ibiza Ciudad",
        precio: 0,
        duracion: "Hasta 2 h 30 min",
        dia: "sabado",
        horario: "10:07",
        detalle: "Encuentro en Vara de Rey. El recorrido a pie sube a Dalt Vila. Propina voluntaria.",
        url: "https://www.civitatis.com/es/ibiza-ciudad/free-tour-ibiza/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 entre Platja d’en Bossa, ses Figueretes y la Marina, después del registro de las 15:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué empezarías viendo, el puerto o las murallas de Dalt Vila?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/pier-during-daytime-FObL2dxx9dg
  {
    slug: "alicante-2027-02-19",
    ciudad: "Alicante",
    emoji: "🇪🇸",
    pais: "España",
    iata: "ALC",
    foto: {
      url: "https://images.unsplash.com/photo-1502919963290-40096b6983ab",
      autor: "Faisal",
      pie: "La costa de Alicante vista desde el castillo de Santa Bárbara"
    },
    gancho: "Cabo de las Huertas y una tarde entre el castillo y el puerto.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Alicante",
      salida: "07:20",
      llegada: "08:35",
      aerolinea: "Iberia, operado por Air Nostrum (IB1009)"
    },
    vuelta: {
      origen: "Alicante",
      destino: "Madrid",
      salida: "21:30",
      llegada: "22:45",
      aerolinea: "Iberia, operado por Air Nostrum (IB1016)"
    },
    precio_vuelos: 51.655,
    alojamiento: {
      nombre: "Hostal Mont Royal",
      tipo: "alojamiento",
      habitacion: "Habitación doble o con dos camas y baño privado",
      precio: null,
      precio_doble: 129,
      nota: "Promoción pública de Booking.com, no reembolsable, con impuestos incluidos.",
      booking_path: "es/hostal-mont-royal"
    },
    plan: {
      viernes: "Aterriza a las 08:35. Desde el centro, sigue en TRAM o en taxi al Cabo de las Huertas. Organiza el equipaje hasta el registro de las 15:00. A las 15:45, ya con las maletas guardadas, recorre las calas de la Almadraba y la Albufereta. Cena hacia las 19:45 por el Cabo.",
      sabado: "A las 10:30, sube hacia el castillo de Santa Bárbara. A las 12:00, haz la Cata de cervezas en el castillo de Santa Bárbara en la torre de Santa Catalina. Al terminar, baja a comer por el barrio de Santa Cruz y recorre la Explanada hacia las 15:30. Por libre, sustituye la cata por los miradores del castillo.",
      domingo: "Tras hacer la salida, deja las maletas en una consigna confirmada cerca de Luceros. A las 11:00, recorre el paseo del Postiguet y come hacia las 14:00 en el entorno del Ayuntamiento. Recoge el equipaje hacia las 17:45 y toma el C6 o un taxi para llegar al aeropuerto hacia las 19:00."
    },
    actividades: [
      {
        nombre: "Cata de cervezas en el castillo de Santa Bárbara",
        precio: 18,
        duracion: "50 minutos a 1 hora",
        dia: "sabado",
        horario: "12:00",
        detalle: "Empieza y termina en la torre de Santa Catalina.",
        url: "https://www.civitatis.com/es/alicante/cata-cervezas-castillo-santa-barbara/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 desde el Cabo de las Huertas, tras el registro de las 15:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Prefieres las calas del Cabo o las vistas desde el castillo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-and-a-harbor-Ts4LdVLNrrQ
  {
    slug: "oporto-2027-02-19",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1709314711411-d547682cc93f",
      autor: "Dmitry Romanoff",
      pie: "Oporto y el río Duero vistos desde lo alto"
    },
    gancho: "Dos orillas del Duero y una tarde entre Bolhão y la Ribeira.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Oporto",
      salida: "09:05",
      llegada: "09:25",
      aerolinea: "Ryanair (FR5482)"
    },
    vuelta: {
      origen: "Oporto",
      destino: "Madrid",
      salida: "07:35",
      llegada: "09:45",
      aerolinea: "Air Europa (UX1144)"
    },
    precio_vuelos: 71.485,
    alojamiento: {
      nombre: "Blue Hotel Oporto",
      tipo: "alojamiento",
      habitacion: "Apartamento superior privado de un dormitorio con cocina y baño",
      precio: null,
      precio_doble: 145.65,
      nota: "Promoción pública de Booking.com. Tarifa no reembolsable con IVA y tasa municipal incluidos.",
      booking_path: "pt/blue-oporto-porto"
    },
    plan: {
      viernes: "Aterriza a las 09:25 y toma la línea E del metro. El apartamento está en Paranhos y el registro abre a las 15:00. Tras dejar las maletas, ve al entorno de Bolhão hacia las 16:15. Sigue por la Rua de Santa Catarina y São Bento hasta la Ribeira y cena junto al río antes de las 21:15.",
      sabado: "A las 10:00, recorre la Ribeira. A las 11:30, haz el Crucero de los seis puentes, que dura unos 50 minutos y vuelve al mismo muelle. Cruza a Gaia para comer hacia las 13:15 y sube al Jardim do Morro a media tarde. Por libre, sustituye el crucero por el paseo hasta el Parque das Virtudes.",
      domingo: "Acordad la entrega de llaves el sábado. Reserva un taxi hacia las 04:45 para llegar al aeropuerto hacia las 05:15 y tomar el vuelo de las 07:35."
    },
    actividades: [
      {
        nombre: "Crucero de los seis puentes",
        precio: 20,
        duracion: "50 minutos",
        dia: "sabado",
        horario: "11:30",
        detalle: "Sale del muelle de la Ribeira y vuelve al mismo muelle. Consulta el punto exacto en la confirmación.",
        url: "https://www.civitatis.com/es/oporto/crucero-seis-puentes/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 16:15 a 21:15 desde Bolhão a la Ribeira. El equipaje queda en el apartamento después del registro de las 15:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Prefieres ver el Duero desde el barco o desde el Jardim do Morro?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/milan-cathedral-and-piazza-del-duomo-with-people-v_nRFtoUWdk
  {
    slug: "milan-2027-02-19",
    ciudad: "Milán",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "MXP",
    foto: {
      url: "https://images.unsplash.com/photo-1766475341256-689f4f6ef4cf",
      autor: "Paulo De Jesus",
      pie: "La catedral de Milán y la Piazza del Duomo"
    },
    gancho: "Una tarde junto a los Navigli y un sábado entre Brera y el Duomo.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Milán-Malpensa",
      salida: "09:55",
      llegada: "12:10",
      aerolinea: "Wizz Air Malta (W46312)"
    },
    vuelta: {
      origen: "Milán-Malpensa",
      destino: "Madrid",
      salida: "16:00",
      llegada: "18:30",
      aerolinea: "Wizz Air Malta (W46459)"
    },
    precio_vuelos: 53.425,
    alojamiento: {
      nombre: "Hotel Gambara",
      tipo: "hotel",
      habitacion: "Habitación doble económica con baño compartido",
      precio: null,
      precio_doble: 142,
      nota: "Tarifa pública flexible. El precio incluye IVA y tasa municipal.",
      booking_path: "it/gambara"
    },
    plan: {
      viernes: "Aterriza a las 12:10. Toma el Malpensa Express a Cadorna y sigue en la línea M1 hacia Gambara. Haz el registro desde las 15:00. Tras guardar las maletas y desplazarte a la Darsena, empieza hacia las 16:45 por el Naviglio Grande. Pasa por el Vicolo dei Lavandai y cena en el entorno del canal desde las 20:00 hasta las 21:45.",
      sabado: "Empieza a las 10:30 por las calles de Brera y come hacia las 13:15 cerca de Cordusio. A las 15:15, haz el Tour por la Catedral de Milán + Terrazas, con encuentro anunciado en Mondadori Duomo. Al acabar, vuelve por la Piazza del Duomo hacia la Galería Vittorio Emanuele II. Por libre, recorre el exterior del Duomo, la Galería y la Piazza della Scala.",
      domingo: "Desayuna hacia las 09:00 cerca de Gambara y haz la salida. Toma el metro hacia Cadorna con margen para abordar el Malpensa Express y llegar a la terminal hacia las 13:30, antes del vuelo de las 16:00."
    },
    actividades: [
      {
        nombre: "Tour por la Catedral de Milán + Terrazas",
        precio: 77,
        duracion: "1 a 2 horas",
        dia: "sabado",
        horario: "15:15",
        detalle: "Encuentro anunciado en la tienda Mondadori Duomo. El tiempo del recorrido y el acompañamiento en la terraza dependen de la modalidad elegida.",
        url: "https://www.civitatis.com/es/milan/tour-catedral-milan-terrazas/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 16:45 a 21:45 en la Darsena y los Navigli tras el tren, el metro y el registro.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Te quedas con los Navigli o con la plaza del Duomo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/venice-grand-canal-KDXVBpPkRxA
  {
    slug: "venecia-2027-02-19",
    ciudad: "Venecia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "VCE",
    foto: {
      url: "https://images.unsplash.com/photo-1537211269814-6b059ef72fbb",
      autor: "Kym Ellis",
      pie: "Edificios junto al Gran Canal de Venecia"
    },
    gancho: "Dorsoduro, el Gran Canal y una mañana en San Marcos.",
    fecha_ida: "2027-02-19",
    fecha_vuelta: "2027-02-21",
    ida: {
      origen: "Madrid",
      destino: "Venecia-Marco Polo",
      salida: "09:25",
      llegada: "11:55",
      aerolinea: "Wizz Air Malta (W46730)"
    },
    vuelta: {
      origen: "Venecia-Marco Polo",
      destino: "Madrid",
      salida: "06:00",
      llegada: "08:40",
      aerolinea: "Wizz Air Malta (W46729)"
    },
    precio_vuelos: 60.79,
    alojamiento: {
      nombre: "Hotel dalla Mora",
      tipo: "hotel",
      habitacion: "Habitación doble con baño compartido y desayuno",
      precio: null,
      precio_doble: 164,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado. Incluye desayuno, IVA y tasa municipal.",
      booking_path: "it/dalla-mora"
    },
    plan: {
      viernes: "Tras aterrizar a las 11:55, toma un autobús a Piazzale Roma. El hotel está a unos diez minutos a pie y admite el registro desde las 13:00. Tras dejar las maletas, empieza a las 15:00 por Campo Santa Margherita y continúa hasta el puente de la Accademia y el paseo de las Zattere. Cena hacia las 19:30 por Dorsoduro.",
      sabado: "A las 11:00, empieza la Visita guiada por Venecia desde Calle Larga Ascensione, junto a Correos. Al acabar sobre las 12:30 en San Marcos, come hacia las 13:15 cerca de Campo Santa Maria Formosa y cruza a Rialto por la tarde. Por libre, enlaza San Marcos, Campo Santa Maria Formosa y el puente de Rialto.",
      domingo: "Acuerda la salida la víspera y reserva un taxi de carretera desde Piazzale Roma. Sal del hotel hacia las 02:45 para tomarlo sobre las 03:00 y llegar a Marco Polo hacia las 03:30 para el vuelo de las 06:00."
    },
    actividades: [
      {
        nombre: "Visita guiada por Venecia",
        precio: 28,
        duracion: "1 h 30 min",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en Calle Larga Ascensione, junto a la oficina de correos. Finaliza en la Plaza de San Marcos.",
        url: "https://www.civitatis.com/es/venecia/visita-guiada-venecia/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:00 en Dorsoduro después del autobús y el registro desde las 13:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué prefieres, las Zattere o la primera vista del Gran Canal desde la Accademia?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2026-12-25",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Navidad a orillas de la ría y un sábado entre las Siete Calles y el Guggenheim.",
    fecha_ida: "2026-12-25",
    fecha_vuelta: "2026-12-27",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "09:15",
      llegada: "10:25",
      aerolinea: "Iberia (IB430)"
    },
    precio_vuelos: 61.99,
    alojamiento: {
      nombre: "BYPILLOW Bilbo",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño privado",
      precio: null,
      precio_doble: 162.3,
      nota: "Promoción pública de Booking.com para dos, no reembolsable y con impuestos incluidos.",
      booking_path: "es/bypillow-bilbo"
    },
    plan: {
      viernes: "Aterriza a las 08:30. Toma un taxi al centro o el A3247 si su horario festivo te encaja. Si llegas antes del registro de las 14:00, deja el equipaje en la consigna de Intermodal. A las 15:00, ya instalado, cruza el Zubizuri, recorre Abandoibarra hasta el exterior del Guggenheim y vuelve por el Arenal. Reserva la cena cerca de la plaza Nueva por ser Navidad.",
      sabado: "A las 10:30, empieza el Free tour por Bilbao desde la plaza del Arriaga. Dedica hasta dos horas y media al Casco Viejo y al entorno de la Ribera. Al acabar, come en las Siete Calles. Sobre las 15:30, visita el Guggenheim o recorre por libre su entorno y el parque de Doña Casilda. Si el tour no encaja, enlaza Arriaga, la catedral de Santiago y el exterior del Mercado de la Ribera.",
      domingo: "Acuerda la salida temprana con el alojamiento la víspera. Sal en taxi hacia las 06:35 para estar en la terminal hacia las 07:10. El vuelo sale a las 09:15."
    },
    actividades: [
      {
        nombre: "Free tour por Bilbao",
        precio: 0,
        duracion: "2 horas a 2 horas y 30 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro anunciado en la plaza del Arriaga. El paseo discurre por el Casco Viejo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/bilbao/free-tour-bilbao/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:00 con el equipaje ya en la habitación, tras el registro desde las 14:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por la ría o por las Siete Calles?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-24"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2026-12-25",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "La Seu, los patios del casco antiguo y el paseo marítimo en Navidad.",
    fecha_ida: "2026-12-25",
    fecha_vuelta: "2026-12-27",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "06:00",
      llegada: "07:25",
      aerolinea: "Iberia, operado por Iberia Express (IB1653)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "06:25",
      llegada: "07:50",
      aerolinea: "Iberia, operado por Iberia Express (IB1680)"
    },
    precio_vuelos: 70.09,
    alojamiento: {
      nombre: "Residencia Mayol – Adults Only",
      tipo: "alojamiento",
      habitacion: "Habitación doble clásica con cama doble y baño privado",
      precio: null,
      precio_doble: 139.11,
      nota: "Promoción pública no reembolsable de Booking.com. Incluye IVA y tasa turística. El registro es de 14:00 a 22:30.",
      booking_path: "es/residencia-mayol"
    },
    plan: {
      viernes: "Aterriza a las 07:25. Toma el A1 a plaza de España y, si vas a hacer tiempo hasta el registro de las 14:00, usa una consigna confirmada o conserva la mochila. A las 15:00, ya sin equipaje, baja hacia la plaza Mayor, la fachada de la Seu y el Parc de la Mar. Vuelve por la Lonja y reserva con antelación la cena de Navidad.",
      sabado: "A las 11:00, haz el Free tour por Palma de Mallorca desde la plaza de España. Dedica unas dos horas al casco histórico. Tras el recorrido, come hacia las 13:30 cerca de la plaza de Cort. A las 15:30, sigue desde la Almudaina hasta el Baluard de Sant Pere y baja al paseo marítimo. Por libre, empieza en la plaza de Cort, recorre los patios de la calle de Sant Feliu y sigue hasta la Lonja.",
      domingo: "Deja acordada la salida y reserva un taxi la víspera. Sal hacia las 03:40 para llegar a la terminal hacia las 04:10 y tomar el vuelo de las 06:25."
    },
    actividades: [
      {
        nombre: "Free tour por Palma de Mallorca",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro anunciado en la plaza de España. Recorrido a pie por el casco histórico. Propina voluntaria.",
        url: "https://www.civitatis.com/es/palma-mallorca/free-tour-palma-mallorca/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:00 con las maletas ya en la habitación, tras el registro desde las 14:00.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué visitarías primero, la Seu o la Lonja?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-24"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-luton-2027-01-15",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "LTN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Un viernes en King’s Cross y Bloomsbury y un sábado entre la City y el Támesis.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Londres-Luton",
      salida: "12:40",
      llegada: "14:15",
      aerolinea: "Wizz Air UK (W95372)"
    },
    vuelta: {
      origen: "Londres-Luton",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:25",
      aerolinea: "Wizz Air UK (W95371)"
    },
    precio_vuelos: 50.695,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 129.1,
      nota: "Tarifa pública no reembolsable. Incluye IVA y cargos obligatorios.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Tras el control de entrada, toma el DART y un tren desde Luton Airport Parkway hacia St Pancras. Ve en metro a Bow Road y deja el equipaje en el hotel hacia las 17:30. Reserva hasta las 18:20 para regresar a King’s Cross por la Hammersmith & City. Recorre Granary Square y Coal Drops Yard, cena hacia las 20:00 en The Lighterman y quédate en la zona hasta las 22:55 antes de regresar al hotel.",
      sabado: "Toma la District line hasta Tower Hill y llega hacia las 09:45 para el Free tour por La City de Londres de las 10:00. El recorrido de tres horas acaba junto a San Pablo. Cruza el Millennium Bridge y come a las 13:45 en Borough Market. A las 15:30, recorre Bankside hasta la Tate Modern. Por libre, enlaza el exterior de la Torre de Londres, Leadenhall Market y la pasarela del Támesis.",
      domingo: "Acuerda el registro de salida con recepción el sábado y reserva un taxi directo a Luton para las 03:20. Cuenta con hasta una hora y cuarto de traslado para estar en la terminal hacia las 04:35. El vuelo sale a las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:20 a 22:55 en King’s Cross, tras el tren del aeropuerto, el registro en Bow y el regreso en metro.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Te quedas con los canales de King’s Cross o con la orilla del Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-01",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Arranca el año junto a la ría y dedica el sábado a las Siete Calles.",
    fecha_ida: "2027-01-01",
    fecha_vuelta: "2027-01-03",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "21:35",
      llegada: "22:45",
      aerolinea: "Iberia (IB440)"
    },
    precio_vuelos: 60.255,
    alojamiento: {
      nombre: "Pensión Arias",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 122.4,
      nota: "Tarifa pública con cancelación gratuita antes del 27 de diciembre. Impuestos y cargos incluidos.",
      booking_path: "es/pension-arias"
    },
    plan: {
      viernes: "Llega a las 08:30 y ve en el A3247 a Bilbao Intermodal. La estación dispone de consigna para dejar la mochila hasta el registro de las 16:00. Tras descansar y dejar las maletas en la habitación, sal hacia las 16:45 a recorrer el parque de Doña Casilda y la ribera de Abandoibarra hasta el exterior del Guggenheim. Cena hacia las 20:00 en Indautxu y reserva mesa por ser festivo.",
      sabado: "A las 10:30, haz el Free tour por Bilbao desde la plaza del Arriaga. Dedica unas dos horas y media a las Siete Calles y lugares como Santiago y el Mercado de la Ribera. Al acabar, come en el Casco Viejo y, hacia las 15:30, sube por Mallona al parque de Etxebarria. Por libre, recorre la Ribera, la plaza Nueva y la plaza del Arriaga.",
      domingo: "Tras la salida de la pensión, deja el equipaje en la consigna de Bilbao Intermodal. Hacia las 11:15, pasea por los jardines de Albia y sigue hacia el puente Zubizuri. Come sobre las 14:00 en el Ensanche y después recorre la Gran Vía hasta la plaza Moyúa. Vuelve a Intermodal hacia las 17:45 para recoger las maletas y tomar el A3247 con margen para llegar a la terminal hacia las 19:00."
    },
    actividades: [
      {
        nombre: "Free tour por Bilbao",
        precio: 0,
        duracion: "2 horas y 30 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro anunciado en la plaza del Arriaga. Recorrido por el Casco Viejo y el entorno de la Ribera. Propina voluntaria.",
        url: "https://www.civitatis.com/es/bilbao/free-tour-bilbao/",
        incluida: false
      }
    ],
    notas: [
      "El domingo deja de 11:15 a 17:30, con el equipaje en la consigna de Bilbao Intermodal.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Prefieres las Siete Calles o la ribera de Abandoibarra?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-23"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-circular-structure-with-columns-and-a-circular-arch-cl2hhh7gwyQ
  {
    slug: "pamplona-2027-01-01",
    ciudad: "Pamplona",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PNA",
    foto: {
      url: "https://images.unsplash.com/photo-1663843913976-17a60f949a08",
      autor: "Hans-Jürgen Weinhardt",
      pie: "El quiosco de música de la plaza del Castillo, en Pamplona"
    },
    gancho: "La Ciudadela, las murallas y los cafés de la plaza del Castillo.",
    fecha_ida: "2027-01-01",
    fecha_vuelta: "2027-01-03",
    ida: {
      origen: "Madrid",
      destino: "Pamplona",
      salida: "09:05",
      llegada: "10:10",
      aerolinea: "Iberia, operado por Air Nostrum (IB1049)"
    },
    vuelta: {
      origen: "Pamplona",
      destino: "Madrid",
      salida: "21:55",
      llegada: "23:00",
      aerolinea: "Iberia, operado por Air Nostrum (IB1056)"
    },
    precio_vuelos: 60.485,
    alojamiento: {
      nombre: "Hotel Castillo de Javier",
      tipo: "hotel",
      habitacion: "Habitación doble o con dos camas y baño privado",
      precio: null,
      precio_doble: 175.78,
      nota: "Tarifa pública no reembolsable. Impuestos incluidos.",
      booking_path: "es/castillo-de-javier"
    },
    plan: {
      viernes: "Tras aterrizar a las 10:10, toma un taxi hasta el casco antiguo. Deja el equipaje en el hotel si llegas antes del registro de las 14:00. A partir de las 15:00, ve desde la plaza del Castillo hasta la plaza Consistorial y sigue por la calle Mayor hasta el paseo de Sarasate. Reserva mesa para cenar hacia las 19:30 por ser festivo.",
      sabado: "Llega a la Ciudadela a las 10:15 para el Free tour por Pamplona de las 10:30. El recorrido dura unas dos horas y termina junto a la plaza de Toros. Come hacia las 13:15 en el entorno de la calle Estafeta. A las 15:30, sube al Rincón del Caballo Blanco y recorre el paseo de ronda. Por libre, enlaza la plaza Consistorial con la fachada de la Catedral antes de comer.",
      domingo: "Al hacer la salida, deja las maletas en la consigna del hotel. A las 11:00, baja por el Portal de Francia hacia el paseo del Arga y regresa para comer hacia las 14:00 en la calle San Nicolás. Pasa por el paseo de Sarasate y vuelve al hotel para recoger el equipaje sobre las 18:15. Reserva un taxi hacia las 18:45 para llegar a la terminal con margen para la salida de las 21:55."
    },
    actividades: [
      {
        nombre: "Free tour por Pamplona",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro en la Ciudadela y final junto a la plaza de Toros. Propina voluntaria.",
        url: "https://www.civitatis.com/es/pamplona/free-tour-pamplona/",
        incluida: false
      }
    ],
    notas: [
      "El viernes deja de 15:00 a 20:00 tras el taxi y el registro en el hotel.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué visitarías primero, la Ciudadela o las murallas?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-23"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-2027-01-08",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "STN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Una noche en Shoreditch y un sábado entre la City y el Támesis.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Londres-Stansted",
      salida: "13:15",
      llegada: "14:45",
      aerolinea: "Ryanair (FR348)"
    },
    vuelta: {
      origen: "Londres-Stansted",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:15",
      aerolinea: "Ryanair (FR2628)"
    },
    precio_vuelos: 68.72,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 128.93,
      nota: "Tarifa pública no reembolsable, con IVA y cargos incluidos.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:45. Deja una hora y cuarenta minutos hasta el A9 de las 16:25, que tiene parada en Bow Church a las 17:20. Haz el registro y deja el equipaje en City Lodge antes de ir desde Bow Road a Aldgate East. De 18:15 a 22:55, recorre los murales de Brick Lane y Redchurch Street, cena en Dishoom Shoreditch y, si te apetece, reserva una partida hacia las 21:30 en All Star Lanes Brick Lane. Regresa al hotel en metro o taxi.",
      sabado: "Toma la District line hasta Tower Hill y llega sobre las 09:45 para el Free tour por La City de Londres de las 10:00. El recorrido de tres horas acaba junto a la catedral de San Pablo. Cruza el Millennium Bridge y come sobre las 13:45 en Borough Market. A las 15:30, vuelve por Bankside hasta la Tate Modern y su paseo junto al río. Por libre, empieza en el exterior de la Torre de Londres y pasa por Leadenhall Market antes de cruzar el Támesis.",
      domingo: "Prepara el equipaje el sábado y acuerda la salida de madrugada con recepción. Ve a las 03:05 a la parada A de Bow Church para tomar el autocar A9 de las 03:20. Llega a la estación de autocares de Stansted sobre las 04:25 y pasa a la terminal con margen para el vuelo de las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:15 a 22:55 en Brick Lane y Shoreditch, después del A9 a Bow Church y del registro.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Te quedas con los murales de Brick Lane o con el paseo junto al Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-24"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-beach-from-a-hill-_c7u6T0G5rE
  {
    slug: "san-sebastian-2027-01-08",
    ciudad: "San Sebastián",
    emoji: "🇪🇸",
    pais: "España",
    iata: "EAS",
    foto: {
      url: "https://images.unsplash.com/photo-1636218684783-fb80d7ef7a8e",
      autor: "David Vives",
      pie: "Vista de la playa de La Concha y de San Sebastián desde lo alto"
    },
    gancho: "La Concha, pintxos y un domingo con tiempo para Ondarreta.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "San Sebastián",
      salida: "07:30",
      llegada: "08:40",
      aerolinea: "Iberia (IB443)"
    },
    vuelta: {
      origen: "San Sebastián",
      destino: "Madrid",
      salida: "21:30",
      llegada: "22:40",
      aerolinea: "Iberia (IB450)"
    },
    precio_vuelos: 59.955,
    alojamiento: {
      nombre: "A Room In The City",
      tipo: "alojamiento",
      habitacion: "Habitación privada para dos con litera y baño privado",
      precio: null,
      precio_doble: 149.5,
      nota: "Tarifa pública con cancelación gratuita antes del 6 de enero. Impuestos incluidos.",
      booking_path: "es/a-room-in-the-city"
    },
    plan: {
      viernes: "Aterriza a las 08:40 en Hondarribia y toma un taxi hasta el centro de San Sebastián. Deja las maletas en la consigna del alojamiento si llegas antes del registro de las 15:00. Come cerca del mercado de San Martín. Desde las 15:45 recorre la barandilla de La Concha hasta el exterior del Palacio de Miramar y vuelve hacia el centro para cenar.",
      sabado: "A las 11:15, llega a la plaza de Cervantes para el Free tour por San Sebastián de las 11:30. El recorrido de dos horas y media acaba en el puerto. Come después en la Parte Vieja y, a las 16:00, ve por el paseo de la Zurriola hasta el Kursaal. Por libre, visita la plaza de la Constitución y el exterior de Santa María del Coro antes de comer.",
      domingo: "Deja el equipaje en la consigna al hacer la salida. Desde las 10:30, recorre Ondarreta hasta el Peine del Viento y come hacia las 13:30 en El Antiguo. Da una vuelta final por los jardines de Miramar. Recoge las maletas sobre las 18:00 y toma un taxi hacia las 18:20 para llegar con margen a Hondarribia antes del vuelo de las 21:30."
    },
    actividades: [
      {
        nombre: "Free tour por San Sebastián",
        precio: 0,
        duracion: "2 horas y 30 minutos",
        dia: "sabado",
        horario: "11:30",
        detalle: "Sale de la plaza de Cervantes y termina en el puerto. Propina voluntaria.",
        url: "https://www.civitatis.com/es/san-sebastian/free-tour-san-sebastian/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 entre La Concha y Miramar, tras resolver el equipaje en el alojamiento.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Por dónde empezarías el paseo alrededor de la bahía?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-23"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/people-walking-on-bridge-near-high-rise-buildings-during-daytime-l1V64DzCpGw
  {
    slug: "manchester-2027-01-08",
    ciudad: "Mánchester",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "MAN",
    foto: {
      url: "https://images.unsplash.com/photo-1614009257023-b56580786a04",
      autor: "Fran Serra",
      pie: "Un puente peatonal en el barrio de Castlefield, Mánchester"
    },
    gancho: "Canales en Castlefield, música y cultura en el Northern Quarter.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Mánchester",
      salida: "06:50",
      llegada: "08:25",
      aerolinea: "Ryanair (FR3186)"
    },
    vuelta: {
      origen: "Mánchester",
      destino: "Madrid",
      salida: "18:50",
      llegada: "22:25",
      aerolinea: "Ryanair (FR3187)"
    },
    precio_vuelos: 74.98,
    alojamiento: {
      nombre: "Britannia Hotel City Centre Manchester",
      tipo: "hotel",
      habitacion: "Habitación doble interior sin ventana con baño privado",
      precio: null,
      precio_doble: 131.95,
      nota: "Tarifa pública con cancelación gratuita antes del 7 de enero. IVA y tasa municipal incluidos.",
      booking_path: "gb/britannia-manchester"
    },
    plan: {
      viernes: "Aterriza a las 08:25. Tras el control de entrada, toma un tren a Manchester Piccadilly y deja preparado el equipaje para el registro desde las 15:00. Si quieres pasear antes, usa la consigna de Piccadilly. A partir de las 15:45, ya sin equipaje, cruza Piccadilly Gardens y recorre Stevenson Square y Oldham Street. Cena hacia las 19:00 en el Northern Quarter.",
      sabado: "Sobre las 10:30, recorre los canales y puentes de Castlefield, y come hacia las 12:45 cerca de St Peter’s Square. A las 14:30, empieza el Tour por el Mánchester alternativo frente a la Biblioteca Central. El tour dura unas dos horas y media y termina en el centro tras pasar por Afflecks. Quédate en el Northern Quarter para merendar o cenar. Por libre, visita los exteriores del Free Trade Hall y del Albert Hall antes de buscar los murales de Stevenson Square.",
      domingo: "Deja el equipaje en la estación de Piccadilly al hacer la salida. A las 10:30, ve a la plaza de la Catedral de Mánchester y baja hacia el Irwell. Come temprano por Deansgate. Vuelve a Piccadilly para recoger las maletas a las 15:00 y toma el tren al aeropuerto con margen para caminar hasta tu terminal. Procura estar allí hacia las 16:15 para el vuelo de las 18:50."
    },
    actividades: [
      {
        nombre: "Tour por el Mánchester alternativo",
        precio: 19.13,
        duracion: "2 horas y 30 minutos",
        dia: "sabado",
        horario: "14:30",
        detalle: "Encuentro junto a la Biblioteca Central. Termina en el centro tras el paso por Afflecks.",
        url: "https://www.civitatis.com/es/manchester/tour-manchester-alternativo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 en el Northern Quarter, tras dejar las maletas en el hotel.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué prefieres, los canales o los murales del Northern Quarter?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-23"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-2027-01-15",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "STN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Brick Lane el viernes y la City a pie el sábado.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Londres-Stansted",
      salida: "12:00",
      llegada: "13:30",
      aerolinea: "Ryanair (FR2629)"
    },
    vuelta: {
      origen: "Londres-Stansted",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:15",
      aerolinea: "Ryanair (FR2628)"
    },
    precio_vuelos: 33.97,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 128.93,
      nota: "Tarifa pública no reembolsable, con IVA incluido.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 13:30. Deja margen para el control de entrada y toma el A9 de las 15:05 hacia Bow Church. Tras el registro y con las maletas en el hotel, toma la District line en Bow Road. Desde las 16:45, recorre Brick Lane y sus murales, sigue hacia Redchurch Street y cena en Shoreditch antes de volver sobre las 21:45.",
      sabado: "Toma la District line hasta Tower Hill y llega sobre las 09:45 para el Free tour por La City de Londres de las 10:00. El recorrido de tres horas acaba junto a la catedral de San Pablo. Cruza el Millennium Bridge y come sobre las 13:45 en Borough Market. A las 15:30, vuelve por Bankside hasta la Tate Modern y su paseo junto al río. Por libre, empieza en el exterior de la Torre de Londres y pasa por Leadenhall Market antes de cruzar el Támesis.",
      domingo: "Prepara el equipaje el sábado y acuerda la salida de madrugada con recepción. Ve a las 03:05 a la parada A de Bow Church para tomar el autocar A9 de las 03:20. Llega a la estación de autocares de Stansted sobre las 04:25 y pasa a la terminal con margen para el vuelo de las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 16:45 a 21:45 en Brick Lane y Shoreditch, con el equipaje ya en el hotel.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Te quedas con los murales de Brick Lane o con el paseo junto al Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-beach-with-buildings-in-the-background-V5u38qfHZ7I
  {
    slug: "a-coruna-2027-01-22",
    ciudad: "A Coruña",
    emoji: "🇪🇸",
    pais: "España",
    iata: "LCG",
    foto: {
      url: "https://images.unsplash.com/photo-1679429652348-2c8207bb8226",
      autor: "Vladan Raznatovic",
      pie: "La playa urbana y la fachada marítima de A Coruña"
    },
    gancho: "Dos noches para recorrer Riazor, la Ciudad Vieja y el paseo de la Torre de Hércules.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "A Coruña",
      salida: "07:20",
      llegada: "08:40",
      aerolinea: "Iberia (IB453)"
    },
    vuelta: {
      origen: "A Coruña",
      destino: "Madrid",
      salida: "09:20",
      llegada: "10:40",
      aerolinea: "Iberia (IB454)"
    },
    precio_vuelos: 60.075,
    alojamiento: {
      nombre: "Exe Coruña",
      tipo: "hotel",
      habitacion: "Habitación doble o con dos camas y baño privado",
      precio: null,
      precio_doble: 134.8,
      nota: "Tarifa pública no reembolsable. IVA y tasa municipal incluidos.",
      booking_path: "es/exe-coruna"
    },
    plan: {
      viernes: "Aterriza a las 08:40. Toma un taxi a Cuatro Caminos y pregunta por la consigna si llegas antes del registro. Come cerca del hotel y haz el registro desde las 15:00. Ya sin equipaje, dirígete a Riazor sobre las 15:45 y sigue a pie por el Orzán. Termina la tarde entre la plaza de Pontevedra y la rúa Galera, donde puedes cenar hacia las 19:45.",
      sabado: "A las 11:15, llega a la plaza del Obelisco para el Free tour por el centro histórico de La Coruña de las 11:30. Dura dos horas y acaba junto a la playa del Orzán. Come cerca de la plaza de España hacia las 14:00 y dedica la tarde al entorno de la Torre de Hércules y su parque escultórico. Por libre, cambia el tour por las galerías de la Marina y la plaza de María Pita antes de comer.",
      domingo: "Deja lista la mochila la víspera y reserva un taxi sobre las 06:45 para llegar a Alvedro hacia las 07:10. El vuelo despega a las 09:20."
    },
    actividades: [
      {
        nombre: "Free tour por el centro histórico de La Coruña",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:30",
        detalle: "Punto de encuentro anunciado en la plaza del Obelisco y final en el Orzán. Confirma la ubicación indicada en tu reserva. Propina voluntaria.",
        url: "https://www.civitatis.com/es/la-coruna/free-tour-coruna/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 entre Riazor, Orzán y la rúa Galera, tras dejar el equipaje en el hotel.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por Riazor o por la Ciudad Vieja?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-22"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-2027-01-22",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "STN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Una noche en Shoreditch y un sábado entre la City y el Támesis.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Londres-Stansted",
      salida: "13:15",
      llegada: "14:45",
      aerolinea: "Ryanair (FR348)"
    },
    vuelta: {
      origen: "Londres-Stansted",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:15",
      aerolinea: "Ryanair (FR2628)"
    },
    precio_vuelos: 42.905,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 128.93,
      nota: "Tarifa pública no reembolsable, con IVA incluido.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:45. Deja una hora y cuarenta minutos hasta el A9 de las 16:25, que tiene parada en Bow Church a las 17:20. Haz el registro y deja el equipaje en City Lodge antes de ir desde Bow Road a Aldgate East. De 18:15 a 22:55, recorre los murales de Brick Lane y Redchurch Street, cena en Dishoom Shoreditch y, si te apetece, reserva una partida hacia las 21:30 en All Star Lanes Brick Lane. Regresa al hotel en metro o taxi.",
      sabado: "Toma la District line hasta Tower Hill y llega sobre las 09:45 para el Free tour por La City de Londres de las 10:00. El recorrido de tres horas acaba junto a la catedral de San Pablo. Cruza el Millennium Bridge y come sobre las 13:45 en Borough Market. A las 15:30, vuelve por Bankside hasta la Tate Modern y su paseo junto al río. Por libre, empieza en el exterior de la Torre de Londres y pasa por Leadenhall Market antes de cruzar el Támesis.",
      domingo: "Prepara el equipaje el sábado y acuerda la salida de madrugada con recepción. Ve a las 03:05 a la parada A de Bow Church para tomar el autocar A9 de las 03:20. Llega a la estación de autocares de Stansted sobre las 04:25 y pasa a la terminal con margen para el vuelo de las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:15 a 22:55 en Brick Lane y Shoreditch, después del A9 a Bow Church y del registro.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Te quedas con los murales de Brick Lane o con el paseo junto al Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/tower-bridge-london-Yn9LiXt53jQ
  {
    slug: "londres-2027-01-29",
    ciudad: "Londres",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "STN",
    foto: {
      url: "https://images.unsplash.com/photo-1529850494847-05b7e590e91f",
      autor: "Viktor Forgacs",
      pie: "Tower Bridge sobre el Támesis al anochecer"
    },
    gancho: "Una noche en Shoreditch y un sábado entre la City y el Támesis.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Londres-Stansted",
      salida: "13:15",
      llegada: "14:45",
      aerolinea: "Ryanair (FR348)"
    },
    vuelta: {
      origen: "Londres-Stansted",
      destino: "Madrid",
      salida: "07:45",
      llegada: "11:15",
      aerolinea: "Ryanair (FR2628)"
    },
    precio_vuelos: 55.485,
    alojamiento: {
      nombre: "City Lodge London",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 129.1,
      nota: "Tarifa pública no reembolsable, con IVA incluido.",
      booking_path: "gb/kings-arms-guest-house"
    },
    plan: {
      viernes: "Aterriza a las 14:45. Deja una hora y cuarenta minutos hasta el A9 de las 16:25, que tiene parada en Bow Church a las 17:20. Haz el registro y deja el equipaje en City Lodge antes de ir desde Bow Road a Aldgate East. De 18:15 a 22:55, recorre los murales de Brick Lane y Redchurch Street, cena en Dishoom Shoreditch y, si te apetece, reserva una partida hacia las 21:30 en All Star Lanes Brick Lane. Regresa al hotel en metro o taxi.",
      sabado: "Toma la District line hasta Tower Hill y llega sobre las 09:45 para el Free tour por La City de Londres de las 10:00. El recorrido de tres horas acaba junto a la catedral de San Pablo. Cruza el Millennium Bridge y come sobre las 13:45 en Borough Market. A las 15:30, vuelve por Bankside hasta la Tate Modern y su paseo junto al río. Por libre, empieza en el exterior de la Torre de Londres y pasa por Leadenhall Market antes de cruzar el Támesis.",
      domingo: "Prepara el equipaje el sábado y acuerda la salida de madrugada con recepción. Ve a las 03:05 a la parada A de Bow Church para tomar el autocar A9 de las 03:20. Llega a la estación de autocares de Stansted sobre las 04:25 y pasa a la terminal con margen para el vuelo de las 07:45."
    },
    actividades: [
      {
        nombre: "Free tour por La City de Londres",
        precio: 0,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en la estación de Tower Hill. Termina junto a la catedral de San Pablo. Propina voluntaria.",
        url: "https://www.civitatis.com/es/londres/tour-londres-antiguo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 18:15 a 22:55 en Brick Lane y Shoreditch, después del A9 a Bow Church y del registro.",
      "Consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Te quedas con los murales de Brick Lane o con el paseo junto al Támesis?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-26"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-sandy-beach-with-buildings-in-the-background-CEpZb5INBzg
  {
    slug: "arrecife-2027-02-05",
    ciudad: "Arrecife",
    emoji: "🇮🇨",
    pais: "España",
    iata: "ACE",
    foto: {
      url: "https://images.unsplash.com/photo-1674405979203-e163d04df4ff",
      autor: "Lothar Boris Piltz",
      pie: "Playa urbana de Arrecife con la ciudad al fondo"
    },
    gancho: "La costa de Arrecife el viernes y los volcanes de Timanfaya el sábado.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Lanzarote",
      salida: "06:20",
      llegada: "08:05",
      aerolinea: "Ryanair (FR2015)"
    },
    vuelta: {
      origen: "Lanzarote",
      destino: "Madrid",
      salida: "08:35",
      llegada: "12:10",
      aerolinea: "Ryanair (FR2018)"
    },
    precio_vuelos: 66.46,
    alojamiento: {
      nombre: "Hostal Residencia Cardona",
      tipo: "alojamiento",
      habitacion: "Habitación doble de dos camas con baño privado",
      precio: null,
      precio_doble: 180,
      nota: "Tarifa pública con cancelación gratuita antes del 2 de febrero. IVA incluido.",
      booking_path: "es/residencia-cardona"
    },
    plan: {
      viernes: "Aterriza a las 08:05 y toma un taxi hasta Arrecife. Si llegas antes de que abra el registro, puedes desayunar cerca de El Reducto y consultar la consigna del hostal. Haz el registro desde las 14:00. De 14:45 a 19:45, ya sin equipaje, recorre El Reducto y el paseo marítimo hacia el Puente de las Bolas, rodea el Castillo de San Gabriel por el exterior y termina con un paseo y una cena temprana en el entorno del Charco de San Ginés.",
      sabado: "La Excursión al Parque Nacional de Timanfaya anuncia recogida en Arrecife sobre las 08:30 y regreso a la zona sobre las 13:45. Sigue la hora y el punto que indique el operador. Al volver, come hacia las 14:30 junto al Charco de San Ginés. A media tarde, enlaza la plaza de Las Palmas con la calle León y Castillo antes de volver al hostal. Por libre, empieza a las 10:30 por la Marina Lanzarote y sigue junto al puerto hasta el exterior del Castillo de San José. Regresa hacia el Charco para comer.",
      domingo: "Prepara el equipaje el sábado y acuerda la salida con la recepción de 24 horas. Reserva un taxi para las 06:00 y calcula llegar a la terminal hacia las 06:25 para el vuelo de las 08:35."
    },
    actividades: [
      {
        nombre: "Excursión al Parque Nacional de Timanfaya",
        precio: 59,
        duracion: "4 a 6 horas según recogida",
        dia: "sabado",
        horario: "08:30–13:45 aprox. desde Arrecife",
        detalle: "Recogida y regreso en la zona de Arrecife. El operador confirma el punto y la hora exactos tras reservar.",
        url: "https://www.civitatis.com/es/arrecife/excursion-expres-sur-lanzarote/",
        incluida: false
      }
    ],
    notas: [
      "El viernes deja cinco horas seguidas en Arrecife, de 14:45 a 19:45, con el equipaje en la habitación.",
      "Tarifa aérea pública con una pieza pequeña por persona. El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Empezarías por la costa de Arrecife o por los volcanes?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-21"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/panoramic-view-of-a-coastal-city-with-a-harbor-FfZDlmI8jgQ
  {
    slug: "malta-2027-01-29",
    ciudad: "Malta",
    emoji: "🇲🇹",
    pais: "Malta",
    iata: "MLA",
    foto: {
      url: "https://images.unsplash.com/photo-1756641157225-4a6517e48973",
      autor: "Massimiliano Morosinotto",
      pie: "Panorámica de La Valeta y su puerto"
    },
    gancho: "Los puertos de La Valeta y una mañana sin equipaje frente al mar en Sliema.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Malta",
      salida: "21:35",
      llegada: "00:15",
      aerolinea: "Ryanair (FR5382)"
    },
    vuelta: {
      origen: "Malta",
      destino: "Madrid",
      salida: "16:25",
      llegada: "19:20",
      aerolinea: "Ryanair (FR268)"
    },
    precio_vuelos: 73.445,
    alojamiento: {
      nombre: "Plaza Regency Hotels",
      tipo: "hotel",
      habitacion: "Habitación doble estándar frente al mar con baño privado",
      precio: null,
      precio_doble: 172,
      nota: "Tarifa pública con desayuno, registro tardío y cancelación gratuita antes del 26 de enero. Impuestos y cargos incluidos.",
      booking_path: "mt/plaza-plaza-regency-hotels"
    },
    plan: {
      viernes: "El vuelo sale a las 21:35 y aterriza a las 00:15 del sábado. Reserva la habitación desde el viernes y avisa al hotel de que llegarás de madrugada. Tras salir de la terminal, toma un taxi hasta el hotel en Tower Road. La recepción funciona las 24 horas y la tarifa incluye el registro tardío.",
      sabado: "A las 09:45, ve hacia el paseo de Triq Ix-Xatt para embarcar a las 10:30 en el Crucero por los puertos de La Valeta. Dura 1 hora y media y regresa al mismo muelle de Sliema. Después toma el ferry a La Valeta y come sobre las 13:15 en el mercado Is-Suq tal-Belt. A las 15:00, acércate a los Jardines Upper Barrakka y sigue por Republic Street hasta la plaza de San Jorge antes de volver a Sliema. Por libre, cruza a La Valeta a media mañana y empieza por la Fuente de los Tritones y la entrada del Parlamento.",
      domingo: "Después de desayunar, deja la habitación y guarda el equipaje en recepción. De 08:15 a 12:55 tienes tiempo para recorrer Balluta Bay, acercarte a Spinola Bay y volver por el paseo de Sliema, con una parada para comer algo cerca de Balluta sobre las 12:00. Recoge las maletas a partir de las 12:55. Reserva un taxi para las 13:15 y calcula hasta 45 minutos para llegar a la terminal con más de dos horas de margen antes del vuelo de las 16:25."
    },
    actividades: [
      {
        nombre: "Crucero por los puertos de La Valeta",
        precio: 20,
        duracion: "1 hora y 30 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Salida y regreso en Triq Ix-Xatt, paseo marítimo de Sliema. Comentarios a bordo en inglés.",
        url: "https://www.civitatis.com/es/sliema/crucero-puertos-malta/",
        incluida: false
      }
    ],
    notas: [
      "La ida aterriza el sábado 30 a las 00:15. El hotel se reserva desde el viernes 29.",
      "El domingo deja 4 horas y 40 minutos en Sliema, con las maletas en recepción y el taxi reservado para las 13:15.",
      "Tarifa aérea Basic con un artículo personal por viajero. El botón de vuelos abre una búsqueda para las fechas y aeropuertos de la ficha."
    ],
    pregunta: "¿Qué parte del puerto recorrerías primero?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-20"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-beach-from-a-hill-_c7u6T0G5rE
  {
    slug: "san-sebastian-2027-01-15",
    ciudad: "San Sebastián",
    emoji: "🇪🇸",
    pais: "España",
    iata: "EAS",
    foto: {
      url: "https://images.unsplash.com/photo-1636218684783-fb80d7ef7a8e",
      autor: "David Vives",
      pie: "Vista de la playa de La Concha y de San Sebastián desde lo alto"
    },
    gancho: "La Concha, la Parte Vieja y el paseo de Zurriola desde Gros.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "San Sebastián",
      salida: "07:30",
      llegada: "08:40",
      aerolinea: "Iberia (IB443)"
    },
    vuelta: {
      origen: "San Sebastián",
      destino: "Madrid",
      salida: "21:30",
      llegada: "22:40",
      aerolinea: "Iberia (IB450)"
    },
    precio_vuelos: 59.505,
    alojamiento: {
      nombre: "Pensión Aia",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 115,
      booking_path: "es/pension-aia",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 08:40 en Hondarribia. Toma un autobús de Lurraldebus o un taxi hacia Donostia. Come en Gros y haz el registro desde las 14:00. Con el equipaje resuelto a las 15:00, sal por el paseo de Zurriola, cruza el puente del Kursaal y recorre el paseo de La Concha antes de cenar por el Centro.",
      sabado: "A las 09:30, cruza el puente de Zurriola hacia el Boulevard. A las 10:00, haz la Visita guiada por San Sebastián, que empieza junto a la oficina de turismo y termina en el centro tras una hora y media. Come de pintxos hacia las 13:15 en el entorno de la plaza de la Constitución. A las 15:30, sigue desde el puerto hacia el Paseo Nuevo. Por libre, recorre la iglesia de San Vicente, la calle 31 de Agosto y el puerto.",
      domingo: "Acuerda con la pensión dónde dejar el equipaje después de salir o utiliza una consigna del centro. A las 10:30, pasea por los jardines de Miramar y sigue a Ondarreta. Come en el Antiguo y vuelve a Gros para recoger las maletas. Sal hacia el aeropuerto alrededor de las 18:00 para el vuelo de las 21:30."
    },
    actividades: [
      {
        nombre: "Visita guiada por San Sebastián",
        precio: 12,
        duracion: "1 h 30 min",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en Alameda del Boulevard, 8, junto a la oficina de turismo. El recorrido a pie acaba en el centro.",
        url: "https://www.civitatis.com/es/san-sebastian/visita-guiada-san-sebastian/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:30, tras el traslado desde Hondarribia y dejar el equipaje en la pensión, que admite el registro desde las 14:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en San Sebastián?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-19"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-beach-from-a-hill-_c7u6T0G5rE
  {
    slug: "san-sebastian-2027-01-29",
    ciudad: "San Sebastián",
    emoji: "🇪🇸",
    pais: "España",
    iata: "EAS",
    foto: {
      url: "https://images.unsplash.com/photo-1636218684783-fb80d7ef7a8e",
      autor: "David Vives",
      pie: "Vista de la playa de La Concha y de San Sebastián desde lo alto"
    },
    gancho: "La Concha, la Parte Vieja y el paseo de Zurriola desde Gros.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "San Sebastián",
      salida: "07:30",
      llegada: "08:40",
      aerolinea: "Iberia (IB443)"
    },
    vuelta: {
      origen: "San Sebastián",
      destino: "Madrid",
      salida: "21:30",
      llegada: "22:40",
      aerolinea: "Iberia (IB450)"
    },
    precio_vuelos: 59.57,
    alojamiento: {
      nombre: "Pensión Aia",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 115,
      booking_path: "es/pension-aia",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 08:40 en Hondarribia. Toma un autobús de Lurraldebus o un taxi hacia Donostia. Come en Gros y haz el registro desde las 14:00. Con el equipaje resuelto a las 15:00, sal por el paseo de Zurriola, cruza el puente del Kursaal y recorre el paseo de La Concha antes de cenar por el Centro.",
      sabado: "A las 09:30, cruza el puente de Zurriola hacia el Boulevard. A las 10:00, haz la Visita guiada por San Sebastián, que empieza junto a la oficina de turismo y termina en el centro tras una hora y media. Come de pintxos hacia las 13:15 en el entorno de la plaza de la Constitución. A las 15:30, sigue desde el puerto hacia el Paseo Nuevo. Por libre, recorre la iglesia de San Vicente, la calle 31 de Agosto y el puerto.",
      domingo: "Acuerda con la pensión dónde dejar el equipaje después de salir o utiliza una consigna del centro. A las 10:30, pasea por los jardines de Miramar y sigue a Ondarreta. Come en el Antiguo y vuelve a Gros para recoger las maletas. Sal hacia el aeropuerto alrededor de las 18:00 para el vuelo de las 21:30."
    },
    actividades: [
      {
        nombre: "Visita guiada por San Sebastián",
        precio: 12,
        duracion: "1 h 30 min",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en Alameda del Boulevard, 8, junto a la oficina de turismo. El recorrido a pie acaba en el centro.",
        url: "https://www.civitatis.com/es/san-sebastian/visita-guiada-san-sebastian/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:30, tras el traslado desde Hondarribia y dejar el equipaje en la pensión, que admite el registro desde las 14:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en San Sebastián?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-19"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-beach-with-buildings-in-the-background-V5u38qfHZ7I
  {
    slug: "a-coruna-2027-01-15",
    ciudad: "A Coruña",
    emoji: "🇪🇸",
    pais: "España",
    iata: "LCG",
    foto: {
      url: "https://images.unsplash.com/photo-1679429652348-2c8207bb8226",
      autor: "Vladan Raznatovic",
      pie: "La playa urbana y la fachada marítima de A Coruña"
    },
    gancho: "Riazor y la Ciudad Vieja el sábado, con tiempo para las galerías de la Marina desde el viernes.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "A Coruña",
      salida: "07:20",
      llegada: "08:40",
      aerolinea: "Iberia (IB453)"
    },
    vuelta: {
      origen: "A Coruña",
      destino: "Madrid",
      salida: "13:40",
      llegada: "15:00",
      aerolinea: "Iberia (IB458)"
    },
    precio_vuelos: 60.09,
    alojamiento: {
      nombre: "Exe Coruña",
      tipo: "hotel",
      habitacion: "Habitación doble o con dos camas y baño privado",
      precio: null,
      precio_doble: 148.8,
      booking_path: "es/exe-coruna",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 08:40 y toma el A4 o un taxi hacia la ciudad. Desayuna en Cuatro Caminos y come por el entorno de la plaza de Lugo. Tras el registro desde las 15:00, empieza a las 15:45 en la Marina. Recorre sus galerías, pasa por María Pita y cena por la calle de la Estrella.",
      sabado: "A las 10:00, toma un bus o taxi hacia la Torre de Hércules y recorre los senderos del parque escultórico. Come hacia las 13:30 por la plaza de Pontevedra. A las 17:30, realiza la visita guiada de la Entrada a MEGA: Mundo Estrella Galicia y, al acabar, cena por Cuatro Caminos. Por libre, sustituye la visita por el paseo de Riazor a Orzán.",
      domingo: "Desayuna cerca del hotel y, si te apetece, pasea por la plaza de Lugo a las 09:30. Vuelve para hacer la salida y sal en taxi hacia el aeropuerto sobre las 10:45. Procura estar en la terminal hacia las 11:30 para el vuelo de las 13:40."
    },
    actividades: [
      {
        nombre: "Entrada a MEGA: Mundo Estrella Galicia",
        precio: 33.5,
        duracion: "1 h 45 min aprox.",
        dia: "sabado",
        horario: "17:30",
        detalle: "Visita guiada en el museo MEGA de A Coruña. El recorrido termina en el museo.",
        url: "https://www.civitatis.com/es/la-coruna/entrada-mega-mundo-estrella-galicia/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 20:45 después del traslado desde Alvedro y el registro en el hotel desde las 15:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en A Coruña?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-19"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/milan-cathedral-and-piazza-del-duomo-with-people-v_nRFtoUWdk
  {
    slug: "milan-2027-02-05",
    ciudad: "Milán",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "MXP",
    foto: {
      url: "https://images.unsplash.com/photo-1766475341256-689f4f6ef4cf",
      autor: "Paulo De Jesus",
      pie: "La catedral de Milán y la Piazza del Duomo"
    },
    gancho: "Duomo y Brera el sábado, con un domingo para el castillo y el parque Sempione.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Milán-Malpensa",
      salida: "13:00",
      llegada: "15:15",
      aerolinea: "Wizz Air Malta (W46460)"
    },
    vuelta: {
      origen: "Milán-Malpensa",
      destino: "Madrid",
      salida: "19:55",
      llegada: "22:25",
      aerolinea: "Wizz Air Malta (W46313)"
    },
    precio_vuelos: 67.28,
    alojamiento: {
      nombre: "B&B Hotel Milano Sesto Marelli",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 186,
      booking_path: "it/b-amp-b-milano-sesto-marelli",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza en Malpensa a las 15:15. Toma el Malpensa Express hasta Milano Centrale y continúa en metro con transbordo a la M1 o en taxi al hotel en Sesto Marelli. Haz el registro y deja el equipaje con calma. Hacia las 19:30, cena en torno a Viale Monza o acércate en metro a Porta Venezia.",
      sabado: "A las 10:00, recorre la Galleria Vittorio Emanuele II y la Piazza della Scala. Come hacia las 13:00 cerca de la Piazza del Duomo. A las 15:15, haz el Tour por la Catedral de Milán + Terrazas, en la modalidad con guía en las terrazas. Tras unas dos horas, quédate a tomar un café o a cenar en Brera. Por libre, recorre la plaza, el exterior del Duomo y Via Brera.",
      domingo: "Haz la salida y deja las maletas en la consigna de Milano Centrale antes de las 10:15. A las 10:30, empieza por la Piazza Castello y bordea el parque Sempione hasta el Arco della Pace. Come por la zona y vuelve a la estación tras las 15:30. Recoge el equipaje y toma un Malpensa Express con margen para llegar a la terminal hacia las 17:30 para el vuelo de las 19:55."
    },
    actividades: [
      {
        nombre: "Tour por la Catedral de Milán + Terrazas",
        precio: 61,
        duracion: "2 horas aprox.",
        dia: "sabado",
        horario: "15:15",
        detalle: "Modalidad con guía también en las terrazas. Encuentro en la tienda Mondadori Duomo, salvo indicación distinta en la confirmación. Termina en el Duomo.",
        url: "https://www.civitatis.com/es/milan/tour-catedral-milan-terrazas/",
        incluida: false
      }
    ],
    notas: [
      "Domingo de 10:30 a 15:30 con el equipaje en la consigna de Milano Centrale. Recogida después para salir en el Malpensa Express.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Milán?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-19"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/black-and-white-cityscape-with-cloudy-sky-NzL_69EXMTg
  {
    slug: "tanger-2027-02-12",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1757946710793-5c1b2356e2da",
      autor: "Richard Vanlerberghe",
      pie: "Tejados de la medina de Tánger y el mar, en blanco y negro"
    },
    gancho: "Dos noches para enlazar la medina, la kasbah y el paseo de la bahía.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "06:45",
      llegada: "07:15",
      aerolinea: "Ryanair (FR7467)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 45.45,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      booking_path: "ma/work-amp-stay",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos. Acuerda la entrega de las llaves para la salida de madrugada."
    },
    plan: {
      viernes: "Aterriza a las 07:15 y toma un taxi tras el control de entrada. Desayuna en el entorno del Gran Zoco. Haz el registro desde las 12:00 y come cerca del alojamiento. A las 13:15, ya sin equipaje, entra a la medina por Bab al-Fahs, pasa por el Zoco Chico y baja al paseo de la bahía antes de cenar.",
      sabado: "A las 10:30, empieza la Visita guiada por Tánger junto a la Gran Mezquita. Termina unas tres horas después en la terraza Borj al-Hajouir. Come en la kasbah y hacia las 15:30 baja al paseo de la Marina. Por libre, recorre la plaza de la Kasbah, Bab Al Bahr y las calles de la medina antes de comer.",
      domingo: "Acuerda con recepción la entrega de llaves el sábado. Reserva un taxi para salir hacia las 04:15 y llegar a la terminal hacia las 04:50. El vuelo sale a las 07:05. El desayuno queda para la terminal o Madrid."
    },
    actividades: [
      {
        nombre: "Visita guiada por Tánger",
        precio: 19,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro junto a la Gran Mezquita de Tánger. Termina en la terraza Borj al-Hajouir.",
        url: "https://www.civitatis.com/es/tanger/visita-guiada-tanger/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 13:15 a 18:15 en el centro, tras el control de entrada, el taxi y el registro en el hotel desde las 12:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Tánger?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-21"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2027-02-12",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "Un viernes para el Fontán y un sábado entre la catedral, Gascona y Trascorrales.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Oviedo",
      salida: "08:30",
      llegada: "09:45",
      aerolinea: "Air Europa (UX7401)"
    },
    vuelta: {
      origen: "Oviedo",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 60,
    alojamiento: {
      nombre: "Hostal Álvarez",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 80,
      booking_path: "es/hostal-alvarez",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Tras aterrizar a las 09:45, toma el autobús de ALSA hacia Oviedo. Come cerca de la calle Uría y haz el registro desde las 14:00. A partir de las 14:45, cruza el Campo de San Francisco, pasa por la Escandalera y dedica el resto de la tarde a El Fontán y la plaza del Ayuntamiento.",
      sabado: "A las 09:30, toma un café cerca de la plaza de Porlier. A las 10:00, haz la Visita guiada por la catedral de Oviedo, que vuelve a la entrada tras una hora y media. Come en Gascona hacia las 13:30 y, a las 15:30, enlaza Trascorrales con la plaza del Paraguas. Por libre, conserva el paseo por Porlier y recorre el exterior de la catedral y la plaza de Alfonso II el Casto.",
      domingo: "Haz la salida y sal en taxi hacia el aeropuerto alrededor de las 08:45. Deja margen para estar en la terminal hacia las 09:45. El vuelo sale a las 11:50."
    },
    actividades: [
      {
        nombre: "Visita guiada por la catedral de Oviedo",
        precio: 10,
        duracion: "1 h 30 min",
        dia: "sabado",
        horario: "10:00",
        detalle: "Empieza y termina en la entrada de la catedral de San Salvador.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-catedral-oviedo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 14:45 a 20:00 en Oviedo. Tras el autobús desde Asturias, el registro desde las 14:00 permite dejar el equipaje antes del paseo.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Oviedo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-02-12",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "La Magdalena y El Sardinero el sábado y seis horas para recorrer la bahía el domingo.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "20:15",
      llegada: "21:25",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 45.74,
    alojamiento: {
      nombre: "Hotel San Glorio",
      tipo: "hotel",
      habitacion: "Habitación privada con dos camas y baño privado",
      precio: null,
      precio_doble: 115,
      booking_path: "es/san-glorio",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 18:55 y toma el S4 o un taxi hacia la zona de la estación. Haz el registro y deja el equipaje antes de salir hacia las 20:30 a cenar cerca de la calle Castilla.",
      sabado: "A las 09:45, llega a la península de la Magdalena en autobús urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Termina junto al monumento a Félix Rodríguez de la Fuente tras dos horas. Come en El Sardinero hacia las 13:45 y hacia las 15:30 recorre el paseo hasta los jardines de Piquío. Por libre, cambia la visita guiada por el paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en la consigna del hotel tras la salida. A las 10:00, recorre los Jardines de Pereda y el exterior del Centro Botín. A las 12:00, sigue a Puertochico y come hacia las 13:45. Vuelve por la plaza Porticada. Recoge las maletas hacia las 16:30 y toma el S4 o un taxi para estar aproximadamente a las 18:00 en la terminal."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Domingo de 10:00 a 16:30 con el equipaje en la consigna del hotel. Recógelo después antes del traslado al aeropuerto.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Santander?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/pier-during-daytime-FObL2dxx9dg
  {
    slug: "alicante-2027-02-12",
    ciudad: "Alicante",
    emoji: "🇪🇸",
    pais: "España",
    iata: "ALC",
    foto: {
      url: "https://images.unsplash.com/photo-1502919963290-40096b6983ab",
      autor: "Faisal",
      pie: "La costa de Alicante vista desde el castillo de Santa Bárbara"
    },
    gancho: "Postiguet, Santa Cruz y los miradores del castillo de Santa Bárbara.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Alicante",
      salida: "07:20",
      llegada: "08:35",
      aerolinea: "Iberia (IB1009)"
    },
    vuelta: {
      origen: "Alicante",
      destino: "Madrid",
      salida: "21:30",
      llegada: "22:45",
      aerolinea: "Iberia (IB1016)"
    },
    precio_vuelos: 51.655,
    alojamiento: {
      nombre: "ibis budget Alicante",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 106.2,
      booking_path: "es/etap-alicante",
      nota: "Tarifa pública no reembolsable. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 08:35. Toma el C6 hacia el centro si quieres desayunar antes de acercarte al hotel. Regístrate desde las 13:30 en el ibis budget de la zona de El Palmeral. Deja el equipaje y toma un taxi hacia el Postiguet para empezar sobre las 15:00. Continúa por la Explanada y cena cerca de la plaza del Ayuntamiento.",
      sabado: "Ya en el centro hacia las 10:00, recorre las calles de Santa Cruz y sube con margen al castillo. A las 12:00, haz la Cata de cervezas en el castillo de Santa Bárbara en la torre de Santa Catalina. Tras unos 50 minutos a una hora, baja a comer hacia la plaza de la Santísima Faz. A las 16:00, sigue por el paseo de la Explanada. Por libre, cambia la cata por los miradores de la fortaleza.",
      domingo: "Haz la salida y acuerda la custodia del equipaje o usa una consigna en el centro. A las 10:30, recorre el Postiguet hacia la playa del Cocó y come junto al casco antiguo. Recoge las maletas hacia las 17:45 y sal en taxi o en C6 para llegar con margen al vuelo de las 21:30."
    },
    actividades: [
      {
        nombre: "Cata de cervezas en el castillo de Santa Bárbara",
        precio: 18,
        duracion: "50 minutos a 1 hora",
        dia: "sabado",
        horario: "12:00",
        detalle: "Empieza y termina en la torre de Santa Catalina.",
        url: "https://www.civitatis.com/es/alicante/cata-cervezas-castillo-santa-barbara/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:30 en el centro con el equipaje en el hotel, tras el registro desde las 13:30 y un taxi desde la zona de El Palmeral.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Alicante?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/silhouettes-of-two-people-on-a-sunlit-curved-wall-BgcXi2RwjDA
  {
    slug: "vigo-2027-02-12",
    ciudad: "Vigo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "VGO",
    foto: {
      url: "https://images.unsplash.com/photo-1785619147184-5ef7770b0be8",
      autor: "Clara García",
      pie: "Luces y sombras en el Halo de Vigo"
    },
    gancho: "Un fin de semana entre el Casco Vello, el puerto y los miradores de la ría.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Vigo",
      salida: "07:10",
      llegada: "08:30",
      aerolinea: "Iberia (IB465)"
    },
    vuelta: {
      origen: "Vigo",
      destino: "Madrid",
      salida: "17:45",
      llegada: "19:00",
      aerolinea: "Iberia (IB1132)"
    },
    precio_vuelos: 73.78,
    alojamiento: {
      nombre: "Hostal Ancla Dorada",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 80.8,
      booking_path: "es/hostal-ancla-dorada",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 08:30 y toma la línea A o un taxi hacia Urzáiz. Si llevas maleta, prevé guardarla hasta el registro de las 16:00. Come cerca de la rúa do Príncipe. Tras instalarte, empieza el recorrido a las 16:45 por el Halo, sigue hacia Porta do Sol y cena en el entorno de la Praza da Constitución.",
      sabado: "A las 10:00, desayuna en la Praza da Constitución. A las 11:00, haz el Free tour por Vigo bajo el Sireno, en Porta do Sol. El recorrido a pie dura unas dos horas y pasa por las avenidas del Náutico. Come hacia las 13:30 por O Berbés y, a las 15:30, sube al mirador del Castro. Por libre, recorre el Casco Vello y sigue a pie a la Estación Marítima. La reserva del free tour es gratuita y la propina, voluntaria.",
      domingo: "Haz la salida y resuelve la custodia del equipaje antes del paseo. A las 10:30, recorre el tramo marítimo de Bouzas y vuelve a comer cerca de Urzáiz. Recoge las maletas y sal en taxi a las 14:45, con margen para el vuelo de las 17:45."
    },
    actividades: [
      {
        nombre: "Free tour por Vigo",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro bajo El Sireno, en la plaza Porta do Sol. Paseo a pie por el Casco Vello y el Náutico. Propina voluntaria.",
        url: "https://www.civitatis.com/es/vigo/free-tour-vigo/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 16:45 a 21:30 tras llegar por la mañana, acercarse al centro y hacer el registro desde las 16:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Vigo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-with-a-body-of-water-in-the-background-5tq-orrVVuI
  {
    slug: "ibiza-2027-02-12",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza"
    },
    gancho: "Dalt Vila, el barrio de la Marina y un domingo junto al mar.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "06:25",
      llegada: "07:45",
      aerolinea: "Ryanair (FR394)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 51.76,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 131.12,
      booking_path: "es/colours-ibiza",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 07:45 y toma el autobús del aeropuerto o un taxi a Eivissa. Desayuna cerca de Vara de Rey. Haz el registro desde las 14:00 y, con el equipaje resuelto a las 15:00, recorre la Marina y Sa Penya. Termina en el paseo del puerto antes de cenar.",
      sabado: "Acércate sobre las 09:45 a Vara de Rey. A las 10:07, haz el Free tour por Ibiza Ciudad, que sube a Dalt Vila y pasa por la plaza de la Catedral. Cuando termine, baja hacia la Marina y come cerca del Mercat Vell. A las 15:30, recorre el paseo hacia el puerto. Por libre, entra por el Portal de ses Taules y sube por la plaza de la Vila. La propina del free tour es voluntaria.",
      domingo: "Deja la habitación y usa la consigna del alojamiento. Hacia las 10:30, recorre el paseo de ses Figueretes. Come cerca del mar, vuelve al centro a por las maletas y toma un taxi hacia las 18:45 para el vuelo de las 22:20."
    },
    actividades: [
      {
        nombre: "Free tour por Ibiza Ciudad",
        precio: 0,
        duracion: "Hasta 2 h 30 min",
        dia: "sabado",
        horario: "10:07",
        detalle: "Encuentro en Vara de Rey. El recorrido a pie sube a Dalt Vila. Propina voluntaria.",
        url: "https://www.civitatis.com/es/ibiza-ciudad/free-tour-ibiza/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:30 en Eivissa, tras el traslado desde el aeropuerto y el registro desde las 14:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Ibiza?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/white-boat-on-dock-near-buildings-during-daytime-CKSpHJNR93U
  {
    slug: "agadir-2027-02-12",
    ciudad: "Agadir",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "AGA",
    foto: {
      url: "https://images.unsplash.com/photo-1630172006681-a0b1d335c9e3",
      autor: "Hamza Yasri",
      pie: "Embarcaciones amarradas en la Marina de Agadir"
    },
    gancho: "La Corniche, la Marina y las vistas desde la antigua kasbah.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Agadir",
      salida: "09:55",
      llegada: "11:15",
      aerolinea: "Ryanair (FR3430)"
    },
    vuelta: {
      origen: "Agadir",
      destino: "Madrid",
      salida: "17:35",
      llegada: "20:50",
      aerolinea: "Ryanair (FR3429)"
    },
    precio_vuelos: 49.08,
    alojamiento: {
      nombre: "Résidence Hotelière Fleurie",
      tipo: "alojamiento",
      habitacion: "Estudio estándar privado con baño y desayuno",
      precio: null,
      precio_doble: 158.46,
      booking_path: "ma/residence-fleurie-agadir",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos. Desayuno incluido."
    },
    plan: {
      viernes: "Aterriza a las 11:15 y deja margen para el control de entrada. Toma un taxi hasta Talborjt y come antes de hacer el registro desde las 15:00. A las 15:45, baja a la Corniche y sigue a pie hasta la Marina. Quédate a cenar antes de volver al alojamiento.",
      sabado: "A las 10:00, haz el Tour por Agadir con recogida en el alojamiento. Pasa por la kasbah y el Souk El Had y regresa al alojamiento unas tres horas después. Come por Talborjt y a las 15:30 baja al paseo marítimo. Por libre, toma un taxi a Agadir Oufella por la mañana y vuelve a Talborjt antes de comer.",
      domingo: "Desayuna, haz la salida y recorre el entorno de la plaza Al Amal si te queda tiempo. Come temprano, recoge el equipaje y sal en taxi hacia las 13:30. Procura llegar a la terminal sobre las 14:30 para el vuelo de las 17:35."
    },
    actividades: [
      {
        nombre: "Tour por Agadir",
        precio: 12,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Recogida y regreso en el alojamiento de Agadir. Confirma la hora de recogida indicada para tu hotel.",
        url: "https://www.civitatis.com/es/agadir/visita-guiada-agadir/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:45 a 21:00, tras el control de entrada, el taxi al centro y el registro desde las 15:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Agadir?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-02-12",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Un sábado en La Seu y el casco antiguo, con un domingo largo para llegar al Portitxol.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "20:00",
      llegada: "21:30",
      aerolinea: "Wizz Air Malta (W47403)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:25",
      llegada: "23:45",
      aerolinea: "Wizz Air Malta (W47404)"
    },
    precio_vuelos: 43.87,
    alojamiento: {
      nombre: "Turismo de Interior Ca Sa Padrina",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 163.7,
      booking_path: "es/ca-sa-padrina",
      nota: "Tarifa pública no reembolsable. Impuestos incluidos. Acuerda el acceso nocturno."
    },
    plan: {
      viernes: "Aterriza a las 21:30 y toma el A1 o un taxi hacia el centro. Acuerda el acceso al alojamiento antes del viaje y deja las maletas al llegar. Cena temprano en el aeropuerto de Madrid o toma algo cerca de la plaza de España si aún hay servicio.",
      sabado: "Comienza a las 09:15 en el Parc de la Mar. A las 10:00, haz la Visita guiada por la catedral de Palma. Termina en el exterior tras una hora y 45 minutos. Come hacia las 13:30 cerca de la plaza de Cort. A las 15:30, recorre la calle de Sant Feliu y el entorno de la Lonja. Por libre, conserva el paseo junto a La Seu y bordea la Almudaina antes de comer.",
      domingo: "Al salir, deja el equipaje en la consigna de la Estación Intermodal. A las 10:30, baja al Parc de la Mar y sigue el paseo hacia el Portitxol. Come allí y vuelve al centro por la tarde. Recoge las maletas a partir de las 17:00 y toma el A1 o un taxi hacia las 19:00. El vuelo sale a las 22:25."
    },
    actividades: [
      {
        nombre: "Visita guiada por la catedral de Palma",
        precio: 29,
        duracion: "1 h 45 min",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en el Portal Mayor de La Seu. Termina en el exterior de la catedral.",
        url: "https://www.civitatis.com/es/palma-mallorca/visita-guiada-catedral-palma/",
        incluida: false
      }
    ],
    notas: [
      "Domingo de 10:30 a 17:00. Deja el equipaje en la consigna de la Estación Intermodal y recógelo al final del paseo antes de ir al aeropuerto.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Palma de Mallorca?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-02-12",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Una escapada junto a la ría, entre el Casco Viejo y el Guggenheim.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "21:35",
      llegada: "22:45",
      aerolinea: "Iberia (IB440)"
    },
    precio_vuelos: 67.025,
    alojamiento: {
      nombre: "Zubia Urban Rooms",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 120,
      booking_path: "es/pension-zubia",
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 08:30 y toma el A3247 a Bilbao. Desayuna cerca del Arenal y come por el entorno del Mercado de la Ribera. Haz el registro desde las 14:00. Con el equipaje en la habitación, a las 15:00 pasa por la plaza Nueva, cruza el puente del Arenal y sigue por Uribitarte hasta Zubizuri.",
      sabado: "A las 10:00, empieza la Visita guiada por el Museo Guggenheim Bilbao. Tras entre una hora y media y dos horas, sal al paseo de Abandoibarra. Come cerca de la plaza de Euskadi desde las 13:30 y pasa la tarde entre La Salve y Campo Volantín. Por libre, recorre la ribera hasta la pasarela Pedro Arrupe y vuelve por Deusto.",
      domingo: "Haz la salida y acuerda dónde dejar las maletas. A las 10:30, recorre el parque de Doña Casilda y la plaza Moyúa. Come en Abando y vuelve a recoger el equipaje. Toma el A3247 o un taxi hacia las 18:15 para el vuelo de las 21:35."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Museo Guggenheim Bilbao",
        precio: 49,
        duracion: "1 h 30 min a 2 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro en las inmediaciones del Guggenheim. Comprueba el punto exacto del bono. La visita termina en el museo.",
        url: "https://www.civitatis.com/es/bilbao/tour-museo-guggenheim/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 15:00 a 20:30 en Bilbao tras el A3247 y el registro desde las 14:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Bilbao?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-02-12",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "El Soho y el puerto el viernes, con la Alcazaba y el centro histórico el sábado.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "05:45",
      llegada: "06:50",
      aerolinea: "Wizz Air Malta (W47851)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "10:25",
      llegada: "11:40",
      aerolinea: "Wizz Air Malta (W47852)"
    },
    precio_vuelos: 60.975,
    alojamiento: {
      nombre: "ibis budget Málaga Centro",
      tipo: "hotel",
      habitacion: "Habitación con dos camas y baño privado",
      precio: null,
      precio_doble: 184.5,
      booking_path: "es/ibis-budget-ma-laga-centro",
      nota: "Tarifa pública no reembolsable. Impuestos incluidos."
    },
    plan: {
      viernes: "Aterriza a las 06:50 y toma el Cercanías C1 a Centro-Alameda. Desayuna cerca de Atarazanas y come por el Soho. Haz el registro desde las 14:00. Con las maletas resueltas hacia las 14:45, recorre el Palmeral de las Sorpresas, el Muelle Uno y el paseo de la Farola antes de cenar.",
      sabado: "A las 10:30, empieza la Visita guiada por la alcazaba y el teatro romano junto a la Pirámide de Cristal. Al regresar al centro, come por la plaza de la Merced. A las 15:30, pasea por los jardines del Paseo del Parque y continúa hacia la Malagueta. Por libre, recorre calle Alcazabilla y la plaza del Obispo antes de comer.",
      domingo: "Deja preparado el equipaje la víspera. Sal alrededor de las 07:30 en taxi o toma el C1 con margen para estar en la terminal hacia las 08:10. El vuelo sale a las 10:25."
    },
    actividades: [
      {
        nombre: "Visita guiada por la alcazaba y el teatro romano",
        precio: 20,
        duracion: "1 h 30 min a 1 h 45 min",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro junto a la Pirámide de Cristal, en calle Alcazabilla. Vuelve al centro histórico.",
        url: "https://www.civitatis.com/es/malaga/visita-alcazaba-teatro-romano/",
        incluida: false
      }
    ],
    notas: [
      "Viernes de 14:45 a 20:30 en Málaga tras el Cercanías C1 y dejar las maletas en el hotel desde las 14:00.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Qué visitarías primero en Málaga?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-and-a-harbor-Ts4LdVLNrrQ
  {
    slug: "oporto-2027-01-08",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1709314711411-d547682cc93f",
      autor: "Dmitry Romanoff",
      pie: "Oporto y el río Duero vistos desde lo alto"
    },
    gancho: "Azulejos, miradores y un paseo por las dos orillas del Duero.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Oporto",
      salida: "09:05",
      llegada: "09:25",
      aerolinea: "Ryanair (FR5482)"
    },
    vuelta: {
      origen: "Oporto",
      destino: "Madrid",
      salida: "12:20",
      llegada: "14:35",
      aerolinea: "Ryanair (FR573)"
    },
    precio_vuelos: 71.6,
    alojamiento: {
      nombre: "Almada Guest House",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 92,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. IVA y tasa municipal incluidos.",
      booking_path: "pt/hospedaria-almada"
    },
    plan: {
      viernes: "Aterriza a las 09:25 y toma la línea E del metro hasta Trindade. Come cerca del mercado de Bolhão antes del registro, que empieza a las 14:00. Con el equipaje en la habitación, a las 15:00 recorre la Avenida dos Aliados y los azulejos de São Bento. Baja por la Rua das Flores hacia la Ribeira y cena junto al Duero.",
      sabado: "A las 10:00, pasa por el mirador de la Sé y baja por Barredo hacia el muelle de la Ribeira. A las 11:30, haz el Crucero de los seis puentes, que dura 50 minutos y vuelve al mismo muelle. Cruza después el nivel inferior del puente de Don Luis I y come junto al río en Vila Nova de Gaia. A las 15:30, sube al Jardim do Morro. Por libre, sustituye el crucero por el paseo de la Ribeira hasta Miragaia.",
      domingo: "Desayuna cerca del alojamiento y haz la salida antes de las 09:00. Toma la línea E desde Trindade con margen para la espera, o reserva un taxi, para estar en la terminal hacia las 10:00. El vuelo sale a las 12:20."
    },
    actividades: [
      {
        nombre: "Crucero de los seis puentes",
        precio: 20,
        duracion: "50 minutos",
        dia: "sabado",
        horario: "11:30",
        detalle: "Sale del muelle de la Ribeira y vuelve al mismo muelle. Consulta el punto exacto en la confirmación.",
        url: "https://www.civitatis.com/es/oporto/crucero-seis-puentes/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 15:00 a 20:30 tras el metro, la comida y el registro en el alojamiento.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Oporto?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-18"
  },
  // Fotografía original y licencia: https://unsplash.com/es/fotos/ciudad-con-edificios-de-gran-altura-bajo-cielo-azul-con-nubes-blancas-durante-el-dia-8kswg5VOq2k
  {
    slug: "jerez-2027-01-15",
    ciudad: "Jerez de la Frontera",
    emoji: "🇪🇸",
    pais: "España",
    iata: "XRY",
    foto: {
      url: "https://images.unsplash.com/photo-1608580962147-dc17c01d987c",
      autor: "inma santiago",
      pie: "Vista panorámica de Jerez de la Frontera bajo un cielo de nubes"
    },
    gancho: "Plazas del casco histórico, el Alcázar almohade y la catedral, a pie desde el hotel.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Jerez de la Frontera",
      salida: "12:20",
      llegada: "13:40",
      aerolinea: "Wizz Air Malta (W47539)"
    },
    vuelta: {
      origen: "Jerez de la Frontera",
      destino: "Madrid",
      salida: "15:30",
      llegada: "16:40",
      aerolinea: "Wizz Air Malta (W47540)"
    },
    precio_vuelos: 52.27,
    alojamiento: {
      nombre: "Hotel San Andrés",
      tipo: "hotel",
      habitacion: "Habitación doble o con dos camas y baño privado",
      precio: null,
      precio_doble: 106,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. IVA incluido.",
      booking_path: "es/san-andres"
    },
    plan: {
      viernes: "Aterriza a las 13:40 y toma un taxi desde llegadas al centro. Regístrate en el hotel desde las 15:00. Con las maletas en la habitación, sal hacia las 16:00 a la plaza del Arenal y continúa hasta la plaza de la Asunción. A las 18:00, recorre la calle Tornería y cena en el entorno de la plaza del Banco.",
      sabado: "Desayuna hacia las 09:45 por el Mercado Central de Abastos y llega a las 11:00 a la plaza del Arenal para la Visita guiada por el Alcázar y Catedral de Jerez. Termina hacia las 13:00 en la plaza de la Encarnación. Come por la plaza del Arenal y hacia las 16:00 recorre el barrio de San Miguel y la plaza de las Angustias. Por libre, enlaza la Alameda Vieja, el exterior del Alcázar y la plaza de la Encarnación antes de la comida.",
      domingo: "A las 09:30, desayuna y recorre la plaza de Santiago, con tiempo para volver al hotel y hacer la salida. Come temprano cerca del alojamiento, con el equipaje ya recogido. Toma un taxi hacia las 12:45 para estar en la terminal hacia las 13:15. El vuelo despega a las 15:30."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Alcázar y Catedral de Jerez",
        precio: 34,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en la plaza del Arenal y final en la plaza de la Encarnación. Incluye la entrada al Alcázar y a la catedral.",
        url: "https://www.civitatis.com/es/jerez/visita-guiada-alcazar-catedral/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 16:00 a 20:45 en el centro, con margen para salir del aeropuerto, tomar un taxi y dejar las maletas en la habitación.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Jerez de la Frontera?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-17"
  },
  // Fotografía original y licencia: https://unsplash.com/es/fotos/ciudad-con-edificios-de-gran-altura-bajo-cielo-azul-con-nubes-blancas-durante-el-dia-8kswg5VOq2k
  {
    slug: "jerez-2027-01-22",
    ciudad: "Jerez de la Frontera",
    emoji: "🇪🇸",
    pais: "España",
    iata: "XRY",
    foto: {
      url: "https://images.unsplash.com/photo-1608580962147-dc17c01d987c",
      autor: "inma santiago",
      pie: "Vista panorámica de Jerez de la Frontera bajo un cielo de nubes"
    },
    gancho: "Plazas del casco histórico, el Alcázar almohade y la catedral, a pie desde el hotel.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Jerez de la Frontera",
      salida: "12:20",
      llegada: "13:40",
      aerolinea: "Wizz Air Malta (W47539)"
    },
    vuelta: {
      origen: "Jerez de la Frontera",
      destino: "Madrid",
      salida: "15:30",
      llegada: "16:40",
      aerolinea: "Wizz Air Malta (W47540)"
    },
    precio_vuelos: 66.97,
    alojamiento: {
      nombre: "Hotel RH Jerez Centro",
      tipo: "hotel",
      habitacion: "Habitación doble estándar para dos adultos con baño privado",
      precio: null,
      precio_doble: 140,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. IVA incluido.",
      booking_path: "es/hotel-jerez-centro-barcelo"
    },
    plan: {
      viernes: "Aterriza a las 13:40 y toma un taxi desde llegadas al centro. Regístrate en el hotel desde las 14:00. Con las maletas en la habitación, sal hacia las 15:30 a la plaza del Arenal y continúa hasta la plaza de la Asunción. A las 18:00, recorre la calle Tornería y cena en el entorno de la plaza del Banco.",
      sabado: "Desayuna hacia las 09:45 por el Mercado Central de Abastos y llega a las 11:00 a la plaza del Arenal para la Visita guiada por el Alcázar y Catedral de Jerez. Termina hacia las 13:00 en la plaza de la Encarnación. Come por la plaza del Arenal y hacia las 16:00 recorre el barrio de San Miguel y la plaza de las Angustias. Por libre, enlaza la Alameda Vieja, el exterior del Alcázar y la plaza de la Encarnación antes de la comida.",
      domingo: "A las 09:30, desayuna y recorre la plaza de Santiago, con tiempo para volver al hotel y hacer la salida. Come temprano cerca del alojamiento, con el equipaje ya recogido. Toma un taxi hacia las 12:45 para estar en la terminal hacia las 13:15. El vuelo despega a las 15:30."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Alcázar y Catedral de Jerez",
        precio: 34,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en la plaza del Arenal y final en la plaza de la Encarnación. Incluye la entrada al Alcázar y a la catedral.",
        url: "https://www.civitatis.com/es/jerez/visita-guiada-alcazar-catedral/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 15:30 a 20:30 en el centro, con margen para salir del aeropuerto, tomar un taxi y dejar las maletas en la habitación.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Jerez de la Frontera?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-22"
  },
  // Fotografía original y licencia: https://unsplash.com/es/fotos/ciudad-con-edificios-de-gran-altura-bajo-cielo-azul-con-nubes-blancas-durante-el-dia-8kswg5VOq2k
  {
    slug: "jerez-2027-01-29",
    ciudad: "Jerez de la Frontera",
    emoji: "🇪🇸",
    pais: "España",
    iata: "XRY",
    foto: {
      url: "https://images.unsplash.com/photo-1608580962147-dc17c01d987c",
      autor: "inma santiago",
      pie: "Vista panorámica de Jerez de la Frontera bajo un cielo de nubes"
    },
    gancho: "Plazas del casco histórico, el Alcázar almohade y la catedral, a pie desde el hotel.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Jerez de la Frontera",
      salida: "12:20",
      llegada: "13:40",
      aerolinea: "Wizz Air Malta (W47539)"
    },
    vuelta: {
      origen: "Jerez de la Frontera",
      destino: "Madrid",
      salida: "15:30",
      llegada: "16:40",
      aerolinea: "Wizz Air Malta (W47540)"
    },
    precio_vuelos: 51.405,
    alojamiento: {
      nombre: "Hotel RH Jerez Centro",
      tipo: "hotel",
      habitacion: "Habitación doble estándar para dos adultos con baño privado",
      precio: null,
      precio_doble: 139,
      nota: "Tarifa pública con cancelación gratuita en el plazo indicado en Booking. IVA incluido.",
      booking_path: "es/hotel-jerez-centro-barcelo"
    },
    plan: {
      viernes: "Aterriza a las 13:40 y toma un taxi desde llegadas al centro. Regístrate en el hotel desde las 14:00. Con las maletas en la habitación, sal hacia las 15:30 a la plaza del Arenal y continúa hasta la plaza de la Asunción. A las 18:00, recorre la calle Tornería y cena en el entorno de la plaza del Banco.",
      sabado: "Desayuna hacia las 09:45 por el Mercado Central de Abastos y llega a las 11:00 a la plaza del Arenal para la Visita guiada por el Alcázar y Catedral de Jerez. Termina hacia las 13:00 en la plaza de la Encarnación. Come por la plaza del Arenal y hacia las 16:00 recorre el barrio de San Miguel y la plaza de las Angustias. Por libre, enlaza la Alameda Vieja, el exterior del Alcázar y la plaza de la Encarnación antes de la comida.",
      domingo: "A las 09:30, desayuna y recorre la plaza de Santiago, con tiempo para volver al hotel y hacer la salida. Come temprano cerca del alojamiento, con el equipaje ya recogido. Toma un taxi hacia las 12:45 para estar en la terminal hacia las 13:15. El vuelo despega a las 15:30."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Alcázar y Catedral de Jerez",
        precio: 34,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en la plaza del Arenal y final en la plaza de la Encarnación. Incluye la entrada al Alcázar y a la catedral.",
        url: "https://www.civitatis.com/es/jerez/visita-guiada-alcazar-catedral/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 15:30 a 20:30 en el centro, con margen para salir del aeropuerto, tomar un taxi y dejar las maletas en la habitación.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Jerez de la Frontera?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-17"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/venice-grand-canal-KDXVBpPkRxA
  {
    slug: "venecia-2027-01-29",
    ciudad: "Venecia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "VCE",
    foto: {
      url: "https://images.unsplash.com/photo-1537211269814-6b059ef72fbb",
      autor: "Kym Ellis",
      pie: "Edificios junto al Gran Canal de Venecia"
    },
    gancho: "Un viernes entre Rialto y Castello y un sábado en las plazas de la Serenísima.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Venecia-Marco Polo",
      salida: "09:30",
      llegada: "12:00",
      aerolinea: "Ryanair (FR1206)"
    },
    vuelta: {
      origen: "Venecia-Marco Polo",
      destino: "Madrid",
      salida: "06:25",
      llegada: "09:05",
      aerolinea: "Ryanair (FR1207)"
    },
    precio_vuelos: 65.2,
    alojamiento: {
      nombre: "Hotel Caneva",
      tipo: "hotel",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 164,
      nota: "Tarifa pública no reembolsable con impuestos incluidos. Acordad con el hotel la entrega de las llaves para la salida de madrugada.",
      booking_path: "it/caneva"
    },
    plan: {
      viernes: "Aterriza en Marco Polo a las 12:00. Toma el autobús a Piazzale Roma y deja margen para caminar hasta el hotel y hacer el registro antes de las 17:00. Una vez en la habitación, sobre las 15:30, cruza el puente de Rialto y asómate al Gran Canal desde la Riva del Vin. Regresa por Campo Santa Maria Formosa y cena en Castello.",
      sabado: "A las 09:45, recorre la Riva degli Schiavoni hasta el Puente de los Suspiros. A las 11:00, haz la Visita guiada por Venecia desde la oficina de correos de Calle Larga Ascensione. Tras una hora y media, la visita vuelve a San Marcos. Come cerca de Campo Sant’Angelo y, hacia las 15:00, cruza el puente de la Accademia para seguir hasta Punta della Dogana. Por libre, sustituye el tour por el paseo entre el Campo Santi Giovanni e Paolo, el Teatro Malibran y la Plaza de San Marcos.",
      domingo: "Deja hecha la salida la víspera y confirma cómo entregar la llave. A las 03:10 sal con el equipaje hacia Piazzale Roma, donde puedes acordar que te espere un taxi de carretera a las 03:45. Procura llegar a la terminal hacia las 04:15. El vuelo sale a las 06:25."
    },
    actividades: [
      {
        nombre: "Visita guiada por Venecia",
        precio: 28,
        duracion: "1 h 30 min",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en Calle Larga Ascensione, junto a la oficina de correos. Finaliza en la Plaza de San Marcos.",
        url: "https://www.civitatis.com/es/venecia/visita-guiada-venecia/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 15:30 a 20:30 después del traslado desde Marco Polo y de dejar el equipaje en el hotel.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Venecia?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-17"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/people-walking-on-bridge-near-high-rise-buildings-during-daytime-l1V64DzCpGw
  {
    slug: "manchester-2027-01-15",
    ciudad: "Mánchester",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "MAN",
    foto: {
      url: "https://images.unsplash.com/photo-1614009257023-b56580786a04",
      autor: "Fran Serra",
      pie: "Un puente peatonal en el barrio de Castlefield, Mánchester"
    },
    gancho: "Canales, barrios industriales y arte urbano en el centro de Mánchester.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Mánchester",
      salida: "06:50",
      llegada: "08:25",
      aerolinea: "Ryanair (FR3186)"
    },
    vuelta: {
      origen: "Mánchester",
      destino: "Madrid",
      salida: "12:40",
      llegada: "16:15",
      aerolinea: "Ryanair (FR6814)"
    },
    precio_vuelos: 61.98,
    alojamiento: {
      nombre: "ibis budget Manchester Salford Quays",
      tipo: "hotel",
      habitacion: "Habitación doble clásica para dos",
      precio: null,
      precio_doble: 154.34,
      nota: "Tarifa pública no reembolsable. IVA incluido.",
      booking_path: "gb/etap-manchester-salford-quays"
    },
    plan: {
      viernes: "Aterriza a las 08:25 y deja margen para el control de entrada. Toma el tren a Manchester Piccadilly y enlaza con el tranvía hacia Salford Quays. Tras el registro desde las 15:00, vuelve hacia Deansgate y empieza a las 16:15 por los canales de Castlefield. A las 18:00 cruza hacia St Peter’s Square y cena por la zona de Deansgate.",
      sabado: "A las 10:00, recorre Exchange Square y el exterior de la catedral. Come en Northern Quarter hacia las 12:45. A las 14:30, haz el Tour por el Mánchester alternativo desde la Biblioteca Central. El recorrido dura dos horas y media y termina en el centro tras pasar por Afflecks, donde podéis quedaros a cenar. Por libre, enlaza Chinatown, Sackville Gardens y los murales de Stevenson Square.",
      domingo: "Recoge el equipaje y sal sobre las 08:45. Puedes reservar un taxi directo o combinar el tranvía con el tren desde Piccadilly. Procura estar en la terminal hacia las 10:00 para el vuelo de las 12:40."
    },
    actividades: [
      {
        nombre: "Tour por el Mánchester alternativo",
        precio: 19.09,
        duracion: "2 h 30 min",
        dia: "sabado",
        horario: "14:30",
        detalle: "Encuentro ante la Biblioteca Central. El recorrido termina en el centro, después de visitar Afflecks.",
        url: "https://www.civitatis.com/es/manchester/tour-manchester-alternativo/",
        incluida: false
      }
    ],
    notas: [
      "El viernes deja de 16:15 a 21:15 en el centro, tras el control de entrada, el traslado y el registro en Salford Quays.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Mánchester?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-16"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-group-of-people-walking-down-a-street-next-to-tall-buildings-6GDAAu2OhhA
  {
    slug: "gdansk-2027-01-22",
    ciudad: "Gdańsk",
    emoji: "🇵🇱",
    pais: "Polonia",
    iata: "GDN",
    foto: {
      url: "https://images.unsplash.com/photo-1685297625991-b7b2b36d8f2a",
      autor: "Lidia Stawinska",
      pie: "Una calle del casco histórico de Gdańsk"
    },
    gancho: "El casco histórico, el Motława y los antiguos astilleros en un fin de semana.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Gdańsk",
      salida: "10:15",
      llegada: "13:50",
      aerolinea: "Ryanair (FR7071)"
    },
    vuelta: {
      origen: "Gdańsk",
      destino: "Madrid",
      salida: "16:05",
      llegada: "19:40",
      aerolinea: "Ryanair (FR7070)"
    },
    precio_vuelos: 73.6,
    alojamiento: {
      nombre: "Prize by Radisson, Gdansk",
      tipo: "hotel",
      habitacion: "Habitación familiar Superior Design de uso exclusivo para dos con baño privado",
      precio: null,
      precio_doble: 151.93,
      nota: "Tarifa pública no reembolsable. IVA y tasa municipal incluidos.",
      booking_path: "pl/prize-by-radisson-gdansk"
    },
    plan: {
      viernes: "Aterriza a las 13:50. Toma un taxi al centro, haz el registro y deja el equipaje antes de las 16:15. Entra por la Puerta Verde, recorre Długi Targ y vuelve al río por Mariacka. Cena hacia las 19:00 por Piwna.",
      sabado: "A las 10:15, camina hacia la Fuente de Neptuno. A las 11:00, haz el Tour en buggy eléctrico por Gdansk de una hora. Al terminar en el centro, come por Piwna hacia las 13:00. A las 15:00, pasea por la isla de los Graneros y vuelve por la ribera del Motława. Por libre, enlaza la Puerta Dorada, la basílica de Santa María y Mariacka antes de comer.",
      domingo: "Desayuna y pasea por el entorno del Gran Molino si tienes margen. Vuelve al hotel para recoger las maletas y toma un taxi hacia las 12:45 para el vuelo de las 16:05."
    },
    actividades: [
      {
        nombre: "Tour en buggy eléctrico por Gdansk",
        precio: 33.65,
        duracion: "1 hora",
        dia: "sabado",
        horario: "11:00",
        detalle: "Recogida en hoteles a menos de dos kilómetros de la Fuente de Neptuno. Si el operador indica encuentro en la fuente, acude allí. El recorrido acaba en el centro.",
        url: "https://www.civitatis.com/es/gdansk/tour-buggy-electrico-gdansk/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 16:15 a 21:00, tras salir del aeropuerto, tomar un taxi y dejar las maletas en el hotel.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Gdańsk?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-16"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-and-a-harbor-Ts4LdVLNrrQ
  {
    slug: "oporto-2027-01-29",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1709314711411-d547682cc93f",
      autor: "Dmitry Romanoff",
      pie: "Oporto y el río Duero vistos desde lo alto"
    },
    gancho: "Un viernes largo para ver la Ribeira y un sábado a las dos orillas del Duero.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Oporto",
      salida: "06:30",
      llegada: "06:45",
      aerolinea: "Air Europa (UX1147)"
    },
    vuelta: {
      origen: "Oporto",
      destino: "Madrid",
      salida: "07:35",
      llegada: "09:45",
      aerolinea: "Air Europa (UX1144)"
    },
    precio_vuelos: 65.5,
    alojamiento: {
      nombre: "Hotel Porto Rico",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 132,
      nota: "Tarifa pública no reembolsable. IVA y tasa municipal incluidos.",
      booking_path: "pt/residencial-porto-rico"
    },
    plan: {
      viernes: "Aterriza a las 06:45 y toma el metro de la línea E o un taxi hacia el centro. Desayuna cerca de Bolhão. Reserva el registro para después de las 15:00 y sal sin equipaje hacia las 15:45. Recorre Aliados y la estación de São Bento, baja por Rua das Flores y cena cerca de la Ribeira.",
      sabado: "A las 10:00, recorre el muelle de la Ribeira. A las 11:30, haz el Crucero de los seis puentes, que dura 50 minutos y vuelve al muelle de salida. Cruza después el nivel inferior del puente de Don Luis I y come junto al río en Gaia. Por la tarde sube al Jardim do Morro. Por libre, sustituye el crucero por el paseo de la Ribeira hasta Miragaia.",
      domingo: "Deja listo el equipaje la víspera. Haz la salida hacia las 04:40 y toma un taxi reservado para llegar al aeropuerto hacia las 05:10. El vuelo sale a las 07:35."
    },
    actividades: [
      {
        nombre: "Crucero de los seis puentes",
        precio: 20,
        duracion: "50 minutos",
        dia: "sabado",
        horario: "11:30",
        detalle: "Salida y regreso en el muelle de Ribeira. Confirma la ubicación exacta del billete.",
        url: "https://www.civitatis.com/es/oporto/crucero-seis-puentes/",
        incluida: false
      }
    ],
    notas: [
      "El viernes deja de 15:45 a 20:45 para Aliados, São Bento y la Ribeira con las maletas ya en la habitación.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Oporto?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-16"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-crowd-of-people-in-a-city-square-HcW3qvCaYBc
  {
    slug: "marrakech-2027-02-05",
    ciudad: "Marrakech",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "RAK",
    foto: {
      url: "https://images.unsplash.com/photo-1664346288114-ee72907d2c52",
      autor: "Polina Kocheva",
      pie: "La plaza Jemaa el-Fna, en la medina de Marrakech"
    },
    gancho: "Dos noches junto a Jemaa el-Fna y todo un sábado para la medina.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Marrakech",
      salida: "13:10",
      llegada: "14:15",
      aerolinea: "Ryanair (FR9430)"
    },
    vuelta: {
      origen: "Marrakech",
      destino: "Madrid",
      salida: "05:55",
      llegada: "09:00",
      aerolinea: "Ryanair (FR6722)"
    },
    precio_vuelos: 61.37,
    alojamiento: {
      nombre: "Hotel Atlas",
      tipo: "hotel",
      habitacion: "Habitación doble Deluxe con cama doble y baño privado",
      precio: null,
      precio_doble: 104.5,
      nota: "Tarifa pública no reembolsable. IVA incluido.",
      booking_path: "ma/hotel-atlas"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Tras el control de entrada, toma un taxi oficial hasta un acceso de la medina y sigue a pie hasta el hotel. Con las maletas resueltas hacia las 16:45, cruza Jemaa el-Fna, pasa por el exterior de la Kutubía y cena al volver a la plaza.",
      sabado: "A las 09:30, ve a la Mellah y a la Place des Ferblantiers. Come en la medina hacia las 13:00. A las 16:00, ve al Hammam Click Riad & Spa para la sesión de baño y exfoliación con jabón negro. Al terminar, vuelve a pie al entorno de Jemaa el-Fna. Por libre, sustituye el hammam por el zoco de los tintoreros y el recorrido hasta la plaza Rahba Kedima.",
      domingo: "Deja preparada la salida con la recepción de 24 horas. Reserva un taxi desde un acceso de la medina y sal sobre las 02:35 para llegar con margen al vuelo de las 05:55."
    },
    actividades: [
      {
        nombre: "Baño en el hammam Click Riad & Spa",
        precio: 27,
        duracion: "45 minutos",
        dia: "sabado",
        horario: "16:00",
        detalle: "Modalidad de hammam y exfoliación con jabón negro. Encuentro y fin en el spa. Llega 15 minutos antes.",
        url: "https://www.civitatis.com/es/marrakech/bano-masaje-hammam-spa/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 16:45 a 21:45, tras el control de entrada, el taxi, el tramo a pie y el registro.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Marrakech?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-16"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/white-bridge-during-daytime-nwso77H6RJA
  {
    slug: "bristol-2027-02-05",
    ciudad: "Brístol",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "BRS",
    foto: {
      url: "https://images.unsplash.com/photo-1571507362873-260df320a86a",
      autor: "Felipe Ponce",
      pie: "El puente colgante de Clifton sobre la garganta del Avon, en Brístol"
    },
    gancho: "El puerto, el puente de Clifton y el trazado del viejo Brístol.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Brístol",
      salida: "10:20",
      llegada: "11:40",
      aerolinea: "easyJet (U22708)"
    },
    vuelta: {
      origen: "Brístol",
      destino: "Madrid",
      salida: "08:20",
      llegada: "11:35",
      aerolinea: "Ryanair (FR155)"
    },
    precio_vuelos: 63,
    alojamiento: {
      nombre: "ibis Bristol Centre",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 195.15,
      nota: "Tarifa pública no reembolsable. IVA incluido.",
      booking_path: "gb/ibis-bristol-centre"
    },
    plan: {
      viernes: "Aterriza a las 11:40 y deja margen para el control de entrada. Toma el Airport Flyer A1 hacia el centro. Tras el registro desde las 15:00, sal sobre las 15:45 hacia Millennium Square, cruza el puente peatonal de Pero y recorre el puerto hasta Wapping Wharf. Cena allí.",
      sabado: "A las 10:00, haz el Tour privado por Brístol, con recogida en el hotel. Pide pasar por la catedral y el puente de Clifton. El circuito propuesto vuelve a Harbourside tras unas tres horas, donde podéis comer. Hacia las 15:00, seguid por Queen Square y el entorno de St Nicholas Market. Por libre, haced el recorrido desde College Green por la ribera hasta el SS Great Britain y reservad Clifton para la tarde.",
      domingo: "Deja listo el equipaje el sábado. Reserva un taxi para salir hacia las 05:25 y procura estar a las 06:00 en la terminal. El vuelo despega a las 08:20."
    },
    actividades: [
      {
        nombre: "Tour privado por Brístol",
        precio: 65,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Recogida en el hotel y final previsto en Harbourside según el recorrido propuesto. La tarifa confirmada es de 130 € por el grupo de dos, equivalente a 65 € por adulto.",
        url: "https://www.civitatis.com/es/bristol/tour-privado-bristol/",
        incluida: false
      }
    ],
    notas: [
      "El viernes deja de 15:45 a 20:45 para recorrer el puerto con el equipaje resuelto tras el registro.",
      "El botón de vuelos abre la búsqueda para dos adultos en la ruta y las fechas de la ficha."
    ],
    pregunta: "¿Por dónde empezarías tu fin de semana en Brístol?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-22"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-08",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "El Casco Viejo y el Guggenheim en un fin de semana a orillas de la ría.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "17:35",
      llegada: "18:45",
      aerolinea: "Iberia (IB436)"
    },
    precio_vuelos: 60,
    alojamiento: {
      nombre: "Ibis Bilbao Centro",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado",
      precio: null,
      precio_doble: 124.1,
      nota: "Tarifa pública no reembolsable. IVA incluido.",
      booking_path: "es/ibis-bilbao-centro"
    },
    plan: {
      viernes: "Aterriza a las 08:30 y toma el A3247 hacia Bilbao. Hay guardaequipaje en el hotel y el registro empieza a las 14:00. Tras dejar las maletas, entra en el Casco Viejo por el Arenal, pasa por la plaza Nueva y come por el entorno del Mercado de la Ribera. Haz el registro y reserva desde las 15:00 hasta las 20:00 para moverte sin equipaje entre el paseo de Uribitarte, Zubizuri y el Ensanche.",
      sabado: "A las 10:00, haz la Visita guiada por el Museo Guggenheim Bilbao. Tras el recorrido, que dura entre hora y media y dos horas, sal al paseo de Abandoibarra. Come por la zona de la plaza de Euskadi hacia las 13:15 y a partir de las 15:00 cruza el puente de La Salve y recorre el Campo Volantín. Por libre, sustituye el museo por un paseo de Abandoibarra a la pasarela Pedro Arrupe y la ribera de Deusto.",
      domingo: "Tras dejar la habitación, desayuna cerca de la plaza Moyúa y pasea por el parque de Doña Casilda. Recoge las maletas y toma el bus A3247 o un taxi hacia las 14:30 para llegar con margen al vuelo de las 17:35."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Museo Guggenheim Bilbao",
        precio: 49,
        duracion: "1 h 30 min a 2 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Encuentro junto a la oficina de turismo de Bilbao, al lado de Puppy. Confirma la indicación del billete. La visita termina en el museo.",
        url: "https://www.civitatis.com/es/bilbao/tour-museo-guggenheim/",
        incluida: false
      }
    ],
    notas: [
      "El viernes deja un bloque de 15:00 a 20:00 en el centro, con el equipaje ya resuelto tras el registro.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué rincón de Bilbao visitarías primero?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/milan-cathedral-and-piazza-del-duomo-with-people-v_nRFtoUWdk
  {
    slug: "milan-2027-01-22",
    ciudad: "Milán",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "MXP",
    foto: {
      url: "https://images.unsplash.com/photo-1766475341256-689f4f6ef4cf",
      autor: "Paulo De Jesus",
      pie: "La catedral de Milán y la Piazza del Duomo"
    },
    gancho: "Dos noches para ver el Duomo, la Scala y el barrio de Brera.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Milán",
      salida: "09:55",
      llegada: "12:10",
      aerolinea: "Wizz Air Malta (W46312)"
    },
    vuelta: {
      origen: "Milán",
      destino: "Madrid",
      salida: "06:30",
      llegada: "09:10",
      aerolinea: "Wizz Air Malta (W46311)"
    },
    precio_vuelos: 50,
    alojamiento: {
      nombre: "Hotel Giacosa",
      tipo: "hotel",
      habitacion: "Habitación doble Deluxe con baño privado",
      precio: null,
      precio_doble: 184.28,
      nota: "Tarifa pública flexible. IVA y tasa turística incluidos.",
      booking_path: "it/giacosa"
    },
    plan: {
      viernes: "Tras aterrizar a las 12:10, cuenta con tiempo para salir de Malpensa y tomar el Malpensa Express a Milano Centrale. Desde allí, ve al hotel en transporte urbano o taxi. Deja el equipaje tras hacer el registro desde las 14:00. A partir de las 16:00 date una vuelta por Porta Venezia y los Giardini Indro Montanelli. Continúa por Corso Venezia hacia San Babila y cena por la zona.",
      sabado: "A las 10:00, recorre la Piazza del Duomo y la Galleria Vittorio Emanuele II. A las 11:30, haz la Visita guiada por el Teatro alla Scala. Termina en la entrada principal del teatro, desde donde podéis ir a comer a Brera hacia las 13:15. A las 15:30, acércate a la Piazza Castello. Por libre, enlaza la Galleria con Piazza della Scala y la Via Brera a pie.",
      domingo: "Deja lista la maleta el sábado y organiza la salida con la recepción de 24 horas. Reserva un taxi para salir sobre las 03:15 y llegar a Malpensa hacia las 04:15. El vuelo despega a las 06:30."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Teatro alla Scala",
        precio: 47,
        duracion: "1 hora",
        dia: "sabado",
        horario: "11:30",
        detalle: "Encuentro en el Teatro alla Scala. La visita termina en la entrada principal. Sigue las instrucciones del billete para el punto exacto.",
        url: "https://www.civitatis.com/es/milan/visita-guiada-teatro-alla-scala/",
        incluida: false
      }
    ],
    notas: [
      "El viernes es aprovechable aproximadamente de 16:00 a 21:00, tras el tren desde Malpensa y el registro en el hotel.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué rincón de Milán visitarías primero?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-and-a-harbor-Ts4LdVLNrrQ
  {
    slug: "oporto-2027-01-22",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1709314711411-d547682cc93f",
      autor: "Dmitry Romanoff",
      pie: "Oporto y el río Duero vistos desde lo alto"
    },
    gancho: "La Ribeira, el Duero y Gaia con un viernes que empieza en el centro.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Oporto",
      salida: "09:05",
      llegada: "09:25",
      aerolinea: "Ryanair (FR5482)"
    },
    vuelta: {
      origen: "Oporto",
      destino: "Madrid",
      salida: "12:20",
      llegada: "14:35",
      aerolinea: "Ryanair (FR573)"
    },
    precio_vuelos: 58.495,
    alojamiento: {
      nombre: "Blue Hotel Oporto",
      tipo: "alojamiento",
      habitacion: "Apartamento superior privado de un dormitorio con cocina y baño",
      precio: null,
      precio_doble: 160.5,
      nota: "Tarifa pública flexible. IVA y tasa municipal incluidos.",
      booking_path: "pt/blue-oporto-porto"
    },
    plan: {
      viernes: "El vuelo llega a las 09:25. Toma la línea E del metro hasta Trindade. Come por la zona de Bolhão, haz el registro a partir de las 15:00 y sal sin maletas hacia las 16:00. Recorre Aliados y la estación de São Bento, baja por Rua das Flores y cena cerca de la Ribeira.",
      sabado: "A las 10:00, recorre el muelle de la Ribeira. A las 11:30, haz el Crucero de los seis puentes, que dura 50 minutos y vuelve al mismo muelle. Cruza después el nivel inferior del puente de Don Luis I para comer en Gaia y sube a media tarde al Jardim do Morro. Por libre, sustituye el crucero por el paseo de la Ribeira hasta Miragaia.",
      domingo: "Desayuna cerca del alojamiento y deja la habitación sobre las 08:45. Sal con el equipaje hacia Trindade para tomar la línea E con margen, o reserva un taxi. Procura estar en el aeropuerto hacia las 10:00 para el vuelo de las 12:20."
    },
    actividades: [
      {
        nombre: "Crucero de los seis puentes",
        precio: 20,
        duracion: "50 minutos",
        dia: "sabado",
        horario: "11:30",
        detalle: "Salida y regreso en el muelle de Ribeira. Confirma la ubicación exacta indicada en el billete.",
        url: "https://www.civitatis.com/es/oporto/crucero-seis-puentes/",
        incluida: false
      }
    ],
    notas: [
      "El viernes deja de 16:00 a 21:00 para Aliados, São Bento y la Ribeira con las maletas en el alojamiento.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué rincón de Oporto visitarías primero?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-20"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-crowd-of-people-in-a-city-square-HcW3qvCaYBc
  {
    slug: "marrakech-2027-01-22",
    ciudad: "Marrakech",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "RAK",
    foto: {
      url: "https://images.unsplash.com/photo-1664346288114-ee72907d2c52",
      autor: "Polina Kocheva",
      pie: "La plaza Jemaa el-Fna, en la medina de Marrakech"
    },
    gancho: "Dos noches junto a Jemaa el-Fna y un sábado para recorrer la medina.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Marrakech",
      salida: "13:10",
      llegada: "14:15",
      aerolinea: "Ryanair (FR9430)"
    },
    vuelta: {
      origen: "Marrakech",
      destino: "Madrid",
      salida: "05:55",
      llegada: "09:00",
      aerolinea: "Ryanair (FR6722)"
    },
    precio_vuelos: 73.22,
    alojamiento: {
      nombre: "Hotel Atlas",
      tipo: "hotel",
      habitacion: "Habitación triple Deluxe de uso exclusivo para dos con baño privado",
      precio: null,
      precio_doble: 138.96,
      nota: "Tarifa pública no reembolsable. IVA incluido.",
      booking_path: "ma/hotel-atlas"
    },
    plan: {
      viernes: "Aterriza a las 14:15. Cuenta con el control de entrada, toma un taxi oficial hasta un acceso de la medina y sigue a pie hasta el hotel. Con las maletas resueltas hacia las 16:45, cruza Jemaa el-Fna, pasa por el exterior de la Kutubía y vuelve a la plaza para cenar.",
      sabado: "A las 09:30, ve al barrio de la Mellah y a la Place des Ferblantiers. Come hacia las 13:00 en la medina. A las 16:00, ve al Hammam Click Riad & Spa para la sesión de baño y exfoliación con jabón negro. Al terminar, vuelve a pie al entorno de Jemaa el-Fna para cenar. Por libre, cambia el hammam por el recorrido entre el zoco de los tintoreros y la plaza Rahba Kedima.",
      domingo: "Avisa al hotel el sábado y deja resueltas las llaves antes de acostarte. Reserva un taxi desde un acceso de la medina y sal sobre las 02:40 para llegar con margen al vuelo de las 05:55."
    },
    actividades: [
      {
        nombre: "Baño en el hammam Click Riad & Spa",
        precio: 27,
        duracion: "45 minutos",
        dia: "sabado",
        horario: "16:00",
        detalle: "Modalidad de hammam y exfoliación con jabón negro. Encuentro y fin en el spa. Llega 15 minutos antes.",
        url: "https://www.civitatis.com/es/marrakech/bano-masaje-hammam-spa/",
        incluida: false
      }
    ],
    notas: [
      "El viernes se puede aprovechar de 16:45 a 22:00, tras el control de entrada, el taxi, el tramo a pie y el registro.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué rincón de Marrakech visitarías primero?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-bridge-over-water-_ULuk-L-QFQ
  {
    slug: "toulouse-2027-01-15",
    ciudad: "Toulouse",
    emoji: "🇫🇷",
    pais: "Francia",
    iata: "TLS",
    foto: {
      url: "https://images.unsplash.com/photo-1664471569135-282562f1a1f4",
      autor: "Ollie Tulett",
      pie: "Un puente sobre el río Garona en Toulouse"
    },
    gancho: "El Capitolio, los mercados y las dos orillas del Garona.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Toulouse",
      salida: "17:10",
      llegada: "18:30",
      aerolinea: "Volotea (V72371)"
    },
    vuelta: {
      origen: "Toulouse",
      destino: "Madrid",
      salida: "15:15",
      llegada: "16:45",
      aerolinea: "Volotea (V72370)"
    },
    precio_vuelos: 67,
    alojamiento: {
      nombre: "Appart'hôtel Odalys City - Toulouse Centre Compans Caffarelli",
      tipo: "alojamiento",
      habitacion: "Estudio estándar privado con cocina y baño",
      precio: null,
      precio_doble: 97.78,
      nota: "Promoción pública no reembolsable. IVA y tasa municipal incluidos.",
      booking_path: "fr/odalys-city-centre-compans-caffarelli"
    },
    plan: {
      viernes: "Aterriza a las 18:30 y deja margen para la recogida de equipaje. Toma un taxi o la lanzadera hacia la ciudad. Después del registro, cena en el entorno de la plaza Arnaud-Bernard.",
      sabado: "A las 09:45, ve a la plaza del Capitolio y continúa a la basílica de Saint-Sernin. Come hacia las 13:00 por Carmes. Hacia las 15:00, cruza el Pont Neuf para recorrer la Prairie des Filtres y ver desde la orilla el perfil de La Grave.",
      domingo: "El domingo, deja las maletas en recepción antes de las 07:15. Desayuna desde las 07:30 en el mercado Victor Hugo, pasa por la plaza del Capitolio hacia las 09:00 y baja a los muelles de la Daurade hacia las 10:30. Regresa por la ribera al alojamiento y termina el paseo a las 12:05. Recoge el equipaje y sal en taxi reservado sobre las 12:20, con margen para el vuelo de las 15:15."
    },
    notas: [
      "El domingo deja un bloque de 07:30 a 12:05, empezando en el mercado Victor Hugo con el equipaje ya guardado.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué rincón de Toulouse visitarías primero?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-bridge-over-water-_ULuk-L-QFQ
  {
    slug: "toulouse-2027-01-22",
    ciudad: "Toulouse",
    emoji: "🇫🇷",
    pais: "Francia",
    iata: "TLS",
    foto: {
      url: "https://images.unsplash.com/photo-1664471569135-282562f1a1f4",
      autor: "Ollie Tulett",
      pie: "Un puente sobre el río Garona en Toulouse"
    },
    gancho: "El Capitolio, los mercados y las dos orillas del Garona.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Toulouse",
      salida: "17:10",
      llegada: "18:30",
      aerolinea: "Volotea (V72371)"
    },
    vuelta: {
      origen: "Toulouse",
      destino: "Madrid",
      salida: "15:15",
      llegada: "16:45",
      aerolinea: "Volotea (V72370)"
    },
    precio_vuelos: 63,
    alojamiento: {
      nombre: "Aparthotel Adagio Original Toulouse Centre La Grave",
      tipo: "alojamiento",
      habitacion: "Estudio privado para dos con cocina y baño",
      precio: null,
      precio_doble: 183.26,
      nota: "Tarifa pública no reembolsable. IVA y tasa municipal incluidos.",
      booking_path: "fr/aparthotel-adagio-original-toulouse-centre-la-grave"
    },
    plan: {
      viernes: "Aterriza a las 18:30 y deja margen para la recogida de equipaje. Toma un taxi o la lanzadera hacia la ciudad. Después del registro, cena en la plaza Olivier, en Saint-Cyprien.",
      sabado: "A las 10:30, haz el Free tour por Toulouse desde la plaza del Capitolio. Tras el recorrido, que termina en el centro histórico, come por Carmes hacia las 14:00. A las 15:30 cruza el Pont Neuf hacia Saint-Cyprien y acércate a la Prairie des Filtres. Por libre, enlaza a pie el Capitolio, Saint-Sernin y la plaza de Saint-Étienne antes de comer.",
      domingo: "El domingo, deja las maletas en recepción antes de las 07:15. Desayuna desde las 07:30 en el mercado Victor Hugo. A las 09:00 recorre la plaza Wilson y a las 10:15 vuelve junto al río por los muelles de la Daurade y el Pont Neuf. Cruza a Saint-Cyprien para acabar el paseo a las 12:05, recoge las maletas y sal en taxi reservado sobre las 12:20 para el vuelo de las 15:15."
    },
    actividades: [
      {
        nombre: "Free tour por Toulouse",
        precio: 0,
        duracion: "2 h 30 min a 3 horas",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro en la plaza del Capitolio y fin en el centro histórico. La propina es voluntaria.",
        url: "https://www.civitatis.com/es/toulouse/free-tour-toulouse/",
        incluida: false
      }
    ],
    notas: [
      "El domingo deja un bloque de 07:30 a 12:05, empezando en el mercado Victor Hugo con el equipaje ya guardado.",
      "El botón de vuelos abre una búsqueda para las fechas y aeropuertos de esta ficha."
    ],
    pregunta: "¿Qué rincón de Toulouse visitarías primero?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2026-12-25",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado entre la Magdalena y El Sardinero, con el domingo para recorrer la bahía.",
    fecha_ida: "2026-12-25",
    fecha_vuelta: "2026-12-27",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "20:15",
      llegada: "21:25",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 66.5,
    alojamiento: {
      nombre: "Hotel Náutico Santander",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con dos camas y baño privado",
      precio: null,
      precio_doble: 138.88,
      nota: "Tarifa pública con cancelación gratuita según las condiciones que muestra el alojamiento. IVA incluido.",
      booking_path: "es/eurocity-santander-centro"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Presupuesta tiempo para salir de la terminal, tomar el S4 o un taxi hacia el centro y dejar el equipaje hacia las 20:30. En Navidad, reserva la cena con antelación cerca de la calle Castilla y deja el paseo largo para el sábado.",
      sabado: "Sal hacia la península de la Magdalena sobre las 09:45 en bus urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Dura dos horas y acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero a partir de las 13:45 y hacia las 15:30 recorre su paseo hasta los jardines de Piquío. Desde allí puedes acercarte al exterior de los Campos de Sport de El Sardinero. Por libre, cambia el interior del palacio por un paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en el guardaequipaje tras salir de la habitación. A las 10:00, empieza en la plaza Porticada y baja por los Jardines de Pereda hacia las terrazas exteriores del Centro Botín. A las 12:00 recorre el paseo marítimo hasta Puertochico y come hacia las 13:30. Puedes seguir por el centro hasta las 16:30. Recoge las maletas y toma el S4 o un taxi para estar en la terminal hacia las 18:15, con margen para el vuelo de las 20:15."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Incluye la entrada al palacio y termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, el domingo se puede aprovechar de 10:00 a 16:30 con el equipaje en el alojamiento.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con el paseo de El Sardinero o con las vistas desde la Magdalena?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-14"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-01-01",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado entre la Magdalena y El Sardinero, con el domingo para recorrer la bahía.",
    fecha_ida: "2027-01-01",
    fecha_vuelta: "2027-01-03",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "20:15",
      llegada: "21:25",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 49.5,
    alojamiento: {
      nombre: "Estudios Aránzazu",
      tipo: "alojamiento",
      habitacion: "Estudio privado para dos con dos camas, cocina y baño",
      precio: null,
      precio_doble: 118.8,
      nota: "Tarifa pública con cancelación gratuita según las condiciones que muestra el alojamiento. IVA incluido.",
      booking_path: "es/estudios-aranzazu"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Presupuesta tiempo para salir de la terminal, tomar el S4 o un taxi hacia el centro y dejar el equipaje hacia las 20:45. Cena por la calle San Fernando. Al ser festivo, confirma la apertura o usa la cocina del estudio.",
      sabado: "Sal hacia la península de la Magdalena sobre las 09:45 en bus urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Dura dos horas y acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero a partir de las 13:45 y hacia las 15:30 recorre su paseo hasta los jardines de Piquío. Desde allí puedes acercarte al exterior de los Campos de Sport de El Sardinero. Por libre, cambia el interior del palacio por un paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en el guardaequipaje tras salir de la habitación. A las 10:00, empieza en la plaza Porticada y baja por los Jardines de Pereda hacia las terrazas exteriores del Centro Botín. A las 12:00 recorre el paseo marítimo hasta Puertochico y come hacia las 13:30. Puedes seguir por el centro hasta las 16:30. Recoge las maletas y toma el S4 o un taxi para estar en la terminal hacia las 18:15, con margen para el vuelo de las 20:15."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Incluye la entrada al palacio y termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, el domingo se puede aprovechar de 10:00 a 16:30 con el equipaje en el alojamiento.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con el paseo de El Sardinero o con las vistas desde la Magdalena?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-14"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-01-08",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado entre la Magdalena y El Sardinero, con el domingo para recorrer la bahía.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "19:05",
      llegada: "20:15",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 56.825,
    alojamiento: {
      nombre: "Hospedaje Magallanes",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 100,
      nota: "Tarifa pública con cancelación gratuita según las condiciones que muestra el alojamiento. IVA incluido.",
      booking_path: "es/hospedaje-magallanes"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Presupuesta tiempo para salir de la terminal, tomar el S4 o un taxi hacia el centro y dejar el equipaje hacia las 20:30. Sal a cenar por la calle Burgos o la zona de la plaza de Cañadío, según dónde te alojes.",
      sabado: "Sal hacia la península de la Magdalena sobre las 09:45 en bus urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Dura dos horas y acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero a partir de las 13:45 y hacia las 15:30 recorre su paseo hasta los jardines de Piquío. Desde allí puedes acercarte al exterior de los Campos de Sport de El Sardinero. Por libre, cambia el interior del palacio por un paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en el guardaequipaje tras salir de la habitación. A las 10:00, empieza en la plaza Porticada y baja por los Jardines de Pereda hacia las terrazas exteriores del Centro Botín. A las 12:00 recorre el paseo marítimo hasta Puertochico y come hacia las 13:30. Puedes seguir por el centro hasta las 15:30. Recoge las maletas y toma el S4 o un taxi para estar en la terminal hacia las 17:00, con margen para el vuelo de las 19:05."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Incluye la entrada al palacio y termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, el domingo se puede aprovechar de 10:00 a 15:30 con el equipaje en el alojamiento.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con el paseo de El Sardinero o con las vistas desde la Magdalena?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-25"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-01-15",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado entre la Magdalena y El Sardinero, con el domingo para recorrer la bahía.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "19:05",
      llegada: "20:15",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 46,
    alojamiento: {
      nombre: "Hotel Picos De Europa",
      tipo: "hotel",
      habitacion: "Habitación doble superior con baño privado",
      precio: null,
      precio_doble: 150,
      nota: "Tarifa pública con cancelación gratuita según las condiciones que muestra el alojamiento. IVA incluido.",
      booking_path: "es/picos-de-europa-santander"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Presupuesta tiempo para salir de la terminal, tomar el S4 o un taxi hacia el centro y dejar el equipaje hacia las 20:30. Sal a cenar por la calle Burgos o la zona de la plaza de Cañadío, según dónde te alojes.",
      sabado: "Sal hacia la península de la Magdalena sobre las 09:45 en bus urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Dura dos horas y acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero a partir de las 13:45 y hacia las 15:30 recorre su paseo hasta los jardines de Piquío. Desde allí puedes acercarte al exterior de los Campos de Sport de El Sardinero. Por libre, cambia el interior del palacio por un paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en el guardaequipaje tras salir de la habitación. A las 10:00, empieza en la plaza Porticada y baja por los Jardines de Pereda hacia las terrazas exteriores del Centro Botín. A las 12:00 recorre el paseo marítimo hasta Puertochico y come hacia las 13:30. Puedes seguir por el centro hasta las 15:30. Recoge las maletas y toma el S4 o un taxi para estar en la terminal hacia las 17:00, con margen para el vuelo de las 19:05."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Incluye la entrada al palacio y termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, el domingo se puede aprovechar de 10:00 a 15:30 con el equipaje en el alojamiento.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con el paseo de El Sardinero o con las vistas desde la Magdalena?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-14"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-01-22",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado entre la Magdalena y El Sardinero, con el domingo para recorrer la bahía.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "19:05",
      llegada: "20:15",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 40.79,
    alojamiento: {
      nombre: "Hotel Picos De Europa",
      tipo: "hotel",
      habitacion: "Habitación doble superior con baño privado",
      precio: null,
      precio_doble: 150,
      nota: "Tarifa pública con cancelación gratuita según las condiciones que muestra el alojamiento. IVA incluido.",
      booking_path: "es/picos-de-europa-santander"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Presupuesta tiempo para salir de la terminal, tomar el S4 o un taxi hacia el centro y dejar el equipaje hacia las 20:30. Sal a cenar por la calle Burgos o la zona de la plaza de Cañadío, según dónde te alojes.",
      sabado: "Sal hacia la península de la Magdalena sobre las 09:45 en bus urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Dura dos horas y acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero a partir de las 13:45 y hacia las 15:30 recorre su paseo hasta los jardines de Piquío. Desde allí puedes acercarte al exterior de los Campos de Sport de El Sardinero. Por libre, cambia el interior del palacio por un paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en el guardaequipaje tras salir de la habitación. A las 10:00, empieza en la plaza Porticada y baja por los Jardines de Pereda hacia las terrazas exteriores del Centro Botín. A las 12:00 recorre el paseo marítimo hasta Puertochico y come hacia las 13:30. Puedes seguir por el centro hasta las 15:30. Recoge las maletas y toma el S4 o un taxi para estar en la terminal hacia las 17:00, con margen para el vuelo de las 19:05."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Incluye la entrada al palacio y termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, el domingo se puede aprovechar de 10:00 a 15:30 con el equipaje en el alojamiento.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con el paseo de El Sardinero o con las vistas desde la Magdalena?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-17"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-01-29",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado entre la Magdalena y El Sardinero, con el domingo para recorrer la bahía.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "19:05",
      llegada: "20:15",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 45,
    alojamiento: {
      nombre: "Hotel Picos De Europa",
      tipo: "hotel",
      habitacion: "Habitación doble superior con baño privado",
      precio: null,
      precio_doble: 150,
      nota: "Tarifa pública con cancelación gratuita según las condiciones que muestra el alojamiento. IVA incluido.",
      booking_path: "es/picos-de-europa-santander"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Presupuesta tiempo para salir de la terminal, tomar el S4 o un taxi hacia el centro y dejar el equipaje hacia las 20:30. Sal a cenar por la calle Burgos o la zona de la plaza de Cañadío, según dónde te alojes.",
      sabado: "Sal hacia la península de la Magdalena sobre las 09:45 en bus urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Dura dos horas y acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero a partir de las 13:45 y hacia las 15:30 recorre su paseo hasta los jardines de Piquío. Desde allí puedes acercarte al exterior de los Campos de Sport de El Sardinero. Por libre, cambia el interior del palacio por un paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en el guardaequipaje tras salir de la habitación. A las 10:00, empieza en la plaza Porticada y baja por los Jardines de Pereda hacia las terrazas exteriores del Centro Botín. A las 12:00 recorre el paseo marítimo hasta Puertochico y come hacia las 13:30. Puedes seguir por el centro hasta las 15:30. Recoge las maletas y toma el S4 o un taxi para estar en la terminal hacia las 17:00, con margen para el vuelo de las 19:05."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Incluye la entrada al palacio y termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, el domingo se puede aprovechar de 10:00 a 15:30 con el equipaje en el alojamiento.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con el paseo de El Sardinero o con las vistas desde la Magdalena?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/birds-eye-view-photography-of-soccer-arena-wnmtuxbOuAs
  {
    slug: "santander-2027-02-05",
    ciudad: "Santander",
    emoji: "🇪🇸",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1520455468264-5a9704f4e993",
      autor: "Willian Justen de Vasconcellos",
      pie: "Vista aérea nocturna del estadio de El Sardinero, en Santander"
    },
    gancho: "Un sábado entre la Magdalena y El Sardinero, con el domingo para recorrer la bahía.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Santander",
      salida: "17:45",
      llegada: "18:55",
      aerolinea: "Volotea (V73205)"
    },
    vuelta: {
      origen: "Santander",
      destino: "Madrid",
      salida: "20:15",
      llegada: "21:25",
      aerolinea: "Volotea (V73204)"
    },
    precio_vuelos: 46,
    alojamiento: {
      nombre: "Hotel San Glorio",
      tipo: "hotel",
      habitacion: "Habitación para dos con dos camas y baño privado",
      precio: null,
      precio_doble: 115,
      nota: "Tarifa pública con cancelación gratuita según las condiciones que muestra el alojamiento. IVA incluido.",
      booking_path: "es/san-glorio"
    },
    plan: {
      viernes: "Aterriza a las 18:55. Presupuesta tiempo para salir de la terminal, tomar el S4 o un taxi hacia el centro y dejar el equipaje hacia las 20:30. Sal a cenar por la calle Burgos o la zona de la plaza de Cañadío, según dónde te alojes.",
      sabado: "Sal hacia la península de la Magdalena sobre las 09:45 en bus urbano o taxi. A las 11:00, haz la Visita guiada por el Parque y el Palacio de la Magdalena. Dura dos horas y acaba junto al monumento a Félix Rodríguez de la Fuente. Come en El Sardinero a partir de las 13:45 y hacia las 15:30 recorre su paseo hasta los jardines de Piquío. Desde allí puedes acercarte al exterior de los Campos de Sport de El Sardinero. Por libre, cambia el interior del palacio por un paseo por la península y el mirador de la playa de la Magdalena.",
      domingo: "Deja el equipaje en el guardaequipaje tras salir de la habitación. A las 10:00, empieza en la plaza Porticada y baja por los Jardines de Pereda hacia las terrazas exteriores del Centro Botín. A las 12:00 recorre el paseo marítimo hasta Puertochico y come hacia las 13:30. Puedes seguir por el centro hasta las 16:30. Recoge las maletas y toma el S4 o un taxi para estar en la terminal hacia las 18:15, con margen para el vuelo de las 20:15."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:00",
        detalle: "Encuentro en el Palacio de la Magdalena. Incluye la entrada al palacio y termina junto al monumento a Félix Rodríguez de la Fuente.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, el domingo se puede aprovechar de 10:00 a 16:30 con el equipaje en el alojamiento.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con el paseo de El Sardinero o con las vistas desde la Magdalena?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-14"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-beach-with-buildings-in-the-background-V5u38qfHZ7I
  {
    slug: "a-coruna-2027-01-29",
    ciudad: "A Coruña",
    emoji: "🇪🇸",
    pais: "España",
    iata: "LCG",
    foto: {
      url: "https://images.unsplash.com/photo-1679429652348-2c8207bb8226",
      autor: "Vladan Raznatovic",
      pie: "La playa urbana y la fachada marítima de A Coruña"
    },
    gancho: "Una tarde junto al mar y un sábado entre la Ciudad Vieja y la Torre de Hércules.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "A Coruña",
      salida: "07:20",
      llegada: "08:40",
      aerolinea: "Iberia (IB453)"
    },
    vuelta: {
      origen: "A Coruña",
      destino: "Madrid",
      salida: "09:20",
      llegada: "10:40",
      aerolinea: "Iberia (IB454)"
    },
    precio_vuelos: 60.5,
    alojamiento: {
      nombre: "Exe Coruña",
      tipo: "hotel",
      habitacion: "Habitación doble o con dos camas y baño privado",
      precio: null,
      precio_doble: 153.8,
      nota: "Tarifa pública con cancelación gratuita según el alojamiento. IVA y tasa turística incluidos.",
      booking_path: "es/exe-coruna"
    },
    plan: {
      viernes: "Aterriza a las 08:40 y toma la línea A4 o un taxi hacia la ciudad. Desayuna en Cuatro Caminos y deja el equipaje en el hotel o haz el registro desde las 15:00. Sobre las 15:45 sal hacia la playa de Riazor. Continúa por el paseo de Orzán y la plaza de Pontevedra, y cena temprano por la calle de la Estrella.",
      sabado: "A las 10:30, únete a la Visita guiada por La Coruña en grupo reducido, que empieza en el número 7A de la Avenida de la Marina. Tras unas dos horas, el recorrido acaba en el centro, junto al Cantón Grande. Come a las 13:30 en la zona de María Pita. A las 15:00 toma un bus o taxi al Parque Escultórico de la Torre de Hércules y recorre los senderos exteriores. Si prefieres ir por libre, enlaza a pie la plaza de Azcárraga, María Pita y las galerías de la Marina antes de comer.",
      domingo: "Deja preparado el equipaje la noche anterior. Sal del hotel hacia las 06:35 en taxi reservado para llegar con margen al vuelo de las 09:20."
    },
    actividades: [
      {
        nombre: "Visita guiada por La Coruña en grupo reducido",
        precio: 25.95,
        duracion: "2 horas",
        dia: "sabado",
        horario: "10:30",
        detalle: "Encuentro en Avenida de la Marina, 7A. El recorrido a pie acaba en el centro, en el entorno del Cantón Grande.",
        url: "https://www.civitatis.com/es/la-coruna/visita-guiada-la-coruna/",
        incluida: false
      }
    ],
    notas: [
      "Tras el registro y con el equipaje resuelto, el viernes se puede aprovechar de 15:45 a 20:30 en la zona de Riazor, Orzán y la plaza de Pontevedra.",
      "El vuelo incluye la tarifa básica para dos adultos. El botón abre una búsqueda para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por Riazor o por las galerías de la Marina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-14"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-group-of-people-walking-down-a-street-next-to-tall-buildings-6GDAAu2OhhA
  {
    slug: "gdansk-2027-01-15",
    ciudad: "Gdańsk",
    emoji: "🇵🇱",
    pais: "Polonia",
    iata: "GDN",
    foto: {
      url: "https://images.unsplash.com/photo-1685297625991-b7b2b36d8f2a",
      autor: "Lidia Stawinska",
      pie: "Una calle del casco histórico de Gdańsk"
    },
    gancho: "Dos noches junto a Długi Targ, con un sábado para explorar la ciudad del ámbar.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Gdańsk",
      salida: "10:15",
      llegada: "13:50",
      aerolinea: "Ryanair (FR7071)"
    },
    vuelta: {
      origen: "Gdańsk",
      destino: "Madrid",
      salida: "16:05",
      llegada: "19:40",
      aerolinea: "Ryanair (FR7070)"
    },
    precio_vuelos: 70.16,
    alojamiento: {
      nombre: "Dom Schumannów",
      tipo: "alojamiento",
      habitacion: "Habitación con dos camas y baño privado",
      precio: null,
      precio_doble: 121.02,
      nota: "Tarifa no reembolsable. La tasa municipal se cobra en eslotis y está incluida en el importe consultado en euros. Avisa de la hora de llegada.",
      booking_path: "pl/dom-schumannow"
    },
    plan: {
      viernes: "Aterriza a las 13:50. Entre la salida de la terminal, el taxi y el registro en el alojamiento, reserva hasta las 16:00. Desde Długi Targ, camina hacia la Puerta Verde, sigue el Muelle Largo del Motława y vuelve por la calle Mariacka. Haz una pausa en una cafetería y cena hacia las 19:15 cerca de Piwna.",
      sabado: "A las 11:00, haz el Tour en buggy eléctrico por Gdansk de una hora. Al regresar al entorno de la Fuente de Neptuno, come por Piwna. A partir de las 14:30, cruza el río hacia la isla de los Graneros y vuelve por el muelle. Por libre, cambia el buggy por un recorrido a pie entre la Puerta Dorada, la basílica de Santa María y Mariacka.",
      domingo: "Deja la habitación antes de las 10:00 y pide que te guarden las maletas. Da un paseo entre el Gran Molino y el canal de Radunia y come algo temprano si te apetece. Recoge el equipaje y toma un taxi hacia las 13:00 para llegar con margen al vuelo de las 16:05."
    },
    actividades: [
      {
        nombre: "Tour en buggy eléctrico por Gdansk",
        precio: 33.61,
        duracion: "1 hora",
        dia: "sabado",
        horario: "11:00",
        detalle: "Recogida en hoteles a menos de dos kilómetros de la Fuente de Neptuno. El operador devuelve al mismo alojamiento o a un punto cercano. Confirma la recogida exacta.",
        url: "https://www.civitatis.com/es/gdansk/tour-buggy-electrico-gdansk/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar viernes aproximadamente de 16:00–20:45.",
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por Mariacka o por el paseo del Motława?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/silhouettes-of-two-people-on-a-sunlit-curved-wall-BgcXi2RwjDA
  {
    slug: "vigo-2027-01-29",
    ciudad: "Vigo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "VGO",
    foto: {
      url: "https://images.unsplash.com/photo-1785619147184-5ef7770b0be8",
      autor: "Clara García",
      pie: "Luces y sombras en el Halo de Vigo"
    },
    gancho: "Del Casco Vello al puerto de Vigo, con una salida en barco por la ría.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Vigo",
      salida: "07:10",
      llegada: "08:30",
      aerolinea: "Iberia (IB465)"
    },
    vuelta: {
      origen: "Vigo",
      destino: "Madrid",
      salida: "17:45",
      llegada: "19:00",
      aerolinea: "Iberia (IB1132)"
    },
    precio_vuelos: 60.5,
    alojamiento: {
      nombre: "Hotel Celta",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado",
      precio: null,
      precio_doble: 93,
      nota: "Tarifa no reembolsable. El hotel dispone de guardaequipaje.",
      booking_path: "es/celta-vigo"
    },
    plan: {
      viernes: "Aterriza a las 08:30 y ve hacia Vialia en autobús o taxi. Deja el equipaje en recepción y recorre el Halo antes de bajar por Urzáiz hacia Príncipe. Come en el Casco Vello y vuelve al hotel después de las 14:00 para hacer el registro.",
      sabado: "Hacia las 10:30, toma un café en la Praza da Constitución y baja a la Estación Marítima. A las 12:10, haz el Paseo en barco por la ría + Degustación de mejillones. Al volver al puerto, come en O Berbés y dedica la tarde al paseo de As Avenidas. Por libre, cambia el barco por una subida al mirador del Castro.",
      domingo: "Haz la salida y deja las maletas en recepción antes de las 09:45. Recorre el paseo de Bouzas y el entorno de la iglesia de San Miguel. Come allí y vuelve al hotel a recoger el equipaje. Sal hacia el aeropuerto sobre las 14:45 para el vuelo de las 17:45."
    },
    actividades: [
      {
        nombre: "Paseo en barco por la ría + Degustación de mejillones",
        precio: 21.5,
        duracion: "1 hora y media",
        dia: "sabado",
        horario: "12:10",
        detalle: "Salida y regreso junto a la Estación Marítima de Vigo. La degustación a bordo forma parte de la actividad.",
        url: "https://www.civitatis.com/es/vigo/paseo-barco-ria-degustacion-mejillones/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar domingo aproximadamente de 09:45–14:30.",
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por la ría o por el Casco Vello?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-13"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/silhouettes-of-two-people-on-a-sunlit-curved-wall-BgcXi2RwjDA
  {
    slug: "vigo-2027-02-05",
    ciudad: "Vigo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "VGO",
    foto: {
      url: "https://images.unsplash.com/photo-1785619147184-5ef7770b0be8",
      autor: "Clara García",
      pie: "Luces y sombras en el Halo de Vigo"
    },
    gancho: "Un fin de semana en Vigo entre el paseo de la ría y los jardines de Castrelos.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Vigo",
      salida: "07:10",
      llegada: "08:30",
      aerolinea: "Iberia (IB465)"
    },
    vuelta: {
      origen: "Vigo",
      destino: "Madrid",
      salida: "13:30",
      llegada: "14:45",
      aerolinea: "Iberia (IB468)"
    },
    precio_vuelos: 71,
    alojamiento: {
      nombre: "Hostal Ancla Dorada",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 80.8,
      nota: "Cancelación gratuita en el plazo indicado en Booking. Comunica la hora de llegada. La entrada es a partir de las 16:00.",
      booking_path: "es/hostal-ancla-dorada"
    },
    plan: {
      viernes: "Tras llegar a las 08:30, toma el autobús hacia Vigo o un taxi. Usa una consigna si llegas antes de poder dejar la maleta. Haz el registro desde las 16:00. Desde las 16:30, cruza el Halo, baja por Urzáiz hasta Príncipe y pasa por la Praza da Constitución antes de cenar por O Berbés.",
      sabado: "Hacia las 10:00, pasea por As Avenidas y toma un café cerca del puerto. Come sobre las 13:30 en el Casco Vello y desplázate a Castrelos con margen para la Visita guiada por el Pazo Quiñones de León y sus jardines a las 17:00. Tras terminar en los jardines, vuelve al centro para cenar. Por libre, recorre los senderos del parque y el entorno del pazo.",
      domingo: "Desayuna cerca de la estación y haz la salida con margen. Sal hacia el aeropuerto sobre las 10:30 para el vuelo de las 13:30. Deja las visitas largas para el viernes y el sábado."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Pazo Quiñones de León y sus jardines",
        precio: 12,
        duracion: "1 hora y media",
        dia: "sabado",
        horario: "17:00",
        detalle: "El grupo se reúne en la entrada principal del Pazo Quiñones de León. El recorrido termina en los jardines.",
        url: "https://www.civitatis.com/es/vigo/visita-guiada-pazo-quinones-leon/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar viernes aproximadamente de 16:30–21:15.",
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por la ría o por el Casco Vello?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-13"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/pier-during-daytime-FObL2dxx9dg
  {
    slug: "alicante-2027-02-05",
    ciudad: "Alicante",
    emoji: "🇪🇸",
    pais: "España",
    iata: "ALC",
    foto: {
      url: "https://images.unsplash.com/photo-1502919963290-40096b6983ab",
      autor: "Faisal",
      pie: "La costa de Alicante vista desde el castillo de Santa Bárbara"
    },
    gancho: "Dos noches en Alicante entre el Postiguet y el castillo de Santa Bárbara.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Alicante",
      salida: "07:20",
      llegada: "08:35",
      aerolinea: "Iberia (IB1009)"
    },
    vuelta: {
      origen: "Alicante",
      destino: "Madrid",
      salida: "21:30",
      llegada: "22:45",
      aerolinea: "Iberia (IB1016)"
    },
    precio_vuelos: 52,
    alojamiento: {
      nombre: "Alicante 30",
      tipo: "alojamiento",
      habitacion: "Estudio privado con cocina y baño",
      precio: null,
      precio_doble: 120,
      nota: "Tarifa parcialmente reembolsable según sus condiciones. Comunica con antelación la hora de llegada.",
      booking_path: "es/playa-postiguet-alacant"
    },
    plan: {
      viernes: "Aterriza a las 08:35 y toma el autobús C6 hacia Alicante. Si te hace falta, usa una consigna antes de entrar al estudio a partir de las 14:00. Con el equipaje guardado, empieza hacia las 14:45 por el Postiguet. Sigue por la Explanada y termina entre la plaza del Ayuntamiento y las terrazas del casco antiguo.",
      sabado: "Sobre las 10:30, recorre las calles del barrio de Santa Cruz y sube con margen al castillo. A las 12:00 puedes hacer la Cata de cervezas en el castillo de Santa Bárbara. Después, baja hacia la plaza de la Santísima Faz para comer y pasa la tarde entre la Explanada y el puerto. Por libre, recorre los miradores de la fortaleza y baja a la misma zona para comer.",
      domingo: "A media mañana, recorre el paseo del Postiguet hasta la playa del Cocó. Come temprano por el casco antiguo, pasa a buscar las maletas en la consigna que hayas previsto y sal hacia el aeropuerto alrededor de las 18:15 para el vuelo de las 21:30."
    },
    actividades: [
      {
        nombre: "Cata de cervezas en el castillo de Santa Bárbara",
        precio: 18,
        duracion: "50 minutos a 1 hora",
        dia: "sabado",
        horario: "12:00",
        detalle: "Comienza y termina en la torre de Santa Catalina del castillo de Santa Bárbara.",
        url: "https://www.civitatis.com/es/alicante/cata-cervezas-castillo-santa-barbara/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar viernes aproximadamente de 14:45–20:00.",
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Subirías primero al castillo o pasearías por el Postiguet?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-13"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cityscape-with-historic-buildings-at-sunset-4Frdqo__QKc
  {
    slug: "bergamo-2027-01-22",
    ciudad: "Bérgamo",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BGY",
    foto: {
      url: "https://images.unsplash.com/photo-1767733402830-1e002f6c3930",
      autor: "Isaac Maffeis",
      pie: "La Città Alta de Bérgamo al atardecer"
    },
    gancho: "Un sábado en la Città Alta y un domingo sin prisas por la ciudad baja.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Bérgamo",
      salida: "10:15",
      llegada: "12:35",
      aerolinea: "Ryanair (FR5493)"
    },
    vuelta: {
      origen: "Bérgamo",
      destino: "Madrid",
      salida: "19:10",
      llegada: "21:30",
      aerolinea: "Ryanair (FR5494)"
    },
    precio_vuelos: 54.16,
    alojamiento: {
      nombre: "Bergamo & Dintorni",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño propio",
      precio: null,
      precio_doble: 127.64,
      nota: "Tarifa pública para dos. Respeta el horario de entrada del alojamiento.",
      booking_path: "it/bergamo-amp-dintorni"
    },
    plan: {
      viernes: "Tras aterrizar a las 12:35, toma el autobús del aeropuerto hacia Bérgamo. Come cerca de Porta Nuova, deja las maletas a partir de las 15:00 y recorre el Sentierone antes de cenar por Borgo San Leonardo.",
      sabado: "A las 09:30, haz el Tour en bicicleta eléctrica por Bérgamo. Tras volver al punto de partida, come en Borgo Santa Caterina. A media tarde, sube a la Città Alta para recorrer la Piazza Vecchia y el paseo de las murallas. Si vas por libre, sube en funicular y sigue a pie desde Piazza Vecchia hasta Porta San Giacomo.",
      domingo: "Haz la salida antes de las 10:00 y deja el equipaje en una consigna si el alojamiento no lo guarda. Desde las 10:15, recorre la Piazza Pontida y Via XX Settembre. Come por la ciudad baja y recoge la maleta antes de salir hacia el aeropuerto sobre las 16:15. El vuelo despega a las 19:10."
    },
    actividades: [
      {
        nombre: "Tour en bicicleta eléctrica por Bérgamo",
        precio: 85,
        duracion: "3 horas",
        dia: "sabado",
        horario: "09:30",
        detalle: "Punto de encuentro en Via Basilio Terzi. El tour regresa al punto de inicio. Consulta la recogida si tu alojamiento queda dentro del centro histórico.",
        url: "https://www.civitatis.com/es/bergamo/tour-bicicleta-electrica-bergamo/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar domingo aproximadamente de 10:15–16:15.",
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Recorrerías primero la ciudad baja o subirías a la Città Alta?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cityscape-with-historic-buildings-at-sunset-4Frdqo__QKc
  {
    slug: "bergamo-2027-01-29",
    ciudad: "Bérgamo",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BGY",
    foto: {
      url: "https://images.unsplash.com/photo-1767733402830-1e002f6c3930",
      autor: "Isaac Maffeis",
      pie: "La Città Alta de Bérgamo al atardecer"
    },
    gancho: "Bérgamo desde el viernes por la tarde, con tiempo para las plazas y las murallas.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Bérgamo",
      salida: "10:15",
      llegada: "12:35",
      aerolinea: "Ryanair (FR5493)"
    },
    vuelta: {
      origen: "Bérgamo",
      destino: "Madrid",
      salida: "09:00",
      llegada: "11:20",
      aerolinea: "Ryanair (FR5310)"
    },
    precio_vuelos: 58.57,
    alojamiento: {
      nombre: "B&B Le Grazie",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 140,
      nota: "Tarifa no reembolsable. Acuerda con el alojamiento cómo devolver las llaves antes de salir.",
      booking_path: "it/b-amp-b-le-grazie"
    },
    plan: {
      viernes: "Tras llegar a las 12:35, toma el autobús urbano hasta Bérgamo y deja la maleta en el alojamiento, cerca de la estación. Hacia las 14:30, come por Porta Nuova. Después recorre Via XX Settembre y detente en la Piazza Pontida antes de cenar por Borgo San Leonardo.",
      sabado: "A las 09:30, haz el Tour en bicicleta eléctrica por Bérgamo desde Via Basilio Terzi o según la recogida confirmada. Tras acabar en el punto de partida, come por Santa Caterina y dedica la tarde a Piazza Vecchia y Porta San Giacomo. Por libre, sube en funicular y cambia la ruta en bici por el paseo de las murallas.",
      domingo: "Con el vuelo a las 09:00, deja preparada la salida la víspera. Toma el autobús que te permita llegar sobre las 07:00 o reserva un taxi si el primer servicio no encaja. Desayuna en la terminal."
    },
    actividades: [
      {
        nombre: "Tour en bicicleta eléctrica por Bérgamo",
        precio: 85,
        duracion: "3 horas",
        dia: "sabado",
        horario: "09:30",
        detalle: "Punto de encuentro en Via Basilio Terzi. El tour regresa al punto de inicio. Consulta la recogida si tu alojamiento queda dentro del centro histórico.",
        url: "https://www.civitatis.com/es/bergamo/tour-bicicleta-electrica-bergamo/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar viernes aproximadamente de 14:30–19:00.",
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Recorrerías primero la ciudad baja o subirías a la Città Alta?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-12"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/white-boat-on-dock-near-buildings-during-daytime-CKSpHJNR93U
  {
    slug: "agadir-2027-01-29",
    ciudad: "Agadir",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "AGA",
    foto: {
      url: "https://images.unsplash.com/photo-1630172006681-a0b1d335c9e3",
      autor: "Hamza Yasri",
      pie: "Embarcaciones amarradas en la Marina de Agadir"
    },
    gancho: "Dos noches en Agadir, con la cornisa atlántica y una mañana en Paradise Valley.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Agadir",
      salida: "09:55",
      llegada: "11:15",
      aerolinea: "Ryanair (FR3430)"
    },
    vuelta: {
      origen: "Agadir",
      destino: "Madrid",
      salida: "17:35",
      llegada: "20:50",
      aerolinea: "Ryanair (FR3429)"
    },
    precio_vuelos: 53.36,
    alojamiento: {
      nombre: "Résidence Hotelière Fleurie",
      tipo: "alojamiento",
      habitacion: "Estudio estándar privado con baño y desayuno",
      precio: null,
      precio_doble: 134.54,
      nota: "Estudio con desayuno. Tarifa no reembolsable. El importe incluye la tasa turística, que el alojamiento indica en dírhams.",
      booking_path: "ma/residence-fleurie-agadir"
    },
    plan: {
      viernes: "El avión aterriza a las 11:15. Reserva margen para el control de entrada y toma un taxi hasta Agadir. Come en Talborjt y entra en el estudio a partir de las 15:00. Desde las 15:45, recorre la Corniche hacia la Marina y quédate por allí a cenar.",
      sabado: "A las 08:35, haz la Excursión a Paradise Valley con recogida y regreso al alojamiento. Al volver, come por Talborjt y baja a la Corniche a media tarde. Por libre, sube por la mañana a Agadir Oufella en taxi, regresa a comer y conserva el paseo junto al mar.",
      domingo: "Desayuna y pasea por los alrededores de la plaza Al Amal desde las 09:30. Recoge el equipaje antes de las 11:00 y come temprano por el centro. Sal en taxi hacia el aeropuerto sobre las 13:30 para el vuelo de las 17:35."
    },
    actividades: [
      {
        nombre: "Excursión a Paradise Valley",
        precio: 18.24,
        duracion: "5 horas",
        dia: "sabado",
        horario: "08:35",
        detalle: "Recogida y regreso en el alojamiento de Agadir. La duración es aproximada. Confirma la hora de recogida indicada para tu hotel.",
        url: "https://www.civitatis.com/es/agadir/excursion-paradise-valley/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar viernes aproximadamente de 15:45–20:15.",
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por la Corniche o por Paradise Valley?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-24"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-02-05",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "Dos noches entre Atarazanas, la Alcazaba y un domingo junto al mar.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "08:00",
      llegada: "09:05",
      aerolinea: "Ryanair (FR4716)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "20:20",
      llegada: "21:25",
      aerolinea: "Ryanair (FR4723)"
    },
    precio_vuelos: 59.29,
    alojamiento: {
      nombre: "Ibis Budget Málaga Centro",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado",
      precio: null,
      precio_doble: 184.5,
      nota: "Tarifa no reembolsable. Confirma la consigna si necesitas dejar el equipaje antes de entrar o tras la salida.",
      booking_path: "es/ibis-budget-ma-laga-centro"
    },
    plan: {
      viernes: "Aterriza a las 09:05 y toma el Cercanías C1 hasta Centro-Alameda. Acuerda dónde dejar la maleta. Da una vuelta por Atarazanas, come en el Soho y haz el registro a partir de las 14:00. A media tarde, baja al Palmeral de las Sorpresas.",
      sabado: "A las 10:30, haz la Visita guiada por la Alcazaba y el teatro romano. Al volver al centro, come cerca de la plaza de la Merced. Por la tarde, atraviesa el Paseo del Parque y sigue hasta la Farola. Por libre, recorre calle Alcazabilla y la plaza del Obispo antes de comer.",
      domingo: "Haz la salida y deja el equipaje en consigna. A las 10:30, empieza a caminar desde la Malagueta hacia los Baños del Carmen. Come junto al paseo marítimo y vuelve al centro a por la maleta. Sal hacia el aeropuerto hacia las 17:00 para el vuelo de las 20:20."
    },
    actividades: [
      {
        nombre: "Visita guiada por la alcazaba y el teatro romano",
        precio: 20,
        duracion: "1 hora y 30 minutos a 1 hora y 45 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Salida junto a la Pirámide de Cristal, en calle Alcazabilla. El recorrido termina de nuevo en el centro histórico.",
        url: "https://www.civitatis.com/es/malaga/visita-alcazaba-teatro-romano/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar domingo aproximadamente de 10:30–17:00.",
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con la Alcazaba o el paseo hasta los Baños del Carmen?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-17"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-with-a-body-of-water-in-the-background-5tq-orrVVuI
  {
    slug: "ibiza-2027-02-05",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza"
    },
    gancho: "Sábado en Dalt Vila y domingo junto a la bahía de Sant Antoni.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "13:45",
      llegada: "15:05",
      aerolinea: "Ryanair (FR2066)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 51.76,
    alojamiento: {
      nombre: "Hostal Marí",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 128.43,
      nota: "Habitación con baño privado en Sant Antoni de Portmany. Promoción pública con cancelación gratuita en el plazo indicado en la reserva.",
      booking_path: "es/hostal-mari"
    },
    plan: {
      viernes: "Aterriza a las 15:05 y trasládate a Sant Antoni de Portmany. Deja el equipaje en el Hostal Marí y empieza por el Passeig de ses Fonts. Recorre el puerto hacia el paseo de Ponent antes de cenar en el casco urbano.",
      sabado: "Sal con margen de Sant Antoni en autobús L3 o en taxi hacia Eivissa. El Free tour por Ibiza Ciudad empieza a las 10:07 en Vara de Rey y sube a Dalt Vila. Al acabar, baja a comer a La Marina y dedica la tarde a Sa Penya y el puerto. Por libre, cruza el Portal de ses Taules y sube a la plaza de la Catedral.",
      domingo: "Deja la habitación y acuerda la custodia del equipaje. Hacia las 10:45, recorre la bahía desde s’Arenal. Tras comer junto al puerto, pasea hasta Caló des Moro. Recoge la maleta y sal en taxi hacia el aeropuerto alrededor de las 18:30 para el vuelo de las 22:20."
    },
    actividades: [
      {
        nombre: "Free tour por Ibiza Ciudad",
        precio: 0,
        duracion: "2 horas y 30 minutos",
        dia: "sabado",
        horario: "10:07",
        detalle: "Salida desde la plaza Vara de Rey. Recorrido a pie por Dalt Vila, sin traslado de regreso. Reserva gratuita con propina voluntaria al guía según la valoración.",
        url: "https://www.civitatis.com/es/ibiza-ciudad/free-tour-ibiza/",
        incluida: false
      }
    ],
    notas: [
      "Además del sábado, se puede aprovechar domingo aproximadamente de 10:45–18:30.",
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por Dalt Vila o por la bahía de Sant Antoni?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-12"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-01-01",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Palma en Año Nuevo entre el casco histórico y el paseo junto al mar.",
    fecha_ida: "2027-01-01",
    fecha_vuelta: "2027-01-03",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "09:25",
      llegada: "10:55",
      aerolinea: "Ryanair (FR2051)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:05",
      llegada: "23:35",
      aerolinea: "Ryanair (FR403)"
    },
    precio_vuelos: 52.45,
    alojamiento: {
      nombre: "Mallorca Suites Playa De Palma",
      tipo: "alojamiento",
      habitacion: "Apartamento superior privado con balcón",
      precio: null,
      precio_doble: 170.67,
      nota: "Promoción pública. Comunica la hora de llegada al alojamiento.",
      booking_path: "es/mallorca-suites-playa-de-palma"
    },
    plan: {
      viernes: "Aterriza a las 10:55 y ve hacia Playa de Palma. Acuerda dónde dejar el equipaje hasta que abra el registro a las 15:00. Come cerca del paseo y recorre el tramo entre Can Pastilla y s’Arenal antes de cenar. Reserva mesa con antelación para el día de Año Nuevo.",
      sabado: "A las 10:30, empieza por la fachada de La Seu y bordea la Almudaina. Hacia las 11:30, usa la Entrada al Palau March para recorrer el patio y las salas a tu ritmo. Come cerca de la plaza de Cort a las 13:30 y baja al Parc de la Mar a media tarde. Por libre, sustituye el museo por un paseo por los patios de la calle de Sant Feliu y la Lonja.",
      domingo: "Deja el alojamiento por la mañana y acuerda dónde guardar el equipaje. Hacia las 10:30, recorre el paseo marítimo entre el Portitxol y Es Molinar. Come junto a la bahía y recoge la maleta antes de salir hacia el aeropuerto, con la idea de llegar dos horas antes del vuelo."
    },
    actividades: [
      {
        nombre: "Entrada al Palau March",
        precio: 10,
        duracion: "A tu ritmo",
        dia: "sabado",
        detalle: "Entrada por el Palau March, junto a la Almudaina. La entrada es para la fecha elegida, dentro del horario de apertura del museo.",
        url: "https://www.civitatis.com/es/palma-mallorca/entrada-palau-march/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por La Seu o por la bahía?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-11"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cityscape-with-historic-buildings-at-sunset-4Frdqo__QKc
  {
    slug: "bergamo-2027-01-15",
    ciudad: "Bérgamo",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BGY",
    foto: {
      url: "https://images.unsplash.com/photo-1767733402830-1e002f6c3930",
      autor: "Isaac Maffeis",
      pie: "La Città Alta de Bérgamo al atardecer"
    },
    gancho: "Un fin de semana en Bérgamo entre las murallas venecianas y la Ciudad Alta.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Bérgamo",
      salida: "12:40",
      llegada: "15:00",
      aerolinea: "Ryanair (FR5121)"
    },
    vuelta: {
      origen: "Bérgamo",
      destino: "Madrid",
      salida: "15:15",
      llegada: "17:35",
      aerolinea: "Ryanair (FR5120)"
    },
    precio_vuelos: 60.72,
    alojamiento: {
      nombre: "Bergamo & Dintorni",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 127.64,
      nota: "Cancelación gratuita según la tarifa. El registro de entrada acaba a las 20:00 y hay que comunicar la hora de llegada.",
      booking_path: "it/bergamo-amp-dintorni"
    },
    plan: {
      viernes: "Aterriza a las 15:00. Toma el autobús urbano del aeropuerto y ve al alojamiento antes de las 20:00. Si queda margen, recorre el Sentierone desde Porta Nuova y cena en Borgo San Leonardo.",
      sabado: "A las 09:30, haz el Tour en bicicleta eléctrica por Bérgamo. Al regresar al punto de partida, come sobre las 13:30 cerca de Borgo Santa Caterina. A media tarde, sube a la Città Alta para ver la Piazza Vecchia. Por libre, cambia la bici por el funicular y sigue a pie desde la Piazza Vecchia hasta Porta San Giacomo.",
      domingo: "Haz la salida antes de las 10:00. Con el equipaje en consigna, toma un café en Porta Nuova y pasea por Via XX Settembre. Recoge la maleta y sal hacia el aeropuerto con margen para llegar sobre las 13:15."
    },
    actividades: [
      {
        nombre: "Tour en bicicleta eléctrica por Bérgamo",
        precio: 85,
        duracion: "3 horas",
        dia: "sabado",
        horario: "09:30",
        detalle: "Punto de encuentro en Via Basilio Terzi. El tour vuelve al punto de inicio. El operador ofrece recogida en alojamientos del centro histórico según la reserva.",
        url: "https://www.civitatis.com/es/bergamo/tour-bicicleta-electrica-bergamo/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Subirías a la Città Alta a pie o en funicular?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-14"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/people-walking-on-sidewalk-near-brown-brick-building-during-daytime-U02DeTc2Kg4
  {
    slug: "birmingham-2027-01-22",
    ciudad: "Birmingham",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "BHX",
    foto: {
      url: "https://images.unsplash.com/photo-1588786246146-1d279dcd0678",
      autor: "Luke Galloway",
      pie: "El canal de Birmingham a su paso por Gas Street Basin"
    },
    gancho: "Birmingham en dos noches, con un sábado junto a sus canales.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Birmingham",
      salida: "21:55",
      llegada: "23:25",
      aerolinea: "Ryanair (FR2082)"
    },
    vuelta: {
      origen: "Birmingham",
      destino: "Madrid",
      salida: "09:05",
      llegada: "12:30",
      aerolinea: "Ryanair (FR2083)"
    },
    precio_vuelos: 59.38,
    alojamiento: {
      nombre: "Holiday Inn Express Birmingham - Snow Hill by IHG",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado y desayuno",
      precio: null,
      precio_doble: 179.92,
      nota: "Desayuno incluido en la tarifa. Avisa a recepción de la llegada nocturna y consulta el horario del desayuno del domingo.",
      booking_path: "gb/holiday-inn-express-birmingham-snow-hill"
    },
    plan: {
      viernes: "El vuelo llega a las 23:25. Avisa de que puedes llegar después de medianoche y toma un taxi directo al hotel en Snow Hill. Deja el paseo para la mañana siguiente.",
      sabado: "A las 10:00, entra en SEA LIFE® Birmingham en Brindleyplace. Tras la visita, camina por Gas Street Basin y come por el canal hacia las 12:30. A media tarde, atraviesa Centenary Square hasta la biblioteca y continúa a pie hacia Victoria Square. Por libre, dedica la primera parte de la mañana al canal en dirección a The Mailbox.",
      domingo: "Con el vuelo a las 09:05, deja el equipaje listo la víspera y toma un taxi para estar en la terminal hacia las 07:00. Confirma la noche anterior si podrás desayunar en el hotel antes de salir."
    },
    actividades: [
      {
        nombre: "Entrada a SEA LIFE® Birmingham",
        precio: 31.15,
        duracion: "1 hora y media a 2 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Entrada con hora en el National SEA LIFE Centre, en Brindleyplace. El recorrido es por libre.",
        url: "https://www.civitatis.com/es/birmingham/entrada-sea-life-birmingham/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos.",
      "Para entrar al Reino Unido, consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar."
    ],
    pregunta: "¿Por dónde empezarías, Brindleyplace o Gas Street Basin?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-11"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/people-walking-on-sidewalk-near-brown-brick-building-during-daytime-U02DeTc2Kg4
  {
    slug: "birmingham-2027-02-05",
    ciudad: "Birmingham",
    emoji: "🇬🇧",
    pais: "Reino Unido",
    iata: "BHX",
    foto: {
      url: "https://images.unsplash.com/photo-1588786246146-1d279dcd0678",
      autor: "Luke Galloway",
      pie: "El canal de Birmingham a su paso por Gas Street Basin"
    },
    gancho: "Un sábado para recorrer Birmingham desde Brindleyplace hasta Victoria Square.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Birmingham",
      salida: "21:55",
      llegada: "23:25",
      aerolinea: "Ryanair (FR2082)"
    },
    vuelta: {
      origen: "Birmingham",
      destino: "Madrid",
      salida: "09:05",
      llegada: "12:30",
      aerolinea: "Ryanair (FR2083)"
    },
    precio_vuelos: 40.98,
    alojamiento: {
      nombre: "Holiday Inn Express Birmingham - Snow Hill by IHG",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado y desayuno",
      precio: null,
      precio_doble: 149.93,
      nota: "Desayuno incluido en la tarifa. Avisa a recepción de la llegada nocturna y consulta el horario del desayuno del domingo.",
      booking_path: "gb/holiday-inn-express-birmingham-snow-hill"
    },
    plan: {
      viernes: "El vuelo llega a las 23:25. Avisa de que puedes llegar después de medianoche y toma un taxi directo al hotel en Snow Hill. Deja el paseo para la mañana siguiente.",
      sabado: "A las 10:00, entra en SEA LIFE® Birmingham en Brindleyplace. Tras la visita, camina por Gas Street Basin y come por el canal hacia las 12:30. A media tarde, atraviesa Centenary Square hasta la biblioteca y continúa a pie hacia Victoria Square. Por libre, dedica la primera parte de la mañana al canal en dirección a The Mailbox.",
      domingo: "Con el vuelo a las 09:05, deja el equipaje listo la víspera y toma un taxi para estar en la terminal hacia las 07:00. Confirma la noche anterior si podrás desayunar en el hotel antes de salir."
    },
    actividades: [
      {
        nombre: "Entrada a SEA LIFE® Birmingham",
        precio: 31.15,
        duracion: "1 hora y media a 2 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Entrada con hora en el National SEA LIFE Centre, en Brindleyplace. El recorrido es por libre.",
        url: "https://www.civitatis.com/es/birmingham/entrada-sea-life-birmingham/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos.",
      "Para entrar al Reino Unido, consulta en GOV.UK los requisitos aplicables de pasaporte y autorización electrónica ETA antes de reservar."
    ],
    pregunta: "¿Por dónde empezarías, Brindleyplace o Gas Street Basin?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-11"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cityscape-with-historic-buildings-at-sunset-4Frdqo__QKc
  {
    slug: "bergamo-2027-02-05",
    ciudad: "Bérgamo",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BGY",
    foto: {
      url: "https://images.unsplash.com/photo-1767733402830-1e002f6c3930",
      autor: "Isaac Maffeis",
      pie: "La Città Alta de Bérgamo al atardecer"
    },
    gancho: "Dos noches para recorrer las murallas y las plazas de la Città Alta.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Bérgamo",
      salida: "12:40",
      llegada: "15:00",
      aerolinea: "Ryanair (FR5121)"
    },
    vuelta: {
      origen: "Bérgamo",
      destino: "Madrid",
      salida: "15:15",
      llegada: "17:35",
      aerolinea: "Ryanair (FR5120)"
    },
    precio_vuelos: 56.98,
    alojamiento: {
      nombre: "Sonila's Home 2",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 134.82,
      nota: "La tarifa consultada admite cancelación gratuita en el plazo indicado en Booking.",
      booking_path: "it/sonilas-home-2"
    },
    plan: {
      viernes: "Tras llegar a las 15:00, toma el autobús urbano hacia Bérgamo y deja el equipaje. Empieza por Porta Nuova y el Sentierone. Cena en Borgo San Leonardo si te queda tiempo.",
      sabado: "A las 10:00, haz el Free tour por Bérgamo desde Viale delle Mura. Al terminar en la Piazza della Cittadella, come casoncelli por Via Colleoni y ve por la tarde a Porta San Giacomo y al paseo de las murallas. Por libre, sube en funicular y recorre la Piazza Vecchia y la Piazza della Cittadella por tu cuenta.",
      domingo: "Desayuna por Borgo Palazzo hacia las 09:30. Haz la salida antes de las 11:00 y sal hacia el aeropuerto para llegar sobre las 13:15 antes del vuelo de las 15:15."
    },
    actividades: [
      {
        nombre: "Free tour por Bérgamo",
        precio: 0,
        duracion: "2 horas",
        dia: "sabado",
        horario: "10:00",
        detalle: "Sale de Viale della Mura, 5, y termina en la Piazza della Cittadella. Reserva gratuita con propina voluntaria al guía según la valoración.",
        url: "https://www.civitatis.com/es/bergamo/free-tour-bergamo/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Subirías a la Città Alta a pie o en funicular?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-11"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/black-and-white-cityscape-with-cloudy-sky-NzL_69EXMTg
  {
    slug: "tanger-2027-02-05",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1757946710793-5c1b2356e2da",
      autor: "Richard Vanlerberghe",
      pie: "Tejados de la medina de Tánger y el mar, en blanco y negro"
    },
    gancho: "Dos noches para conocer la medina de Tánger y su salida al Estrecho.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "06:45",
      llegada: "07:15",
      aerolinea: "Ryanair (FR7467)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "10:25",
      llegada: "12:50",
      aerolinea: "Air Arabia Maroc (3O391)"
    },
    precio_vuelos: 38.19,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      nota: "La tarifa consultada admite cancelación gratuita en el plazo indicado en Booking. Acuerda una salida temprana.",
      booking_path: "ma/work-amp-stay"
    },
    plan: {
      viernes: "Aterriza a las 07:15. Acuerda dónde dejar la maleta antes de la entrada, a partir de las 12:00. Desayuna en el entorno del Gran Zoco y, ya instalado, recorre la bahía hacia la Marina por la tarde.",
      sabado: "A las 10:30, haz la Visita guiada por Tánger, que recorre la medina y la kasbah y termina en la terraza Borj al-Hajouir. Al acabar, come cerca del Zoco Chico. Por la tarde, acércate al mirador de Bab Al Bahr si quieres volver a ver el Estrecho con calma. Por libre, sube desde el Gran Zoco por Bab el Aassa y baja por la medina.",
      domingo: "Avisa al hotel la víspera y deja acordada la entrega de las llaves para salir en taxi y llegar a la terminal hacia las 08:15. El vuelo sale a las 10:25. Desayuna antes de salir o en la terminal."
    },
    actividades: [
      {
        nombre: "Visita guiada por Tánger",
        precio: 19,
        duracion: "3 horas",
        dia: "sabado",
        horario: "10:30",
        detalle: "Empieza junto a la Gran Mezquita de Tánger y termina en la terraza Borj al-Hajouir. Confirma en la reserva el punto exacto de encuentro.",
        url: "https://www.civitatis.com/es/tanger/visita-guiada-tanger/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con los zocos o con las vistas desde la kasbah?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-17"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2027-02-05",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "Oviedo en dos noches, con sidrerías y una visita guiada al casco antiguo.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 37.5,
    alojamiento: {
      nombre: "Hostal Álvarez",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 80,
      nota: "Tarifa con cancelación gratuita en el plazo indicado en Booking. Comunica la hora de llegada.",
      booking_path: "es/hostal-alvarez"
    },
    plan: {
      viernes: "Tras aterrizar a las 11:10, toma el autobús de ALSA hacia Oviedo. Deja el equipaje a partir de las 14:00, come cerca de la calle Uría y dedica la tarde al Campo de San Francisco y a la plaza de la Escandalera.",
      sabado: "A las 10:00, desayuna cerca del Fontán. A las 11:30, haz la Visita guiada por Oviedo desde la plaza de Alfonso II el Casto. Cuando regreses a la catedral, come en una sidrería de Gascona. A media tarde, vuelve por Trascorrales. Por libre, enlaza El Fontán, la plaza del Ayuntamiento y la plaza de la Catedral.",
      domingo: "Desayuna cerca del alojamiento y deja la habitación antes de las 09:00. Reserva el traslado o comprueba el autobús de ALSA para llegar a Asturias hacia las 09:50. El vuelo sale a las 11:50."
    },
    actividades: [
      {
        nombre: "Visita guiada por Oviedo",
        precio: 12,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:30",
        detalle: "El paseo empieza y termina en la plaza de Alfonso II el Casto, frente a la catedral.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-oviedo/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por El Fontán o por la plaza de la Catedral?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-16"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-02-05",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Dos noches en el casco histórico y regreso el domingo por la noche.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "20:00",
      llegada: "21:30",
      aerolinea: "Wizz Air Malta (W47403)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:25",
      llegada: "23:45",
      aerolinea: "Wizz Air Malta (W47404)"
    },
    precio_vuelos: 37.5,
    alojamiento: {
      nombre: "Turismo de Interior Ca Sa Padrina",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 168.8,
      nota: "Promoción pública de reserva anticipada. Tarifa no reembolsable con pago previo.",
      booking_path: "es/ca-sa-padrina"
    },
    plan: {
      viernes: "Tras llegar a las 21:30, ve directamente al alojamiento y acuerda antes la entrega de llaves. Si queda tiempo para cenar, busca mesa en torno a la plaza Mayor.",
      sabado: "A las 10:30, empieza por la fachada de La Seu y bordea la Almudaina. Hacia las 11:30, usa la Entrada al Palau March para recorrer el patio y las salas a tu ritmo. Come cerca de la plaza de Cort a las 13:30 y baja al Parc de la Mar a media tarde. Por libre, sustituye el museo por un paseo por los patios de la calle de Sant Feliu y la Lonja.",
      domingo: "Deja el alojamiento por la mañana y acuerda dónde guardar el equipaje. Hacia las 10:30, recorre el paseo marítimo entre el Portitxol y Es Molinar. Come junto a la bahía y recoge la maleta antes de salir hacia el aeropuerto, con la idea de llegar dos horas antes del vuelo."
    },
    actividades: [
      {
        nombre: "Entrada al Palau March",
        precio: 10,
        duracion: "A tu ritmo",
        dia: "sabado",
        detalle: "Entrada por el Palau March, junto a la Almudaina. La entrada es para la fecha elegida, dentro del horario de apertura del museo.",
        url: "https://www.civitatis.com/es/palma-mallorca/entrada-palau-march/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por La Seu o por la bahía?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-16"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-and-a-harbor-Ts4LdVLNrrQ
  {
    slug: "oporto-2027-02-05",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1709314711411-d547682cc93f",
      autor: "Dmitry Romanoff",
      pie: "Oporto y el río Duero vistos desde lo alto"
    },
    gancho: "Oporto en dos noches, con un sábado entre los puentes del Duero y Gaia.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: {
      origen: "Madrid",
      destino: "Oporto",
      salida: "09:05",
      llegada: "09:25",
      aerolinea: "Ryanair (FR5482)"
    },
    vuelta: {
      origen: "Oporto",
      destino: "Madrid",
      salida: "16:05",
      llegada: "18:15",
      aerolinea: "Air Europa (UX1140)"
    },
    precio_vuelos: 71,
    alojamiento: {
      nombre: "Almada Guest House",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 92,
      nota: "La tarifa consultada admite cancelación gratuita en el plazo indicado en Booking.",
      booking_path: "pt/hospedaria-almada"
    },
    plan: {
      viernes: "Aterriza a las 09:25 y toma la línea E del metro hasta Trindade. Deja las maletas en una consigna si hace falta. Come por Bolhão y, después de entrar al alojamiento, baja por Aliados hasta la estación de São Bento.",
      sabado: "A las 10:00, pasea por la Ribeira y haz el Crucero de los seis puentes a las 11:30. Al volver al muelle, cruza el nivel inferior del puente de Don Luis I y come junto al río en Gaia. A media tarde, sube al mirador del Jardim do Morro. Por libre, sustituye el crucero por el paseo hasta el Parque das Virtudes.",
      domingo: "Hacia las 09:30, da una vuelta por la plaza de Carlos Alberto y acércate a la Torre dos Clérigos. Recoge el equipaje antes de las 12:00 y toma el metro hacia el aeropuerto con margen para llegar sobre las 14:00."
    },
    actividades: [
      {
        nombre: "Crucero de los seis puentes",
        precio: 20,
        duracion: "50 minutos",
        dia: "sabado",
        horario: "11:30",
        detalle: "Salida y regreso en el muelle de Ribeira. Confirma el punto exacto que indica el billete.",
        url: "https://www.civitatis.com/es/oporto/crucero-seis-puentes/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Verías primero el Duero desde el barco o desde Gaia?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-11"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2026-12-18",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "Dos noches en Oviedo para ver el casco antiguo y comer en una sidrería.",
    fecha_ida: "2026-12-18",
    fecha_vuelta: "2026-12-20",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "08:30",
      llegada: "09:45",
      aerolinea: "Air Europa (UX7401)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 73.5,
    alojamiento: {
      nombre: "Pensión Romero",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 105.3,
      nota: "Cancelación gratuita según las condiciones de la tarifa.",
      booking_path: "es/hostal-romero-oviedo"
    },
    plan: {
      viernes: "Tras aterrizar a las 09:45, toma el autobús de ALSA hacia Oviedo. Acuerda dónde dejar la maleta hasta la entrada. Come por la calle Uría, camina por la plaza de la Escandalera y dedica la tarde a las plazas del Ayuntamiento y de Trascorrales.",
      sabado: "A las 10:00, toma un café en la plaza del Fontán. A las 11:30, únete a la Visita guiada por Oviedo desde la plaza de Alfonso II el Casto y después come en una sidrería de la calle Gascona. A media tarde, atraviesa el Campo de San Francisco. Si prefieres ir por libre, enlaza El Fontán, la plaza del Ayuntamiento y la plaza de la Catedral a pie antes de comer.",
      domingo: "Desayuna cerca del alojamiento y ve hacia el aeropuerto alrededor de las 08:45. Reserva el traslado o consulta el autobús de ALSA con antelación para llegar sobre las 09:50 al vuelo de las 11:50."
    },
    actividades: [
      {
        nombre: "Visita guiada por Oviedo",
        precio: 12,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:30",
        detalle: "Comienza en la plaza de Alfonso II el Casto. Recorrido a pie por el casco histórico.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-oviedo/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por El Fontán o por la plaza de la Catedral?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2026-12-25",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "Navidad en Oviedo con una visita a la Cámara Santa el sábado.",
    fecha_ida: "2026-12-25",
    fecha_vuelta: "2026-12-27",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 65.5,
    alojamiento: {
      nombre: "Hotel Vetusta",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 133.35,
      nota: "Tarifa no reembolsable. La entrada ordinaria empieza a las 15:00.",
      booking_path: "es/vetusta"
    },
    plan: {
      viernes: "Tras llegar a Asturias a las 11:10, enlaza con Oviedo en autobús o taxi. Reserva la comida de Navidad con antelación y entra al hotel a partir de las 15:00. Antes de cenar, recorre la plaza de la Escandalera y el Campo de San Francisco.",
      sabado: "Desayuna hacia las 10:00 junto al Fontán y sube a la catedral para la Visita guiada por la catedral de Oviedo de las 12:15. Termina en la entrada hacia la hora de comer. Prueba un menú asturiano en Gascona y dedica la tarde al paseo entre las plazas de Porlier y Trascorrales. Por libre, recorre las plazas y el exterior de la catedral.",
      domingo: "Desayuna cerca del alojamiento y ve hacia el aeropuerto alrededor de las 08:45. Reserva el traslado o consulta el autobús de ALSA con antelación para llegar sobre las 09:50 al vuelo de las 11:50."
    },
    actividades: [
      {
        nombre: "Visita guiada por la catedral de Oviedo",
        precio: 10,
        duracion: "1 hora y 30 minutos",
        dia: "sabado",
        horario: "12:15",
        detalle: "Comienza y termina en la entrada principal de la catedral. Incluye la Cámara Santa.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-catedral-oviedo/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por El Fontán o por la plaza de la Catedral?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2027-01-01",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "Empieza el año con sidrerías, plazas y un domingo sin prisas en Oviedo.",
    fecha_ida: "2027-01-01",
    fecha_vuelta: "2027-01-03",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "21:05",
      llegada: "22:15",
      aerolinea: "Air Europa (UX7404)"
    },
    precio_vuelos: 70.5,
    alojamiento: {
      nombre: "Uría 25 rooms",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 117,
      nota: "Tarifa no reembolsable. El alojamiento indica una condición por daños de hasta 1.000 € y solicita el pago antes de la llegada por transferencia.",
      booking_path: "es/habitaciones-con-bano-incorporado-uria-25"
    },
    plan: {
      viernes: "Aterriza a las 11:10 y ve a Oviedo en autobús o taxi. Deja el equipaje en una consigna si hace falta y reserva dónde comer el día de Año Nuevo. Haz la entrada desde las 16:00 y da una vuelta por la plaza de la Escandalera y el Campo de San Francisco.",
      sabado: "A las 10:00, toma un café en la plaza del Fontán. A las 11:30, únete a la Visita guiada por Oviedo desde la plaza de Alfonso II el Casto y después come en una sidrería de la calle Gascona. A media tarde, atraviesa el Campo de San Francisco. Si prefieres ir por libre, enlaza El Fontán, la plaza del Ayuntamiento y la plaza de la Catedral a pie antes de comer.",
      domingo: "A media mañana, recorre el paseo de La Losa y vuelve al barrio de la estación para comer. Si prefieres el casco antiguo, pasea por Trascorrales antes de volver por la maleta. Sal hacia el aeropuerto sobre las 18:00 para el vuelo de las 21:05."
    },
    actividades: [
      {
        nombre: "Visita guiada por Oviedo",
        precio: 12,
        duracion: "2 horas",
        dia: "sabado",
        horario: "11:30",
        detalle: "Comienza en la plaza de Alfonso II el Casto. Recorrido a pie por el casco histórico.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-oviedo/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías por El Fontán o por la plaza de la Catedral?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-01-08",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "Málaga en enero, con dos mañanas en el centro y un paseo junto al mar.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "08:00",
      llegada: "09:05",
      aerolinea: "Ryanair (FR4716)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "08:50",
      llegada: "09:55",
      aerolinea: "Ryanair (FR4717)"
    },
    precio_vuelos: 59.29,
    alojamiento: {
      nombre: "Villa Alicia Guest House",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño compartido",
      precio: null,
      precio_doble: 140,
      nota: "Tarifa parcialmente reembolsable según las condiciones de la reserva.",
      booking_path: "es/villa-alicia-guest-house"
    },
    plan: {
      viernes: "Tras aterrizar a las 09:05, toma el Cercanías C1 hasta Centro-Alameda. Acuerda dónde dejar la maleta y sal a comer cerca de Atarazanas. Por la tarde, baja al Palmeral de las Sorpresas y recorre el Muelle Uno antes de ir a la habitación.",
      sabado: "A las 10:30, haz la Visita guiada por la Alcazaba y el teatro romano. Al terminar el recorrido de vuelta al centro, date tiempo para comer en las calles que rodean la plaza de la Merced. A las 16:00, recorre el Paseo del Parque y sigue hacia la Farola. Si vas por libre, mira el teatro desde calle Alcazabilla y sigue por la plaza del Obispo antes de comer.",
      domingo: "Con el vuelo a las 08:50, deja el equipaje listo la noche anterior. Reserva un taxi o consulta el primer Cercanías de la línea C1 para llegar a la terminal hacia las 06:50. Desayuna en el aeropuerto."
    },
    actividades: [
      {
        nombre: "Visita guiada por la alcazaba y el teatro romano",
        precio: 20,
        duracion: "1 hora y 30 minutos a 1 hora y 45 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Salida junto a la Pirámide de Cristal, en calle Alcazabilla. El recorrido termina de nuevo en el centro.",
        url: "https://www.civitatis.com/es/malaga/visita-alcazaba-teatro-romano/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con la vista desde la Alcazaba o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-23"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-01-15",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "Dos noches en Málaga con llegada el viernes a primera hora y regreso el domingo por la noche.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "08:00",
      llegada: "09:05",
      aerolinea: "Ryanair (FR4716)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "20:20",
      llegada: "21:25",
      aerolinea: "Ryanair (FR4723)"
    },
    precio_vuelos: 55.99,
    alojamiento: {
      nombre: "Málaga Lodge Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño compartido",
      precio: null,
      precio_doble: 100,
      nota: "Fianza reembolsable de 50 €. Acuerda con el alojamiento la entrega y recogida de llaves.",
      booking_path: "es/malaga-lodge"
    },
    plan: {
      viernes: "Tras aterrizar a las 09:05, coge el Cercanías C1 hasta Centro-Alameda. Acuerda la custodia del equipaje y toma un café en Atarazanas. Come cerca de la plaza de la Constitución y ve al alojamiento antes de cenar por la Victoria.",
      sabado: "A las 10:30, haz la Visita guiada por la Alcazaba y el teatro romano. Al terminar el recorrido de vuelta al centro, date tiempo para comer en las calles que rodean la plaza de la Merced. A media tarde, cruza el Palmeral de las Sorpresas hasta el Muelle Uno. Por libre, recorre la calle Alcazabilla y la plaza del Obispo por la mañana y conserva el paseo del puerto.",
      domingo: "Hacia las 10:00, pasea por la Malagueta y sigue por el paseo de Pablo Ruiz Picasso hacia los Baños del Carmen. Come por la zona y vuelve con tiempo para recoger el equipaje donde hayas acordado dejarlo. Sal hacia el aeropuerto sobre las 17:20 para el vuelo de las 20:20."
    },
    actividades: [
      {
        nombre: "Visita guiada por la alcazaba y el teatro romano",
        precio: 20,
        duracion: "1 hora y 30 minutos a 1 hora y 45 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Salida junto a la Pirámide de Cristal, en calle Alcazabilla. El recorrido termina de nuevo en el centro.",
        url: "https://www.civitatis.com/es/malaga/visita-alcazaba-teatro-romano/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con la vista desde la Alcazaba o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/milan-cathedral-and-piazza-del-duomo-with-people-v_nRFtoUWdk
  {
    slug: "milan-2027-01-15",
    ciudad: "Milán",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "MXP",
    foto: {
      url: "https://images.unsplash.com/photo-1766475341256-689f4f6ef4cf",
      autor: "Paulo De Jesus",
      pie: "La catedral de Milán y la Piazza del Duomo"
    },
    gancho: "Dos noches en Milán para recorrer Brera y subir a las terrazas del Duomo.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Milán-Malpensa",
      salida: "13:00",
      llegada: "15:15",
      aerolinea: "Wizz Air Malta (W46460)"
    },
    vuelta: {
      origen: "Milán-Malpensa",
      destino: "Madrid",
      salida: "06:30",
      llegada: "09:10",
      aerolinea: "Wizz Air Malta (W46311)"
    },
    precio_vuelos: 33,
    alojamiento: {
      nombre: "Hotel Mayorca",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño privado",
      precio: null,
      precio_doble: 139.2,
      nota: "Promoción pública. Consulta la penalización por cancelación en la tarifa seleccionada. Acuerda la salida de madrugada con recepción.",
      booking_path: "it/mayorca-milano"
    },
    plan: {
      viernes: "Aterriza en Malpensa a las 15:15 y toma el Malpensa Express a Milán. Deja el equipaje en el hotel y, si te queda la tarde, ve desde Susa hasta San Babila en metro. Cena por Porta Venezia o cerca del hotel si el traslado se alarga.",
      sabado: "A las 10:00, recorre Piazza Castello y mira el patio del Castello Sforzesco si está accesible. Cruza hacia el centro por Via Dante y come cerca de Cordusio hacia las 13:00. A las 15:15, haz el Tour por la Catedral de Milán + Terrazas. Tras la visita, ve a Brera para el aperitivo. Por libre, recorre la Galleria Vittorio Emanuele II y la Piazza del Duomo antes de ir a Brera.",
      domingo: "Acuerda la salida con el alojamiento y reserva un taxi la víspera para llegar a Malpensa hacia las 04:30. El vuelo sale a las 06:30."
    },
    actividades: [
      {
        nombre: "Tour por la Catedral de Milán + Terrazas",
        precio: 61,
        duracion: "2 horas",
        dia: "sabado",
        horario: "15:15",
        detalle: "Modalidad con guía también en las terrazas. Civitatis indica la tienda Mondadori Duomo como punto de encuentro y avisa de que puede variar según la sesión. La visita termina en el entorno del Duomo.",
        url: "https://www.civitatis.com/es/milan/tour-catedral-milan-terrazas/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Subirías al Duomo o dedicarías la tarde a Brera?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/a-city-street-lined-with-palm-trees-and-buildings--wFSmzjkEBA
  {
    slug: "las-palmas-de-gran-canaria-2027-01-15",
    ciudad: "Las Palmas de Gran Canaria",
    emoji: "🇪🇸",
    pais: "España",
    iata: "LPA",
    foto: {
      url: "https://images.unsplash.com/photo-1677174629923-a8d03c038b9b",
      autor: "Liga Brolisa",
      pie: "Una calle de Las Palmas de Gran Canaria flanqueada por palmeras"
    },
    gancho: "Las Canteras el viernes y los patios de Vegueta el sábado.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Gran Canaria",
      salida: "06:25",
      llegada: "08:20",
      aerolinea: "Iberia (IB1601)"
    },
    vuelta: {
      origen: "Gran Canaria",
      destino: "Madrid",
      salida: "06:50",
      llegada: "10:40",
      aerolinea: "Iberia (IB1630)"
    },
    precio_vuelos: 73.5,
    alojamiento: {
      nombre: "Casa Andrea",
      tipo: "alojamiento",
      habitacion: "Habitación triple de uso privado para dos",
      precio: null,
      precio_doble: 120,
      nota: "Entrada de 15:00 a 18:00. Acuerda con el alojamiento la devolución de llaves antes de su horario habitual de salida.",
      booking_path: "es/casa-andrea-las-palmas-de-gran-canaria1"
    },
    plan: {
      viernes: "Tras aterrizar a las 08:20, toma la guagua 60 hacia Las Palmas. Deja el equipaje en una consigna si hace falta y empieza por Las Canteras, entre Playa Chica y La Puntilla. Come por el paseo y vuelve a Casa Andrea para entrar entre las 15:00 y las 18:00.",
      sabado: "Hacia las 10:30, recorre los soportales de la calle Mayor de Triana. A las 12:30, haz la Visita guiada por el barrio de Vegueta. Al terminar en Santa Ana, come en Vegueta y visita el entorno de la Casa de Colón. Por libre, une el Gabinete Literario, la plaza del Espíritu Santo y la plaza de Santa Ana a pie.",
      domingo: "Con el vuelo a las 06:50, deja la devolución de llaves resuelta el sábado y reserva un taxi que te lleve a la terminal hacia las 04:50."
    },
    actividades: [
      {
        nombre: "Visita guiada por el barrio de Vegueta",
        precio: 9,
        duracion: "1 hora y 30 minutos",
        dia: "sabado",
        horario: "12:30",
        detalle: "Salida junto a la entrada de la Tasca La Picadita. La visita a pie termina en la plaza de Santa Ana.",
        url: "https://www.civitatis.com/es/las-palmas-de-gran-canaria/visita-guiada-barrio-vegueta/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Empezarías el fin de semana en Las Canteras o en Vegueta?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/coliseum-italy-s87bBFZviAU
  {
    slug: "roma-2027-01-22",
    ciudad: "Roma",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "FCO",
    foto: {
      url: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b",
      autor: "Mathew Schwartz",
      pie: "El Coliseo de Roma"
    },
    gancho: "Roma a pie en un sábado, del Coliseo al Trastevere.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Roma-Fiumicino",
      salida: "20:40",
      llegada: "23:10",
      aerolinea: "Wizz Air Malta (W46014)"
    },
    vuelta: {
      origen: "Roma-Fiumicino",
      destino: "Madrid",
      salida: "06:00",
      llegada: "08:40",
      aerolinea: "Wizz Air Malta (W46011)"
    },
    precio_vuelos: 51.5,
    alojamiento: {
      nombre: "Hotel Planet",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 141.5,
      nota: "La tarifa consultada admite cancelación gratuita en el plazo indicado en Booking. Recepción 24 horas. Avisa de la llegada nocturna.",
      booking_path: "it/hotelplanet"
    },
    plan: {
      viernes: "Aterriza a las 23:10 en Fiumicino. Avisa de la hora de llegada y ve directamente al Hotel Planet, junto a Termini. Deja el paseo para el sábado.",
      sabado: "Hacia las 09:30, empieza por el Coliseo y sigue por Via dei Fori Imperiali hasta el Campidoglio. Come en Monti hacia las 13:00. A las 17:00, haz la Visita guiada por el Trastevere y el barrio judío desde la plaza Trilussa. Al terminar cerca de Campo de’ Fiori, quédate a cenar por allí. Por libre, cruza el Ponte Sisto, recorre Santa Maria in Trastevere y vuelve por la isla Tiberina.",
      domingo: "Con el vuelo a las 06:00, reserva el taxi la víspera para estar en Fiumicino hacia las 04:00. Sal con el equipaje listo y deja el desayuno para la terminal."
    },
    actividades: [
      {
        nombre: "Visita guiada por el Trastevere y el barrio judío",
        precio: 27,
        duracion: "3 horas",
        dia: "sabado",
        horario: "17:00",
        detalle: "Empieza en la plaza Trilussa, en el Trastevere, y termina en Santa Barbara dei Librai, junto a Campo de’ Fiori.",
        url: "https://www.civitatis.com/es/roma/visita-guiada-barrio-judio/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Qué prefieres recorrer a pie, el Foro o el Trastevere?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-11"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-01-29",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "El último fin de semana de enero entre la Alcazaba, el puerto y la Malagueta.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "08:00",
      llegada: "09:05",
      aerolinea: "Ryanair (FR4716)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "20:20",
      llegada: "21:25",
      aerolinea: "Ryanair (FR4723)"
    },
    precio_vuelos: 59.29,
    alojamiento: {
      nombre: "Málaga Lodge Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño compartido",
      precio: null,
      precio_doble: 100,
      nota: "Fianza reembolsable de 50 €. Acuerda con el alojamiento la entrega y recogida de llaves.",
      booking_path: "es/malaga-lodge"
    },
    plan: {
      viernes: "Tras aterrizar a las 09:05, toma el Cercanías C1 hacia el centro y deja el equipaje donde hayas acordado. Empieza por los puestos de Atarazanas si están abiertos y come en el entorno de la Alameda. A media tarde, sube hacia la basílica de la Victoria y cena por la plaza de la Merced.",
      sabado: "A las 10:30, haz la Visita guiada por la Alcazaba y el teatro romano. Al terminar el recorrido de vuelta al centro, date tiempo para comer en las calles que rodean la plaza de la Merced. Hacia las 16:00, atraviesa el Soho y asómate a la desembocadura del Guadalmedina. Por libre, recorre la calle Alcazabilla, la plaza del Obispo y el Paseo del Parque.",
      domingo: "Hacia las 10:00, pasea por la Malagueta y sigue por el paseo de Pablo Ruiz Picasso hacia los Baños del Carmen. Come por la zona y vuelve con tiempo para recoger el equipaje donde hayas acordado dejarlo. Sal hacia el aeropuerto sobre las 17:20 para el vuelo de las 20:20."
    },
    actividades: [
      {
        nombre: "Visita guiada por la alcazaba y el teatro romano",
        precio: 20,
        duracion: "1 hora y 30 minutos a 1 hora y 45 minutos",
        dia: "sabado",
        horario: "10:30",
        detalle: "Salida junto a la Pirámide de Cristal, en calle Alcazabilla. El recorrido termina de nuevo en el centro.",
        url: "https://www.civitatis.com/es/malaga/visita-alcazaba-teatro-romano/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Te quedas con la vista desde la Alcazaba o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-12"
  },
  // Fotografía original y licencia: https://unsplash.com/photos/milan-cathedral-and-piazza-del-duomo-with-people-v_nRFtoUWdk
  {
    slug: "milan-2027-01-29",
    ciudad: "Milán",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "MXP",
    foto: {
      url: "https://images.unsplash.com/photo-1766475341256-689f4f6ef4cf",
      autor: "Paulo De Jesus",
      pie: "La catedral de Milán y la Piazza del Duomo"
    },
    gancho: "Milán en dos noches, con el Duomo y los canales de Navigli.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Milán-Malpensa",
      salida: "13:00",
      llegada: "15:15",
      aerolinea: "Wizz Air Malta (W46460)"
    },
    vuelta: {
      origen: "Milán-Malpensa",
      destino: "Madrid",
      salida: "06:30",
      llegada: "09:10",
      aerolinea: "Wizz Air Malta (W46311)"
    },
    precio_vuelos: 35.5,
    alojamiento: {
      nombre: "Guest House Minas",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño propio",
      precio: null,
      precio_doble: 179.2,
      nota: "Tarifa no reembolsable. Sigue las instrucciones del alojamiento para la entrada y avisa de que saldrás de madrugada.",
      booking_path: "it/minas-hostel"
    },
    plan: {
      viernes: "Después de aterrizar a las 15:15, toma el Malpensa Express y ve al alojamiento a dejar el equipaje. Si tienes margen, recorre la Darsena y cena junto al Naviglio Grande. Si llegas tarde, cena por el barrio de Porta Vittoria.",
      sabado: "A las 10:00, recorre Piazza Castello y mira el patio del Castello Sforzesco si está accesible. Cruza hacia el centro por Via Dante y come cerca de Cordusio hacia las 13:00. A las 15:15, haz el Tour por la Catedral de Milán + Terrazas. Tras la visita, ve a Brera para el aperitivo. Por libre, recorre la Galleria Vittorio Emanuele II y la Piazza del Duomo antes de ir a Brera.",
      domingo: "Acuerda la salida con el alojamiento y reserva un taxi la víspera para llegar a Malpensa hacia las 04:30. El vuelo sale a las 06:30."
    },
    actividades: [
      {
        nombre: "Tour por la Catedral de Milán + Terrazas",
        precio: 61,
        duracion: "2 horas",
        dia: "sabado",
        horario: "15:15",
        detalle: "Modalidad con guía también en las terrazas. Civitatis indica la tienda Mondadori Duomo como punto de encuentro y avisa de que puede variar según la sesión. La visita termina en el entorno del Duomo.",
        url: "https://www.civitatis.com/es/milan/tour-catedral-milan-terrazas/",
        incluida: false
      }
    ],
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón abre una búsqueda de vuelos para las mismas fechas y aeropuertos."
    ],
    pregunta: "¿Subirías al Duomo o dedicarías la tarde a Brera?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-12"
  },
  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=ACE&dateOut=2026-12-18&tpOriginIata=MAD&tpDestinationIata=ACE&tpStartDate=2026-12-18&dateIn=2026-12-20&tpEndDate=2026-12-20&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-scenic-promenade-with-palm-trees-and-ocean-view-wc2MAjJURXc
  {
    slug: "arrecife-2026-12-18",
    ciudad: "Arrecife",
    emoji: "🇪🇸",
    pais: "España",
    iata: "ACE",
    foto: {
      url: "https://images.unsplash.com/photo-1761316869159-15cfb5886380",
      autor: "Linda Gerbec",
      pie: "Paseo marítimo de Arrecife bordeado de palmeras"
    },
    gancho: "Un fin de semana en Arrecife entre el Charco de San Ginés, el paseo marítimo y los castillos de la costa.",
    fecha_ida: "2026-12-18",
    fecha_vuelta: "2026-12-20",
    ida: {
      origen: "Madrid",
      destino: "Lanzarote",
      salida: "06:20",
      llegada: "08:05",
      aerolinea: "Ryanair (FR2015)"
    },
    vuelta: {
      origen: "Lanzarote",
      destino: "Madrid",
      salida: "08:35",
      llegada: "12:10",
      aerolinea: "Ryanair (FR2018)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hostal San Ginés",
      tipo: "alojamiento",
      habitacion: "Habitación doble o twin con baño privado",
      precio: null,
      precio_doble: 130,
      nota: "Cancelación gratuita hasta el 15 de diciembre.",
      booking_path: "es/pension-san-gines"
    },
    plan: {
      viernes: "Pasea alrededor del Charco de San Ginés y recorre el centro.",
      sabado: "Camina por la avenida marítima hasta el Castillo de San José y vuelve por la costa.",
      domingo: "Sal temprano hacia el aeropuerto de Lanzarote."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con el Charco o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/hbcvphtm29
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-with-a-body-of-water-in-the-background-5tq-orrVVuI
  {
    slug: "ibiza-2027-01-08",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza"
    },
    gancho: "Dos noches entre las murallas de Ibiza y la bahía de Sant Antoni.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "07:10",
      llegada: "08:25",
      aerolinea: "Iberia Express (I21691)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 49,
    alojamiento: {
      nombre: "AzuLine Hostal Dinamarca",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 92.3,
      nota: "Tarifa no reembolsable. Fianza reembolsable de 100 €.",
      booking_path: "es/hostal-dinamarca"
    },
    plan: {
      viernes: "Pasea por el puerto de Ibiza y recorre Dalt Vila.",
      sabado: "Dedica el día a Sant Antoni de Portmany y a su paseo junto a la bahía.",
      domingo: "Da un último paseo por la isla antes de regresar a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Dalt Vila o la bahía de Sant Antoni?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=RAK&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=RAK&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-crowd-of-people-in-a-city-square-HcW3qvCaYBc
  {
    slug: "marrakech-2027-01-15",
    ciudad: "Marrakech",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "RAK",
    foto: {
      url: "https://images.unsplash.com/photo-1664346288114-ee72907d2c52",
      autor: "Polina Kocheva",
      pie: "La plaza Jemaa el-Fna, en la medina de Marrakech"
    },
    gancho: "Dos noches cerca de Jemaa el-Fna, con un sábado entero para caminar por la medina.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Marrakech",
      salida: "20:25",
      llegada: "21:30",
      aerolinea: "Ryanair (FR6721)"
    },
    vuelta: {
      origen: "Marrakech",
      destino: "Madrid",
      salida: "05:55",
      llegada: "09:00",
      aerolinea: "Ryanair (FR6722)"
    },
    precio_vuelos: 39.98,
    alojamiento: {
      nombre: "Hotel Atlas",
      tipo: "hotel",
      habitacion: "Habitación doble Deluxe con baño privado",
      precio: null,
      precio_doble: 104.5,
      nota: "Tarifa no reembolsable. Comunica al hotel la hora de llegada.",
      booking_path: "ma/hotel-atlas"
    },
    plan: {
      viernes: "Trasládate al hotel e instala el equipaje antes de dar un paseo por Jemaa el-Fna, si el horario lo permite.",
      sabado: "Recorre la medina, los zocos y el entorno de la Kutubía.",
      domingo: "Sal de madrugada hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por Jemaa el-Fna o por los zocos?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=OPO&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=OPO&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-view-of-a-city-and-a-harbor-Ts4LdVLNrrQ
  {
    slug: "oporto-2027-01-15",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1709314711411-d547682cc93f",
      autor: "Dmitry Romanoff",
      pie: "Oporto y el río Duero vistos desde lo alto"
    },
    gancho: "Un fin de semana junto al Duero, entre la Ribeira y los miradores de Vila Nova de Gaia.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Oporto",
      salida: "09:05",
      llegada: "09:25",
      aerolinea: "Ryanair (FR5482)"
    },
    vuelta: {
      origen: "Oporto",
      destino: "Madrid",
      salida: "12:20",
      llegada: "14:35",
      aerolinea: "Ryanair (FR573)"
    },
    precio_vuelos: 67.98,
    alojamiento: {
      nombre: "GuestHouse Belo Horizonte",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 87,
      nota: "Cancelación gratuita hasta el 13 de enero.",
      booking_path: "pt/residencial-belo-horizonte"
    },
    plan: {
      viernes: "Baja a la Ribeira y cruza el puente de Don Luis I.",
      sabado: "Recorre el centro histórico, la estación de São Bento y los miradores de Gaia.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Prefieres ver el Duero desde Oporto o desde Gaia?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-01-15",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Dos noches en Palma entre La Seu, el casco antiguo y el paseo marítimo.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "11:25",
      llegada: "12:55",
      aerolinea: "Ryanair (FR2054)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Horizonte",
      tipo: "hotel",
      habitacion: "Habitación doble pequeña con dos camas",
      precio: null,
      precio_doble: 130.04,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/horizonte"
    },
    plan: {
      viernes: "Pasea por Santa Catalina y el paseo marítimo.",
      sabado: "Recorre La Seu, el Parc de la Mar y las calles del casco antiguo.",
      domingo: "Según la hora de vuelta, pasea por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=BIO.AIRPORT&depart=2027-01-15&return=2027-01-17&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-46125bf9f4531e7c
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-15",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Un fin de semana en Bilbao para caminar junto a la ría y recorrer el Casco Viejo.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "22:10",
      llegada: "23:15",
      aerolinea: "Iberia (IB441)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "13:15",
      llegada: "14:25",
      aerolinea: "Iberia (IB434)"
    },
    precio_vuelos: 60,
    alojamiento: {
      nombre: "Zubia Urban Rooms",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 120,
      nota: "Cancelación gratuita hasta el 8 de enero. Coordina el registro automático con el alojamiento al menos cinco días antes de llegar.",
      booking_path: "es/pension-zubia"
    },
    plan: {
      viernes: "Tras llegar, pasea por el centro si el horario lo permite.",
      sabado: "Recorre el Casco Viejo y sigue la ría hasta el Guggenheim y el puente de La Salve.",
      domingo: "Pasea por el Arenal o desayuna en el centro antes del traslado al aeropuerto."
    },
    pregunta: "¿Casco Viejo o paseo por la ría?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=FCO&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=FCO&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/coliseum-italy-s87bBFZviAU
  {
    slug: "roma-2027-01-15",
    ciudad: "Roma",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "FCO",
    foto: {
      url: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b",
      autor: "Mathew Schwartz",
      pie: "El Coliseo de Roma"
    },
    gancho: "Dos noches en Roma y un sábado para caminar entre plazas y ruinas antiguas.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Roma-Fiumicino",
      salida: "10:25",
      llegada: "12:50",
      aerolinea: "Ryanair (FR9674)"
    },
    vuelta: {
      origen: "Roma-Fiumicino",
      destino: "Madrid",
      salida: "06:25",
      llegada: "09:00",
      aerolinea: "Ryanair (FR2437)"
    },
    precio_vuelos: 67.33,
    alojamiento: {
      nombre: "Domus Conte by Local Domus",
      tipo: "alojamiento",
      habitacion: "Habitación triple superior para dos",
      precio: null,
      precio_doble: 124.98,
      nota: "Promoción pública para principios de 2027. Tarifa no reembolsable.",
      booking_path: "it/domus-conte"
    },
    plan: {
      viernes: "Trasládate al alojamiento. Si llegas de día, pasea por el barrio antes de cenar.",
      sabado: "Recorre el entorno del Coliseo, el Foro y las plazas del centro histórico.",
      domingo: "Sal de madrugada hacia Fiumicino para el vuelo de regreso."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por el Coliseo o por las plazas del centro?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=VCE&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=VCE&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/venice-grand-canal-KDXVBpPkRxA
  {
    slug: "venecia-2027-01-15",
    ciudad: "Venecia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "VCE",
    foto: {
      url: "https://images.unsplash.com/photo-1537211269814-6b059ef72fbb",
      autor: "Kym Ellis",
      pie: "Edificios junto al Gran Canal de Venecia"
    },
    gancho: "Dos noches en Venecia con alojamiento en el barrio de Castello.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Venecia-Marco Polo",
      salida: "09:30",
      llegada: "12:00",
      aerolinea: "Ryanair (FR1206)"
    },
    vuelta: {
      origen: "Venecia-Marco Polo",
      destino: "Madrid",
      salida: "06:25",
      llegada: "09:05",
      aerolinea: "Ryanair (FR1207)"
    },
    precio_vuelos: 56.9,
    alojamiento: {
      nombre: "Venice Rainbow Apartments BIENNALE",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 138.18,
      nota: "Tarifa no reembolsable. Coordina con el alojamiento la salida de madrugada.",
      booking_path: "it/venice-rainbow-apartments-biennale"
    },
    plan: {
      viernes: "Tras llegar, recorre la zona de la Biennale y la Via Garibaldi.",
      sabado: "Camina del puente de Rialto a San Marcos y sigue por los canales de Castello.",
      domingo: "Coordina la salida de madrugada y toma el traslado al aeropuerto Marco Polo."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Rialto, San Marcos o los canales de Castello?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/93p7muv7c5
  // Fotografía original y licencia: https://unsplash.com/photos/a-beautiful-cityscape-of-lisbon-portugal-under-a-blue-sky-M0ywxxUOIkE
  {
    slug: "lisboa-2027-01-15",
    ciudad: "Lisboa",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "LIS",
    foto: {
      url: "https://images.unsplash.com/photo-1744580162134-b9b64645f7c8",
      autor: "Get Golden Visa",
      pie: "Tejados de Alfama y el Panteón Nacional de Lisboa"
    },
    gancho: "Dos noches en Lisboa para subir a los miradores y recorrer Alfama a pie.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Lisboa",
      salida: "10:20",
      llegada: "10:45",
      aerolinea: "TAP Portugal (TP1011)"
    },
    vuelta: {
      origen: "Lisboa",
      destino: "Madrid",
      salida: "08:00",
      llegada: "10:15",
      aerolinea: "Air Europa (UX1152)"
    },
    precio_vuelos: 70.5,
    alojamiento: {
      nombre: "R & Freud Guest House",
      tipo: "alojamiento",
      habitacion: "Habitación doble con dos camas y baño privado",
      precio: null,
      precio_doble: 106,
      nota: "Promoción pública de duración limitada. Cancelación gratuita hasta el 12 de enero.",
      booking_path: "pt/ritz-amp-freud-b-amp-b"
    },
    plan: {
      viernes: "Pasea por Estrela y baja hacia el centro cuando dejes el equipaje.",
      sabado: "Recorre Alfama, la Baixa y la Praça do Comércio.",
      domingo: "Deja margen para el traslado al aeropuerto antes del vuelo de la mañana."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Alfama o los miradores?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-22&return=2027-01-24&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-e5ddc078c1092df9
  // Fotografía original y licencia: https://unsplash.com/photos/wet-street-lined-with-trees-and-shops-after-rain-ImwipaeWZcA
  {
    slug: "oviedo-2027-01-22",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1765100214419-5cf92d9bb647",
      autor: "Vitalii Kyktov",
      pie: "Una calle peatonal arbolada de Oviedo tras la lluvia"
    },
    gancho: "Un fin de semana para recorrer Oviedo, cenar en una sidrería y subir al Naranco.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "17:30",
      llegada: "18:35",
      aerolinea: "Volotea (V73593)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 47.5,
    alojamiento: {
      nombre: "Uría 25 rooms",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 117,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/habitaciones-con-bano-incorporado-uria-25"
    },
    plan: {
      viernes: "Pasea por la calle Uría y cena en el casco antiguo.",
      sabado: "Recorre el entorno de la catedral, el Campo de San Francisco y el monte Naranco.",
      domingo: "Desayuna en el centro y sal hacia el aeropuerto de Asturias."
    },
    pregunta: "¿Con qué empezarías en Oviedo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=AGP&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=AGP&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-obKiLN1PNy4
  {
    slug: "malaga-2027-01-22",
    ciudad: "Málaga",
    emoji: "🇪🇸",
    pais: "España",
    iata: "AGP",
    foto: {
      url: "https://images.unsplash.com/photo-1615839130954-b17c99090b17",
      autor: "Fernando Távora",
      pie: "Vista de Málaga y su puerto desde la Alcazaba"
    },
    gancho: "Un fin de semana de paseos entre el centro de Málaga, la Alcazaba y el puerto.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Málaga",
      salida: "08:00",
      llegada: "09:05",
      aerolinea: "Ryanair (FR4716)"
    },
    vuelta: {
      origen: "Málaga",
      destino: "Madrid",
      salida: "20:20",
      llegada: "21:25",
      aerolinea: "Ryanair (FR4723)"
    },
    precio_vuelos: 55.99,
    alojamiento: {
      nombre: "Málaga Lodge Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño compartido",
      precio: null,
      precio_doble: 100,
      nota: "Cancelación gratuita hasta el 19 de enero. Fianza reembolsable de 50 €.",
      booking_path: "es/malaga-lodge"
    },
    plan: {
      viernes: "Recorre el centro y pasea por el puerto.",
      sabado: "Sube hacia Gibralfaro y baja por el entorno de la Alcazaba y el teatro romano.",
      domingo: "Pasea por la Malagueta antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Prefieres el mirador de Gibralfaro o el paseo marítimo?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/rrfkyzvbpm
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-22",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Un fin de semana en Bilbao para caminar junto a la ría y recorrer el Casco Viejo.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "21:35",
      llegada: "22:45",
      aerolinea: "Iberia (IB440)"
    },
    precio_vuelos: 60,
    alojamiento: {
      nombre: "Zubia Urban Rooms",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 120,
      nota: "Cancelación gratuita hasta el 15 de enero.",
      booking_path: "es/pension-zubia"
    },
    plan: {
      viernes: "Tras llegar, pasea por el centro si el horario lo permite.",
      sabado: "Recorre el Casco Viejo y sigue la ría hasta el Guggenheim y el puente de La Salve.",
      domingo: "Pasea por el Arenal o desayuna en el centro antes del traslado al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Casco Viejo o paseo por la ría?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-01-22",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Dos noches en Palma entre La Seu, el casco antiguo y el paseo marítimo.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:05",
      llegada: "23:35",
      aerolinea: "Ryanair (FR403)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Eurostars Marivent",
      tipo: "hotel",
      habitacion: "Habitación doble con dos camas y balcón",
      precio: null,
      precio_doble: 165.32,
      nota: "Tarifa pública promocional y no reembolsable.",
      booking_path: "es/mirablau-palma"
    },
    plan: {
      viernes: "Pasea por Santa Catalina y el paseo marítimo.",
      sabado: "Recorre La Seu, el Parc de la Mar y las calles del casco antiguo.",
      domingo: "Según la hora de vuelta, pasea por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-17"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=VCE&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=VCE&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/venice-grand-canal-KDXVBpPkRxA
  {
    slug: "venecia-2027-01-22",
    ciudad: "Venecia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "VCE",
    foto: {
      url: "https://images.unsplash.com/photo-1537211269814-6b059ef72fbb",
      autor: "Kym Ellis",
      pie: "Edificios junto al Gran Canal de Venecia"
    },
    gancho: "Dos noches en Venecia con alojamiento en el barrio de Castello.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Venecia-Marco Polo",
      salida: "09:30",
      llegada: "12:00",
      aerolinea: "Ryanair (FR1206)"
    },
    vuelta: {
      origen: "Venecia-Marco Polo",
      destino: "Madrid",
      salida: "06:25",
      llegada: "09:05",
      aerolinea: "Ryanair (FR1207)"
    },
    precio_vuelos: 69.65,
    alojamiento: {
      nombre: "Venice Rainbow Apartments BIENNALE",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 138.18,
      nota: "Tarifa no reembolsable. Coordina con el alojamiento la salida de madrugada.",
      booking_path: "it/venice-rainbow-apartments-biennale"
    },
    plan: {
      viernes: "Tras llegar, recorre la zona de la Biennale y la Via Garibaldi.",
      sabado: "Camina del puente de Rialto a San Marcos y sigue por los canales de Castello.",
      domingo: "Coordina la salida de madrugada y toma el traslado al aeropuerto Marco Polo."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Rialto, San Marcos o los canales de Castello?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=TRN&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=TRN&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/mole-antonelliana-skyline-in-turin-Mhd3lzFRWzc
  {
    slug: "turin-2027-01-22",
    ciudad: "Turín",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "TRN",
    foto: {
      url: "https://images.unsplash.com/photo-1789899113014-0c022526a0de",
      autor: "Tim Altmann",
      pie: "La Mole Antonelliana sobre los tejados de Turín al atardecer"
    },
    gancho: "Dos noches en Turín entre soportales, plazas y vistas de la Mole Antonelliana.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Turín",
      salida: "18:20",
      llegada: "20:25",
      aerolinea: "Ryanair (FR5897)"
    },
    vuelta: {
      origen: "Turín",
      destino: "Madrid",
      salida: "12:55",
      llegada: "15:10",
      aerolinea: "Ryanair (FR5898)"
    },
    precio_vuelos: 64.84,
    alojamiento: {
      nombre: "Hotel Royal Torino Centro Congressi",
      tipo: "hotel",
      habitacion: "Habitación doble económica con baño privado",
      precio: null,
      precio_doble: 154.08,
      nota: "Promoción pública para principios de 2027. Tarifa no reembolsable.",
      booking_path: "it/royal-torino"
    },
    plan: {
      viernes: "Deja el equipaje y cena en Turín.",
      sabado: "Recorre Piazza Castello, Piazza San Carlo y el entorno de la Mole Antonelliana.",
      domingo: "Da un paseo corto por el centro antes de salir al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por los soportales de Via Roma o por la Mole?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=TNG&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=TNG&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/black-and-white-cityscape-with-cloudy-sky-NzL_69EXMTg
  {
    slug: "tanger-2027-01-29",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1757946710793-5c1b2356e2da",
      autor: "Richard Vanlerberghe",
      pie: "Tejados de la medina de Tánger y el mar, en blanco y negro"
    },
    gancho: "Dos noches entre el Gran Zoco, la kasbah y el paseo marítimo de Tánger.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "06:45",
      llegada: "07:15",
      aerolinea: "Ryanair (FR7467)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 49.61,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      nota: "Cancelación gratuita hasta el 28 de enero.",
      booking_path: "ma/work-amp-stay"
    },
    plan: {
      viernes: "Pasea por la medina y el Gran Zoco tras dejar el equipaje.",
      sabado: "Sube a la kasbah y recorre la bahía.",
      domingo: "Sal temprano hacia el aeropuerto para el vuelo de vuelta."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con la kasbah o con el Gran Zoco?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=RAK&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=RAK&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/a-large-crowd-of-people-in-a-city-square-HcW3qvCaYBc
  {
    slug: "marrakech-2027-01-29",
    ciudad: "Marrakech",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "RAK",
    foto: {
      url: "https://images.unsplash.com/photo-1664346288114-ee72907d2c52",
      autor: "Polina Kocheva",
      pie: "La plaza Jemaa el-Fna, en la medina de Marrakech"
    },
    gancho: "Dos noches cerca de Jemaa el-Fna, con un sábado entero para caminar por la medina.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Marrakech",
      salida: "20:25",
      llegada: "21:30",
      aerolinea: "Ryanair (FR6721)"
    },
    vuelta: {
      origen: "Marrakech",
      destino: "Madrid",
      salida: "05:55",
      llegada: "09:00",
      aerolinea: "Ryanair (FR6722)"
    },
    precio_vuelos: 41.85,
    alojamiento: {
      nombre: "Hotel Atlas",
      tipo: "hotel",
      habitacion: "Habitación doble estándar con baño compartido",
      precio: null,
      precio_doble: 61.38,
      nota: "Tarifa no reembolsable. Comunica al hotel la hora de llegada.",
      booking_path: "ma/hotel-atlas"
    },
    plan: {
      viernes: "Trasládate al hotel e instala el equipaje antes de dar un paseo por Jemaa el-Fna, si el horario lo permite.",
      sabado: "Recorre la medina, los zocos y el entorno de la Kutubía.",
      domingo: "Sal de madrugada hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por Jemaa el-Fna o por los zocos?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/cathedral-of-santa-maria-in-palma-JbgVvN7fiUI
  {
    slug: "palma-de-mallorca-2027-01-29",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1793013776525-dc2679c3cb34",
      autor: "Jeffrey Eisen",
      pie: "La catedral gótica de Santa María de Palma"
    },
    gancho: "Dos noches en Palma entre La Seu, el casco antiguo y el paseo marítimo.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:05",
      llegada: "23:35",
      aerolinea: "Ryanair (FR403)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Horizonte",
      tipo: "hotel",
      habitacion: "Habitación doble con dos camas",
      precio: null,
      precio_doble: 177.6,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/horizonte"
    },
    plan: {
      viernes: "Pasea por Santa Catalina y el paseo marítimo.",
      sabado: "Recorre La Seu, el Parc de la Mar y las calles del casco antiguo.",
      domingo: "Según la hora de vuelta, pasea por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/px3g8n5rug
  // Fotografía original y licencia: https://unsplash.com/photos/guggenheim-museum-bilbao-and-la-salve-bridge-kdkqA1313Es
  {
    slug: "bilbao-2027-01-29",
    ciudad: "Bilbao",
    emoji: "🇪🇸",
    pais: "España",
    iata: "BIO",
    foto: {
      url: "https://images.unsplash.com/photo-1793964323757-644550c56db6",
      autor: "Ludovic Delot",
      pie: "El Museo Guggenheim Bilbao junto al puente de La Salve"
    },
    gancho: "Un fin de semana en Bilbao para caminar junto a la ría y recorrer el Casco Viejo.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Bilbao",
      salida: "07:25",
      llegada: "08:30",
      aerolinea: "Iberia (IB429)"
    },
    vuelta: {
      origen: "Bilbao",
      destino: "Madrid",
      salida: "13:15",
      llegada: "14:25",
      aerolinea: "Iberia (IB434)"
    },
    precio_vuelos: 59.5,
    alojamiento: {
      nombre: "Zubia Urban Rooms",
      tipo: "alojamiento",
      habitacion: "Habitación privada con dos camas y baño compartido",
      precio: null,
      precio_doble: 120,
      nota: "Cancelación gratuita hasta el 22 de enero.",
      booking_path: "es/pension-zubia"
    },
    plan: {
      viernes: "Tras llegar, pasea por el centro si el horario lo permite.",
      sabado: "Recorre el Casco Viejo y sigue la ría hasta el Guggenheim y el puente de La Salve.",
      domingo: "Pasea por el Arenal o desayuna en el centro antes del traslado al aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Booking.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Casco Viejo o paseo por la ría?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=DUB&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=DUB&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  // Fotografía original y licencia: https://unsplash.com/photos/hapenny-bridge-over-river-liffey-dublin-5snAYPZo8oQ
  {
    slug: "dublin-2027-01-29",
    ciudad: "Dublín",
    emoji: "🇮🇪",
    pais: "Irlanda",
    iata: "DUB",
    foto: {
      url: "https://images.unsplash.com/photo-1792523214654-1595b93fca49",
      autor: "Dimitry Anikin",
      pie: "El Ha’penny Bridge sobre el río Liffey al atardecer"
    },
    gancho: "Un fin de semana en Dublín entre las dos orillas del Liffey y el centro georgiano.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Dublín",
      salida: "07:50",
      llegada: "09:35",
      aerolinea: "Ryanair (FR11)"
    },
    vuelta: {
      origen: "Dublín",
      destino: "Madrid",
      salida: "09:10",
      llegada: "12:45",
      aerolinea: "Ryanair (FR7156)"
    },
    precio_vuelos: 65.42,
    alojamiento: {
      nombre: "ABC House",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 171,
      nota: "Tarifa no reembolsable.",
      booking_path: "ie/abc-house"
    },
    plan: {
      viernes: "Pasea por el Liffey y cruza el Ha’penny Bridge.",
      sabado: "Recorre los alrededores de Trinity College, Merrion Square y St Stephen’s Green.",
      domingo: "Sal temprano hacia el aeropuerto de Dublín."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por el río o por el Dublín georgiano?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/zsjkf4yrpq
  // Fotografía original y licencia: https://unsplash.com/photos/coliseum-italy-s87bBFZviAU
  {
    slug: "roma-2027-01-29",
    ciudad: "Roma",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "FCO",
    foto: {
      url: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b",
      autor: "Mathew Schwartz",
      pie: "El Coliseo de Roma"
    },
    gancho: "Dos noches en Roma y un sábado para caminar entre plazas y ruinas antiguas.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Roma-Fiumicino",
      salida: "21:55",
      llegada: "00:20",
      aerolinea: "Ryanair (FR9602)"
    },
    vuelta: {
      origen: "Roma-Fiumicino",
      destino: "Madrid",
      salida: "06:00",
      llegada: "08:40",
      aerolinea: "Wizz Air Malta (W46011)"
    },
    precio_vuelos: 63,
    alojamiento: {
      nombre: "Hotel Planet",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 141.5,
      nota: "Cancelación gratuita hasta el 15 de enero. Recepción 24 horas. Avisa de que llegarás de madrugada el sábado.",
      booking_path: "it/hotelplanet"
    },
    plan: {
      viernes: "Trasládate al alojamiento. Si llegas de día, pasea por el barrio antes de cenar.",
      sabado: "Recorre el entorno del Coliseo, el Foro y las plazas del centro histórico.",
      domingo: "Sal de madrugada hacia Fiumicino para el vuelo de regreso."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas.",
      "La ida despega el viernes y aterriza el sábado a las 00:20."
    ],
    pregunta: "¿Empezarías por el Coliseo o por las plazas del centro?",
    hashtags: [
      "Findeando",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-10"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2026-12-11&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2026-12-11&dateIn=2026-12-13&tpEndDate=2026-12-13&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "palma-de-mallorca-2026-12-11",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1779377751167-edcb6217a362",
      autor: "Lucas Klein",
      pie: "La catedral de Palma vista desde el paseo entre palmeras",
    },
    gancho: "Dos noches en Palma para recorrer el casco antiguo, la bahía y los patios de la ciudad.",
    fecha_ida: "2026-12-11",
    fecha_vuelta: "2026-12-13",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "09:25",
      llegada: "10:55",
      aerolinea: "Ryanair (FR2051)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "22:05",
      llegada: "23:35",
      aerolinea: "Ryanair (FR403)"
    },
    precio_vuelos: 46.07,
    alojamiento: {
      nombre: "Hesperia Mallorca",
      tipo: "hotel",
      habitacion: "Habitación doble Confort",
      precio: null,
      precio_doble: 192.82,
      nota: "Tarifa no reembolsable.",
      booking_path: "es/hesperiaciutatdemallorca"
    },
    plan: {
      viernes: "Pasea por el paseo marítimo y el barrio de Santa Catalina.",
      sabado: "Recorre el casco antiguo, La Seu, el Parc de la Mar y el paseo del Born.",
      domingo: "Según el horario del vuelo, da un último paseo por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "palmademallorca",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2026-12-18&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2026-12-18&dateIn=2026-12-20&tpEndDate=2026-12-20&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2026-12-18",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2026-12-18",
    fecha_vuelta: "2026-12-20",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "06:25",
      llegada: "07:45",
      aerolinea: "Ryanair (FR394)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 60.33,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 101.12,
      nota: "Cancelación gratuita hasta el 13 de diciembre, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2026-12-18&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2026-12-18&dateIn=2026-12-20&tpEndDate=2026-12-20&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "palma-de-mallorca-2026-12-18",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1779377751167-edcb6217a362",
      autor: "Lucas Klein",
      pie: "La catedral de Palma vista desde el paseo entre palmeras",
    },
    gancho: "Dos noches en Palma para recorrer el casco antiguo, la bahía y los patios de la ciudad.",
    fecha_ida: "2026-12-18",
    fecha_vuelta: "2026-12-20",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "09:25",
      llegada: "10:55",
      aerolinea: "Ryanair (FR2051)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "10:15",
      llegada: "11:45",
      aerolinea: "Ryanair (FR2062)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Colon",
      tipo: "hotel",
      habitacion: "Habitación doble o twin con baño privado",
      precio: null,
      precio_doble: 176.64,
      nota: "Tarifa no reembolsable. El alojamiento indica una fianza reembolsable de 100 €.",
      booking_path: "es/colon"
    },
    plan: {
      viernes: "Pasea por el paseo marítimo y el barrio de Santa Catalina.",
      sabado: "Recorre el casco antiguo, La Seu, el Parc de la Mar y el paseo del Born.",
      domingo: "Según el horario del vuelo, da un último paseo por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "palmademallorca",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-15"
  },

  // Vuelos consultados en Kiwi.com: https://kiwi.com/u/dm9hcmmrj4
  {
    slug: "ibiza-2026-12-25",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2026-12-25",
    fecha_vuelta: "2026-12-27",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "07:10",
      llegada: "08:25",
      aerolinea: "Iberia Express (I21691)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 50.5,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 131.12,
      nota: "Cancelación gratuita hasta el 20 de diciembre, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Kiwi.com para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-13"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-01&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-01&dateIn=2027-01-03&tpEndDate=2027-01-03&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-01",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-01",
    fecha_vuelta: "2027-01-03",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "06:25",
      llegada: "07:45",
      aerolinea: "Ryanair (FR394)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 73.15,
    alojamiento: {
      nombre: "AzuLine Hostal Dinamarca",
      tipo: "alojamiento",
      habitacion: "Habitación triple privada para dos",
      precio: null,
      precio_doble: 180.27,
      nota: "Tarifa no reembolsable. El alojamiento indica una fianza reembolsable de 100 €.",
      booking_path: "es/hostal-dinamarca"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas.",
      "El alojamiento está en Sant Antoni de Portmany. El total exacto comprobado para dos es de 326,57 €."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-08&return=2027-01-10&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-2d52d94abff674e8
  {
    slug: "oviedo-2027-01-08",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732872236888-65ed6653bcfb",
      autor: "David Vives",
      pie: "Panorámica de Oviedo con las montañas al fondo",
    },
    gancho: "Dos noches para recorrer el casco antiguo, sentarte en una sidrería y ver el prerrománico asturiano.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 48,
    alojamiento: {
      nombre: "Pensión Romero",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 93.6,
      nota: "Cancelación gratuita hasta el 1 de enero, según Booking.com.",
      booking_path: "es/hostal-romero-oviedo"
    },
    plan: {
      viernes: "Pasea por el centro de Oviedo y cena en una sidrería.",
      sabado: "Visita el casco histórico y el entorno de la catedral. Dedica la tarde al monte Naranco.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto de Asturias."
    },
    pregunta: "¿Prefieres el casco antiguo o el monte Naranco?",
    hashtags: [
      "Findeando",
      "oviedo",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=PMI&dateOut=2027-01-08&tpOriginIata=MAD&tpDestinationIata=PMI&tpStartDate=2027-01-08&dateIn=2027-01-10&tpEndDate=2027-01-10&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "palma-de-mallorca-2027-01-08",
    ciudad: "Palma de Mallorca",
    emoji: "🇪🇸",
    pais: "España",
    iata: "PMI",
    foto: {
      url: "https://images.unsplash.com/photo-1779377751167-edcb6217a362",
      autor: "Lucas Klein",
      pie: "La catedral de Palma vista desde el paseo entre palmeras",
    },
    gancho: "Dos noches en Palma para recorrer el casco antiguo, la bahía y los patios de la ciudad.",
    fecha_ida: "2027-01-08",
    fecha_vuelta: "2027-01-10",
    ida: {
      origen: "Madrid",
      destino: "Palma de Mallorca",
      salida: "12:55",
      llegada: "14:25",
      aerolinea: "Ryanair (FR2775)"
    },
    vuelta: {
      origen: "Palma de Mallorca",
      destino: "Madrid",
      salida: "08:05",
      llegada: "09:35",
      aerolinea: "Ryanair (FR2064)"
    },
    precio_vuelos: 36.98,
    alojamiento: {
      nombre: "Hotel Amic Colon",
      tipo: "hotel",
      habitacion: "Habitación doble o twin con baño privado",
      precio: null,
      precio_doble: 172.96,
      nota: "Tarifa no reembolsable. El alojamiento indica una fianza reembolsable de 100 €.",
      booking_path: "es/colon"
    },
    plan: {
      viernes: "Pasea por el paseo marítimo y el barrio de Santa Catalina.",
      sabado: "Recorre el casco antiguo, La Seu, el Parc de la Mar y el paseo del Born.",
      domingo: "Según el horario del vuelo, da un último paseo por el centro antes de salir hacia el aeropuerto."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Empezarías por La Seu o por Santa Catalina?",
    hashtags: [
      "Findeando",
      "palmademallorca",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=TNG.AIRPORT&depart=2027-01-15&return=2027-01-17&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-0812b13435e6f435
  {
    slug: "tanger-2027-01-15",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1772411534614-9d98c03d4624",
      autor: "Youssef Mubarak",
      pie: "Murallas de piedra y faroles sobre la ciudad de Tánger",
    },
    gancho: "Un fin de semana entre la medina, la kasbah y el paseo marítimo de Tánger.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "13:15",
      llegada: "13:45",
      aerolinea: "Ryanair (FR3876)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 47.5,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      nota: "Cancelación gratuita hasta el 14 de enero, según Booking.com.",
      booking_path: "ma/work-amp-stay"
    },
    plan: {
      viernes: "Pasea por la medina y el Gran Zoco tras dejar el equipaje.",
      sabado: "Recorre la kasbah y baja hacia la bahía para pasear junto al mar.",
      domingo: "Sal temprano hacia el aeropuerto para el vuelo de regreso."
    },
    pregunta: "¿Empezarías por el Gran Zoco o por la kasbah?",
    hashtags: [
      "Findeando",
      "tanger",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-15&return=2027-01-17&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-b455abb3c28b3ced
  {
    slug: "oviedo-2027-01-15",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732872236888-65ed6653bcfb",
      autor: "David Vives",
      pie: "Panorámica de Oviedo con las montañas al fondo",
    },
    gancho: "Dos noches para recorrer el casco antiguo, sentarte en una sidrería y ver el prerrománico asturiano.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "09:55",
      llegada: "11:10",
      aerolinea: "Wizz Air Malta (W47472)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 38.5,
    alojamiento: {
      nombre: "Hostal Álvarez",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 84,
      nota: "Cancelación gratuita hasta el 8 de enero, según Booking.com.",
      booking_path: "es/hostal-alvarez"
    },
    plan: {
      viernes: "Pasea por el centro de Oviedo y cena en una sidrería.",
      sabado: "Visita el casco histórico y el entorno de la catedral. Dedica la tarde al monte Naranco.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto de Asturias."
    },
    pregunta: "¿Prefieres el casco antiguo o el monte Naranco?",
    hashtags: [
      "Findeando",
      "oviedo",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-15&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-15&dateIn=2027-01-17&tpEndDate=2027-01-17&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-15",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "13:45",
      llegada: "15:05",
      aerolinea: "Ryanair (FR2066)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 38.61,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 131.12,
      nota: "Cancelación gratuita hasta el 10 de enero, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=TNG.AIRPORT&depart=2027-01-22&return=2027-01-24&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-a7398a1458ca4b56
  {
    slug: "tanger-2027-01-22",
    ciudad: "Tánger",
    emoji: "🇲🇦",
    pais: "Marruecos",
    iata: "TNG",
    foto: {
      url: "https://images.unsplash.com/photo-1772411534614-9d98c03d4624",
      autor: "Youssef Mubarak",
      pie: "Murallas de piedra y faroles sobre la ciudad de Tánger",
    },
    gancho: "Un fin de semana entre la medina, la kasbah y el paseo marítimo de Tánger.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Tánger",
      salida: "06:45",
      llegada: "07:15",
      aerolinea: "Ryanair (FR7467)"
    },
    vuelta: {
      origen: "Tánger",
      destino: "Madrid",
      salida: "07:05",
      llegada: "09:30",
      aerolinea: "Ryanair (FR3877)"
    },
    precio_vuelos: 40,
    alojamiento: {
      nombre: "Nezha Hotel",
      tipo: "hotel",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 52,
      nota: "Cancelación gratuita hasta el 21 de enero, según Booking.com.",
      booking_path: "ma/work-amp-stay"
    },
    plan: {
      viernes: "Pasea por la medina y el Gran Zoco tras dejar el equipaje.",
      sabado: "Recorre la kasbah y baja hacia la bahía para pasear junto al mar.",
      domingo: "Sal temprano hacia el aeropuerto para el vuelo de regreso."
    },
    pregunta: "¿Empezarías por el Gran Zoco o por la kasbah?",
    hashtags: [
      "Findeando",
      "tanger",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-09"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-22&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-22&dateIn=2027-01-24&tpEndDate=2027-01-24&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-22",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-22",
    fecha_vuelta: "2027-01-24",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "13:45",
      llegada: "15:05",
      aerolinea: "Ryanair (FR2066)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 38.61,
    alojamiento: {
      nombre: "Hostal Marí",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 123.76,
      nota: "Promoción pública de principios de 2027. Cancelación gratuita hasta el 19 de enero, según Booking.com.",
      booking_path: "es/hostal-mari"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas.",
      "El alojamiento está en Sant Antoni de Portmany. Ten en cuenta el traslado desde el aeropuerto de Ibiza."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Booking.com: https://flights.booking.com/flights/MAD.AIRPORT-MAD.AIRPORT/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=MAD.AIRPORT&to=OVD.AIRPORT&depart=2027-01-29&return=2027-01-31&sort=CHEAPEST&salesChannel=&aid=2438770&stops=0&travelPurpose=leisure&label=mcp_rid-fa1d54a3116d5539
  {
    slug: "oviedo-2027-01-29",
    ciudad: "Oviedo",
    emoji: "🇪🇸",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732872236888-65ed6653bcfb",
      autor: "David Vives",
      pie: "Panorámica de Oviedo con las montañas al fondo",
    },
    gancho: "Dos noches para recorrer el casco antiguo, sentarte en una sidrería y ver el prerrománico asturiano.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Asturias",
      salida: "17:30",
      llegada: "18:35",
      aerolinea: "Volotea (V73593)"
    },
    vuelta: {
      origen: "Asturias",
      destino: "Madrid",
      salida: "11:50",
      llegada: "13:00",
      aerolinea: "Wizz Air Malta (W47471)"
    },
    precio_vuelos: 42.5,
    alojamiento: {
      nombre: "Hostal Álvarez",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado",
      precio: null,
      precio_doble: 82,
      nota: "Cancelación gratuita hasta el 22 de enero, según Booking.com.",
      booking_path: "es/hostal-alvarez"
    },
    plan: {
      viernes: "Pasea por el centro de Oviedo y cena en una sidrería.",
      sabado: "Visita el casco histórico y el entorno de la catedral. Dedica la tarde al monte Naranco.",
      domingo: "Desayuna cerca del alojamiento y deja margen para el traslado al aeropuerto de Asturias."
    },
    pregunta: "¿Prefieres el casco antiguo o el monte Naranco?",
    hashtags: [
      "Findeando",
      "oviedo",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  // Vuelos consultados en Ryanair: https://www.ryanair.com/es/es/trip/flights/select?adults=2&tpAdults=2&children=0&tpChildren=0&infants=0&tpInfants=0&teens=0&tpTeens=0&originIata=MAD&destinationIata=IBZ&dateOut=2027-01-29&tpOriginIata=MAD&tpDestinationIata=IBZ&tpStartDate=2027-01-29&dateIn=2027-01-31&tpEndDate=2027-01-31&isReturn=true&isConnectedFlight=false&from=RGPT_APP&utm_source=RGPT_APP&partnerId=MCP_APP
  {
    slug: "ibiza-2027-01-29",
    ciudad: "Ibiza",
    emoji: "🇪🇸",
    pais: "España",
    iata: "IBZ",
    foto: {
      url: "https://images.unsplash.com/photo-1718999038645-9b18e3da6956",
      autor: "Mihai Dragomirescu",
      pie: "Vista de Sa Penya y del puerto de Ibiza",
    },
    gancho: "Un fin de semana para recorrer las murallas de Dalt Vila y caminar junto al mar.",
    fecha_ida: "2027-01-29",
    fecha_vuelta: "2027-01-31",
    ida: {
      origen: "Madrid",
      destino: "Ibiza",
      salida: "13:45",
      llegada: "15:05",
      aerolinea: "Ryanair (FR2066)"
    },
    vuelta: {
      origen: "Ibiza",
      destino: "Madrid",
      salida: "22:20",
      llegada: "23:40",
      aerolinea: "Ryanair (FR2067)"
    },
    precio_vuelos: 38.61,
    alojamiento: {
      nombre: "La Bartola Guesthouse",
      tipo: "alojamiento",
      habitacion: "Habitación doble con litera y baño compartido",
      precio: null,
      precio_doble: 131.12,
      nota: "Cancelación gratuita hasta el 24 de enero, según Booking.com.",
      booking_path: "es/colours-ibiza"
    },
    plan: {
      viernes: "Pasea por el puerto y sube a Dalt Vila si llegas con luz.",
      sabado: "Recorre el casco histórico y las murallas de Ibiza. Acércate a la bahía de Sant Antoni si te apetece cambiar de costa.",
      domingo: "Pasea por el litoral antes de la vuelta a Madrid."
    },
    notas: [
      "Tarifa aérea consultada en Ryanair para dos adultos. El botón de vuelos abre la búsqueda de la misma ruta y fechas."
    ],
    pregunta: "¿Te quedas con Dalt Vila o con el paseo junto al mar?",
    hashtags: [
      "Findeando",
      "ibiza",
      "EscapadasDesdeMadrid"
    ],
    consultado: "2026-12-08"
  },

  {
    slug: "bolonia-enero-2027",
    ciudad: "Bolonia",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BLQ",
    foto: {
      url: "https://images.unsplash.com/photo-1666200094966-52254d810577",
      autor: "Oleksandr",
      pie: "Piazza Maggiore y el Palazzo del Podestà",
    },
    precio_total: 223,
    gancho:
      "Aterrizas el viernes a tiempo para comer pasta fresca y vuelves el domingo después de merendar.",
    fecha_ida: "2027-01-15",
    fecha_vuelta: "2027-01-17",
    ida: { origen: "Madrid", destino: "Bolonia", salida: "07:50", llegada: "10:10", aerolinea: "Ryanair" },
    vuelta: { origen: "Bolonia", destino: "Madrid", salida: "18:10", llegada: "20:40", aerolinea: "Ryanair" },
    precio_vuelos: 92,
    alojamiento: {
      nombre: "Suite Hotel Elite",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: 131,
      precio_doble: 142,
      booking_path: null,
    },
    plan: {
      viernes: "Piazza Maggiore, mercado del Quadrilatero y tagliatelle al ragù.",
      sabado: "Visita el Archiginnasio y Santo Stefano, y para a tomar un aperitivo bajo los pórticos.",
      domingo: "Sube al santuario de San Luca a pie o en el tren turístico, según las ganas de caminar.",
    },
    pregunta: "¿Qué pedirías primero, tagliatelle al ragù o tortellini in brodo?",
    hashtags: ["Findeando", "Bolonia", "EscapadasDesdeMadrid", "ViajesGastronómicos"],
    consultado: "2026-12-01",
  },

  {
    slug: "agadir-febrero-2027",
    ciudad: "Agadir",
    emoji: "🏜️",
    pais: "Marruecos",
    iata: "AGA",
    foto: {
      url: "https://images.unsplash.com/photo-1538053367502-742497073841",
      autor: "Louis Hansel",
      pie: "Playa en la costa de Agadir",
    },
    precio_total: 148.78,
    gancho: "Un fin de semana entre el Atlántico, las dunas de Timlalin y los paisajes de Paradise Valley.",
    fecha_ida: "2027-02-05",
    fecha_vuelta: "2027-02-07",
    ida: { origen: "Madrid", destino: "Agadir", salida: "09:55", llegada: "11:15", aerolinea: "Ryanair (FR3430)" },
    vuelta: { origen: "Agadir", destino: "Madrid", salida: "17:35", llegada: "20:50", aerolinea: "Ryanair (FR3429)" },
    precio_vuelos: 48.98,
    alojamiento: {
      nombre: "Hôtel Lynx",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: null,
      precio_doble: 104,
      habitacion_doble: "Habitación triple de uso compartido",
      booking_path: "ma/lynx",
    },
    plan: {
      viernes: "Llegada y traslado al hotel. Salida a las dunas de Timlalin a las 14:00, con regreso hacia las 20:00.",
      sabado: "Paradise Valley de 08:35 a 13:35. Por la tarde, comida, zoco El Had o paseo junto al mar.",
      domingo: "Desayuno tranquilo y paseo por Agadir antes del traslado al aeropuerto.",
    },
    actividades: [
      {
        nombre: "Dunas de Timlalin con quad o camello y sandboarding",
        precio: 29.56,
        duracion: "6 horas",
        dia: "viernes",
        horario: "14:00 a 20:00, aproximadamente",
        detalle: "Recogida y regreso al alojamiento. Acompañamiento en inglés. Quad o camello se elige al reservar.",
        url: "https://www.civitatis.com/es/agadir/excursion-timlaline-quad-sandboarding/",
        incluida: true,
      },
      {
        nombre: "Paradise Valley",
        precio: 18.24,
        duracion: "5 horas",
        dia: "sabado",
        horario: "08:35 a 13:35, aproximadamente",
        detalle: "Recogida y regreso al alojamiento. Salida en español.",
        url: "https://www.civitatis.com/es/agadir/excursion-paradise-valley/",
        incluida: true,
      },
    ],
    notas: [
      "Antes de reservar Timlalin, confirma con el operador que la recogida del viernes encaja con la llegada del vuelo (11:15).",
    ],
    pregunta: "Guarda el plan o envíaselo a quien se apuntaría a deslizarse por las dunas.",
    hashtags: ["Findeando", "Agadir", "ParadiseValley", "EscapadasDesdeMadrid"],
    consultado: "2026-12-02",
  },
  {
    slug: "oviedo-febrero-2027",
    ciudad: "Oviedo",
    emoji: "🍏",
    pais: "España",
    iata: "OVD",
    foto: {
      url: "https://images.unsplash.com/photo-1732817539280-a88fc63fd3bd",
      autor: "David Vives",
      pie: "El Ayuntamiento, en la plaza de la Constitución",
    },
    precio_total: 121,
    gancho: "Una cena de sidrería, el casco antiguo y una visita para descubrir la Cámara Santa.",
    fecha_ida: "2027-02-26",
    fecha_vuelta: "2027-02-28",
    ida: { origen: "Madrid", destino: "Asturias", salida: "17:30", llegada: "18:35", aerolinea: "Volotea" },
    vuelta: { origen: "Asturias", destino: "Madrid", salida: "15:40", llegada: "16:45", aerolinea: "Volotea" },
    precio_vuelos: 56,
    alojamiento: {
      nombre: "Hotel Clarín",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: null,
      precio_doble: 110,
      habitacion_doble: "Habitación doble",
      // El enlace recibido apuntaba a otro hotel (Room Mate Marcos). Se busca por nombre hasta confirmarlo.
      booking_path: null,
    },
    plan: {
      viernes: "Traslado del aeropuerto a Oviedo, alojamiento y cena en una sidrería de Gascona.",
      sabado: "Visita a la catedral de 10:00 a 11:30. Después, paseo por el Fontán, comida asturiana y tarde por el casco antiguo y el Campo de San Francisco.",
      domingo: "Desayuno y una última vuelta por el centro, dejando margen para llegar al aeropuerto.",
    },
    actividades: [
      {
        nombre: "Visita guiada por la catedral de Oviedo",
        precio: 10,
        duracion: "1 hora y media",
        dia: "sabado",
        horario: "10:00 a 11:30",
        detalle: "En español: interior de la catedral, claustro y Cámara Santa.",
        url: "https://www.civitatis.com/es/oviedo/visita-guiada-catedral-oviedo/",
        incluida: true,
      },
      {
        nombre: "Lagos de Covadonga, Cangas de Onís y Lastres",
        precio: 39,
        duracion: "12 horas, aproximadamente",
        dia: "sabado",
        horario: "Salida a las 08:00",
        detalle: "Alternativa a la catedral para dedicar el sábado a los paisajes de Asturias.",
        url: "https://www.civitatis.com/es/oviedo/excursion-covadonga/",
        incluida: false,
      },
    ],
    notas: [
      "El acceso a los lagos depende de las condiciones meteorológicas y de las restricciones del parque.",
    ],
    pregunta: "¿Tu sábado sería de catedral y fabada o de paisajes de Asturias?",
    hashtags: ["Findeando", "Oviedo", "Asturias", "EscapadasDesdeMadrid"],
    consultado: "2026-12-02",
  },
  {
    slug: "santander-marzo-2027",
    ciudad: "Santander",
    emoji: "🌊",
    pais: "España",
    iata: "SDR",
    foto: {
      url: "https://images.unsplash.com/photo-1622883446490-38c6741121f4",
      autor: "Patricia Beeck",
      pie: "El Centro Botín sobre la bahía",
    },
    precio_total: 139,
    gancho: "Paseos frente al Cantábrico, rabas para compartir y una visita al palacio que mira a la bahía.",
    fecha_ida: "2027-03-05",
    fecha_vuelta: "2027-03-07",
    ida: { origen: "Madrid", destino: "Santander", salida: "17:45", llegada: "18:55", aerolinea: "Volotea" },
    vuelta: { origen: "Santander", destino: "Madrid", salida: "20:15", llegada: "21:25", aerolinea: "Volotea" },
    precio_vuelos: 46,
    alojamiento: {
      nombre: "Hotel Picos de Europa",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: null,
      precio_doble: 150,
      habitacion_doble: "Habitación doble superior",
      booking_path: "es/picos-de-europa-santander",
    },
    plan: {
      viernes: "Llegada, alojamiento y cena por el centro.",
      sabado: "Visita a la Magdalena de 10:00 a 12:00. Después, comida y paseo por El Sardinero.",
      domingo: "Centro Botín, jardines de Pereda y comida en Puertochico antes del traslado al aeropuerto.",
    },
    actividades: [
      {
        nombre: "Visita guiada por el Parque y el Palacio de la Magdalena",
        precio: 18,
        duracion: "2 horas",
        dia: "sabado",
        horario: "10:00 a 12:00",
        detalle: "En español: interior del palacio y paseo por la península.",
        url: "https://www.civitatis.com/es/santander/visita-guiada-palacio-magdalena/",
        incluida: true,
      },
      {
        nombre: "Altamira y Santillana del Mar",
        precio: 62,
        duracion: "4 horas y media",
        dia: "sabado",
        horario: "Salida a las 15:00",
        detalle: "Museo y neocueva de Altamira y paseo por la villa medieval, desde Santander con guía. Se puede añadir después de la Magdalena.",
        url: "https://www.civitatis.com/es/santander/excursion-altamira-santillana-del-mar/",
        incluida: false,
      },
    ],
    pregunta: "Guarda esta idea para tu próxima escapada al norte.",
    hashtags: ["Findeando", "Santander", "Cantabria", "EscapadasDesdeMadrid"],
    consultado: "2026-12-02",
  },
  {
    slug: "nantes-febrero-2027",
    ciudad: "Nantes",
    emoji: "🇫🇷",
    pais: "Francia",
    iata: "NTE",
    foto: {
      url: "https://images.unsplash.com/photo-1675255667597-4e6efcd93db1",
      autor: "Pascal Bernardon",
      pie: "Place Royale, con la aguja de Saint-Nicolas al fondo",
    },
    precio_total: 177.41,
    gancho: "Un castillo en pleno centro, galerías del siglo XIX y una cena de galettes.",
    fecha_ida: "2027-02-12",
    fecha_vuelta: "2027-02-14",
    ida: { origen: "Madrid", destino: "Nantes", salida: "12:10", llegada: "13:50", aerolinea: "Volotea" },
    vuelta: { origen: "Nantes", destino: "Madrid", salida: "18:30", llegada: "20:15", aerolinea: "Volotea" },
    precio_vuelos: 71,
    alojamiento: {
      nombre: "Odalys City Nantes Cité des Congrès",
      tipo: "alojamiento",
      habitacion: "Estudio privado",
      precio: 106.41,
      nota: "Tarifa no reembolsable",
      booking_path: "fr/odalys-city-nantes-cite-des-congres",
    },
    plan: {
      viernes: "Recorre el Passage Pommeraye y cena en una crêperie del barrio de Bouffay.",
      sabado: "Visita el Castillo de los Duques de Bretaña y dedica la tarde a pasear junto al Loira.",
      domingo: "Desayuna con calma y recorre el Jardin des Plantes antes de ir al aeropuerto.",
    },
    pregunta: "Guarda esta escapada para tu próximo fin de semana en Francia.",
    hashtags: ["Findeando", "Nantes", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },


  {
    slug: "bergamo-abril-2027",
    ciudad: "Bérgamo",
    emoji: "🇮🇹",
    pais: "Italia",
    iata: "BGY",
    foto: {
      url: "https://images.unsplash.com/photo-1767733402830-1e002f6c3930",
      autor: "Isaac Maffeis",
      pie: "La Città Alta al atardecer",
    },
    precio_total: 202.4,
    gancho: "Subir en funicular, comer casoncelli y ver cómo se ilumina la Città Alta.",
    fecha_ida: "2027-04-02",
    fecha_vuelta: "2027-04-04",
    ida: { origen: "Madrid", destino: "Bérgamo", salida: "10:15", llegada: "12:30", aerolinea: "Ryanair" },
    vuelta: { origen: "Bérgamo", destino: "Madrid", salida: "18:20", llegada: "20:40", aerolinea: "Ryanair" },
    precio_vuelos: 58,
    alojamiento: {
      nombre: "Hotel Città dei Mille",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: 144.4,
      booking_path: "it/citta-dei-mille",
    },
    plan: {
      viernes: "Primera vuelta por la ciudad baja y subida a la Città Alta para cenar.",
      sabado: "Piazza Vecchia, Santa Maria Maggiore y paseo junto a las murallas venecianas.",
      domingo: "Sube a San Vigilio si el tiempo acompaña y come antes de ir al aeropuerto.",
    },
    pregunta: "Envíale este plan a quien siempre se apunta a Italia.",
    hashtags: ["Findeando", "Bérgamo", "EscapadasAItalia"],
    consultado: "2026-11-30",
  },
  {
    slug: "lisboa-abril-2027",
    ciudad: "Lisboa",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "LIS",
    foto: {
      url: "https://images.unsplash.com/photo-1616862890964-fd20e9dd106d",
      autor: "João Reguengos",
      pie: "Los tejados de Alfama, con el Tajo detrás",
    },
    precio_total: 178,
    gancho: "Cena el viernes en Lisboa, pasea por Alfama el sábado y despídete con un pastel de nata.",
    fecha_ida: "2027-04-16",
    fecha_vuelta: "2027-04-18",
    ida: { origen: "Madrid", destino: "Lisboa", salida: "16:20", llegada: "16:45", aerolinea: "TAP Air Portugal" },
    vuelta: { origen: "Lisboa", destino: "Madrid", salida: "14:40", llegada: "17:00", aerolinea: "TAP Air Portugal" },
    precio_vuelos: 60,
    alojamiento: {
      nombre: "Estrela de Arganil",
      tipo: "alojamiento",
      habitacion: "Habitación doble para uso individual",
      precio: 118,
      booking_path: "pt/estrela-de-arganil",
    },
    plan: {
      viernes: "Paseo por la Baixa y cena cerca de la Praça do Comércio.",
      sabado: "Belém por la mañana, con parada para probar sus pasteles. Por la tarde, Alfama y el mirador de Santa Luzia.",
      domingo: "Desayuno y una última vuelta por el centro antes del aeropuerto.",
    },
    pregunta: "¿Pastel de nata para desayunar o para merendar?",
    hashtags: ["Findeando", "Lisboa", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },
  {
    slug: "valencia-abril-2027",
    ciudad: "Valencia",
    emoji: "🍊",
    pais: "España",
    iata: "VLC",
    foto: {
      url: "https://images.unsplash.com/photo-1725208179317-c5e56702816a",
      autor: "Tom Podmore",
      pie: "La fuente de la plaza del Ayuntamiento",
    },
    precio_total: 248.8,
    gancho:
      "Llegas el viernes por la mañana y vuelves el domingo por la noche. Tiempo para el casco antiguo, una paella y un paseo junto al Mediterráneo.",
    fecha_ida: "2027-04-23",
    fecha_vuelta: "2027-04-25",
    ida: { origen: "Madrid", destino: "Valencia", salida: "07:00", llegada: "08:05", aerolinea: "Air Europa" },
    vuelta: { origen: "Valencia", destino: "Madrid", salida: "20:45", llegada: "21:55", aerolinea: "Air Europa" },
    precio_vuelos: 78,
    alojamiento: {
      nombre: "ibis budget Valencia Centro Puerto",
      tipo: "hotel",
      habitacion: "Habitación individual",
      precio: 170.8,
      booking_path: "es/ibis-budget-valencia-centro-puerto",
    },
    plan: {
      viernes: "Recorre el centro histórico, el Mercado Central y el barrio del Carmen.",
      sabado: "Pasea por el Jardín del Turia hasta la Ciudad de las Artes y las Ciencias. Elige una visita al Oceanogràfic o al Museo de las Ciencias.",
      domingo: "Marina, paseo por la playa y un arroz para comer antes de volver.",
    },
    pregunta: "Guarda este plan para una escapada de primavera.",
    hashtags: ["Findeando", "Valencia", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },
  {
    slug: "oporto-mayo-2027",
    ciudad: "Oporto",
    emoji: "🇵🇹",
    pais: "Portugal",
    iata: "OPO",
    foto: {
      url: "https://images.unsplash.com/photo-1591040973846-61888c2de010",
      autor: "Ekin-Fidel Tanriverdi",
      pie: "Las casas de colores de la Ribeira",
    },
    precio_total: 172.83,
    gancho: "Un viernes que empieza en Portugal y un domingo para despedirte del Duero al atardecer.",
    fecha_ida: "2027-05-14",
    fecha_vuelta: "2027-05-16",
    ida: { origen: "Madrid", destino: "Oporto", salida: "06:30", llegada: "06:45", aerolinea: "Air Europa" },
    vuelta: { origen: "Oporto", destino: "Madrid", salida: "20:10", llegada: "22:20", aerolinea: "Air Europa" },
    precio_vuelos: 80,
    alojamiento: {
      nombre: "Sonetos Guest House",
      tipo: "alojamiento",
      habitacion: "Habitación doble con baño privado para uso individual",
      precio: 92.83,
      booking_path: "pt/sonetos-guest-house-porto1",
    },
    plan: {
      viernes: "Desayuna en Oporto, recorre São Bento y baja hasta la Ribeira.",
      sabado: "Cruza el puente Dom Luís I hasta Gaia, visita una bodega y contempla el atardecer desde el Jardim do Morro.",
      domingo: "Pasea por los jardines del Palácio de Cristal y come con calma antes del vuelo.",
    },
    pregunta: "¿Con quién brindarías frente al Duero?",
    hashtags: ["Findeando", "Oporto", "EscapadasDesdeMadrid"],
    consultado: "2026-11-30",
  },
];
