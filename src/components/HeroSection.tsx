import { useState } from 'react';
import { ArrowRight, Download, Layers } from 'lucide-react';
import { COMPANY_INFO } from '../types/permit';

interface HeroSectionProps {
  onStartConsultation: () => void;
  onJumpToCalculator: () => void;
}

interface AquiferLayerSpec {
  id: string;
  code: string;
  title: string;
  regulation: string;
  metric: string;
  description: string;
}

const AQUIFER_LAYERS: AquiferLayerSpec[] = [
  {
    id: 'wellhead',
    code: '01',
    title: 'Kepala Sumur & Water Meter Tersegel',
    regulation: 'Kewajiban Pelaporan Debit OSS',
    metric: 'Akurasi Meter ±2%',
    description:
      'Setiap sumur produksi wajib dilengkapi water meter tersegel dan titik pengambilan sampel untuk pelaporan debit berkala pasca-izin terbit.',
  },
  {
    id: 'casing',
    code: '02',
    title: 'Pipa Jambang, Grouting & Saringan (Screen)',
    regulation: 'Standar Gambar Konstruksi SIPA',
    metric: 'Grouting Semen Min. 10 m',
    description:
      'Desain konstruksi sumur harus mencantumkan diameter pipa jambang, posisi screen pada akuifer sasaran, dan penyegelan semen mencegah pencemaran akuifer dangkal.',
  },
  {
    id: 'recharge',
    code: '03',
    title: 'Sumur Resapan, Imbuhan & Sumur Pantau',
    regulation: 'Konservasi & Audit Kewajiban',
    metric: 'Rasio Imbuhan Terukur',
    description:
      'Pemenuhan kewajiban sumur resapan/imbuhan dan sumur pantau menjadi syarat utama verifikasi izin baru maupun perpanjangan SIPA/IPAT.',
  },
  {
    id: 'aquifer',
    code: '04',
    title: 'Akuifer Tertekan & Zona Konservasi CAT',
    regulation: 'Evaluasi Berlapis Instansi ESDM',
    metric: 'Batas Debit Zona Aman',
    description:
      'Kuota debit pengambilan air tanah ditetapkan mengikuti peta zona konservasi Cekungan Air Tanah (CAT) dan hasil uji pemompaan.',
  },
];

const HERO_STANDARDS = [
  {
    index: '01',
    title: 'Sistem Resmi OSS-RBA',
    detail: 'Pengawalan terstruktur melewati tahapan evaluator berlapis hingga izin terbit.',
  },
  {
    index: '02',
    title: 'Mengikuti Zona Konservasi',
    detail: 'Perhitungan alokasi debit selaras dengan daya dukung Cekungan Air Tanah (CAT).',
  },
  {
    index: '03',
    title: 'Sesuai Kondisi Lapangan',
    detail: 'Dokumen teknis, peta polygon, dan gambar konstruksi akurat dengan kondisi aktual.',
  },
  {
    index: '04',
    title: 'Kewajiban Pasca-Izin',
    detail: 'Pendampingan berkelanjutan meliputi pelaporan debit, perpanjangan, dan perubahan.',
  },
];

