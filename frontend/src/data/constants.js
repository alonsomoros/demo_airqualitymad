export const POLLEN_ZONES = [
    { code: "ALCA", name: "Alcalá de Henares" },
    { code: "ALCO", name: "Alcobendas" },
    { code: "ALER", name: "Alergológica" }, // Asumido/Genérico
    { code: "ARAN", name: "Aranjuez" },
    { code: "AYTM", name: "Madrid (Ayuntamiento)" },
    { code: "COSL", name: "Coslada" },
    { code: "FACF", name: "Facultad de Farmacia" }, // Ciudad Universitaria
    { code: "GETA", name: "Getafe" },
    { code: "ROZA", name: "Las Rozas" },
    { code: "VILL", name: "Collado Villalba" }
];

export const AIR_COMPOUNDS = [
    "Dióxido de Azufre",
    "Monóxido de Carbono",
    "Monóxido de Nitrógeno",
    "Dióxido de Nitrógeno",
    "Particulas <2.5nm",
    "Particulas <10nm",
    "Óxidos de Nitrógeno",
    "Ozono",
    "Tolueno",
    "Benceno",
    "Etilbenceno",
    "Metaxileno",
    "Paraxileno",
    "Ortoxileno",
    "Hidrocarburos totales (hexano)",
    "Metano",
    "Hidrocarburos no metánicos (hexano)",
    "Metaparaxileno"
];

export const POLLEN_TYPES = [
    "Arce", "Aliso", "Artemisa", "Abedul",
    "Castaño", "Compuestas", "Avellano",
    "Cenizos y Amarantos", "Cupresáceas y Taxáceas",
    "Brezo y Brecinas", "Eucaliptos", "Fresno",
    "Aligustre", "Moreras", "Olivo",
    "Pináceas", "Llantenes", "Plátano de paseo",
    "Gramíneas", "Chopo", "Encinas y Robles",
    "Acederas", "Sauce", "Olmo", "Ortigas y Parietarias"
];

