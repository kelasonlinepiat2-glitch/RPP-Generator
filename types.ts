
export interface RPPData {
  identitas: {
    namaGuru: string;
    namaSekolah: string;
    mataPelajaran: string;
    topik: string;
    kelas: string;
    alokasiWaktu: string;
    tingkatKesulitan: 'Beginner' | 'Intermediate' | 'Advanced';
  };
  kompetensi: {
    kompetensiInti: string[];
    kompetensiDasar: string[];
    indikator: string[];
  };
  tujuanPembelajaran: string[];
  materiPembelajaran: {
    konsepUtama: string;
    subMateri: string[];
  };
  metodePembelajaran: string;
  langkahPembelajaran: {
    pendahuluan: string[];
    inti: string[];
    penutup: string[];
  };
  penilaian: {
    kognitif: string;
    afektif: string;
    psikomotorik: string;
  };
  sumberBelajar: string[];
}

export interface GenerationParams {
  namaGuru: string;
  namaSekolah: string;
  subject: string;
  topic: string;
  level: string;
  duration: string;
  grade: string;
}
