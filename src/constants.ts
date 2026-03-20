import { Department, Document, NewsItem, GalleryImage } from './types';

// Municipality images for NEWS
import youthImg from './assets/municipality/youth.jpeg';
import roadImg from './assets/municipality/road.jpg';
import cleanImg from './assets/municipality/clean.jpeg';

// Gallery images
import gallery1Img from './assets/images/gallery1.jpg';
import gallery2Img from './assets/images/gallery2.avif';
import gallery3Img from './assets/images/gallery3.avif';
import gallery4Img from './assets/images/gallery4.jpg';
import gallery5Img from './assets/images/gallery5.avif';
import gallery6Img from './assets/images/gallery6.jpg';
import gallery7Img from './assets/images/gallery7.jpeg';
import gallery8Img from './assets/images/gallery8.jpg';
import gallery9Img from './assets/images/gallery9.avif';
import gallery10Img from './assets/images/gallery10.jpg';
import gallery11Img from './assets/images/gallery11.jpg';
import gallery12Img from './assets/images/gallery12.jpg';
import gallery13Img from './assets/images/gallery13.jpg';

export const DEPARTMENTS: Department[] = [
  {
    id: '1',
    name: 'Office of the Municipal Manager',
    head: 'Dr. V.J. Mthembu',
    email: 'mm@big5hlabisa.gov.za',
    phone: '035 838 8500',
    description: 'Strategic leadership and administrative oversight of the municipality.',
    icon: 'Shield'
  },
  {
    id: '2',
    name: 'Corporate Services',
    head: 'Mr. S.M. Gumbi',
    email: 'corporate@big5hlabisa.gov.za',
    phone: '035 838 8501',
    description: 'Human resources, legal services, and administrative support.',
    icon: 'Users'
  },
  {
    id: '3',
    name: 'Financial Services',
    head: 'Mrs. N.P. Cele (CFO)',
    email: 'cfo@big5hlabisa.gov.za',
    phone: '035 838 8502',
    description: 'Budgeting, financial reporting, and supply chain management.',
    icon: 'Wallet'
  },
  {
    id: '4',
    name: 'Community Services',
    head: 'Mr. T.S. Khumalo',
    email: 'community@big5hlabisa.gov.za',
    phone: '035 838 8503',
    description: 'Waste management, parks, libraries, and social development.',
    icon: 'Heart'
  },
  {
    id: '5',
    name: 'Technical Services',
    head: 'Mr. M.B. Ngcobo',
    email: 'technical@big5hlabisa.gov.za',
    phone: '035 838 8504',
    description: 'Infrastructure development, roads, and electricity maintenance.',
    icon: 'Settings'
  },
  {
    id: '6',
    name: 'Planning & Economic Development',
    head: 'Ms. L.S. Buthelezi',
    email: 'planning@big5hlabisa.gov.za',
    phone: '035 838 8505',
    description: 'Town planning, local economic development, and tourism.',
    icon: 'Map'
  }
];

