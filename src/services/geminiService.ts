import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getSmileConsultation(concern: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Sen Bursa İnci Diş Kliniği için uzman bir diş danışmanısın. Bir hasta şu konuda soru soruyor: "${concern}". 
    Profesyonel, güven verici ve bilgilendirici bir yanıt ver (en fazla 100 kelime). 
    Eğer ilgiliyse sunduğumuz hizmetlerden (İmplant, Ortodonti veya Gülüş Tasarımı) birini öner. 
    Bursa'daki hastalarımıza hitap eden, samimi ama profesyonel bir tıbbi ton kullan.`,
    config: {
      temperature: 0.7,
    },
  });
  return response.text;
}
