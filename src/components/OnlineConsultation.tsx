import { FormEvent, useEffect, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO, PERMIT_TYPE_LABELS, PermitType } from '../types/permit';

interface OnlineConsultationProps {
  prefilledNotes: string;
  prefilledPermitType: PermitType;
}

type ConsultChannel = 'video-meeting' | 'whatsapp-call' | 'kunjungan-lokasi';

interface SubmittedTicket {
  ticketId: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  channel: ConsultChannel;
  date: string;
  timeSlot: string;
  permitType: PermitType;
  location: string;
  notes: string;
}

const CHANNEL_LABELS: Record<ConsultChannel, string> = {
  'video-meeting': 'Video Meeting (Google Meet / Zoom)',
  'whatsapp-call': 'Konsultasi Telepon / Chat WhatsApp',
  'kunjungan-lokasi': 'Kunjungan Kantor Cirebon / Survei Lokasi',
};

const TIME_SLOTS = [
  '09:00 – 10:00 WIB',
  '10:30 – 11:30 WIB',
  '13:30 – 14:30 WIB',
  '15:00 – 16:00 WIB',
];

export function OnlineConsultation({
  prefilledNotes,
  prefilledPermitType,
}: OnlineConsultationProps) {
  const [activeTab, setActiveTab] = useState<'booking' | 'screening'>('booking');

  // Booking form state
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [permitType, setPermitType] = useState<PermitType>(prefilledPermitType);
  const [location, setLocation] = useState('');
  const [channel, setChannel] = useState<ConsultChannel>('video-meeting');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState(prefilledNotes);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<SubmittedTicket | null>(null);

  // Quick technical screening state
  const [hasNibKbli, setHasNibKbli] = useState<'ya' | 'belum'>('ya');
  const [wellStatus, setWellStatus] = useState<'rencana' | 'eksisting-berizin' | 'eksisting-belum'>('rencana');
  const [debitTier, setDebitTier] = useState<'kecil' | 'sedang' | 'besar'>('sedang');
  const [hasWaterMeter, setHasWaterMeter] = useState<'ya' | 'belum'>('belum');

  useEffect(() => {
    setPermitType(prefilledPermitType);
  }, [prefilledPermitType]);

  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
      setActiveTab('booking');
    }
  }, [prefilledNotes]);

  const validateAndSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[\s-]/g, '');
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMessage('Mohon isi nama lengkap Anda.');
      return;
    }

    if (!/^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(cleanPhone)) {
      setErrorMessage(
        'Format nomor WhatsApp tidak valid. Gunakan awalan 08xx atau +628xx.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Format alamat email tidak valid.');
      return;
    }

    if (!location.trim()) {
      setErrorMessage('Mohon isi kota/kabupaten lokasi proyek sumur.');
      return;
    }

    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const ticketCode = `DSP-${date.replace(/-/g, '').slice(2)}-${randomSuffix}`;

    setSubmittedTicket({
      ticketId: ticketCode,
      name: cleanName,
      company: company.trim() || 'Perorangan / Usaha',
      phone: cleanPhone,
      email: cleanEmail,
      channel,
      date,
      timeSlot,
      permitType,
      location: location.trim(),
      notes: notes.trim(),
    });
  };

  const buildWhatsappUrl = (ticket: SubmittedTicket) => {
    const message = [
      `Halo Tim CV. Delta Sinergi Pratama,`,
      `Saya ingin mengonfirmasi jadwal konsultasi online (${ticket.ticketId}):`,
      `- Nama: ${ticket.name} (${ticket.company})`,
      `- Layanan: ${PERMIT_TYPE_LABELS[ticket.permitType]}`,
      `- Lokasi Proyek: ${ticket.location}`,
      `- Metode & Jadwal: ${CHANNEL_LABELS[ticket.channel]} · ${ticket.date} (${ticket.timeSlot})`,
      ticket.notes ? `- Catatan Teknis:\n${ticket.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const buildScreeningDiagnosis = () => {
    const actions: string[] = [];
    let recommendedPermit: PermitType = 'sipa-baru';

    if (hasNibKbli === 'belum') {
      actions.push(
        'Lakukan verifikasi & pemutakhiran KBLI pada akun OSS-RBA sebelum pengajuan izin air tanah agar tidak tertolak pada tahap administrasi awal.'
      );
    } else {
      actions.push(
        'Status NIB & KBLI Anda siap untuk sinkronisasi proyek pada sistem OSS-RBA.'
      );
    }

    if (wellStatus === 'rencana') {
      recommendedPermit = 'sipa-baru';
      actions.push(
        'Siapkan Peta Polygon (SHP/KML), desain gambar konstruksi sumur bor, serta kajian zona konservasi CAT sebelum pelaksanaan pengeboran.'
      );
    } else if (wellStatus === 'eksisting-berizin') {
      recommendedPermit = 'sipa-perpanjangan';
      actions.push(
        'Diperlukan audit pemenuhan kewajiban izin sebelumnya (rekap pencatatan debit, laporan pajak air tanah, dan uji pemompaan ulang).'
      );
    } else {
      recommendedPermit = 'sipa-baru';
      actions.push(
        'Untuk sumur eksisting yang belum memiliki izin aktif, diperlukan pendataan teknis lapangan aktual, pencocokan konstruksi, dan pengurusan izin resmi melalui OSS.'
      );
    }

    if (debitTier !== 'kecil') {
      actions.push(
        'Dengan perkiraan debit menengah/tinggi, siapkan rencana atau bukti konstruksi sumur resapan/imbuhan (dan sumur pantau jika kapasitas besar).'
      );
    }

    if (hasWaterMeter === 'belum') {
      actions.push(
        'Pemasangan water meter tersegel pada kepala sumur wajib dijadwalkan untuk memenuhi verifikasi lapangan dan pelaporan debit berkala.'
      );
    }

    return { recommendedPermit, actions };
  };

  const diagnosis = buildScreeningDiagnosis();

  const applyScreeningToBooking = () => {
    setPermitType(diagnosis.recommendedPermit);
    setNotes(
      `Hasil Pra-Asesmen Mandiri:\n- KBLI OSS: ${hasNibKbli === 'ya' ? 'Sudah sesuai' : 'Perlu pengecekan'}\n- Kondisi Sumur: ${wellStatus}\n- Skala Debit: ${debitTier}\n- Water Meter: ${hasWaterMeter === 'ya' ? 'Sudah terpasang' : 'Belum terpasang'}`
    );
    setActiveTab('booking');
  };

  return (
    <section id="konsultasi" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Consultant Contact Info & Value Prop */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono font-semibold text-blue-800 tracking-wide mb-2">
                Konsultasi Online &amp; Asesmen Awal
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                Konsultasikan Kebutuhan Perizinan Air Tanah Bersama Tim Kami
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Jadwalkan sesi konsultasi online atau lakukan uji kelayakan awal untuk
                memetakan kebutuhan dokumen, zona konservasi, dan estimasi waktu pengurusan
                di OSS-RBA.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="text-sm font-display font-bold text-slate-900 pb-3 border-b border-slate-200">
                Hubungi Langsung {COMPANY_INFO.name}
              </div>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-slate-700 hover:text-blue-800 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                <div>
                  <div className="font-mono font-semibold text-slate-900 tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                  <div className="text-xs text-slate-500">WhatsApp &amp; Telepon Resmi</div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-3 text-sm text-slate-700 hover:text-blue-800 transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-slate-900 break-all">
                    {COMPANY_INFO.email}
                  </div>
                  <div className="text-xs text-slate-500">Korespondensi &amp; Penawaran Resmi</div>
                </div>
              </a>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <MapPin className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-slate-900">Kantor Pusat Cirebon</div>
                  <div className="text-xs text-slate-600 leading-relaxed">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation & Screening Workspace */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {/* Segmented Control */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('booking')}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'booking'
                    ? 'bg-white text-blue-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <CalendarClock className="w-4 h-4 shrink-0" />
                <span>Jadwalkan Konsultasi</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('screening')}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'screening'
                    ? 'bg-white text-blue-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" />
                <span>Uji Kelayakan Awal</span>
              </button>
            </div>

            {activeTab === 'booking' ? (
              submittedTicket ? (
                <div className="space-y-6 py-2">
                  <div className="flex items-start gap-3 pb-4 border-b border-slate-200">
                    <CheckCircle2 className="w-6 h-6 text-blue-800 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-mono font-semibold text-blue-800">
                        NOMOR TIKET: {submittedTicket.ticketId}
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                        Permohonan Konsultasi Terjadwal
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Data asesmen Anda telah dicatat. Silakan lanjutkan konfirmasi instan via
                        WhatsApp agar tim teknis kami langsung menyiapkan sesi konsultasi Anda.
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm space-y-2">
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Pemohon</span>
                      <span className="font-medium text-slate-900 text-right">
                        {submittedTicket.name} · {submittedTicket.company}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Layanan</span>
                      <span className="font-medium text-slate-900 text-right">
                        {PERMIT_TYPE_LABELS[submittedTicket.permitType]}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Lokasi Sumur</span>
                      <span className="font-medium text-slate-900 text-right">
                        {submittedTicket.location}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-500">Jadwal &amp; Kanal</span>
                      <span className="font-mono text-xs font-semibold text-blue-800 text-right tabular-nums">
                        {submittedTicket.date} · {submittedTicket.timeSlot}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappUrl(submittedTicket)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>Kirim Konfirmasi ke WhatsApp</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedTicket(null)}
                      className="px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Ubah / Buat Jadwal Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={validateAndSubmit} className="space-y-4" noValidate>
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Nama Lengkap *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama Anda"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-company"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Nama Perusahaan / Instansi
                      </label>
                      <input
                        id="consult-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="PT / CV / Hotel / RS"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Nomor WhatsApp Aktif *
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0851-xxxx-xxxx"
                        className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Alamat Email *
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@perusahaan.co.id"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-permit"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Kebutuhan Layanan
                      </label>
                      <select
                        id="consult-permit"
                        value={permitType}
                        onChange={(e) => setPermitType(e.target.value as PermitType)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        {(Object.keys(PERMIT_TYPE_LABELS) as PermitType[]).map((key) => (
                          <option key={key} value={key}>
                            {PERMIT_TYPE_LABELS[key]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-location"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Kota / Kabupaten Lokasi Proyek *
                      </label>
                      <input
                        id="consult-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Contoh: Kab. Bekasi, Jawa Barat"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-channel"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Metode Konsultasi
                      </label>
                      <select
                        id="consult-channel"
                        value={channel}
                        onChange={(e) => setChannel(e.target.value as ConsultChannel)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        {(Object.keys(CHANNEL_LABELS) as ConsultChannel[]).map((ch) => (
                          <option key={ch} value={ch}>
                            {CHANNEL_LABELS[ch]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label
                          htmlFor="consult-date"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Tanggal
                        </label>
                        <input
                          id="consult-date"
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-2.5 py-2.5 text-xs sm:text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="consult-time"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Sesi Waktu
                        </label>
                        <select
                          id="consult-time"
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full px-2.5 py-2.5 text-xs sm:text-sm font-mono border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Ringkasan Kebutuhan / Kendala Teknis (Opsional)
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ceritakan kondisi sumur, status akun OSS, atau target waktu izin Anda..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Jadwalkan Konsultasi &amp; Buat Tiket Asesmen
                  </button>
                </form>
              )
            ) : (
              /* Quick Technical Screening Tab */
              <div className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-2">
                      1. Apakah perusahaan sudah memiliki NIB &amp; KBLI aktif di OSS-RBA?
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setHasNibKbli('ya')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                          hasNibKbli === 'ya'
                            ? 'bg-blue-800 text-white border-blue-800'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Sudah Ada NIB &amp; KBLI
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasNibKbli('belum')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                          hasNibKbli === 'belum'
                            ? 'bg-blue-800 text-white border-blue-800'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Belum / Perlu Pengecekan
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-2">
                      2. Bagaimana status fisik sumur bor saat ini?
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setWellStatus('rencana')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                          wellStatus === 'rencana'
                            ? 'bg-blue-800 text-white border-blue-800'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Rencana Pengeboran Baru
                      </button>
                      <button
                        type="button"
                        onClick={() => setWellStatus('eksisting-berizin')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                          wellStatus === 'eksisting-berizin'
                            ? 'bg-blue-800 text-white border-blue-800'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Sudah Ada Izin (Perpanjang)
                      </button>
                      <button
                        type="button"
                        onClick={() => setWellStatus('eksisting-belum')}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                          wellStatus === 'eksisting-belum'
                            ? 'bg-blue-800 text-white border-blue-800'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Eksisting Belum Berizin
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-semibold text-slate-700 mb-2">
                        3. Perkiraan Kebutuhan Debit
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['kecil', 'sedang', 'besar'] as const).map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setDebitTier(tier)}
                            className={`px-2 py-2 text-xs font-semibold rounded-lg border cursor-pointer capitalize ${
                              debitTier === tier
                                ? 'bg-blue-800 text-white border-blue-800'
                                : 'bg-white text-slate-700 border-slate-200'
                            }`}
                          >
                            {tier === 'kecil' ? '<50 m³' : tier === 'sedang' ? '50-150' : '>150 m³'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-slate-700 mb-2">
                        4. Ketersediaan Water Meter
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setHasWaterMeter('ya')}
                          className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                            hasWaterMeter === 'ya'
                              ? 'bg-blue-800 text-white border-blue-800'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          Sudah Terpasang
                        </button>
                        <button
                          type="button"
                          onClick={() => setHasWaterMeter('belum')}
                          className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                            hasWaterMeter === 'belum'
                              ? 'bg-blue-800 text-white border-blue-800'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          Belum Terpasang
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Screening Output */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-mono font-semibold text-blue-800">
                    REKOMENDASI JALUR PERIZINAN: {PERMIT_TYPE_LABELS[diagnosis.recommendedPermit].toUpperCase()}
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {diagnosis.actions.map((act) => (
                      <li key={act} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={applyScreeningToBooking}
                    className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Lanjutkan Hasil Asesmen ke Jadwal Konsultasi
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
