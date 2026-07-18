export async function explainWithGemini(apiKey, algorithm, code, stepData) {
  if (!apiKey) return "API key missing.";
  
  const prompt = `You are an algorithm explanation engine.
  Algorithm: "${algorithm?.name}".
  Code:
  ${code || 'Not available'}
  
  Current step data:
  ${JSON.stringify(stepData, null, 2)}
  
  Provide a structured, developer-focused explanation of this step. Do NOT be conversational.
  Return ONLY a valid JSON object matching this exact format, with no markdown formatting around it:
  {
    "action": "Brief summary of the action (e.g. 'Comparing 5 and 8')",
    "what": "What is happening structurally (e.g. 'No swap performed')",
    "why": "Why it matters or why the action was taken (e.g. '5 is already less than 8')"
  }`;

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 150, temperature: 0.7 }
      })
    });

    if (!res.ok) {
      throw new Error("Failed to fetch explanation");
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    // Attempt to parse JSON response
    try {
      const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());
      return parsed;
    } catch (e) {
      return { action: "Failed to parse explanation", what: text, why: "" };
    }
  } catch (err) {
    console.error(err);
    return { action: "API Error", what: "Could not connect to Gemini.", why: "Check your API key or network connection." };
  }
}
