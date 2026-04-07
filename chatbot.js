import { GoogleGenAI } from "@google/genai";


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const history = []

export async function chatting(req,res) {
    let { message } = req.body
    history.push({
        role: "user",
        parts: [{ text: message }]
    })
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: history,
        config: {
            systemInstruction: "You will only give the answer of the query which are related to coding ese u will say i only know about the field of coding",
        },
    });

    history.push({
        role: "model",
        parts: [{ text: response.text }]
    })

    return res.json({
        success:true,
        history,
        message:response.text
    })

    
}


