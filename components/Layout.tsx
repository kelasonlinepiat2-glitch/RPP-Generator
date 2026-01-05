
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-indigo-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.989-2.386l-.548-.547z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight">AI RPP Generator <span className="text-indigo-200 font-normal">Deep Learning Edition</span></h1>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-indigo-200 transition">Tentang</a>
            <a href="#" className="hover:text-indigo-200 transition">Panduan</a>
            <a href="#" className="hover:text-indigo-200 transition">Hubungi Kami</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-10 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">© 2024 AI RPP Generator. Dibuat untuk kemajuan pendidikan Indonesia.</p>
          <p className="text-xs mt-3 text-slate-500 font-medium tracking-wide uppercase">
            Dikembangkan oleh: <span className="text-indigo-400 font-bold">Muji Burokhman</span>
          </p>
          <div className="mt-6 flex justify-center space-x-4">
             <span className="text-[10px] px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-500">Powered by Gemini 3</span>
             <span className="text-[10px] px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-500">Next-Gen AI Technology</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
