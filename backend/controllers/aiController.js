const { GoogleGenerativeAI } = require("@google/generative-ai");

const getStaticReply = (message) => {
    const msg = message.toLowerCase();
    
    // Health & Vets
    if (msg.includes('vaccin')) return "Vaccinations are crucial for pet health! Puppies usually start at 6-8 weeks for DHPP, followed by Rabies at 12-16 weeks. You can use our 'Appointments' tab to schedule a visit with a professional veterinarian.";
    if (msg.includes('emergency') || msg.includes('sick') || msg.includes('hurt') || msg.includes('bleeding')) return "If your pet is showing signs of distress, lethargy, or severe illness, please consult a veterinarian IMMEDIATELY. You can use the SOS button on the Home screen to find help fast.";
    if (msg.includes('vet') || msg.includes('doctor') || msg.includes('clinic')) return "We have a list of verified veterinarians in your area! Check the 'Veterinary' tab on the dashboard or use the search in our app to find the best care for your pet.";
    
    // Diet & Nutrition
    if (msg.includes('diet') || msg.includes('food') || msg.includes('eat')) return "A balanced diet is essential. High-quality protein should be the main ingredient. Avoid toxic foods like chocolate, onions, and grapes. Our 'Store' tab has premium food options tailored for your pet's age and breed!";
    if (msg.includes('water') || msg.includes('drink')) return "Always ensure your pet has access to fresh, clean water. During summer, they may need more hydration. If you notice excessive thirst, it's worth a quick check-up.";
    
    // Training & Behavior
    if (msg.includes('training') || msg.includes('bark') || msg.includes('bite')) return "Consistency and positive reinforcement are keys to training. Use small treats and verbal praise to reward good behavior. Avoid punishment-based training. Would you like specific tips for a command like 'Sit' or 'Stay'?";
    if (msg.includes('exercise') || msg.includes('walk') || msg.includes('play')) return "Regular exercise keeps pets healthy and happy! Depending on the breed, most dogs need 30-60 minutes of active play or walking per day.";
    
    // App Basics
    if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) return "Hello! I'm your PetCare Assistant. I can help with advice on diet, vaccinations, training, and more. How can I help you and your pet today?";
    if (msg.includes('store') || msg.includes('buy') || msg.includes('product') || msg.includes('shop')) return "Check out our 'Store' tab! We have a curated selection of premium food, toys, and supplies to keep your pet happy and healthy.";
    if (msg.includes('community') || msg.includes('post') || msg.includes('share')) return "Visit the 'Community' tab to see what other pet owners are up to! It's a great place to share photos and tips with a supportive pet-loving community.";
    
    // Breed Specifics
    if (msg.includes('dog') || msg.includes('puppy')) return "Dogs are such loyal companions! What breed do you have? I can give you advice on exercise, training, and specific nutritional needs for your canine friend.";
    if (msg.includes('cat') || msg.includes('kitten')) return "Cats are wonderful pets! Are you looking for advice on health, diet, or perhaps how to keep your feline friend entertained indoors?";

    return "I'm still learning, but I can help you with topics like Diet, Vaccinations, Training, and Veterinary advice. Feel free to ask about any of these, or explore the Store and Community sections!";
};

const getAIResponse = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ reply: "I didn't receive a message. Could you try typing that again?" });
        }
        
        // Fallback Logic if Gemini API Key is missing
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
            return res.json({ reply: getStaticReply(message) });
        }

        try {
            const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
            const primaryModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const prompt = `You are a PetCare AI. Rule: BE EXTREMELY CONCISE. Give direct, short answers. User: ${message}`;
            
            let contentResult;
            try {
                contentResult = await primaryModel.generateContent(prompt);
            } catch (flashError) {
                console.error("Flash Model Failed, trying Pro:", flashError.message);
                const secondaryModel = genAI.getGenerativeModel({ model: "gemini-pro" });
                contentResult = await secondaryModel.generateContent(prompt);
            }

            const response = await contentResult.response;
            const text = response.text();
            
            if (!text) throw new Error("Empty AI response");
            
            res.json({ reply: text });
        } catch (apiError) {
            console.error("Gemini API Error (Both Models):", apiError.message);
            // On quota limit or other AI error, use fallback instead of 500
            res.json({ reply: getStaticReply(message) });
        }
    } catch (error) {
        console.error("AI Controller Critical Error:", error);
        res.status(500).json({ 
            reply: "I'm having trouble thinking right now. Please try again later!",
            details: error.message
        });
    }
};

module.exports = { getAIResponse };
