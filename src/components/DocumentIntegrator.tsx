import { useMemo, useState } from 'react';
import {
  Check,
  CheckSquare,
  Copy,
  Download,
  FileCheck2,
  Printer,
  Send,
  Square,
} from 'lucide-react';
import {
  COMPANY_INFO,
  DocumentFormData,
  KBLI_PRESETS,
  PERMIT_TYPE_LABELS,
  PermitType,
} from '../types/permit';
import { generateChecklistForDocument } from '../utils/permitEngine';

interface DocumentIntegratorProps {
  formData: DocumentFormData;
  onChange: (next: DocumentFormData) => void;
  onSendToConsultation: (summaryText: string) => void;
}

export function DocumentIntegrator({
  formData,
  onChange,
  onSendToConsultation,
}: DocumentIntegratorProps) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    'oss-nib': true,
    'water-meter': true,
  });
  const [copied, setCopied] = useState(false);

  const checklist = useMemo(
    () => generateChecklistForDocument(formData),
    [formData]
  );

  const completedCount = checklist.filter((item) => checkedIds[item.id]).length;
  const readinessPct =
    checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const todayFormatted = useMemo(() => {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  }, []);

  const buildPlainTextDocument = () => {
    const checklistLines = checklist
      .map(
        (item, idx) =>
          `${idx + 1}. [${checkedIds[item.id] ? 'SIAP' : 'PERLU DISUSUN'}] ${item.title} (${item.category})`
      )
      .join('\n');

    return `RINGKASAN PERMOHONAN & DATA TEKNIS PERIZINAN AIR TANAH (SIPA/IPAT)
Tanggal Penyusunan: ${todayFormatted}
Konsultan Pendamping: ${COMPANY_INFO.name} (${COMPANY_INFO.phoneDisplay})

1. IDENTITAS PEMOHON
- Nama Perusahaan / Instansi : ${formData.companyName || '-'}
- Penanggung Jawab           : ${formData.picName || '-'} (${formData.picPosition || '-'})
- Nomor Induk Berusaha (NIB) : ${formData.nib || '-'}
- Kode & Bidang KBLI         : ${formData.kbliCode || '-'} - ${formData.kbliLabel || '-'}

2. SPESIFIKASI TEKNIS & LOKASI SUMUR
- Jenis Permohonan           : ${PERMIT_TYPE_LABELS[formData.permitType]}
- Alamat Lokasi Sumur        : ${formData.wellAddress || '-'}, ${formData.regencyProvince || '-'}
- Koordinat GPS (Lat, Long)  : ${formData.coordinates || '-'}
- Jumlah Titik Sumur         : ${formData.wellCount} Titik
- Kedalaman Rencana Sumur    : ${formData.depthMeters} Meter
- Kebutuhan Debit Harian     : ${formData.dailyDebitM3} m3/hari
- Peruntukan Air             : ${formData.waterUsagePurpose || '-'}

3. STATUS KELENGKAPAN DOKUMEN OSS-RBA & TEKNIS (${completedCount}/${checklist.length} Dokumen Siap - ${readinessPct}%)
${checklistLines}

Catatan: Draf ini disiapkan otomatis sebagai lembar asesmen awal pendampingan SIPA/IPAT oleh ${COMPANY_INFO.name}.`;
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextDocument());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadTxt = () => {
    const content = buildPlainTextDocument();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (formData.companyName || 'perusahaan')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `Draf-Teknis-SIPA-${safeName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleKbliSelect = (code: string) => {
    const found = KBLI_PRESETS.find((k) => k.code === code);
    if (found) {
      onChange({ ...formData, kbliCode: found.code, kbliLabel: found.label });
    }
  };

  return (
    <section id="dokumen" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-2">
            Integrasi Dokumen Otomatis
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Generator Draf Teknis &amp; Checklist Berkas OSS SIPA/IPAT
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Masukkan identitas usaha dan parameter sumur untuk menghasilkan daftar
            persyaratan otomatis sesuai aturan evaluator OSS-RBA serta draf resume teknis
            yang siap dicetak atau dikirim ke tim konsultan kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Form Input + Automated Dynamic Checklist */}
          <div className="lg:col-span-6 space-y-6">
            {/* Step 1: Data Pemohon & Teknis */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                <h3 className="font-display text-base font-bold text-slate-900">
                  1. Data Perusahaan &amp; Parameter Sumur
                </h3>
                <span className="text-xs font-mono text-slate-500">Sinkron Real-Time</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="doc-company"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nama Perusahaan / Badan Usaha
                  </label>
                  <input
                    id="doc-company"
                    type="text"
                    value={formData.companyName}
                    onChange={(e) =>
                      onChange({ ...formData, companyName: e.target.value })
                    }
                    placeholder="Contoh: PT Tirta Jaya Industri"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="doc-pic"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nama Penanggung Jawab
                  </label>
                  <input
                    id="doc-pic"
                    type="text"
                    value={formData.picName}
                    onChange={(e) => onChange({ ...formData, picName: e.target.value })}
                    placeholder="Contoh: Hendra Wijaya"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="doc-position"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Jabatan
                  </label>
                  <input
                    id="doc-position"
                    type="text"
                    value={formData.picPosition}
                    onChange={(e) =>
                      onChange({ ...formData, picPosition: e.target.value })
                    }
                    placeholder="Contoh: Manajer HSE / Direktur"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="doc-nib"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nomor Induk Berusaha (NIB)
                  </label>
                  <input
                    id="doc-nib"
                    type="text"
                    value={formData.nib}
                    onChange={(e) => onChange({ ...formData, nib: e.target.value })}
                    placeholder="13 digit NIB OSS"
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="doc-kbli-preset"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Pilih Bidang Usaha (KBLI)
                  </label>
                  <select
                    id="doc-kbli-preset"
                    value={formData.kbliCode}
                    onChange={(e) => handleKbliSelect(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    {KBLI_PRESETS.map((preset) => (
                      <option key={preset.code} value={preset.code}>
                        {preset.code} — {preset.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="doc-permit-type"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Jenis Permohonan Izin
                  </label>
                  <select
                    id="doc-permit-type"
                    value={formData.permitType}
                    onChange={(e) =>
                      onChange({
                        ...formData,
                        permitType: e.target.value as PermitType,
                      })
                    }
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    {(Object.keys(PERMIT_TYPE_LABELS) as PermitType[]).map((key) => (
                      <option key={key} value={key}>
                        {PERMIT_TYPE_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="doc-address"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Alamat Lokasi Sumur &amp; Kabupaten/Provinsi
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      id="doc-address"
                      type="text"
                      value={formData.wellAddress}
                      onChange={(e) =>
                        onChange({ ...formData, wellAddress: e.target.value })
                      }
                      placeholder="Jalan / Kawasan Industri"
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                    <input
                      type="text"
                      aria-label="Kabupaten dan Provinsi Lokasi Sumur"
                      value={formData.regencyProvince}
                      onChange={(e) =>
                        onChange({ ...formData, regencyProvince: e.target.value })
                      }
                      placeholder="Kota/Kabupaten, Provinsi"
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="doc-coords"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Koordinat GPS (Lat, Long)
                  </label>
                  <input
                    id="doc-coords"
                    type="text"
                    value={formData.coordinates}
                    onChange={(e) =>
                      onChange({ ...formData, coordinates: e.target.value })
                    }
                    placeholder="-6.732023, 108.552316"
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="doc-purpose"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Peruntukan Penggunaan Air
                  </label>
                  <input
                    id="doc-purpose"
                    type="text"
                    value={formData.waterUsagePurpose}
                    onChange={(e) =>
                      onChange({ ...formData, waterUsagePurpose: e.target.value })
                    }
                    placeholder="Proses Produksi & Utilitas"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div className="sm:col-span-2 grid grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="doc-well-count"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Jumlah Sumur
                    </label>
                    <input
                      id="doc-well-count"
                      type="number"
                      min={1}
                      max={20}
                      value={formData.wellCount}
                      onChange={(e) =>
                        onChange({
                          ...formData,
                          wellCount: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="doc-debit"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Debit (m³/hari)
                    </label>
                    <input
                      id="doc-debit"
                      type="number"
                      min={1}
                      max={5000}
                      value={formData.dailyDebitM3}
                      onChange={(e) =>
                        onChange({
                          ...formData,
                          dailyDebitM3: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="doc-depth"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Kedalaman (m)
                    </label>
                    <input
                      id="doc-depth"
                      type="number"
                      min={10}
                      max={400}
                      value={formData.depthMeters}
                      onChange={(e) =>
                        onChange({
                          ...formData,
                          depthMeters: Math.max(10, Number(e.target.value) || 10),
                        })
                      }
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Automated Dynamic Regulatory Checklist */}
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200 mb-4">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    2. Matriks Kelengkapan Berkas Otomatis
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Centang dokumen yang sudah tersedia di perusahaan Anda.
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg font-bold text-blue-800 tabular-nums">
                    {readinessPct}%
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 tabular-nums">
                    {completedCount}/{checklist.length} Dokumen Siap
                  </div>
                </div>
              </div>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-blue-700 transition-all duration-200"
                  style={{ width: `${readinessPct}%` }}
                />
              </div>

              <div className="divide-y divide-slate-100">
                {checklist.map((item) => {
                  const isChecked = Boolean(checkedIds[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left py-3 flex items-start gap-3 hover:bg-slate-50 px-2 rounded-lg transition-colors cursor-pointer"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-sm font-medium ${
                              isChecked ? 'text-slate-900' : 'text-slate-800'
                            }`}
                          >
                            {item.title}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{item.mandatoryNote}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Printable / Exportable Automated Document Preview */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            {/* Export Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <FileCheck2 className="w-4 h-4 text-blue-800" />
                <span>Pratinjau Draf Dokumen Teknis</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-blue-800" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin' : 'Salin Teks'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh .TXT</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak / Simpan PDF</span>
                </button>
              </div>
            </div>

            {/* Printable Dossier Sheet */}
            <div
              id="printable-dossier"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 text-slate-900 space-y-6"
            >
              {/* Letterhead */}
              <div className="pb-4 border-b-2 border-slate-900 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="font-display text-lg font-bold text-slate-900">
                    {formData.companyName || 'NAMA PERUSAHAAN PEMOHON'}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {formData.wellAddress || 'Alamat Lokasi Usaha'}, {formData.regencyProvince || 'Indonesia'}
                  </div>
                  <div className="text-xs font-mono text-slate-500 mt-1 tabular-nums">
                    NIB: {formData.nib || '-'} · KBLI: {formData.kbliCode} ({formData.kbliLabel})
                  </div>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <div className="text-xs font-mono font-semibold text-blue-800">
                    LEMBAR RESUME TEKNIS OSS
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{todayFormatted}</div>
                </div>
              </div>

              {/* Subject */}
              <div className="text-sm space-y-2">
                <div>
                  <span className="font-semibold">Perihal:</span>{' '}
                  <span>
                    Draf Persiapan {PERMIT_TYPE_LABELS[formData.permitType]} &amp; Verifikasi Kelengkapan Berkas
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kepada Yth. Tim Evaluator Perizinan Air Tanah / Pendamping Teknis{' '}
                  <span className="font-semibold text-slate-900">{COMPANY_INFO.name}</span>.
                  Berikut disampaikan ringkasan data teknis sumur bor sebagai dasar pengajuan
                  dan verifikasi dokumen melalui sistem resmi OSS-RBA:
                </p>
              </div>

              {/* Technical Spec Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <tbody className="divide-y divide-slate-200 border-y border-slate-200">
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-600 w-44">
                        Penanggung Jawab
                      </td>
                      <td className="py-2 text-slate-900">
                        {formData.picName || '-'} ({formData.picPosition || '-'})
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-600">
                        Jenis Permohonan
                      </td>
                      <td className="py-2 font-medium text-blue-800">
                        {PERMIT_TYPE_LABELS[formData.permitType]}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-600">
                        Koordinat Lokasi Sumur
                      </td>
                      <td className="py-2 font-mono text-slate-900 tabular-nums">
                        {formData.coordinates || '-'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-600">
                        Kapasitas &amp; Konstruksi
                      </td>
                      <td className="py-2 font-mono text-slate-900 tabular-nums">
                        {formData.wellCount} Titik · Kedalaman {formData.depthMeters} m · Debit {formData.dailyDebitM3} m³/hari
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold text-slate-600">
                        Peruntukan Air
                      </td>
                      <td className="py-2 text-slate-900">
                        {formData.waterUsagePurpose || '-'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Checklist Summary in Printable Document */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-900 mb-2">
                  <span>Status Kesiapan Berkas Persyaratan</span>
                  <span className="font-mono tabular-nums text-blue-800">
                    {completedCount}/{checklist.length} Terpenuhi ({readinessPct}%)
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  {checklist.map((item) => {
                    const ready = Boolean(checkedIds[item.id]);
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-1 border-b border-slate-100"
                      >
                        <span className="text-slate-700">{item.title}</span>
                        <span
                          className={`font-mono font-semibold shrink-0 ${
                            ready ? 'text-blue-800' : 'text-amber-700'
                          }`}
                        >
                          {ready ? 'SIAP' : 'PENDAMPINGAN'}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Footer Sign-off */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
                <div>
                  Disiapkan untuk pendampingan resmi bersama {COMPANY_INFO.name}
                </div>
                <div className="font-mono">WA: {COMPANY_INFO.phoneDisplay}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSendToConsultation(buildPlainTextDocument())}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Draf Dokumen Ini untuk Review Konsultan</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
