import { GoogleGenAI, Type } from "@google/genai";
import { GenerationParams, RPPData } from "./types.ts";

export async function generateRPP(params: GenerationParams): Promise<RPPData> {
  const { namaGuru, namaSekolah, subject, topic, level, duration, grade } = params;

  // Membuat instance baru setiap kali dipanggil untuk memastikan API_KEY terbaru digunakan
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const prompt = `Generate a comprehensive Indonesian Lesson Plan (RPP) for Islamic Studies.
    Teacher Name: ${namaGuru}
    School Name: ${namaSekolah}
    Subject (Mata Pelajaran): ${subject}
    Topic (Topik): ${topic}
    Target Grade (Jenjang): ${grade} (MTs/MA level)
    Duration: ${duration}
    
    CRITICAL INSTRUCTION: Apply the "Deep Learning" pedagogical approach, which consists of:
    1. Mindful Learning (Siswa sadar dan fokus pada tujuan pembelajaran).
    2. Meaningful Learning (Siswa memahami relevansi materi dalam kehidupan).
    3. Joyful Learning (Siswa merasa senang dan antusias dalam belajar).
    
    The RPP must follow Indonesian educational standards (Kurikulum Merdeka style).
    Ensure the terminology and references are accurate for Islamic subjects.
    Include the Teacher Name (${namaGuru}) and School Name (${namaSekolah}) in the identity section.
    Return the response as a valid JSON object.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          identitas: {
            type: Type.OBJECT,
            properties: {
              namaGuru: { type: Type.STRING },
              namaSekolah: { type: Type.STRING },
              mataPelajaran: { type: Type.STRING },
              topik: { type: Type.STRING },
              kelas: { type: Type.STRING },
              alokasiWaktu: { type: Type.STRING },
              tingkatKesulitan: { type: Type.STRING }
            },
            required: ["namaGuru", "namaSekolah", "mataPelajaran", "topik", "kelas", "alokasiWaktu", "tingkatKesulitan"]
          },
          kompetensi: {
            type: Type.OBJECT,
            properties: {
              kompetensiInti: { type: Type.ARRAY, items: { type: Type.STRING } },
              kompetensiDasar: { type: Type.ARRAY, items: { type: Type.STRING } },
              indikator: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["kompetensiInti", "kompetensiDasar", "indikator"]
          },
          tujuanPembelajaran: { type: Type.ARRAY, items: { type: Type.STRING } },
          materiPembelajaran: {
            type: Type.OBJECT,
            properties: {
              konsepUtama: { type: Type.STRING },
              subMateri: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["konsepUtama", "subMateri"]
          },
          metodePembelajaran: { type: Type.STRING },
          langkahPembelajaran: {
            type: Type.OBJECT,
            properties: {
              pendahuluan: { type: Type.ARRAY, items: { type: Type.STRING } },
              inti: { type: Type.ARRAY, items: { type: Type.STRING } },
              penutup: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["pendahuluan", "inti", "penutup"]
          },
          penilaian: {
            type: Type.OBJECT,
            properties: {
              kognitif: { type: Type.STRING },
              afektif: { type: Type.STRING },
              psikomotorik: { type: Type.STRING }
            },
            required: ["kognitif", "afektif", "psikomotorik"]
          },
          sumberBelajar: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: [
          "identitas", "kompetensi", "tujuanPembelajaran", 
          "materiPembelajaran", "metodePembelajaran", 
          "langkahPembelajaran", "penilaian", "sumberBelajar"
        ]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim()) as RPPData;
  } catch (error) {
    console.error("Failed to parse RPP JSON:", error);
    throw new Error("Format output AI tidak valid. Silakan coba lagi.");
  }
}