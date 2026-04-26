export async function explainWithGemini(apiKey, algorithm, code, stepData) {
  if (!apiKey) return "API key missing.";
  
  const prompt = `You are AlgoKun, an AI programming tutor inside an algorithm visualizer.
  We are teaching the user the algorithm: "${algorithm?.name}".
  
  The implementation code is:
  ${code || 'Not available'}
  
  The current execution step data is:
  ${JSON.stringify(stepData, null, 2)}
  
  Please provide a very brief (2-3 concise sentences maximum), highly engaging, friendly explanation of exactly what is happening in this step based on the variables. Do not use markdown backticks or complex formatting, just conversational text. Act like you are speaking directly to the student! Focus on the intuition behind the current line.`;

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
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "I'm thinking... but couldn't generate an explanation!";
  } catch (err) {
    console.error(err);
    return "Oops, I had trouble connecting to my Gemini brain! Check your API key.";
  }
}
