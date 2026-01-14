import { GoogleGenAI, Type } from "@google/genai";
import { AttendedGame, GameResult } from "../types";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const parseNaturalLanguageInput = async (input: string): Promise<Partial<AttendedGame>[]> => {
  const ai = getAiClient();
  
  const prompt = `
    You are an assistant for an NPB (Nippon Professional Baseball) fan tracker app.
    Parse the following user input text into a JSON list of game events.
    The user might say "May 5th Hawks, next day Seibu at Belluna Dome".
    Assume the year is 2025 unless specified.
    
    Return an array of objects with:
    - 'date' (YYYY-MM-DD)
    - 'userTeam' (The NPB team name mentioned)
    - 'location' (Optional: If a specific stadium or city is mentioned, extract it. Otherwise, leave it null).

    Map common names like "Hawks", "Softbank", "Giants" to their full English names if possible, or just the clear identifier.
    
    Input: "${input}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING },
              userTeam: { type: Type.STRING },
              location: { type: Type.STRING, nullable: true }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Error parsing input:", error);
    return [];
  }
};

export const fetchGameSimulation = async (date: string, team: string): Promise<GameResult> => {
  const ai = getAiClient();

  const prompt = `
    Generate a realistic game summary for an NPB game involving the ${team} on ${date}.
    
    IMPORTANT - USE THE FOLLOWING SPECIFIC RESULTS FOR MAY 2025 IF APPLICABLE:
    - 2025-05-05: Hawks 2-0 Lions, Eagles 2-1 Marines, Buffaloes 1-0 Fighters.
    - 2025-05-06: Hawks 10-0 Lions, Fighters 7-3 Buffaloes.
    - 2025-05-11: Hawks 7-1 Buffaloes, Fighters 4-0 Eagles, Marines 10-0 Lions.
    
    If the date matches one of the above, you MUST use those scores and winners.
    If the date is different, simulate a realistic result based on 2024-2025 team strengths.
    
    Return the result in strict JSON format.
    
    Requirements:
    - Determine a realistic opponent if not provided.
    - Set 'winner' to the winning team's name.
    - Provide 3 top batters (real players from 2024/2025 rosters) with OPS and RBI for this specific game simulation.
    - Provide 2 top pitchers (real players) with WHIP and K (Strikeouts) for this specific game simulation.
    - 'summary' should be a short 1-sentence recap (e.g., "Yanagita walks it off in the 9th.").
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            homeTeam: { type: Type.STRING },
            awayTeam: { type: Type.STRING },
            homeScore: { type: Type.INTEGER },
            awayScore: { type: Type.INTEGER },
            winner: { type: Type.STRING },
            summary: { type: Type.STRING },
            topBatters: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  stat1: { type: Type.STRING, description: "OPS for this game/season context" },
                  stat2: { type: Type.STRING, description: "RBI for this game" },
                  position: { type: Type.STRING, enum: ["B"] }
                }
              }
            },
            topPitchers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  stat1: { type: Type.STRING, description: "WHIP for this game" },
                  stat2: { type: Type.STRING, description: "Strikeouts (K)" },
                  position: { type: Type.STRING, enum: ["P"] }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No data returned");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error fetching simulation:", error);
    // Fallback if API fails
    return {
      homeTeam: team,
      awayTeam: "Opponent",
      homeScore: 0,
      awayScore: 0,
      winner: "Draw",
      topBatters: [],
      topPitchers: [],
      summary: "Data unavailable."
    };
  }
};