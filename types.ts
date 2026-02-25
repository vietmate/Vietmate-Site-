
export enum Region {
  NORTH = 'North Vietnam',
  CENTRAL = 'Central Vietnam',
  SOUTH = 'South Vietnam',
  NATIONWIDE = 'Nationwide'
}

export interface Tour {
  id: string;
  title: string;
  description: string;
  region: Region;
  duration: string;
  price: number;
  imageUrl: string;
  highlights: string[];
}

export interface CustomTourRequest {
  fullName: string;
  email: string;
  groupSize: number;
  regionInterest: Region[];
  estimatedDate: string;
  durationDays: number;
  notes: string;
}
