import { Calculator, FileText, MessageSquare, RotateCcw } from 'lucide-react';
import {
  BusinessScale,
  CalculatorConfig,
  DepthTier,
  PERMIT_TYPE_LABELS,
  PermitType,
  RegionZone,
} from '../types/permit';
import { calculatePermitEstimate, formatIDR } from '../utils/permitEngine';

interface CostCalculatorProps {
  config: CalculatorConfig;
  onChange: (next: CalculatorConfig) => void;
  onReset: () => void;
  onApplyToDocuments: (config: CalculatorConfig) => void;
  onApplyToConsultation: (config: CalculatorConfig, summaryText: string) => void;
}

const SCALE_OPTIONS: { value: BusinessScale; label: string; desc: string }[] = [
  { value: 'umkm', label: 'UMKM / Komersial Ringan', desc: 'Debit < 50 m³/hari' },
  { value: 'komersial', label: 'Komersial / Hotel / RS', desc: 'Debit 50 – 150 m³/hari' },
  { value: 'industri', label: 'Industri / Kawasan', desc: 'Debit > 150 m³/hari' },
];

const DEPTH_OPTIONS: { value: DepthTier; label: string; desc: string }[] = [
  { value: 'dangkal', label: '< 40 Meter', desc: 'Akuifer dangkal' },
  { value: 'menengah', label: '40 – 100 Meter', desc: 'Akuifer menengah' },
  { value: 'dalam', label: '> 100 Meter', desc: 'Akuifer tertekan dalam' },
];

const REGION_OPTIONS: { value: RegionZone; label: string }[] = [
  { value: 'jabar-jabodetabek', label: 'Cirebon, Jawa Barat & Jabodetabek' },
  { value: 'jateng-jatim', label: 'Jawa Tengah, DIY & Jawa Timur' },
  { value: 'luar-jawa', label: 'Sumatera, Kalimantan, Sulawesi & Bali' },
];

