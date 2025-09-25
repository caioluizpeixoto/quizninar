'use server';

/**
 * @fileOverview A personalized sleep assessment AI agent for mothers of babies aged 0-2 years.
 *
 * - personalizedSleepAssessment - A function that analyzes quiz responses and assesses a baby's specific sleep challenges.
 * - PersonalizedSleepAssessmentInput - The input type for the personalizedSleepAssessment function.
 * - PersonalizedSleepAssessmentOutput - The return type for the personalizedSleepAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSleepAssessmentInputSchema = z.object({
  sleepHours: z
    .number()
    .describe("The number of consecutive hours the mother usually sleeps per night since the baby's birth."),
  nightWakings: z
    .number()
    .describe('The frequency with which the baby wakes up during the night.'),
  sleepPredictability: z
    .string()
    .describe("Whether the baby's sleep is predictable or unpredictable; options: 'predictable', 'unpredictable'."),
  scheduleTracking: z
    .boolean()
    .describe('Whether the mother tracks the baby’s sleep, feeding, and diaper change schedule.'),
  dailyFeeling: z
    .string()
    .describe("How the mother feels most days; options: 'rested', 'tired', 'overwhelmed', 'anxious'."),
  relaxingSounds: z
    .boolean()
    .describe('Whether the mother has tried using relaxing sounds or white noise to aid sleep.'),
  nightWakingReaction: z
    .string()
    .describe("How the mother reacts when the baby wakes up crying at night; options: 'immediate_comfort', 'wait_and_see', 'frustrated'."),
  moodImpact: z
    .boolean()
    .describe('Whether the baby’s poor sleep affects the mother’s mood and patience during the day.'),
  sleepSolutionsSearched: z
    .boolean()
    .describe('Whether the mother has researched methods or techniques to improve the baby’s sleep.'),
  methodDesire: z
    .boolean()
    .describe('Whether the mother is open to trying a simple method supported by an app to organize the baby’s routine and improve family sleep.'),
});

export type PersonalizedSleepAssessmentInput = z.infer<
  typeof PersonalizedSleepAssessmentInputSchema
>;

const PersonalizedSleepAssessmentOutputSchema = z.object({
  assessment: z.string().describe('An assessment of the baby’s sleep challenges and needs.'),
  recommendation: z.string().describe('A personalized recommendation for improving the baby’s sleep.'),
});

export type PersonalizedSleepAssessmentOutput = z.infer<
  typeof PersonalizedSleepAssessmentOutputSchema
>;

export async function personalizedSleepAssessment(
  input: PersonalizedSleepAssessmentInput
): Promise<PersonalizedSleepAssessmentOutput> {
  return personalizedSleepAssessmentFlow(input);
}

const assessmentPrompt = ai.definePrompt({
  name: 'assessmentPrompt',
  input: {schema: PersonalizedSleepAssessmentInputSchema},
  output: {schema: PersonalizedSleepAssessmentOutputSchema},
  prompt: `You are a sleep expert specializing in infant sleep for babies aged 0-2 years. Analyze the following information provided by a mother about her baby's sleep and her experiences. Provide a concise assessment of the key sleep challenges and needs, and offer one personalized recommendation for improving the baby’s sleep. Focus on actionable advice that addresses the identified pain points.

Mother's Sleep Hours: {{sleepHours}}
Baby's Night Wakings: {{nightWakings}}
Sleep Predictability: {{sleepPredictability}}
Schedule Tracking: {{#if scheduleTracking}}Yes{{else}}No{{/if}}
Daily Feeling: {{dailyFeeling}}
Relaxing Sounds Used: {{#if relaxingSounds}}Yes{{else}}No{{/if}}
Night Waking Reaction: {{nightWakingReaction}}
Mood Impact: {{#if moodImpact}}Yes{{else}}No{{/if}}
Sleep Solutions Searched: {{#if sleepSolutionsSearched}}Yes{{else}}No{{/if}}
Method Desire: {{#if methodDesire}}Yes{{else}}No{{/if}}`,
});

const personalizedSleepAssessmentFlow = ai.defineFlow(
  {
    name: 'personalizedSleepAssessmentFlow',
    inputSchema: PersonalizedSleepAssessmentInputSchema,
    outputSchema: PersonalizedSleepAssessmentOutputSchema,
  },
  async input => {
    const {output} = await assessmentPrompt(input);
    return output!;
  }
);