export function HeroSection({
  onStartConsultation,
  onJumpToCalculator,
}: HeroSectionProps) {
  const [activeLayerId, setActiveLayerId] = useState<string>('wellhead');
  const activeLayer =
    AQUIFER_LAYERS.find((layer) => layer.id === activeLayerId) ?? AQUIFER_LAYERS[0];

  return (
    <section className="relative bg-white border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-blue-800 tracking-wide mb-4">
                {COMPANY_INFO.role} <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> Kota Cirebon &amp; Seluruh Indonesia
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.12] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
              >
                Solusi Tepat Pendampingan Perizinan Air Tanah (SIPA &amp; IPAT)
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                CV. Delta Sinergi Pratama membantu pelaku usaha mengurus izin pengusahaan
                air tanah melalui jalur resmi OSS-RBA—mulai dari asesmen lokasi, penyusunan
                dokumen teknis, verifikasi instansi, hingga kepatuhan pasca-izin.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartConsultation}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  <span>Jadwalkan Konsultasi Online</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onJumpToCalculator}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Hitung Estimasi Biaya</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-slate-500">
                <span>Izin Baru SIPA/IPAT</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                <span>Perpanjangan &amp; Perubahan</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                <span>Laporan Teknik</span>
              </div>

              <a
                href={COMPANY_INFO.companyProfilePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-700 underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Company Profile (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Hydro-Engineering Schematic */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl bg-[#0B1F3A] text-slate-100 border border-slate-800 p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <p className="text-xs font-mono text-sky-300 tracking-wide">
                    Skema Konstruksi &amp; Kepatuhan SIPA/IPAT
                  </p>
                  <h2 className="font-display text-base sm:text-lg font-semibold text-white mt-0.5">
                    Inspeksi Komponen Teknis Sumur Bor
                  </h2>
                </div>
                <Layers className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
              </div>

              {/* Technical Hydrogeological Cross-Section SVG */}
              <div className="my-5 bg-[#07162B] border border-white/10 rounded-lg p-3 overflow-hidden">
                <svg
                  viewBox="0 0 560 230"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Penampang teknis sumur bor produksi, sumur resapan, dan lapisan akuifer air tanah"
                >
                  {/* Grid Lines */}
                  <defs>
                    <pattern id="blueprint-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="rgba(56, 189, 248, 0.08)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="560" height="230" fill="url(#blueprint-grid)" />

                  {/* Surface & Soil Strata */}
                  <rect x="0" y="62" width="560" height="36" fill="rgba(148, 163, 184, 0.10)" />
                  <rect x="0" y="98" width="560" height="44" fill="rgba(30, 64, 175, 0.16)" />
                  <rect x="0" y="142" width="560" height="62" fill="rgba(2, 132, 199, 0.25)" />
                  <rect x="0" y="204" width="560" height="26" fill="rgba(15, 23, 42, 0.65)" />

                  {/* Ground Surface Line */}
                  <line x1="0" y1="62" x2="560" y2="62" stroke="#38BDF8" strokeWidth="1.5" />

                  {/* Strata Labels */}
                  <text x="16" y="84" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    LAPISAN PENUTUP / TANAH ATAS
                  </text>
                  <text x="16" y="124" fill="#93C5FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    LAPISAN KEDAP (AQUITARD) · GROUTING SEMEN
                  </text>
                  <text x="16" y="176" fill="#7DD3FC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    AKUIFER TERTEKAN · ZONA KONSERVASI CAT
                  </text>

                  {/* Main Production Well Shaft */}
                  <rect x="274" y="34" width="32" height="162" fill="#0B1F3A" stroke="#60A5FA" strokeWidth="1.5" />
                  {/* Well Screen */}
                  <rect
                    x="278"
                    y="146"
                    width="24"
                    height="44"
                    fill="rgba(56, 189, 248, 0.35)"
                    stroke="#38BDF8"
                    strokeDasharray="3 2"
                    strokeWidth="1.2"
                  />
                  {/* Wellhead & Water Meter */}
                  <rect x="266" y="22" width="48" height="14" rx="2" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="1.2" />
                  <path d="M290 22 V14 H352" fill="none" stroke="#93C5FD" strokeWidth="2.5" />
                  <circle cx="326" cy="14" r="8" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.5" />

                  {/* Recharge / Monitoring Well */}
                  <rect x="444" y="46" width="18" height="118" fill="#0B1F3A" stroke="#38BDF8" strokeWidth="1.2" />
                  <rect x="438" y="38" width="30" height="8" rx="1" fill="#0369A1" stroke="#7DD3FC" strokeWidth="1" />

                  {/* Interactive Hotspot Nodes */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setActiveLayerId('wellhead')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveLayerId('wellhead')}
                    aria-label="Pilih komponen Kepala Sumur dan Water Meter"
                  >
                    <circle
                      cx="326"
                      cy="14"
                      r={activeLayerId === 'wellhead' ? 13 : 10}
                      fill={activeLayerId === 'wellhead' ? '#38BDF8' : 'rgba(56,189,248,0.2)'}
                      stroke="#E0F2FE"
                      strokeWidth="1.5"
                    />
                    <text
                      x="326"
                      y="18"
                      textAnchor="middle"
                      fill={activeLayerId === 'wellhead' ? '#0B1F3A' : '#FFFFFF'}
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      01
                    </text>
                  </g>

                  <g
                    className="cursor-pointer"
                    onClick={() => setActiveLayerId('casing')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveLayerId('casing')}
                    aria-label="Pilih komponen Konstruksi Pipa dan Grouting"
                  >
                    <circle
                      cx="290"
                      cy="115"
                      r={activeLayerId === 'casing' ? 13 : 10}
                      fill={activeLayerId === 'casing' ? '#38BDF8' : 'rgba(56,189,248,0.25)'}
                      stroke="#E0F2FE"
                      strokeWidth="1.5"
                    />
                    <text
                      x="290"
                      y="119"
                      textAnchor="middle"
                      fill={activeLayerId === 'casing' ? '#0B1F3A' : '#FFFFFF'}
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      02
                    </text>
                  </g>

                  <g
                    className="cursor-pointer"
                    onClick={() => setActiveLayerId('recharge')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveLayerId('recharge')}
                    aria-label="Pilih komponen Sumur Resapan dan Pantau"
                  >
                    <circle
                      cx="453"
                      cy="82"
                      r={activeLayerId === 'recharge' ? 13 : 10}
                      fill={activeLayerId === 'recharge' ? '#38BDF8' : 'rgba(56,189,248,0.25)'}
                      stroke="#E0F2FE"
                      strokeWidth="1.5"
                    />
                    <text
                      x="453"
                      y="86"
                      textAnchor="middle"
                      fill={activeLayerId === 'recharge' ? '#0B1F3A' : '#FFFFFF'}
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      03
                    </text>
                  </g>

                  <g
                    className="cursor-pointer"
                    onClick={() => setActiveLayerId('aquifer')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveLayerId('aquifer')}
                    aria-label="Pilih komponen Akuifer dan Zona Konservasi"
                  >
                    <circle
                      cx="290"
                      cy="170"
                      r={activeLayerId === 'aquifer' ? 13 : 10}
                      fill={activeLayerId === 'aquifer' ? '#38BDF8' : 'rgba(56,189,248,0.25)'}
                      stroke="#E0F2FE"
                      strokeWidth="1.5"
                    />
                    <text
                      x="290"
                      y="174"
                      textAnchor="middle"
                      fill={activeLayerId === 'aquifer' ? '#0B1F3A' : '#FFFFFF'}
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      04
                    </text>
                  </g>
                </svg>
              </div>

              {/* Layer Selector Tabs */}
              <div className="grid grid-cols-4 gap-1.5 mb-4">
                {AQUIFER_LAYERS.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`px-2.5 py-2 text-xs font-mono rounded-md transition-colors cursor-pointer whitespace-nowrap truncate ${
                      activeLayerId === layer.id
                        ? 'bg-sky-400 text-slate-950 font-semibold'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {layer.code}. {layer.id === 'wellhead' ? 'Meter' : layer.id === 'casing' ? 'Konstruksi' : layer.id === 'recharge' ? 'Resapan' : 'Akuifer'}
                  </button>
                ))}
              </div>

              {/* Active Layer Detail */}
              <div className="pt-3 border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-semibold text-white">
                    {activeLayer.code}. {activeLayer.title}
                  </span>
                  <span className="text-xs font-mono text-sky-300 tabular-nums">
                    {activeLayer.metric}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeLayer.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Regulatory Standards Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_STANDARDS.map((item) => (
            <div key={item.index} className="space-y-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-blue-800 tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
