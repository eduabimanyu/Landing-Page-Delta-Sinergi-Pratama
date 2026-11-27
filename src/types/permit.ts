export type PermitType =
  | 'sipa-baru'
  | 'sipa-perpanjangan'
  | 'sipa-perubahan'
  | 'ipat-laporan';

export type BusinessScale = 'umkm' | 'komersial' | 'industri';

export type DepthTier = 'dangkal' | 'menengah' | 'dalam';

export type RegionZone = 'jabar-jabodetabek' | 'jateng-jatim' | 'luar-jawa';

export interface CalculatorConfig {
  permitType: PermitType;
  scale: BusinessScale;
  wellCount: number;
  depthTier: DepthTier;
  region: RegionZone;
  includeGeolistrik: boolean;
  includePolygonDesign: boolean;
  includeResapanPantau: boolean;
}

export interface DocumentFormData {
  companyName: string;
  picName: string;
  picPosition: string;
  nib: string;
  kbliCode: string;
  kbliLabel: string;
  wellAddress: string;
  regencyProvince: string;
  coordinates: string;
  permitType: PermitType;
  wellCount: number;
  dailyDebitM3: number;
  depthMeters: number;
  waterUsagePurpose: string;
}

export interface ChecklistRequirement {
  id: string;
  title: string;
  category: 'Administrasi OSS' | 'Teknis Hidrogeologi' | 'Kewajiban Konservasi';
  mandatoryNote: string;
  appliesTo: string;
}

export const COMPANY_INFO = {
  name: 'CV. Delta Sinergi Pratama',
  shortName: 'Delta Sinergi Pratama',
  role: 'Konsultan Perizinan Air Tanah (SIPA/IPAT)',
  address: 'Jl. Ampera VII RT 05/RW 01, Kel. Pekiringan, Kec. Kesambi, Kota Cirebon',
  phoneDisplay: '0851-9926-0058',
  whatsappNumber: '6285199260058',
  email: 'cvdeltasinergipratama@gmail.com',
  companyProfilePdf:
    '/assets/aistudio/CompanyProfile_PerizinanAirTanah_SIPA-IPAT_Delta_DSP_71e1518b.pdf',
};

export const PERMIT_TYPE_LABELS: Record<PermitType, string> = {
  'sipa-baru': 'Pengajuan Izin Baru (SIPA / IPAT)',
  'sipa-perpanjangan': 'Perpanjangan Masa Berlaku SIPA',
  'sipa-perubahan': 'Perubahan Debit / Spesifikasi / Tambah Sumur',
  'ipat-laporan': 'Pelaporan Teknik & Pembaruan Kewajiban',
};

export const KBLI_PRESETS = [
  { code: '10799', label: 'Industri Produk Makanan & Minuman' },
  { code: '55110', label: 'Hotel Bintang & Akomodasi Komersial' },
  { code: '86101', label: 'Aktivitas Rumah Sakit & Layanan Kesehatan' },
  { code: '13134', label: 'Industri Tekstil, Pencelupan & Garmen' },
  { code: '68111', label: 'Real Estat & Pengelola Kawasan Industri' },
  { code: '22299', label: 'Industri Manufaktur & Pengolahan Plastik/Logam' },
];
