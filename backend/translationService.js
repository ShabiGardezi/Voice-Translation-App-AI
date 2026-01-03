import OpenAI  from "openai";

const openai = process.env.OPEN_API_KEY ? new OpenAI({apiKey: process.env.OPEN_API_KEY }) : null

const langCodes = {"Spanish": "es", "French": "fr", "English": "en"};

export async function translateText(text, targetLanguage = "English")
{
    if (targetLanguage === "English") return text;

    if (openai)
    {
        try {
const response = await openai.chat.completions.create({
            model : "gpt-3.5-turbo",
            messages: [
                {role: "system", content: `Translate from English to ${targetLanguage}. Only return translation`},
                {role: "user", content: text}
            ],
            temperature: 0.3,
            max_tokens: 150
        });
        return response.choices[0].message.content.trim();
        }
        catch (e)
        {
            return freeTranslation(text, targetLanguage)
        }
    }
    return freeTranslation(text, targetLanguage)
}

async function freeTranslation(text, lang) {
    const code = langCodes[lang] || "es";
    try {
        const res = await fetch(
            `https://translate.google.com/translate_a/single?client=gtx&sl=en&tl=${code}&dt=t&q=${encodeURIComponent(text)}`
        );
        const data = await res.json();
        return data[0]?.[0]?.[0] || `[${lang}] ${text}`;
    } catch (e) {
        return `[${lang}] ${text}`;
    }
    
}