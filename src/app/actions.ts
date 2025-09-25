
'use server';

import { generateRecommendations, type RecommendationInput } from '@/ai/flows/customized-recommendations';
import { z } from 'zod';

const AnswersSchema = z.object({
  userName: z.string(),
  babyName: z.string(),
  babyAge: z.string(),
  sleepHours: z.string(),
  nightWakings: z.string(),
  sleepPredictability: z.string(),
  scheduleTracking: z.string(),
  dailyFeeling: z.string(),
  relaxSounds: z.string(),
  nightWakingResponse: z.string(),
  moodImpact: z.string(),
  sleepMethodResearch: z.string(),
  methodInterest: z.string(),
});

type Answers = z.infer<typeof AnswersSchema>;

export async function getRecommendations(answers: Answers) {
  try {
    const validatedAnswers = AnswersSchema.parse(answers);
    
    const recommendationInput: RecommendationInput = validatedAnswers;

    const result = await generateRecommendations(recommendationInput);
    
    if (!result || !result.recommendation) {
        throw new Error('Invalid response from AI model.');
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error getting recommendations:", error);
    return { success: false, error: "Não foi possível gerar sua recomendação. Tente novamente mais tarde." };
  }
}
