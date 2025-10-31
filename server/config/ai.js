import OpenAI from "openai";

const ai = new OpenAI({
    apiKey: process.env.API_KEY,
    baseURL: process.env.API_URL
});

export default ai;