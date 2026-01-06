
export interface Experience {
  title: string;
  organization: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export interface Program {
  title: string;
  period: string;
  details: string[];
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  year: string;
  honors?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}
