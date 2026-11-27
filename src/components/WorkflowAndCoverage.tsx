import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../types/permit';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Konsultasi & Asesmen Awal',
    description:
      'Memetakan kebutuhan usaha, kondisi lokasi sumur, kesesuaian KBLI OSS, dan target waktu penyelesaian.',
  },
  {
    step: '02',
    title: 'Pengumpulan Data & Dokumen',
    description:
      'Anda menyiapkan data dasar perusahaan; tim kami menyusun dokumen teknis, peta polygon, dan gambar konstruksi.',
  },
  {
    step: '03',
    title: 'Pengajuan & Pendampingan Verifikasi',
    description:
      'Pengajuan melalui sistem resmi OSS-RBA dan pengawalan teknis berlapis bersama evaluator hingga selesai.',
  },
  {
    step: '04',
    title: 'Serah Terima Izin & Panduan Kewajiban',
    description:
      'Penyerahan dokumen izin resmi SIPA/IPAT beserta handbook kewajiban pelaporan debit dan konservasi pasca-izin.',
  },
];

const ADVANTAGES = [
  'Tim berpengalaman di bidang hidrogeologi & regulasi OSS',
  'Dokumen teknis akurat sesuai kondisi lapangan aktual',
  'Proses mengikuti ketentuan regulasi resmi yang berlaku',
  'Komunikasi progres jelas, terbuka, dan terukur',
  'Pendampingan berlanjut hingga kewajiban pasca-izin',
  'Fokus pada efektivitas waktu dan keberlanjutan usaha klien',
];

const COVERAGE_REGIONS = [
  {
    region: 'Jawa Barat & Jabodetabek',
    cities: 'Cirebon (Kantor Pusat), Bekasi, Karawang, Cikarang, Bandung, Bogor, Tangerang, Jakarta',
  },
  {
    region: 'Jawa Tengah, DIY & Jawa Timur',
    cities: 'Semarang, Kendal, Batang, Solo, Yogyakarta, Surabaya, Gresik, Sidoarjo, Pasuruan',
  },
  {
    region: 'Sumatera, Kalimantan, Sulawesi & Bali',
    cities: 'Medan, Pekanbaru, Palembang, Lampung, Balikpapan, Samarinda, Makassar, Denpasar',
  },
];

const FIELD_ACTIVITIES = [
  'Konsultasi kebutuhan usaha',
  'Survei dan pengecekan lokasi',
  'Pengukuran dan dokumentasi sumur',
  'Pengukuran data lapangan',
  'Penyusunan dokumen teknis',
  'Koordinasi dengan pihak terkait',
  'Pendampingan proses perizinan',
  'Mitigasi pasca perizinan',
];

export function WorkflowAndCoverage() {
  return (
    <section id="alur-kerja" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: 4-Step Workflow */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-2">
            Alur Kerja Pendampingan
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Empat Tahap Terstruktur Hingga Izin Terbit
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Setiap tahapan terdokumentasi rapi agar pelaku usaha dapat memantau posisi
            berkas secara jelas dari awal pengajuan sampai pemenuhan kewajiban.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-2xl font-bold text-blue-800 tabular-nums mb-4">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Part 2: Keunggulan & Wilayah Layanan */}
        <div className="pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Advantages */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-2">
                Keunggulan Kami
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Mengapa Memilih {COMPANY_INFO.shortName}
              </h3>
            </div>

            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {ADVANTAGES.map((adv, idx) => (
                <li key={adv} className="py-3.5 flex items-baseline gap-3 text-sm">
                  <span className="font-mono text-xs font-semibold text-blue-800 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-slate-800 font-medium">{adv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Coverage across Indonesia */}
          <div className="lg:col-span-7 bg-[#0B1F3A] text-white rounded-xl border border-slate-800 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 mb-6">
              <div>
                <p className="text-xs font-mono text-sky-300">Wilayah Layanan</p>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">
                  Pendampingan Perizinan di Seluruh Indonesia
                </h3>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-300">
                <MapPin className="w-4 h-4" />
                <span>Pusat Operasional: Kota Cirebon</span>
              </div>
            </div>

            {/* Clean Stylized Vector Schematic of Indonesian Service Corridors */}
            <div className="bg-[#07162B] border border-white/10 rounded-lg p-4 mb-6">
              <svg
                viewBox="0 0 640 185"
                className="w-full h-auto"
                role="img"
                aria-label="Peta jangkauan layanan konsultasi perizinan air tanah di Indonesia"
              >
                {/* Sumatera */}
                <path
                  d="M36 42 L74 28 L128 74 L164 114 L148 128 L108 106 L58 68 Z"
                  fill="#1E3A8A"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                />
                {/* Jawa */}
                <path
                  d="M168 134 L276 138 L314 148 L302 158 L174 150 Z"
                  fill="#2563EB"
                  stroke="#7DD3FC"
                  strokeWidth="1.5"
                />
                {/* Bali & Nusa Tenggara */}
                <path
                  d="M324 148 L354 148 L350 158 L322 156 Z M366 148 L412 150 L408 160 L364 158 Z"
                  fill="#1E3A8A"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                />
                {/* Kalimantan */}
                <path
                  d="M226 42 L292 34 L328 58 L312 106 L252 108 L220 82 Z"
                  fill="#1E3A8A"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                />
                {/* Sulawesi */}
                <path
                  d="M358 50 L414 48 L404 72 L382 78 L398 108 L378 116 L360 88 Z"
                  fill="#1E3A8A"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                />
                {/* Maluku & Papua */}
                <path
                  d="M442 66 L468 62 L462 96 L438 92 Z M496 68 L576 74 L608 118 L552 122 L506 96 Z"
                  fill="#1E3A8A"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                />

                {/* Connection Arcs from Cirebon Hub */}
                <path
                  d="M214 140 Q150 96 112 94"
                  fill="none"
                  stroke="#38BDF8"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />
                <path
                  d="M214 140 Q250 100 278 88"
                  fill="none"
                  stroke="#38BDF8"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />
                <path
                  d="M214 140 Q310 110 374 86"
                  fill="none"
                  stroke="#38BDF8"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />
                <path
                  d="M214 140 Q350 165 400 152"
                  fill="none"
                  stroke="#38BDF8"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />

                {/* Cirebon HQ Pin */}
                <circle cx="214" cy="140" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x="214"
                  y="172"
                  textAnchor="middle"
                  fill="#E0F2FE"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  CIREBON HQ
                </text>
              </svg>
            </div>

            <div className="space-y-4">
              {COVERAGE_REGIONS.map((item) => (
                <div key={item.region} className="pb-3 border-b border-white/10 last:border-none last:pb-0">
                  <div className="text-sm font-semibold text-white">{item.region}</div>
                  <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                    {item.cities}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 3: 8 Aktivitas Konsultasi, Survei & Pendampingan */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-1.5">
                Aktivitas Lapangan &amp; Koordinasi
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Kegiatan Konsultasi, Survei &amp; Pendampingan
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Delapan lingkup kerja operasional dari asesmen awal hingga mitigasi kewajiban pasca-perizinan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FIELD_ACTIVITIES.map((activity, idx) => (
              <div
                key={activity}
                className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3.5 flex items-center gap-3"
              >
                <span className="font-mono text-xs font-bold text-blue-800 tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-sm font-medium text-slate-800">{activity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