export function CostCalculator({
  config,
  onChange,
  onReset,
  onApplyToDocuments,
  onApplyToConsultation,
}: CostCalculatorProps) {
  const estimate = calculatePermitEstimate(config);

  const buildSummaryText = () => {
    return [
      `Estimasi Permohonan: ${PERMIT_TYPE_LABELS[config.permitType]}`,
      `Skala Usaha: ${SCALE_OPTIONS.find((s) => s.value === config.scale)?.label}`,
      `Jumlah Sumur: ${config.wellCount} titik`,
      `Kedalaman: ${DEPTH_OPTIONS.find((d) => d.value === config.depthTier)?.label}`,
      `Wilayah: ${REGION_OPTIONS.find((r) => r.value === config.region)?.label}`,
      `Kisaran Biaya: ${formatIDR(estimate.totalMin)} – ${formatIDR(estimate.totalMax)}`,
      `Estimasi Waktu: ${estimate.estimatedDaysMin}–${estimate.estimatedDaysMax} hari kerja`,
    ].join('\n');
  };

  return (
    <section id="kalkulator" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-2">
              Simulasi Transparan
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Kalkulator Estimasi Biaya &amp; Waktu SIPA/IPAT
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Rencanakan anggaran dan jadwal perizinan air tanah usaha Anda secara terukur
              berdasarkan jenis permohonan, jumlah sumur, kedalaman, dan wilayah proyek.
            </p>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Parameter</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Parameters Panel */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-7">
            {/* 1. Permit Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                1. Jenis Layanan Perizinan
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(PERMIT_TYPE_LABELS) as PermitType[]).map((type) => {
                  const active = config.permitType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => onChange({ ...config, permitType: type })}
                      className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-800 text-white border-blue-800'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                      }`}
                    >
                      {PERMIT_TYPE_LABELS[type]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Scale & Debit */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                2. Skala Usaha &amp; Perkiraan Kebutuhan Debit
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SCALE_OPTIONS.map((option) => {
                  const active = config.scale === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onChange({ ...config, scale: option.value })}
                      className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-800 text-white border-blue-800'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                      }`}
                    >
                      <div className="text-sm font-semibold">{option.label}</div>
                      <div
                        className={`text-xs mt-0.5 font-mono tabular-nums ${
                          active ? 'text-sky-200' : 'text-slate-500'
                        }`}
                      >
                        {option.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Well Count & Depth */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="calc-well-count"
                    className="text-sm font-semibold text-slate-900"
                  >
                    3. Jumlah Titik Sumur Bor
                  </label>
                  <span className="font-mono text-sm font-bold text-blue-800 tabular-nums">
                    {config.wellCount} Titik
                  </span>
                </div>
                <input
                  id="calc-well-count"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={config.wellCount}
                  onChange={(e) =>
                    onChange({ ...config, wellCount: Number(e.target.value) })
                  }
                  className="w-full accent-blue-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-xs font-mono text-slate-500 mt-1.5 tabular-nums">
                  <span>1 Titik</span>
                  <span>5 Titik</span>
                  <span>10 Titik</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="calc-region"
                  className="block text-sm font-semibold text-slate-900 mb-2"
                >
                  4. Wilayah Lokasi Proyek
                </label>
                <select
                  id="calc-region"
                  value={config.region}
                  onChange={(e) =>
                    onChange({ ...config, region: e.target.value as RegionZone })
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  {REGION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 5. Depth */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                5. Perkiraan Kedalaman Sumur
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {DEPTH_OPTIONS.map((option) => {
                  const active = config.depthTier === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onChange({ ...config, depthTier: option.value })}
                      className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-800 text-white border-blue-800'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                      }`}
                    >
                      <div className="text-sm font-semibold font-mono tabular-nums">
                        {option.label}
                      </div>
                      <div
                        className={`text-xs mt-0.5 ${
                          active ? 'text-sky-200' : 'text-slate-500'
                        }`}
                      >
                        {option.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Technical Add-ons */}
            <div>
              <span className="block text-sm font-semibold text-slate-900 mb-3">
                6. Kebutuhan Teknis Tambahan
              </span>
              <div className="space-y-2.5">
                <label className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-pointer hover:border-blue-300">
                  <input
                    type="checkbox"
                    checked={config.includePolygonDesign}
                    onChange={(e) =>
                      onChange({ ...config, includePolygonDesign: e.target.checked })
                    }
                    className="mt-0.5 w-4 h-4 accent-blue-800 rounded cursor-pointer"
                  />
                  <div>
                    <div className="text-sm font-medium text-slate-900">
                      Pembuatan Peta Polygon (SHP/KML) &amp; Desain Gambar Konstruksi
                    </div>
                    <div className="text-xs text-slate-500">
                      Direkomendasikan jika pemohon belum memiliki file koordinat polygon dan gambar teknis sumur.
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-pointer hover:border-blue-300">
                  <input
                    type="checkbox"
                    checked={config.includeGeolistrik}
                    onChange={(e) =>
                      onChange({ ...config, includeGeolistrik: e.target.checked })
                    }
                    className="mt-0.5 w-4 h-4 accent-blue-800 rounded cursor-pointer"
                  />
                  <div>
                    <div className="text-sm font-medium text-slate-900">
                      Survei Lapangan Geolistrik / Borehole Logging &amp; Uji Pemompaan
                    </div>
                    <div className="text-xs text-slate-500">
                      Pengukuran langsung kondisi akuifer dan debit aman sumur oleh tim lapangan.
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-pointer hover:border-blue-300">
                  <input
                    type="checkbox"
                    checked={config.includeResapanPantau}
                    onChange={(e) =>
                      onChange({ ...config, includeResapanPantau: e.target.checked })
                    }
                    className="mt-0.5 w-4 h-4 accent-blue-800 rounded cursor-pointer"
                  />
                  <div>
                    <div className="text-sm font-medium text-slate-900">
                      Pendampingan Dokumen Sumur Resapan / Imbuhan &amp; Sumur Pantau
                    </div>
                    <div className="text-xs text-slate-500">
                      Penyusunan spesifikasi sumur konservasi sesuai syarat evaluator instansi.
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Result Panel */}
          <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-xl border border-slate-800 p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <p className="text-xs font-mono text-sky-300">Hasil Simulasi Anggaran</p>
                <h3 className="font-display text-lg font-bold text-white mt-0.5">
                  Ringkasan Estimasi Pendampingan
                </h3>
              </div>
              <Calculator className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
            </div>

            <div>
              <div className="text-xs text-slate-300 mb-1">
                Estimasi Total Investasi Pendampingan
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums">
                {formatIDR(estimate.totalMin)} – {formatIDR(estimate.totalMax)}
              </div>
              <div className="mt-2 text-xs font-mono text-sky-300 tabular-nums">
                Estimasi Durasi Proses: {estimate.estimatedDaysMin}–{estimate.estimatedDaysMax} Hari Kerja
              </div>
            </div>

            {/* Itemized Breakdown Table */}
            <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-300">Jasa Konsultansi &amp; Pengawalan OSS</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatIDR(estimate.baseConsultancyFee)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-300">Penyusunan Dokumen &amp; Desain Teknis</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatIDR(estimate.technicalDocFee)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-300">Survei Lapangan &amp; Konservasi</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {estimate.fieldSurveyFee > 0 ? formatIDR(estimate.fieldSurveyFee) : 'Opsional'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-300">Mobilisasi Wilayah Proyek</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatIDR(estimate.regionMobilizationFee)}
                </span>
              </div>
            </div>

            {/* Regulatory Note */}
            <div className="pt-4 border-t border-white/10">
              <div className="text-xs font-semibold text-sky-300 mb-1.5">
                Catatan Regulasi &amp; Zona Konservasi
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {estimate.conservationNote}
              </p>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                *Estimasi belum termasuk PNBP/retribusi resmi negara (jika ada) dan konstruksi fisik pemboran. Nilai final dikonfirmasi setelah asesmen koordinat lokasi.
              </p>
            </div>

            {/* Handoff Actions */}
            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={() => onApplyToDocuments(config)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Integrasikan ke Dokumen Otomatis</span>
              </button>

              <button
                type="button"
                onClick={() => onApplyToConsultation(config, buildSummaryText())}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasikan Rincian Biaya Ini</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
