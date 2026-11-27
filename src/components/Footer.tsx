import { COMPANY_INFO } from '../types/permit';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-bold text-white">
              {COMPANY_INFO.name}
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Konsultan pendampingan perizinan pengusahaan air tanah (SIPA/IPAT) di
              seluruh Indonesia. Proses jelas, tertib administrasi OSS-RBA, dan
              terdokumentasi hingga pemenuhan kewajiban pasca-izin.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="font-display font-semibold text-white">Navigasi</div>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a href="#layanan" className="hover:text-white transition-colors">
                  Layanan SIPA/IPAT
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-white transition-colors">
                  Kalkulator Biaya
                </a>
              </li>
              <li>
                <a href="#dokumen" className="hover:text-white transition-colors">
                  Integrasi Dokumen
                </a>
              </li>
              <li>
                <a href="#alur-kerja" className="hover:text-white transition-colors">
                  Alur Kerja &amp; Wilayah
                </a>
              </li>
              <li>
                <a href="#konsultasi" className="hover:text-white transition-colors">
                  Konsultasi Online
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="font-display font-semibold text-white">Kontak Resmi</div>
            <p className="text-slate-300 leading-relaxed">{COMPANY_INFO.address}</p>
            <div className="font-mono text-sky-300 tabular-nums">
              {COMPANY_INFO.phoneDisplay}
            </div>
            <div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-slate-300 hover:text-white underline underline-offset-4 break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="pt-1">
              <a
                href={COMPANY_INFO.companyProfilePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-sky-300 hover:text-sky-200 underline underline-offset-4"
              >
                Unduh Company Profile Resmi (PDF)
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {year} {COMPANY_INFO.name}. Seluruh hak cipta dilindungi.
          </div>
          <div>Konsultan Perizinan Pengusahaan Air Tanah (SIPA/IPAT)</div>
        </div>
      </div>
    </footer>
  );
}
