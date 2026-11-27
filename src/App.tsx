import { useState } from 'react';
import { CostCalculator } from './components/CostCalculator';
import { DocumentIntegrator } from './components/DocumentIntegrator';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OnlineConsultation } from './components/OnlineConsultation';
import { ServicesSection } from './components/ServicesSection';
import { WorkflowAndCoverage } from './components/WorkflowAndCoverage';
import {
  CalculatorConfig,
  DocumentFormData,
  KBLI_PRESETS,
  PermitType,
} from './types/permit';

const DEFAULT_CALC_CONFIG: CalculatorConfig = {
  permitType: 'sipa-baru',
  scale: 'komersial',
  wellCount: 1,
  depthTier: 'menengah',
  region: 'jabar-jabodetabek',
  includeGeolistrik: false,
  includePolygonDesign: true,
  includeResapanPantau: false,
};

const DEFAULT_DOC_DATA: DocumentFormData = {
  companyName: 'PT Delta Industri Nusantara',
  picName: 'Budi Santoso',
  picPosition: 'Kepala Bagian Umum & Legal',
  nib: '9120304857123',
  kbliCode: KBLI_PRESETS[0].code,
  kbliLabel: KBLI_PRESETS[0].label,
  wellAddress: 'Jl. Raya Kalijaga No. 48, Kawasan Pergudangan',
  regencyProvince: 'Kota Cirebon, Jawa Barat',
  coordinates: '-6.737246, 108.550659',
  permitType: 'sipa-baru',
  wellCount: 1,
  dailyDebitM3: 65,
  depthMeters: 75,
  waterUsagePurpose: 'Proses Produksi, Pendinginan Mesin & Sanitasi Karyawan',
};

export default function App() {
  const [calcConfig, setCalcConfig] = useState<CalculatorConfig>(DEFAULT_CALC_CONFIG);
  const [docData, setDocData] = useState<DocumentFormData>(DEFAULT_DOC_DATA);
  const [consultNotes, setConsultNotes] = useState<string>('');
  const [consultPermitType, setConsultPermitType] = useState<PermitType>('sipa-baru');

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForCalc = (permitType: PermitType) => {
    setCalcConfig((prev) => ({ ...prev, permitType }));
    scrollToSection('#kalkulator');
  };

  const handleSelectServiceForDoc = (permitType: PermitType) => {
    setDocData((prev) => ({ ...prev, permitType }));
    scrollToSection('#dokumen');
  };

  const handleApplyCalcToDocuments = (config: CalculatorConfig) => {
    const scaleDebitMap = {
      umkm: 30,
      komersial: 80,
      industri: 180,
    };
    const depthMetersMap = {
      dangkal: 35,
      menengah: 75,
      dalam: 120,
    };

    setDocData((prev) => ({
      ...prev,
      permitType: config.permitType,
      wellCount: config.wellCount,
      dailyDebitM3: scaleDebitMap[config.scale],
      depthMeters: depthMetersMap[config.depthTier],
    }));
    scrollToSection('#dokumen');
  };

  const handleApplyCalcToConsultation = (
    config: CalculatorConfig,
    summaryText: string
  ) => {
    setConsultPermitType(config.permitType);
    setConsultNotes(summaryText);
    scrollToSection('#konsultasi');
  };

  const handleSendDocToConsultation = (summaryText: string) => {
    setConsultPermitType(docData.permitType);
    setConsultNotes(summaryText);
    scrollToSection('#konsultasi');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onConsultClick={() => scrollToSection('#konsultasi')} />

      <main className="flex-1">
        <HeroSection
          onStartConsultation={() => scrollToSection('#konsultasi')}
          onJumpToCalculator={() => scrollToSection('#kalkulator')}
        />

        <ServicesSection
          onSelectServiceForCalc={handleSelectServiceForCalc}
          onSelectServiceForDoc={handleSelectServiceForDoc}
        />

        <CostCalculator
          config={calcConfig}
          onChange={setCalcConfig}
          onReset={() => setCalcConfig(DEFAULT_CALC_CONFIG)}
          onApplyToDocuments={handleApplyCalcToDocuments}
          onApplyToConsultation={handleApplyCalcToConsultation}
        />

        <DocumentIntegrator
          formData={docData}
          onChange={setDocData}
          onSendToConsultation={handleSendDocToConsultation}
        />

        <WorkflowAndCoverage />

        <OnlineConsultation
          prefilledNotes={consultNotes}
          prefilledPermitType={consultPermitType}
        />
      </main>

      <Footer />
    </div>
  );
}
