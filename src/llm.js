import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"

dotenv.config()
const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
    temperature: 0,
})

let getLlmResponse = async (prompt) => {
    const aiMsg = await llm.invoke(prompt)
    return aiMsg.content;
}

export default getLlmResponse;   