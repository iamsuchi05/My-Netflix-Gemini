import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_AI_KEY } from "./constants";

const genAI = new GoogleGenerativeAI(GEMINI_AI_KEY);

export default genAI;