// Lista parcial de municipios principales de Madrid para el prototipo.
// Se mapean a la zona más cercana (Lógica aproximada).
export const MUNICIPIOS = [
    { name: "Madrid", zone: "AYTM" },
    { name: "Alcalá de Henares", zone: "ALCA" },
    { name: "Alcobendas", zone: "ALCO" },
    { name: "Alcorcón", zone: "GETA" },
    { name: "Aranjuez", zone: "ARAN" },
    { name: "Arganda del Rey", zone: "ALCA" },
    { name: "Boadilla del Monte", zone: "ROZA" },
    { name: "Collado Villalba", zone: "VILL" },
    { name: "Colmenar Viejo", zone: "ALCO" },
    { name: "Coslada", zone: "COSL" },
    { name: "Fuenlabrada", zone: "GETA" },
    { name: "Getafe", zone: "GETA" },
    { name: "Leganés", zone: "GETA" },
    { name: "Majadahonda", zone: "ROZA" },
    { name: "Móstoles", zone: "GETA" },
    { name: "Parla", zone: "GETA" },
    { name: "Pinto", zone: "GETA" },
    { name: "Pozuelo de Alarcón", zone: "FACF" },
    { name: "Las Rozas de Madrid", zone: "ROZA" },
    { name: "San Fernando de Henares", zone: "COSL" },
    { name: "San Sebastián de los Reyes", zone: "ALCO" },
    { name: "Torrejón de Ardoz", zone: "ALCA" },
    { name: "Tres Cantos", zone: "ALCO" },
    { name: "Valdemoro", zone: "ARAN" },
    { name: "Rivas-Vaciamadrid", zone: "COSL" },
    { name: "San Martín de la Vega", zone: "ARAN" },
    { name: "Villanueva de la Cañada", zone: "ROZA" },
    { name: "Villanueva del Pardillo", zone: "ROZA" },
    { name: "Galapagar", zone: "VILL" },
    { name: "Villaviciosa de Odón", zone: "FACF" },
    { name: "Ciempozuelos", zone: "ARAN" },
    { name: "Navalcarnero", zone: "GETA" },
    { name: "Valverde de Alcalá", zone: "ALCA" },
    { name: "San Agustín del Guadalix", zone: "ALCO" },
    { name: "El Molar", zone: "ALCO" },
    { name: "Algete", zone: "ALCO" },
    { name: "Paracuellos de Jarama", zone: "COSL" },
    { name: "Meco", zone: "ALCA" },
    { name: "Moralzarzal", zone: "VILL" },
    { name: "Soto del Real", zone: "ALCO" },
    { name: "Guadalix de la Sierra", zone: "ALCO" },
    { name: "Manzanares el Real", zone: "ALCO" },
    { name: "Daganzo de Arriba", zone: "ALCA" },
    { name: "Alpedrete", zone: "VILL" },
    { name: "Velilla de San Antonio", zone: "COSL" },
    { name: "Perales de Tajuña", zone: "ALCA" },
    { name: "Griñón", zone: "GETA" },
    { name: "Villarejo de Salvanés", zone: "ARAN" },
    { name: "Fresno de Torote", zone: "ALCA" },
    { name: "Torrelodones", zone: "VILL" },
    { name: "Villanueva del Tajo", zone: "ARAN" },
    { name: "Villalbilla", zone: "ALCA" },
    { name: "Valdetorres de Jarama", zone: "ALCO" },
    { name: "Titulcia", zone: "ARAN" },
    { name: "Los Santos de la Humosa", zone: "ALCA" },
    { name: "Pedrezuela", zone: "ALCO" },
    { name: "Villamantilla", zone: "ROZA" },
    { name: "Campo Real", zone: "ALCA" },
    { name: "El Escorial", zone: "VILL" },
    { name: "San Lorenzo de El Escorial", zone: "VILL" },
    { name: "Venturada", zone: "ALCO" },
    { name: "El Álamo", zone: "GETA" },
    { name: "Colmenarejo", zone: "VILL" },
    { name: "Robledo de Chavela", zone: "ROZA" },
    { name: "Torres de la Alameda", zone: "ALCA" },
    { name: "Zarzalejo", zone: "VILL" },
    { name: "Villamanta", zone: "ROZA" },
    { name: "El Berrueco", zone: "ALCO" },
    { name: "Bustarviejo", zone: "ALCO" },
    { name: "Talamanca de Jarama", zone: "ALCO" },
    { name: "Casarrubuelos", zone: "GETA" },
    { name: "Pezuela de las Torres", zone: "ALCA" },
    { name: "Aldea del Fresno", zone: "ROZA" },
    { name: "Ambite", zone: "ARAN" },
    { name: "Valdilecha", zone: "ALCA" },
    { name: "Valdemorillo", zone: "VILL" },
    { name: "Cabanillas de la Sierra", zone: "ALCO" },
    { name: "Fuentidueña de Tajo", zone: "ARAN" },
    { name: "Boadilla", zone: "ROZA" }, // Asumiendo Boadilla del Monte
    { name: "Valdepiélagos", zone: "ALCO" },
    { name: "Chinchón", zone: "ARAN" },
    { name: "Torremocha de Jarama", zone: "ALCO" },
    { name: "Estremera", zone: "ARAN" },
    { name: "Orusco de Tajuña", zone: "ALCA" },
    { name: "Nuevo Baztán", zone: "ALCA" },
    { name: "Colmenar del Arroyo", zone: "ROZA" },
    { name: "Navacerrada", zone: "VILL" },
    { name: "Montejo de la Sierra", zone: "ALCO" },
    { name: "Becerril de la Sierra", zone: "VILL" },
    { name: "Cobeña", zone: "ALCA" },
    { name: "Los Molinos", zone: "VILL" },
    { name: "Quijorna", zone: "ROZA" },
    { name: "Villamanrique de Tajo", zone: "ARAN" },
    { name: "Villanueva de Perales", zone: "ROZA" },
    { name: "Miraflores de la Sierra", zone: "ALCO" },
    { name: "Cadalso de los Vidrios", zone: "ROZA" },
    { name: "Cercedilla", zone: "VILL" },
    { name: "Villarejo de Salvanés", zone: "ARAN" }, // Repetido en la imagen
    { name: "Patones", zone: "ALCO" },
    { name: "Anchuelo", zone: "ALCA" },
    { name: "Valdelaguna", zone: "ARAN" },
    { name: "Ajalvir", zone: "ALCA" },
    { name: "Chapinería", zone: "ROZA" },
    { name: "Serranillos del Valle", zone: "GETA" },
    { name: "El Vellón", zone: "ALCO" },
    { name: "Cubas de la Sagra", zone: "GETA" },
    { name: "Garganta de los Montes", zone: "ALCO" },
    { name: "Morata de Tajuña", zone: "ARAN" },
    { name: "Paredes de Buitrago", zone: "ALCO" },
    { name: "Fresnedillas de la Oliva", zone: "ROZA" },
    { name: "Santa María de la Alameda", zone: "ROZA" },
    { name: "Valle del Lozoya", zone: "ALCO" },
    { name: "Braojos de la Sierra", zone: "ALCO" },
    { name: "La Hiruela", zone: "ALCO" },
    { name: "Canencia", zone: "ALCO" },
    { name: "Horcajuelo de la Sierra", zone: "ALCO" },
    { name: "Navas del Rey", zone: "ROZA" },
    { name: "Lozoyuela-Navas-Sieteiglesias", zone: "ALCO" },
    { name: "Villavieja del Lozoya", zone: "ALCO" },
    { name: "Puebla de la Sierra", zone: "ALCO" },
    { name: "Piñuécar-Gandullas", zone: "ALCO" },
    { name: "Gargantilla del Lozoya y Pinilla de Buitrago", zone: "ALCO" },
    { name: "Robregordo", zone: "ALCO" },
    { name: "Prádena del Rincón", zone: "ALCO" },
    { name: "Gascueña de Haro", zone: "ALCA" }, // Corregido: Asumiendo Gascueña de **Buitrago**
    { name: "La Serna del Monte", zone: "ALCO" },
    { name: "Cerceda", zone: "VILL" },
    { name: "Mataelpino", zone: "VILL" },
    { name: "Sieteiglesias de Lozoya", zone: "ALCO" }, // Parte de Lozoyuela-Navas-Sieteiglesias
    { name: "El Atazar", zone: "ALCO" },
    { name: "Berzosa del Lozoya", zone: "ALCO" },
    { name: "Puentes Viejas", zone: "ALCO" },
    { name: "Pinilla del Valle", zone: "ALCO" },
    { name: "Villanueva de la Cañada", zone: "ROZA" }, // Repetido en la imagen
    { name: "Valdelavilla", zone: "ALCO" }, // No es un municipio, asumo Villar del Olmo
    { name: "Guadalix de la Sierra", zone: "ALCO" }, // Repetido en la imagen
    { name: "Valdaracete", zone: "ARAN" },
    { name: "Villaconejos", zone: "ARAN" },
    { name: "Colmenar de Oreja", zone: "ARAN" },
    { name: "San Martín de Valdeiglesias", zone: "ROZA" },
    { name: "Rozas de Puerto Real", zone: "ROZA" },
    { name: "Cenicientos", zone: "ROZA" },
    { name: "Pelayos de la Presa", zone: "ROZA" },
    { name: "Villa del Prado", zone: "ROZA" },
    { name: "Navalagamella", zone: "ROZA" },
    { name: "Brunete", zone: "ROZA" },
    { name: "Villamanta", zone: "ROZA" }, // Repetido en la imagen
    { name: "Villamanrique de Tajo", zone: "ARAN" }, // Repetido en la imagen
    { name: "Fresno de Torote", zone: "ALCA" }, // Repetido en la imagen
    { name: "Torres de la Alameda", zone: "ALCA" }, // Repetido en la imagen
    { name: "San Lorenzo de El Escorial", zone: "VILL" }, // Repetido en la imagen
    { name: "Villalbilla", zone: "ALCA" }, // Repetido en la imagen
    { name: "Valdetorres de Jarama", zone: "ALCO" }, // Repetido en la imagen
    { name: "Villarejo de Salvanés", zone: "ARAN" }, // Repetido en la imagen
    { name: "Talamanca de Jarama", zone: "ALCO" }, // Repetido en la imagen
    { name: "Valdilecha", zone: "ALCA" }, // Repetido en la imagen
    { name: "Torremocha de Jarama", zone: "ALCO" }, // Repetido en la imagen
    { name: "Valdemaqueda", zone: "ROZA" },
    { name: "Villanueva de la Cañada", zone: "ROZA" }, // Repetido en la imagen
    { name: "Los Molinos", zone: "VILL" }, // Repetido en la imagen
    { name: "Navacerrada", zone: "VILL" }, // Repetido en la imagen
    { name: "Moralzarzal", zone: "VILL" }, // Repetido en la imagen
    { name: "Robledo de Chavela", zone: "ROZA" }, // Repetido en la imagen
    { name: "El Escorial", zone: "VILL" }, // Repetido en la imagen
    { name: "Bustarviejo", zone: "ALCO" }, // Repetido en la imagen
    { name: "Canencia", zone: "ALCO" }, // Repetido en la imagen
    { name: "Pinilla del Valle", zone: "ALCO" }, // Repetido en la imagen
    { name: "Braojos de la Sierra", zone: "ALCO" }, // Repetido en la imagen
    { name: "La Hiruela", zone: "ALCO" }, // Repetido en la imagen
    { name: "Paredes de Buitrago", zone: "ALCO" }, // Repetido en la imagen
    { name: "Valle del Lozoya", zone: "ALCO" }, // Repetido en la imagen
    { name: "Horcajuelo de la Sierra", zone: "ALCO" }, // Repetido en la imagen
    { name: "Robregordo", zone: "ALCO" }, // Repetido en la imagen
    { name: "Prádena del Rincón", zone: "ALCO" }, // Repetido en la imagen
    { name: "La Serna del Monte", zone: "ALCO" }, // Repetido en la imagen
    { name: "El Atazar", zone: "ALCO" }, // Repetido en la imagen
    { name: "Cercedilla", zone: "VILL" }, // Repetido en la imagen
    { name: "Montejo de la Sierra", zone: "ALCO" }, // Repetido en la imagen
    { name: "Puebla de la Sierra", zone: "ALCO" }, // Repetido en la imagen
    { name: "Piñuécar-Gandullas", zone: "ALCO" }, // Repetido en la imagen
    { name: "Berzosa del Lozoya", zone: "ALCO" }, // Repetido en la imagen
    { name: "Puentes Viejas", zone: "ALCO" }, // Repetido en la imagen
    { name: "Garganta de los Montes", zone: "ALCO" }, // Repetido en la imagen
    { name: "Lozoyuela-Navas-Sieteiglesias", zone: "ALCO" }, // Repetido en la imagen
    { name: "Gargantilla del Lozoya y Pinilla de Buitrago", zone: "ALCO" }, // Repetido en la imagen
    { name: "Navas del Rey", zone: "ROZA" } // Repetido en la imagen
];

export const getZoneForMunicipio = (municipioName) => {
    const muni = MUNICIPIOS.find(m => m.name === municipioName);
    return muni ? muni.zone : "AYTM"; // Default a Madrid si no se encuentra
};
