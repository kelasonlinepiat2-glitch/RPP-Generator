import React, { useState } from 'react';
import Layout from './components/Layout.tsx';
import RPPForm from './components/RPPForm.tsx';
import RPPResult from './components/RPPResult.tsx';
import { generateRPP } from './geminiService.ts';
import { GenerationParams, RPPData } from './types.ts';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rppData, setRppData] = useState<RPPData | null>(null);

  const handleGenerate = async (params: GenerationParams) => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateRPP(params);
      setRppData(data);
      // Scroll to result after generation
      setTimeout(() => {
        document.getElementById('rpp-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat menghubungi AI. Periksa koneksi atau kunci API Anda.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider">
              Madrasah Edition
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">
              Susun RPP <span className="text-indigo-600">Deep Learning</span> Madrasah.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Bantu Guru MTs & MA merancang skenario pembelajaran yang <strong>Mindful, Meaningful, & Joyful</strong> untuk mata pelajaran PAI.
            </p>
          </div>

          <RPPForm onGenerate={handleGenerate} isLoading={loading} />

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg flex items-start space-x-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="text-sm font-bold text-red-800">Ups, Ada Masalah!</h3>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}
        </div>

        <div id="rpp-section" className="lg:col-span-7">
          {rppData ? (
            <RPPResult data={rppData} />
          ) : (
            <div className="h-full min-h-[500px] border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-12 text-center bg-slate-50/50">
              <div className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center mb-6 text-slate-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-400">Pratinjau RPP Madrasah</h3>
              <p className="text-slate-400 mt-2 max-w-sm">Draf Rencana Pelaksanaan Pembelajaran (RPP) yang mengutamakan kebermaknaan belajar akan muncul di sini.</p>
              {loading && (
                 <div className="mt-8 flex items-center space-x-2 text-indigo-500">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                    <span className="text-xs font-semibold ml-2">AI sedang merumuskan strategi belajar...</span>
                 </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;