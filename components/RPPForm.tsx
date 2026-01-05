import React from 'react';
import { GenerationParams } from '../types.ts';

interface RPPFormProps {
  onGenerate: (params: GenerationParams) => void;
  isLoading: boolean;
}

const subjects = [
  "Akidah Akhlak",
  "Fikih",
  "SKI (Sejarah Kebudayaan Islam)",
  "Qur'an Hadist"
];

const grades = [
  "MTs Kelas VII",
  "MTs Kelas VIII",
  "MTs Kelas IX",
  "MA Kelas X",
  "MA Kelas XI",
  "MA Kelas XII"
];

const RPPForm: React.FC<RPPFormProps> = ({ onGenerate, isLoading }) => {
  const [params, setParams] = React.useState<GenerationParams>({
    namaGuru: '',
    namaSekolah: '',
    subject: 'Fikih',
    topic: '',
    level: 'Intermediate',
    duration: '2 x 45 Menit',
    grade: 'MTs Kelas VII'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.topic || !params.namaGuru || !params.namaSekolah) return;
    onGenerate(params);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Parameter RPP
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap Guru</label>
            <input
              type="text"
              name="namaGuru"
              value={params.namaGuru}
              onChange={handleChange}
              placeholder="Contoh: Ahmad Fauzi, S.Pd.I"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Madrasah / Sekolah</label>
            <input
              type="text"
              name="namaSekolah"
              value={params.namaSekolah}
              onChange={handleChange}
              placeholder="Contoh: MTs Negeri 1 Jakarta"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Mata Pelajaran</label>
            <select
              name="subject"
              value={params.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            >
              {subjects.map(subj => (
                <option key={subj} value={subj}>{subj}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Jenjang / Kelas</label>
            <select
              name="grade"
              value={params.grade}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            >
              {grades.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Topik Pembelajaran</label>
          <input
            type="text"
            name="topic"
            value={params.topic}
            onChange={handleChange}
            placeholder="Contoh: Tata Cara Shalat Jamak & Qashar"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Tingkat Kedalaman</label>
            <select
              name="level"
              value={params.level}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            >
              <option value="Beginner">Dasar (Pemahaman)</option>
              <option value="Intermediate">Menengah (Penerapan)</option>
              <option value="Advanced">Mahir (Analisis/Hukum)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Alokasi Waktu</label>
            <input
              type="text"
              name="duration"
              value={params.duration}
              onChange={handleChange}
              placeholder="Contoh: 2 x 45 Menit"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-indigo-200 transition flex items-center justify-center space-x-2 ${
            isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:transform active:scale-95'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Menyusun RPP Deep Learning...</span>
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Generate RPP Sekarang</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-200">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Saran Topik Populer</h3>
        <div className="flex flex-wrap gap-2">
          {['Adab Bertetangga', 'Thaharah', 'Sejarah Khulafaur Rasyidin', 'Hukum Tajwid Mad'].map(t => (
            <button
              key={t}
              onClick={() => setParams(prev => ({...prev, topic: t}))}
              className="text-xs bg-white hover:bg-indigo-50 border border-slate-300 px-3 py-1.5 rounded-full transition text-slate-600"
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RPPForm;