export interface Department {
  id: string;
  name: string;
  head: string;
  email: string;
  phone: string;
  description: string;
  icon: string;
}

export interface Document {
  id: string;
  title: string;
  category: 'Tender' | 'IDP' | 'Budget' | 'Policy' | 'Report' | 'Quotation' | 'Supply Chain Document' | 'Public Notice' | 'SDBIP' | 'Annual Report' | 'Financial Statement' | 'Performance Agreement' | 'Performance Report' | 'In-Year Report' | 'By-Law' | 'Vacancy';
  date: string;
  closingDate?: string;
  contact?: string;
  status?: 'Open' | 'Closed' | 'Awarded';
  size: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}