export const DOCUMENTS: Document[] = [
  {
    id: 'T2024-001',
    title: 'Provision of Security Services for 36 Months',
    category: 'Tender',
    date: '2024-03-15',
    closingDate: '2024-04-15',
    contact: 'Mr. S.M. Gumbi',
    status: 'Open',
    size: '2.4 MB'
  },
  {
    id: 'T2024-002',
    title: 'Supply and Delivery of Office Stationery',
    category: 'Tender',
    date: '2024-03-10',
    closingDate: '2024-04-05',
    contact: 'Mrs. N.P. Cele',
    status: 'Open',
    size: '1.1 MB'
  },
  {
    id: 'T2024-003',
    title: 'Rehabilitation of Hlabisa Main Road',
    category: 'Tender',
    date: '2024-03-18',
    closingDate: '2024-04-20',
    contact: 'Mr. M.B. Ngcobo',
    status: 'Open',
    size: '3.5 MB'
  },
  {
    id: 'T2024-004',
    title: 'Upgrade of Municipal IT Infrastructure',
    category: 'Tender',
    date: '2024-03-20',
    closingDate: '2024-04-10',
    contact: 'Dr. V.J. Mthembu',
    status: 'Open',
    size: '1.8 MB'
  },
  {
    id: 'T2024-005',
    title: 'Waste Management Services - Ward 3 & 4',
    category: 'Tender',
    date: '2024-03-22',
    closingDate: '2024-04-12',
    contact: 'Mr. T.S. Khumalo',
    status: 'Open',
    size: '2.1 MB'
  },
  {
    id: 'IDP-2024',
    title: 'Integrated Development Plan (IDP) 2024/2025 Review',
    category: 'IDP',
    date: '2024-02-28',
    size: '15.6 MB'
  },
  {
    id: 'B-2024',
    title: 'Annual Budget 2024/2025 Draft',
    category: 'Budget',
    date: '2024-03-01',
    size: '8.4 MB'
  },
  {
    id: 'P-2024-01',
    title: 'Supply Chain Management Policy 2024',
    category: 'Policy',
    date: '2024-01-15',
    size: '1.8 MB'
  },
  {
    id: 'Q2024-001',
    title: 'Supply of Cleaning Materials for Hlabisa Office',
    category: 'Quotation',
    date: '2024-03-20',
    closingDate: '2024-03-27',
    contact: 'Mrs. N.P. Cele',
    status: 'Open',
    size: '0.5 MB'
  },
  {
    id: 'Q2024-002',
    title: 'Catering Services for Council Meeting',
    category: 'Quotation',
    date: '2024-03-21',
    closingDate: '2024-03-25',
    contact: 'Mr. S.M. Gumbi',
    status: 'Open',
    size: '0.4 MB'
  },
  {
    id: 'Q2024-003',
    title: 'Supply and Delivery of Protective Clothing',
    category: 'Quotation',
    date: '2024-03-22',
    closingDate: '2024-03-29',
    contact: 'Mr. T.S. Khumalo',
    status: 'Open',
    size: '0.6 MB'
  },
  {
    id: 'SCM-001',
    title: 'General Conditions of Contract',
    category: 'Supply Chain Document',
    date: '2024-01-01',
    size: '1.2 MB'
  },
  {
    id: 'SCM-002',
    title: 'MBD 4 - Declaration of Interest',
    category: 'Supply Chain Document',
    date: '2024-01-01',
    size: '0.3 MB'
  },
  {
    id: 'SCM-003',
    title: 'MBD 6.1 - Preference Points Claim Form',
    category: 'Supply Chain Document',
    date: '2024-01-01',
    size: '0.4 MB'
  },
  {
    id: 'R-2023-04',
    title: 'Annual Report 2022/2023 Final',
    category: 'Report',
    date: '2024-01-30',
    size: '12.4 MB'
  },
  {
    id: 'R-2024-Q2',
    title: 'Section 71 Report - Quarter 2 2023/2024',
    category: 'Report',
    date: '2024-02-15',
    size: '4.2 MB'
  },
  {
    id: 'PN-2024-01',
    title: 'Notice of Council Meeting - March 2024',
    category: 'Public Notice',
    date: '2024-03-12',
    size: '0.8 MB'
  },
  {
    id: 'PN-2024-02',
    title: 'Water Interruption Notice: Ward 5',
    category: 'Public Notice',
    date: '2024-03-12',
    size: '0.2 MB'
  },
  {
    id: 'PN-2024-03',
    title: 'Public Participation: Draft IDP 2024/2025',
    category: 'Public Notice',
    date: '2024-03-15',
    size: '0.5 MB'
  },
  {
    id: 'SDBIP-2024',
    title: 'Service Delivery and Budget Implementation Plan (SDBIP) 2024/2025',
    category: 'SDBIP',
    date: '2024-03-10',
    size: '4.2 MB'
  },
  {
    id: 'AR-2023',
    title: 'Annual Report 2022/2023',
    category: 'Annual Report',
    date: '2024-01-15',
    size: '12.8 MB'
  },
  {
    id: 'FS-2023',
    title: 'Annual Financial Statements 2022/2023',
    category: 'Financial Statement',
    date: '2023-12-20',
    size: '6.4 MB'
  },
  {
    id: 'PA-2024-01',
    title: 'Performance Agreement: Municipal Manager 2024/2025',
    category: 'Performance Agreement',
    date: '2024-03-01',
    size: '1.2 MB'
  },
  {
    id: 'PR-2023-Q4',
    title: 'Quarterly Performance Report - Q4 2022/2023',
    category: 'Performance Report',
    date: '2023-10-15',
    size: '3.1 MB'
  },
  {
    id: 'IYR-2024-02',
    title: 'Section 71 In-Year Budget Statement - February 2024',
    category: 'In-Year Report',
    date: '2024-03-14',
    size: '2.5 MB'
  },
  {
    id: 'BL-2024-01',
    title: 'Municipal Property Rates By-Law 2024',
    category: 'By-Law',
    date: '2024-01-10',
    size: '0.9 MB'
  },
  {
    id: 'V2024-001',
    title: 'Director: Corporate Services',
    category: 'Vacancy',
    date: '2024-03-15',
    closingDate: '2024-04-15',
    contact: 'Human Resources',
    status: 'Open',
    size: '1.4 MB'
  },
  {
    id: 'V2024-002',
    title: 'Senior Accountant: Expenditure',
    category: 'Vacancy',
    date: '2024-03-18',
    closingDate: '2024-04-05',
    contact: 'Human Resources',
    status: 'Open',
    size: '1.1 MB'
  },
  {
    id: 'V2024-003',
    title: 'General Assistant (5 Posts)',
    category: 'Vacancy',
    date: '2024-03-20',
    closingDate: '2024-04-10',
    contact: 'Human Resources',
    status: 'Open',
    size: '0.8 MB'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: 'N1',
    title: 'Municipality Launches New Youth Skills Program',
    date: 'March 10, 2024',
    category: 'Community',
    excerpt: 'The Big5 Hlabisa Local Municipality has officially launched a skills development program aimed at empowering 200 local youths...',
    image: youthImg
  },
  {
    id: 'N2',
    title: 'Road Infrastructure Project Reaches 70% Completion',
    date: 'March 05, 2024',
    category: 'Development',
    excerpt: 'The R25 million road rehabilitation project in Ward 4 is nearing completion, promising better connectivity for residents...',
    image: roadImg
  },
  {
    id: 'N3',
    title: 'Clean-Up Campaign: Keeping Our Town Beautiful',
    date: 'February 28, 2024',
    category: 'Environment',
    excerpt: 'Join us this Saturday for the monthly community clean-up campaign. Let us work together to keep Big5 Hlabisa clean...',
    image: cleanImg
  }
];

