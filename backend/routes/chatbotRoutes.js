const express = require('express');
const router = express.Router();
const { OpenAI } = require('openai');
const { protect } = require('../middleware/authMiddleware');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post('/', protect, async (req, res) => {
  try {
    const { message } = req.body;
    
    // Fallback Logic if OpenAI API Key is missing or fails
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      const msg = message.toLowerCase();
      let reply = "I'm here to help with your pet! Could you please clarify your question?";
      
      if (msg.includes('vaccin')) reply = "Vaccinations are crucial for pet health! Puppies usually start at 6-8 weeks for DHPP, followed by Rabies at 12-16 weeks. You can use our 'Appointments' tab to schedule a visit with a professional veterinarian.";
      else if (msg.includes('diet') || msg.includes('food')) reply = "A balanced diet is essential. High-quality protein should be the main ingredient. Please ensure you avoid toxic foods like chocolate, onions, and grapes. Our 'Store' tab has premium food options!";
      else if (msg.includes('training')) reply = "Consistency and positive reinforcement are the keys to successful training. Use small treats and verbal praise to reward good behavior. Would you like some specific tips for a particular command?";
      else if (msg.includes('emergency') || msg.includes('sick') || msg.includes('hurt')) reply = "If your pet is showing signs of distress, lethargy, or severe illness, please consult a veterinarian IMMEDIATELY. You can use the SOS button on the Home screen to find help fast.";
      else if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) reply = "Hello! I'm your PetCare Assistant. I can help with advice on diet, vaccinations, training, and more. How can I help you and your pet today?";
      else if (msg.includes('dog') || msg.includes('puppy')) reply = "Dogs are such loyal companions! What breed do you have? I can give you advice on exercise, training, and specific nutritional needs for your canine friend.";
      else if (msg.includes('cat') || msg.includes('kitten')) reply = "Cats are wonderful pets! Are you looking for advice on health, diet, or perhaps how to keep your feline friend entertained indoors?";
      else if (msg.includes('store') || msg.includes('buy') || msg.includes('product')) reply = "Check out our 'Store' tab! We have a curated selection of premium food, toys, and supplies to keep your pet happy and healthy.";
      else if (msg.includes('community') || msg.includes('post')) reply = "Visit the 'Community' tab to see what other pet owners are up to! It's a great place to share photos and tips with a supportive pet-loving community.";
      else reply = "I'm still learning, but I can help you with topics like Diet, Vaccinations, Training, and Pet Care. Feel free to ask about any of these, or check our Store and Community sections!";
      
      return res.json({ reply: reply });
    }

    const systemPrompt = "You are an expert PetCare Assistant. You help users with pet health advice, vaccination schedules, diet recommendations, and basic training tips. Be helpful, concise, and friendly. If a medical emergency is described, advise them to visit a vet immediately.";

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (err) {
    console.error("OpenAI Error:", err);
    res.status(500).json({ message: "Failed to communicate with AI Chatbot" });
  }
});

module.exports = router;
