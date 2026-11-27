import {
  CalculatorConfig,
  ChecklistRequirement,
  DocumentFormData,
  PermitType,
} from '../types/permit';

export interface CostBreakdown {
  baseConsultancyFee: number;
  technicalDocFee: number;
  fieldSurveyFee: number;
  regionMobilizationFee: number;
  totalMin: number;
  totalMax: number;
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  requiresMonitoringWell: boolean;
  requiresRechargeWell: boolean;
  conservationNote: string;
}

export function calculatePermitEstimate(config: CalculatorConfig): CostBreakdown {
  const permitBaseMap: Record<PermitType, number> = {
    'sipa-baru': 18000000,
    'sipa-perpanjangan': 14500000,
    'sipa-perubahan': 16000000,
    'ipat-laporan': 9500000,
  };

  const scaleMultiplierMap = {
    umkm: 1.0,
    komersial: 1.25,
    industri: 1.55,
  };

  const depthTechFeeMap = {
    dangkal: 3500000,
    menengah: 6000000,
    dalam: 9500000,
  };

  const regionFeeMap = {
    'jabar-jabodetabek': 1500000,
    'jateng-jatim': 3500000,
    'luar-jawa': 7500000,
  };

  const extraWells = Math.max(0, config.wellCount - 1);
  const baseConsultancyFee = Math.round(
    permitBaseMap[config.permitType] * scaleMultiplierMap[config.scale] +
      extraWells * 4200000
  );

  let technicalDocFee = depthTechFeeMap[config.depthTier] + extraWells * 2000000;
  if (config.includePolygonDesign) {
    technicalDocFee += 2500000 + extraWells * 750000;
  }

  let fieldSurveyFee = 0;
  if (config.includeGeolistrik) {
    fieldSurveyFee += 6500000 + extraWells * 1500000;
  }
  if (config.includeResapanPantau) {
    fieldSurveyFee += 4500000;
  }

  const regionMobilizationFee =
    config.permitType === 'ipat-laporan' && !config.includeGeolistrik
      ? Math.round(regionFeeMap[config.region] * 0.5)
      : regionFeeMap[config.region];

  const rawTotal =
    baseConsultancyFee + technicalDocFee + fieldSurveyFee + regionMobilizationFee;

  const totalMin = Math.round((rawTotal * 0.94) / 100000) * 100000;
  const totalMax = Math.round((rawTotal * 1.1) / 100000) * 100000;

  let estimatedDaysMin = 25;
  let estimatedDaysMax = 45;

  if (config.permitType === 'sipa-baru') {
    estimatedDaysMin = 35;
    estimatedDaysMax = 60;
  } else if (config.permitType === 'sipa-perpanjangan') {
    estimatedDaysMin = 25;
    estimatedDaysMax = 40;
  } else if (config.permitType === 'sipa-perubahan') {
    estimatedDaysMin = 30;
    estimatedDaysMax = 50;
  } else {
    estimatedDaysMin = 14;
    estimatedDaysMax = 25;
  }

  if (config.scale === 'industri' || config.wellCount >= 3) {
    estimatedDaysMin += 7;
    estimatedDaysMax += 12;
  }

  const requiresMonitoringWell =
    config.scale === 'industri' || config.wellCount >= 3 || config.depthTier === 'dalam';
  const requiresRechargeWell =
    config.permitType === 'sipa-baru' ||
    config.permitType === 'sipa-perpanjangan' ||
    config.scale !== 'umkm';

  const conservationNote = requiresMonitoringWell
    ? 'Berdasarkan kapasitas & jumlah sumur, wajib melampirkan kajian sumur pantau serta fasilitas sumur resapan/imbuhan sesuai zona konservasi CAT.'
    : requiresRechargeWell
    ? 'Disyaratkan melampirkan rencana/dokumentasi sumur resapan, water meter tersegel, dan batas debit harian sesuai zona konservasi.'
    : 'Wajib pemasangan water meter tersegel dan pelaporan debit pemakaian berkala pasca-izin terbit.';

  return {
    baseConsultancyFee,
    technicalDocFee,
    fieldSurveyFee,
    regionMobilizationFee,
    totalMin,
    totalMax,
    estimatedDaysMin,
    estimatedDaysMax,
    requiresMonitoringWell,
    requiresRechargeWell,
    conservationNote,
  };
}

