export type FormType = 
  | 'Petición de Oración' 
  | 'Inscripción a Eventos' 
  | 'Contacto' 
  | 'Solicitud de Bautismo' 
  | 'Membresía' 
  | 'Voluntariado' 
  | 'Escuela Ministerial';

export type RequestStatus = 'Nuevo' | 'En Proceso' | 'Atendido';

export interface ChurchRequest {
  id: string; // e.g. #TRF-8821
  memberName: string;
  phone?: string;
  email?: string;
  city?: string;
  formType: FormType;
  dateReceived: string; // e.g. "Oct 24, 2023 | 09:12"
  rawDate: Date;
  status: RequestStatus;
  eventName?: string;
  attendeesCount?: number;
  subject?: string;
  messageOrPrayer: string;
  isUrgent?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  image: string;
  seatsLeft?: number;
}

export interface SanctuaryPhoto {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  category: string;
  date?: string;
}
