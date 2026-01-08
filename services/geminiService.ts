
import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisStatus } from "../types";

export const analyzeRedReflex = async (base64Image: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    Você é um especialista em oftalmologia pediátrica focado no Teste do Reflexo Vermelho (Teste do Olhinho).
    Analise a imagem enviada. Seu objetivo é detectar se o reflexo pupilar em ambos os olhos é normal (vermelho/alaranjado e simétrico) ou alterado (presença de manchas brancas - leucocoria, assimetria evidente, ou ausência de reflexo).
    
    Status possíveis:
    - reflexo-normal: Reflexo simétrico e de cor avermelhada em ambos os olhos.
    - reflexo-alterado: Qualquer anomalia detectada, como reflexo branco ou assimetria.
    - inconclusivo: Se a imagem estiver borrada, muito escura ou se os olhos não forem detectados.

    Retorne o resultado em formato JSON estrito.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            { text: "Analise esta imagem ocular para o teste do reflexo vermelho." },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image
              }
            }
          ]
        }
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: {
              type: Type.STRING,
              enum: ['reflexo-normal', 'reflexo-alterado', 'inconclusivo'],
              description: 'O status do diagnóstico do reflexo vermelho.'
            },
            description: {
              type: Type.STRING,
              description: 'Uma explicação breve e técnica do achado.'
            },
            confidence: {
              type: Type.NUMBER,
              description: 'Nível de confiança de 0 a 1.'
            }
          },
          required: ['status', 'description', 'confidence']
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      status: DiagnosisStatus.INCONCLUSIVE,
      description: "Erro ao processar a imagem. Tente novamente em um ambiente melhor iluminado.",
      confidence: 0
    };
  }
};