export function formatIDR(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function generateChecklistForDocument(
  data: DocumentFormData
): ChecklistRequirement[] {
  const baseRequirements: ChecklistRequirement[] = [
    {
      id: 'oss-nib',
      title: 'NIB & Kesesuaian Kode KBLI pada Akun Resmi OSS-RBA',
      category: 'Administrasi OSS',
      mandatoryNote: 'Pastikan KBLI usaha terdaftar aktif & lokasi persil sesuai PKKPR.',
      appliesTo: 'Semua Permohonan',
    },
    {
      id: 'peta-polygon',
      title: 'Peta Lokasi Titik Sumur & Peta Polygon (Format SHP / KML)',
      category: 'Teknis Hidrogeologi',
      mandatoryNote: 'Koordinat geografis akurat mengacu pada kondisi lapangan aktual.',
      appliesTo: 'Semua Permohonan',
    },
    {
      id: 'desain-konstruksi',
      title: 'Gambar Desain Konstruksi Sumur Bor & Penampang Litologi',
      category: 'Teknis Hidrogeologi',
      mandatoryNote: 'Mencantumkan pipa jambang, saringan (screen), grouting semen, dan kedalaman.',
      appliesTo: 'Semua Permohonan',
    },
    {
      id: 'water-meter',
      title: 'Spesifikasi & Dokumentasi Pemasangan Water Meter Tersegel',
      category: 'Kewajiban Konservasi',
      mandatoryNote: 'Wajib terpasang pada pipa keluar sumur produksi untuk pencatatan debit.',
      appliesTo: 'Semua Permohonan',
    },
  ];

  if (data.permitType === 'sipa-baru') {
    baseRequirements.push(
      {
        id: 'kajian-kelayakan',
        title: 'Studi Kelayakan Lokasi & Kajian Zona Konservasi Air Tanah',
        category: 'Teknis Hidrogeologi',
        mandatoryNote: 'Menjamin pengambilan debit tidak melebihi daya dukung CAT setempat.',
        appliesTo: 'SIPA Baru',
      },
      {
        id: 'surat-kesanggupan',
        title: 'Surat Pernyataan Kesanggupan Memenuhi Kewajiban Pasca-Izin',
        category: 'Administrasi OSS',
        mandatoryNote: 'Bermeterai dan ditandatangani direksi / penanggung jawab usaha.',
        appliesTo: 'SIPA Baru',
      }
    );
  }

  if (data.permitType === 'sipa-perpanjangan') {
    baseRequirements.push(
      {
        id: 'audit-kewajiban',
        title: 'Bukti Pelaporan Debit & Audit Pemenuhan Kewajiban Izin Sebelumnya',
        category: 'Administrasi OSS',
        mandatoryNote: 'Rekapitulasi log pencatatan meter air dan bukti bayar pajak air tanah.',
        appliesTo: 'Perpanjangan SIPA',
      },
      {
        id: 'uji-pemompaan',
        title: 'Laporan Hasil Uji Pemompaan (Pumping Test) & Kualitas Air Terbaru',
        category: 'Teknis Hidrogeologi',
        mandatoryNote: 'Memvalidasi kondisi akuifer serta kelayakan debit yang diperpanjang.',
        appliesTo: 'Perpanjangan SIPA',
      }
    );
  }

  if (data.permitType === 'sipa-perubahan') {
    baseRequirements.push(
      {
        id: 'analisis-perubahan',
        title: 'Justifikasi Teknis Perubahan Debit, Spesifikasi, atau Penambahan Sumur',
        category: 'Teknis Hidrogeologi',
        mandatoryNote: 'Membandingkan kapasitas eksisting vs kebutuhan operasional terbaru.',
        appliesTo: 'Perubahan SIPA',
      },
      {
        id: 'revisi-konstruksi',
        title: 'Revisi Gambar Konstruksi & Pembaruan Register Kewajiban',
        category: 'Administrasi OSS',
        mandatoryNote: 'Menyesuaikan perubahan teknis pada sistem evaluator instansi terkait.',
        appliesTo: 'Perubahan SIPA',
      }
    );
  }

  if (data.permitType === 'ipat-laporan') {
    baseRequirements.push(
      {
        id: 'pencocokan-konstruksi',
        title: 'Laporan Pencocokan Hasil Konstruksi Fisik dengan Desain Terdaftar',
        category: 'Teknis Hidrogeologi',
        mandatoryNote: 'Dilengkapi foto lapangan georeferensi dan log pemboran aktual.',
        appliesTo: 'Laporan Teknik',
      },
      {
        id: 'pelaporan-fisik',
        title: 'Berita Acara Pelaporan Pekerjaan Fisik ke Instansi ESDM Terkait',
        category: 'Administrasi OSS',
        mandatoryNote: 'Disusun untuk verifikasi kesesuaian konstruksi pasca pelaksanaan.',
        appliesTo: 'Laporan Teknik',
      }
    );
  }

  if (data.dailyDebitM3 >= 50 || data.wellCount >= 2 || data.depthMeters >= 80) {
    baseRequirements.push({
      id: 'sumur-resapan-pantau',
      title: 'Dokumentasi & Rencana Sumur Resapan / Imbuhan / Sumur Pantau',
      category: 'Kewajiban Konservasi',
      mandatoryNote: `Diwajibkan karena debit rencana ${data.dailyDebitM3} m³/hari atau kedalaman ${data.depthMeters} m.`,
      appliesTo: 'Ambang Konservasi',
    });
  }

  return baseRequirements;
}
