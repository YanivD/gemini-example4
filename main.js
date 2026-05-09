import express from 'express';
import { GoogleGenerativeAI } from '@google/generativeai';
import * as dotenv from 'dotenv';

// טעינת משתני הסביבה מקובץ ה-.env
dotenv.config();

const app = express();
app.use(express.json());

const apiKey = 'AIzaSyCeQ2LVqwMFlpXsnxujDO47z9cgify9TR0';

if (!apiKey) {
    console.error("CRITICAL ERROR: GEMINI_API_KEY is missing!");
    process.exit(1);
}

// אתחול המודל של ג'מיני עם המפתח המוגן
const genAI = new GoogleGenerativeAI(apiKey);

// נקודת קצה (Endpoint) שאליה יפנה צד הלקוח (הפרונטאנד)
app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        
        // בחירת המודל המהיר והזול שמתאים לצ'אטבוטים
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        
        // שליחת הבקשה לג'מיני (הבקשה יוצאת מהשרת שלך, לא מהדפדפן של המשתמש)
        const result = await model.generateContent(userMessage);
        
        // החזרת התשובה לצד הלקוח
        res.json({ response: result.response.text() });

    } catch (error) {
        console.error("Error connecting to Gemini:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Secure Server is running on http://localhost:${PORT}`);
    console.log("Your API Key is safely hidden in the backend.");
});
