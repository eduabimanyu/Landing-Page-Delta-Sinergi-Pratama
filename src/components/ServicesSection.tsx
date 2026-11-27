import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import { PermitType } from '../types/permit';

interface ServicesSectionProps {
  onSelectServiceForCalc: (permitType: PermitType) => void;
  onSelectServiceForDoc: (permitType: PermitType) => void;
}

interface ServiceItem {
  number: string;
  permitType: PermitType;
  shortLabel: string;
  title: string;
  subtitle: string;
  idealFor: string;
  deliverables: string[];
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    permitType: 'sipa-baru',
    shortLabel: 'Pengurusan SIPA / IPAT Baru',
    title: 'Pendampingan Pengurusan Sumur Bor SIPA/IPAT',
    subtitle:
      'Pendampingan menyeluruh dari pendaftaran akun OSS hingga penerbitan izin baru dan panduan kewajiban.',
    idealFor: 'Sumur bor baru maupun sumur eksisting yang belum memiliki izin aktif di OSS-RBA.',
    deliverables: [
      'Pengurusan melalui akun resmi OSS-RBA',
      'Pengecekan kesesuaian KBLI & instansi evaluator terkait',
      'Penyusunan data teknis, kondisi hidrogeologi & peta polygon (SHP/KML)',
      'Penyusunan desain gambar konstruksi sumur bor',
      'Pendampingan tahap verifikasi lapangan dan perbaikan berkas',
      'Handbook kewajiban pasca-izin terbit',
    ],
  },
  {
    number: '02',
    permitType: 'ipat-laporan',
    shortLabel: 'Laporan Teknik Penggunaan',
    title: 'Pendampingan Laporan Teknik Penggunaan',
    subtitle:
      'Penyusunan dan pelaporan pekerjaan fisik konstruksi sumur sesuai regulasi instansi terkait.',
    idealFor: 'Pelaku usaha yang sedang atau telah menyelesaikan konstruksi fisik sumur bor.',
    deliverables: [
      'Briefing data teknis dan dokumentasi foto lapangan',
      'Penyusunan laporan teknik sesuai ketentuan instansi',
      'Pelaporan pekerjaan fisik ke instansi ESDM terkait',
      'Pencocokan hasil konstruksi aktual dengan desain awal',
      'Koordinasi revisi bersama pengelola usaha & evaluator',
    ],
  },
  {
    number: '03',
    permitType: 'sipa-perpanjangan',
    shortLabel: 'Pengajuan & Verifikasi',
    title: 'Pendampingan Pengajuan & Verifikasi (Perpanjangan)',
    subtitle:
      'Audit kepatuhan izin sebelumnya agar perpanjangan SIPA/IPAT berjalan lancar tanpa kendala.',
    idealFor: 'Pemegang SIPA/IPAT yang masa berlakunya mendekati jatuh tempo perpanjangan.',
    deliverables: [
      'Audit pemenuhan kewajiban izin periode sebelumnya',
      'Pengecekan kondisi sumur resapan, imbuhan & sumur pantau',
      'Pendataan ulang data teknis & log pencatatan meter air',
      'Pengajuan berkas dan pendampingan verifikasi instansi',
    ],
  },
  {
    number: '04',
    permitType: 'sipa-perubahan',
    shortLabel: 'Perubahan / Pembaruan Izin',
    title: 'Pendampingan Perubahan / Pembaruan Izin',
    subtitle:
      'Penyesuaian legalitas akibat peningkatan debit, perubahan spesifikasi pompa/sumur, atau penambahan titik baru.',
    idealFor: 'Industri atau fasilitas komersial yang melakukan ekspansi kapasitas pengambilan air.',
    deliverables: [
      'Analisis pemenuhan perubahan (debit, spesifikasi sumur, atau penambahan titik sumur)',
      'Revisi dokumen data teknis, peta polygon, dan gambar konstruksi terbaru',
      'Pengajuan perubahan dan pendampingan verifikasi teknis berlapis',
      'Pembaruan register kewajiban konservasi pasca-perubahan izin',
    ],
  },
];

const CORE_VALUES = [
  {
    title: 'Profesional',
    detail: 'Kerja sesuai regulasi Kementerian ESDM, OSS-RBA, dan etika teknik.',
  },
  {
    title: 'Transparan',
    detail: 'Informasi progres, dokumen, dan estimasi waktu disampaikan terbuka.',
  },
  {
    title: 'Solutif',
    detail: 'Pendekatan praktis mengatasi kendala KBLI, polygon, hingga revisi evaluator.',
  },
  {
    title: 'Berorientasi Klien',
    detail: 'Mengutamakan keberlanjutan operasional dan efektivitas waktu usaha Anda.',
  },
];

