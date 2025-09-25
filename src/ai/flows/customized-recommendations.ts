
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized sleep recommendations based on quiz responses.
 *
 * - generateRecommendations - A function that takes quiz responses as input and returns personalized sleep recommendations.
 * - RecommendationInput - The input type for the generateRecommendations function, representing the quiz responses.
 * - RecommendationOutput - The output type for the generateRecommendations function, representing the personalized sleep recommendations.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationInputSchema = z.object({
  userName: z.string().describe("The user's name."),
  babyName: z.string().describe("The baby's name."),
  babyAge: z.string().describe("The baby's age in months."),
  sleepHours: z
    .string()
    .describe('How many hours do you typically sleep per night since your baby was born?'),
  nightWakings: z
    .string()
    .describe('How often does your baby wake up during the night?'),
  sleepPredictability: z
    .string()
    .describe('Do you feel your baby’s sleep is predictable or always a surprise?'),
  scheduleTracking: z
    .string()
    .describe('Do you track sleep, feeding, and diaper change times?'),
  dailyFeeling: z.string().describe('How do you feel most days?'),
  relaxSounds: z
    .string()
    .describe('Have you tried relaxing sounds or white noise for sleep?'),
  nightWakingResponse: z
    .string()
    .describe('How do you react when your baby cries at night?'),
  moodImpact: z
    .string()
    .describe('Does the baby’s poor sleep affect your mood and patience?'),
  sleepMethodResearch: z
    .string()
    .describe('Have you researched methods to improve baby sleep?'),
  methodInterest: z
    .string()
    .describe(
      'If there was a simple method with app support to organize the baby’s routine and improve sleep, would you want to try it?'
    ),
});
export type RecommendationInput = z.infer<typeof RecommendationInputSchema>;

const RecommendationOutputSchema = z.object({
  recommendation: z
    .string()
    .describe(
      'A personalized sleep recommendation for the user, addressing their specific challenges and needs, and encouraging them to try the app.'
    ),
});
export type RecommendationOutput = z.infer<typeof RecommendationOutputSchema>;

export async function generateRecommendations(
  input: RecommendationInput
): Promise<RecommendationOutput> {
  return generateRecommendationsFlow(input);
}

const generateRecommendationsPrompt = ai.definePrompt({
  name: 'generateRecommendationsPrompt',
  input: {schema: RecommendationInputSchema},
  output: {schema: RecommendationOutputSchema},
  prompt: `You are a sleep consultant specializing in infant sleep for babies aged 0-2 years. Your tone is empathetic, supportive, and professional.

Analyze the following information provided by a mother, {{{userName}}}, about her baby, {{{babyName}}} (age: {{{babyAge}}} months).

Provide a personalized recommendation that addresses her specific challenges and needs. Start the recommendation by addressing her by name (e.g., "Olá, {{{userName}}}!"). Mention the baby's name, {{{babyName}}}, at least once in the analysis to make it feel personal. Conclude by encouraging her to try the "Ninar+" app. Keep the paragraphs short and easy to read. Use line breaks for better readability.

Quiz Responses:
- Hours of sleep per night: {{{sleepHours}}}
- Frequency of night wakings: {{{nightWakings}}}
- Sleep predictability: {{{sleepPredictability}}}
- Schedule tracking: {{{scheduleTracking}}}
- Daily feeling: {{{dailyFeeling}}}
- Relaxing sounds usage: {{{relaxSounds}}}
- Night waking response: {{{nightWakingResponse}}}
- Mood impact: {{{moodImpact}}}
- Sleep method research: {{{sleepMethodResearch}}}
- Interest in a sleep method with app support: {{{methodInterest}}}

Recommendation:`,
});

const generateRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateRecommendationsFlow',
    inputSchema: RecommendationInputSchema,
    outputSchema: RecommendationOutputSchema,
  },
  async input => {
    const {output} = await generateRecommendationsPrompt(input);
    return output!;
  }
);