export const GALLERY: GalleryImage[] = [
  { id: 'G1', url: gallery1Img, caption: 'Municipal Infrastructure' },
  { id: 'G2', url: gallery2Img, caption: 'Community Development' },
  { id: 'G3', url: gallery3Img, caption: 'Local Landscapes' },
  { id: 'G4', url: gallery4Img, caption: 'Public Services' },
  { id: 'G5', url: gallery5Img, caption: 'Municipal Projects' },
  { id: 'G6', url: gallery6Img, caption: 'Community Engagement' },
  { id: 'G7', url: gallery7Img, caption: 'Local Heritage' },
  { id: 'G8', url: gallery8Img, caption: 'Economic Growth' },
  { id: 'G9', url: gallery9Img, caption: 'Municipal Events' },
  { id: 'G10', url: gallery10Img, caption: 'Public Infrastructure' },
  { id: 'G11', url: gallery11Img, caption: 'Community Support' },
  { id: 'G12', url: gallery12Img, caption: 'Local Governance' },
  { id: 'G13', url: gallery13Img, caption: 'Future Developments' }
];

export const EVENTS = [
  {
    id: 'E1',
    title: 'Annual Mayoral Cup 2024',
    date: 'April 20, 2024',
    time: '09:00 AM',
    location: 'Hlabisa Sports Ground',
    category: 'Sports'
  },
  {
    id: 'E2',
    title: 'Strategic Planning Workshop',
    date: 'April 25, 2024',
    time: '10:00 AM',
    location: 'Municipal Council Chamber',
    category: 'Governance'
  },
  {
    id: 'E3',
    title: 'Community Health Awareness Day',
    date: 'May 02, 2024',
    time: '08:30 AM',
    location: 'Ward 3 Community Hall',
    category: 'Health'
  }
];