export function ServicesSection({
  onSelectServiceForCalc,
  onSelectServiceForDoc,
}: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section id="layanan" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-2">
              Ruang Lingkup Pendampingan
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Empat Layanan Inti Perizinan Air Tanah
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Pilih layanan untuk melihat rincian cakupan kerja teknis serta menghubungkannya
            langsung ke kalkulator biaya atau generator dokumen.
          </p>
        </div>

        {/* Desktop Master-Detail Layout + Mobile Accordion Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column (Desktop Selector) / Full Accordion List (Mobile) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
            {SERVICES.map((service, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div key={service.number}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className={`w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700 ${
                      isActive
                        ? 'bg-blue-50/80 text-slate-900'
                        : 'bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-sm font-bold tabular-nums mt-0.5 shrink-0 ${
                          isActive ? 'text-blue-800' : 'text-slate-400'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display text-base sm:text-lg font-bold leading-snug ${
                            isActive ? 'text-blue-950' : 'text-slate-900'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 mt-1 text-slate-400">
                      <ChevronRight
                        className={`hidden lg:block w-5 h-5 transition-transform duration-150 ${
                          isActive ? 'text-blue-800 translate-x-0.5' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <ChevronDown
                        className={`lg:hidden w-5 h-5 transition-transform duration-150 ${
                          isActive ? 'rotate-180 text-blue-800' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {/* Mobile Inline Detail Panel */}
                  {isActive && (
                    <div className="lg:hidden bg-[#0B1F3A] text-white px-5 py-5 space-y-5">
                      <p className="text-xs text-sky-200 leading-relaxed">
                        <span className="font-semibold text-white">Sasaran Layanan:</span>{' '}
                        {service.idealFor}
                      </p>

                      <ul className="space-y-2.5 text-sm">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 text-sky-400 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="text-slate-100 leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectServiceForCalc(service.permitType)}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Hitung Estimasi Biaya</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectServiceForDoc(service.permitType)}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Siapkan Dokumen OSS</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Desktop Active Service Spotlight */}
          <article className="hidden lg:flex lg:col-span-7 bg-[#0B1F3A] text-white border border-slate-800 rounded-xl p-8 flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="font-mono text-xs font-semibold text-sky-300 tracking-wide tabular-nums">
                  Layanan {activeService.number} dari 04 · Pendampingan Teknis &amp; OSS-RBA
                </div>
                <span className="text-xs font-mono text-slate-300">
                  {activeService.shortLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl xl:text-3xl font-bold text-white tracking-tight mt-6 mb-3">
                {activeService.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                {activeService.subtitle}
              </p>

              <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 mb-7 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <span className="font-semibold text-sky-300">Sesuai untuk:</span>{' '}
                {activeService.idealFor}
              </div>

              <div>
                <div className="text-xs font-mono font-semibold text-sky-300 tracking-wide mb-3.5">
                  Rincian Lingkup Pekerjaan &amp; Output Dokumen
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-sky-400 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-slate-100 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectServiceForCalc(activeService.permitType)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Hitung Estimasi Biaya</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceForDoc(activeService.permitType)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Siapkan Dokumen OSS</span>
                </button>
              </div>

              <span className="text-xs font-mono text-slate-400 tabular-nums">
                {activeService.deliverables.length} item pendampingan
              </span>
            </div>
          </article>
        </div>

        {/* Claim-to-Proof Adjacency: Vision, Mission & Core Values */}
        <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-2">
                Visi &amp; Misi Layanan
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                Menjadi konsultan perizinan air tanah yang andal dan berintegritas, dengan proses yang jelas, tertib, dan terdokumentasi.
              </h3>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Mendampingi klien mengurus izin air tanah dari persyaratan dasar sampai izin terbit melalui jalur resmi.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Menyusun dokumen yang akurat dan sesuai kondisi lapangan serta aturan yang berlaku.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Menyampaikan progres dan estimasi waktu secara terbuka kepada klien.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Membantu ketenangan klien dengan memenuhi kewajiban setelah izin: pelaporan, perpanjangan, dan perubahan.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="pb-4 border-b border-slate-200">
                <h4 className="font-display text-base font-bold text-slate-900 mb-1">
                  {val.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
