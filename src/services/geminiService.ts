import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_API_KEY;

if (!apiKey) {
  throw new Error("VITE_API_KEY não está definida nas variáveis de ambiente.");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function generateRecoveryMessage(email: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
Crie uma mensagem curta, amigável e profissional de recuperação de senha
para o e-mail: ${email}.
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}
