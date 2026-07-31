import { ChurchRequest, EventItem, SanctuaryPhoto } from '../types';
import congresoMisionImg from '../assets/images/congreso_mision_25_1785458283930.jpg';
import cultoAccionGraciasImg from '../assets/images/culto_accion_gracias_1785512333593.jpg';

// Se eliminan los formularios de prueba a petición del usuario.
// Las peticiones enviadas por los miembros aparecerán aquí.
export const INITIAL_REQUESTS: ChurchRequest[] = [];

export const OFFICIAL_BANNER = {
  churchName: 'IGLESIA TEMPLO DE LA RESTAURACIÓN FAMILIAR',
  subtitle: 'Ministerio Asamblea de Dios • Presidente Franco',
  pastors: 'Pastores Presidentes William Dionisio y Raquel Dionisio',
  schedules: [
    { day: 'Viernes', time: '19:00 HS', type: 'Culto de Oración y Enseñanza' },
    { day: 'Sábados', time: '19:00 HS', type: 'Culto de Jóvenes y Adoración' },
    { day: 'Domingos', time: '08:00 HS', type: 'Culto Principal de la Familia' },
  ],
};

export const EVENTS_LIST: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Conferencia de Matrimonios',
    date: '15 de Noviembre, 2026',
    time: '19:00 HS',
    location: 'Auditorio Principal TRF',
    category: 'Familia',
    description: 'Tres jornadas intensivas de restauración, enseñanza bíblica y renovación de votos con los Pastores Presidentes.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    seatsLeft: 45
  },
  {
    id: 'evt-2',
    title: 'Retiro de Jóvenes - Fuego y Pasión',
    date: '28 - 30 de Noviembre, 2026',
    time: '08:00 HS',
    location: 'Centro de Convenciones TRF',
    category: 'Jóvenes',
    description: 'Fin de semana de ministración profunda, alabanza en vivo y talleres de formación espiritual.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800',
    seatsLeft: 20
  },
  {
    id: 'evt-3',
    title: 'Escuela Dominical - Especial de Maestros',
    date: 'Todos los Domingos',
    time: '08:00 HS',
    location: 'Aulas de Educación Cristiana',
    category: 'Discipulado',
    description: 'Clases divididas por edades para niños, adolescentes y adultos.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
    seatsLeft: 100
  },
  {
    id: 'evt-4',
    title: 'Vigilia Unida de Oración',
    date: 'Primer Viernes del Mes',
    time: '19:00 HS',
    location: 'Templo Central TRF',
    category: 'Intercesión',
    description: 'Noche de clamor, clamando por las familias, sanidad y avivamiento en Paraguay y las naciones.',
    image: 'https://images.unsplash.com/photo-1445445290350-18a3b86e0b5b?auto=format&fit=crop&q=80&w=800',
    seatsLeft: 250
  },
  {
    id: 'evt-5',
    title: 'Congreso Internacional de Misión - Segadores de la Hora Final',
    date: '10 - 12 de Diciembre, 2026',
    time: '18:30 HS',
    location: 'Templo Central Presidente Franco',
    category: 'Misiones',
    description: '25° Aniversario Templo de la Restauración. Tema: Rogad al Señor de la mies que envíe obreros.',
    image: congresoMisionImg,
    seatsLeft: 80
  }
];

export const SANCTUARY_PHOTOS: SanctuaryPhoto[] = [
  {
    id: 'p1',
    title: 'Culto de Acción de Gracias - 5 Años',
    subtitle: 'Pastores, ministros e equipo de intercesión en oración en el escenario central',
    imageUrl: cultoAccionGraciasImg,
    category: 'Pastoral',
    date: 'Acción de Gracias'
  },
  {
    id: 'p2',
    title: 'Congreso Internacional de Misión',
    subtitle: 'Segadores de la Hora Final - 25° Aniversario Templo de la Restauración',
    imageUrl: congresoMisionImg,
    category: 'Misiones',
    date: '25° Aniversario'
  },
  {
    id: 'p3',
    title: 'Culto de Santa Cena - Templo Lleno',
    subtitle: 'Pueblo adorando en el santuario con banderas de Paraguay y Brasil',
    imageUrl: 'https://images.unsplash.com/photo-1548625361-181513220551?auto=format&fit=crop&q=80&w=1200',
    category: 'Celebración',
    date: 'Culto Dominical'
  },
  {
    id: 'p4',
    title: 'Ministerio de Alabanza TRF',
    subtitle: 'Jesucristo, Bienvenido a Este Lugar - Ministración con saxofón y canto',
    imageUrl: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=1200',
    category: 'Alabanza',
    date: 'Noche de Bendición'
  },
  {
    id: 'p5',
    title: 'Escenario del Santuario Central',
    subtitle: 'Vista frontal del altar, banda de música y arreglos florales en Presidente Franco',
    imageUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1200',
    category: 'Instalaciones',
    date: 'Santuario TRF'
  },
  {
    id: 'p6',
    title: 'Adoración: Muévete en Mí, Dios Espíritu',
    subtitle: 'Momento de adoración profunda y presencia del Espíritu Santo en el altar',
    imageUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=1200',
    category: 'Adoración',
    date: 'Culto de Avivamiento'
  }
];
