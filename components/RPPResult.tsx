import React from 'react';
import { RPPData } from '../types.ts';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-lg font-bold text-indigo-800 border-b-2 border-indigo-100 pb-1 mb-4 mt-8 flex items-center">
    <span className="bg-indigo-600 w-2 h-6 rounded-full mr-3"></span>
    {children}
  </h3>
);

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2 list-disc list-inside text-slate-700">
    {items.map((item, idx) => (
      <li key={idx} className="pl-2 leading-relaxed">{item}</li>
    ))}
  </ul>
);

const RPPResult: React.FC<RPPResultProps> = ({ data }) => {
  const printRef = React.useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
      <div className="bg-slate-800 p-4 md:px-8 flex justify-between items-center no-print">
        <span className="text-white text-sm font-medium flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          RPP Berhasil Digenerate
        </span>
        <button
          onClick={handlePrint}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Cetak ke PDF
        </button>
      </div>

      <div id="rpp-document" ref={printRef} className="p-8 md:p-12 bg-white max-w-4xl mx-auto printable-area">
        <div className="text-center mb-10 border-b-4 border-double border-slate-900 pb-6">
          <h1 className="text-2xl font-black uppercase tracking-widest text-slate-900 mb-2">RENCANA PELAKSANAAN PEMBELAJARAN (RPP)</h1>
          <p className="text-slate-600 font-medium">{data.identitas.namaSekolah}</p>
          <p className="text-slate-500 text-xs italic mt-1">Disusun Secara Otomatis oleh Sistem AI Cerdas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-slate-50 p-6 rounded-xl border border-slate-200">
          <div className="space-y-2">
            <div className="flex"><span className="w-40 font-bold text-slate-700">Madrasah/Sekolah:</span> <span className="text-slate-900">{data.identitas.namaSekolah}</span></div>
            <div className="flex"><span className="w-40 font-bold text-slate-700">Nama Guru:</span> <span className="text-slate-900">{data.identitas.namaGuru}</span></div>
            <div className="flex"><span className="w-40 font-bold text-slate-700">Mata Pelajaran:</span> <span className="text-slate-900">{data.identitas.mataPelajaran}</span></div>
          </div>
          <div className="space-y-2">
            <div className="flex"><span className="w-40 font-bold text-slate-700">Topik Utama:</span> <span className="text-slate-900">{data.identitas.topik}</span></div>
            <div className="flex"><span className="w-40 font-bold text-slate-700">Kelas / Semester:</span> <span className="text-slate-900">{data.identitas.kelas}</span></div>
            <div className="flex"><span className="w-40 font-bold text-slate-700">Alokasi Waktu:</span> <span className="text-slate-900">{data.identitas.alokasiWaktu}</span></div>
          </div>
        </div>

        <SectionTitle>I. Kompetensi Pembelajaran</SectionTitle>
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-slate-800 mb-2">A. Kompetensi Inti (KI):</h4>
            <List items={data.kompetensi.kompetensiInti} />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">B. Kompetensi Dasar (KD):</h4>
            <List items={data.kompetensi.kompetensiDasar} />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-2">C. Indikator Pencapaian Kompetensi (IPK):</h4>
            <List items={data.kompetensi.indikator} />
          </div>
        </div>

        <SectionTitle>II. Tujuan Pembelajaran</SectionTitle>
        <List items={data.tujuanPembelajaran} />

        <SectionTitle>III. Materi Pembelajaran</SectionTitle>
        <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
          <p className="font-bold text-indigo-900 mb-2">Konsep Utama: {data.materiPembelajaran.konsepUtama}</p>
          <List items={data.materiPembelajaran.subMateri} />
        </div>

        <SectionTitle>IV. Metode Pembelajaran</SectionTitle>
        <p className="text-slate-700 bg-slate-50 p-4 rounded-lg border border-slate-200 leading-relaxed italic">
          "{data.metodePembelajaran}"
        </p>

        <SectionTitle>V. Langkah-Langkah Pembelajaran</SectionTitle>
        <div className="space-y-6">
          <div className="relative pl-8">
             <div className="absolute left-0 top-0 w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold text-slate-600">1</div>
             <h4 className="font-bold text-slate-800 mb-2 uppercase text-sm tracking-wide">Pendahuluan</h4>
             <List items={data.langkahPembelajaran.pendahuluan} />
          </div>
          <div className="relative pl-8">
             <div className="absolute left-0 top-0 w-6 h-6 bg-indigo-200 rounded-full flex items-center justify-center text-xs font-bold text-indigo-700">2</div>
             <h4 className="font-bold text-slate-800 mb-2 uppercase text-sm tracking-wide">Kegiatan Inti</h4>
             <List items={data.langkahPembelajaran.inti} />
          </div>
          <div className="relative pl-8">
             <div className="absolute left-0 top-0 w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold text-slate-600">3</div>
             <h4 className="font-bold text-slate-800 mb-2 uppercase text-sm tracking-wide">Penutup</h4>
             <List items={data.langkahPembelajaran.penutup} />
          </div>
        </div>

        <SectionTitle>VI. Penilaian (Asesmen)</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
            <h5 className="font-bold text-slate-800 border-b border-slate-200 mb-2 pb-1 text-xs uppercase">Kognitif</h5>
            <p className="text-sm text-slate-600">{data.penilaian.kognitif}</p>
          </div>
          <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
            <h5 className="font-bold text-slate-800 border-b border-slate-200 mb-2 pb-1 text-xs uppercase">Afektif</h5>
            <p className="text-sm text-slate-600">{data.penilaian.afektif}</p>
          </div>
          <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
            <h5 className="font-bold text-slate-800 border-b border-slate-200 mb-2 pb-1 text-xs uppercase">Psikomotorik</h5>
            <p className="text-sm text-slate-600">{data.penilaian.psikomotorik}</p>
          </div>
        </div>

        <SectionTitle>VII. Sumber Belajar</SectionTitle>
        <List items={data.sumberBelajar} />

        <div className="mt-20 flex justify-between px-10">
          <div className="text-center">
             <p className="text-sm text-slate-500 mb-16">Mengetahui,<br/>Kepala Sekolah</p>
             <div className="w-48 border-b border-slate-900 mx-auto"></div>
             <p className="text-xs text-slate-400 mt-1">NIP. .........................</p>
          </div>
          <div className="text-center">
             <p className="text-sm text-slate-500 mb-16">Jakarta, {new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'})}<br/>Guru Mata Pelajaran</p>
             <p className="text-sm font-bold text-slate-900 mb-0">{data.identitas.namaGuru}</p>
             <div className="w-48 border-b border-slate-900 mx-auto"></div>
             <p className="text-xs text-slate-400 mt-1">NIP. .........................</p>
          </div>
        </div>
      </div>
      
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .printable-area, .printable-area * { visibility: visible; }
          .printable-area { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
};

interface RPPResultProps {
  data: RPPData;
}

export default RPPResult;