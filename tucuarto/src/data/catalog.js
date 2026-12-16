// Catálogo de ejemplo. Los videos son de prueba públicos (Blender / Google).
// Para portadas reales, reemplaza `poster` por una URL (por ejemplo, de TMDB).
const VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/'

const raw = [
  { id: 1, title: 'Luz de Medianoche', type: 'serie', year: 2025, duration: '8 episodios', match: 97, hue: 210, genre: 'Ciencia Ficción', cats: ['trend', 'scifi'], new: true, popularity: 9,
    synopsis: 'Una cartógrafa descubre que el mapa de su ciudad cambia cada noche. Cuando desaparece su hermana, deberá seguir las rutas que nadie más ve.',
    cast: ['Lucía Ferrer', 'Tomás Arce', 'Irene Pardo'], video: VIDEO + 'ElephantsDream.mp4', progress: 0,
    episodes: ['El mapa que cambia', 'Calles sin nombre', 'La torre sin ventanas', 'Eco de tinta'] },
  { id: 2, title: 'El Último Faro', type: 'movie', year: 2024, duration: '1 h 52 min', match: 93, hue: 25, genre: 'Acción', cats: ['trend', 'action'], popularity: 8,
    synopsis: 'Un guardacostas retirado debe llevar a una familia a tierra firme durante la peor tormenta de la década.',
    cast: ['Gael Ortiz', 'Marta Solís'], video: VIDEO + 'TearsOfSteel.mp4', progress: 0 },
  { id: 3, title: 'Marea Roja', type: 'serie', year: 2025, duration: '6 episodios', match: 95, hue: 0, genre: 'Acción', cats: ['trend', 'action', 'top'], new: true, popularity: 10,
    synopsis: 'Tres pescadores y una periodista investigan una red de contrabando que se esconde bajo el puerto de Montevideo.',
    cast: ['Rodrigo Vale', 'Sofía Rey', 'Andrés Mora'], video: VIDEO + 'ForBiggerBlazes.mp4', progress: 0,
    episodes: ['Bajamar', 'Cargamento', 'Rumbo norte', 'La lista', 'Doble fondo', 'Marea alta'] },
  { id: 4, title: 'Cielo Prestado', type: 'movie', year: 2023, duration: '2 h 04 min', match: 89, hue: 260, genre: 'Ciencia Ficción', cats: ['scifi', 'top'], popularity: 7,
    synopsis: 'Una piloto de pruebas recibe una señal desde un avión que lleva veinte años desaparecido.',
    cast: ['Valentina Cruz', 'Elías Brandt'], video: VIDEO + 'Sintel.mp4', progress: 0 },
  { id: 5, title: 'Brasas', type: 'movie', year: 2025, duration: '1 h 38 min', match: 91, hue: 15, genre: 'Acción', cats: ['action', 'top', 'continue'], popularity: 6,
    synopsis: 'Un bombero novato y su mentor se enfrentan a un incendio que avanza por la sierra en plena sequía.',
    cast: ['Nicolás Prado', 'Camila Oyarzo'], video: VIDEO + 'ForBiggerEscapes.mp4', progress: 41 },
  { id: 6, title: 'Estaciones Olvidadas', type: 'serie', year: 2024, duration: '5 episodios', match: 94, hue: 140, genre: 'Drama', cats: ['trend', 'top', 'continue'], popularity: 5,
    synopsis: 'Un tren nocturno recorre pueblos que ya no existen en los mapas, y cada parada revela un secreto familiar.',
    cast: ['Clara Montes', 'Héctor Bello'], video: VIDEO + 'ForBiggerJoyrides.mp4', progress: 67,
    episodes: ['Andén cero', 'Pueblo sin nombre', 'La casa del agua', 'Último vagón', 'Regreso'] },
  { id: 7, title: 'Órbita 9', type: 'movie', year: 2025, duration: '1 h 47 min', match: 88, hue: 230, genre: 'Ciencia Ficción', cats: ['scifi', 'top'], new: true, popularity: 4,
    synopsis: 'En una estación espacial abandonada, una técnica de mantenimiento encuentra un mensaje escrito con su propia letra.',
    cast: ['Paula Iriarte', 'Bruno Lezama'], video: VIDEO + 'SubaruOutbackOnStreetAndDirt.mp4', progress: 0 },
  { id: 8, title: 'Fuego Lento', type: 'serie', year: 2026, duration: '10 episodios', match: 96, hue: 35, genre: 'Acción', cats: ['trend', 'action', 'top'], new: true, popularity: 9,
    synopsis: 'Una chef de cocina clandestina se ve envuelta en una guerra de restaurantes que oculta un crimen en el barrio.',
    cast: ['Mariana Dávila', 'Julián Soria'], video: VIDEO + 'VolkswagenGTIReview.mp4', progress: 0,
    episodes: ['Mise en place', 'Sal', 'Reserva', 'Humo', 'Servicio', 'Postre', 'Fuego', 'Caldo', 'Brasa', 'Plato final'] },
  { id: 9, title: 'Super Mario Bros Galaxy', type: 'movie', year: 2026, duration: '1 h 35 min', match: 95, hue: 265, genre: 'Familia', cats: ['trend', 'top'], new: true, popularity: 10, featured: true,
    synopsis: 'Mario y sus amigos emprenden una aventura intergaláctica por galaxias llenas de desafíos, sorpresas y nuevos aliados.',
    cast: ['Chris Pratt', 'Anya Taylor-Joy', 'Charlie Day'], video: VIDEO + 'Sintel.mp4', progress: 0 },
]

// Logo PNG: se busca en /public/logos/<slug-del-titulo>.png
const slugLogo = (t) => '/logos/' + t.title.toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '.png'
export const titles = raw.map(t => ({ logo: slugLogo(t), ...t }))

export const rows = [
  { title: 'Tendencias ahora', items: titles.filter(t => t.cats.includes('trend')) },
  { title: 'Top 10 de hoy', items: [...titles].sort((a, b) => b.popularity - a.popularity).slice(0, 10), top: true },
  { title: 'Continuar viendo', items: titles.filter(t => t.progress > 0) },
  { title: 'Acción', items: titles.filter(t => t.genre === 'Acción') },
  { title: 'Ciencia Ficción', items: titles.filter(t => t.genre === 'Ciencia Ficción') },
]

export const TABS = ['Inicio', 'Series', 'Películas', 'Novedades populares', 'Mi lista']
