// This file uses server-side code.
'use server';

/**
 * @fileOverview Classifies the content of a webpage to determine if it contains social media profile information.
 *
 * - classifyWebpageContent - A function that classifies webpage content.
 * - ClassifyWebpageContentInput - The input type for the classifyWebpageContent function.
 * - ClassifyWebpageContentOutput - The return type for the classifyWebpageContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyWebpageContentInputSchema = z.object({
  url: z.string().url().describe('The URL of the webpage to classify.'),
  htmlContent: z.string().describe('The HTML content of the webpage.'),
});
export type ClassifyWebpageContentInput = z.infer<typeof ClassifyWebpageContentInputSchema>;

const ClassifyWebpageContentOutputSchema = z.object({
  containsSocialMediaProfiles: z
    .boolean()
    .describe('Whether the webpage contains social media profiles.'),
  reason: z.string().describe('The reasoning behind the classification.'),
});
export type ClassifyWebpageContentOutput = z.infer<typeof ClassifyWebpageContentOutputSchema>;

export async function classifyWebpageContent(
  input: ClassifyWebpageContentInput
): Promise<ClassifyWebpageContentOutput> {
  return classifyWebpageContentFlow(input);
}

const classifyWebpageContentPrompt = ai.definePrompt({
  name: 'classifyWebpageContentPrompt',
  input: {schema: ClassifyWebpageContentInputSchema},
  output: {schema: ClassifyWebpageContentOutputSchema},
  prompt: `You are an expert web content classifier.

You will receive the HTML content of a webpage and its URL.
Your task is to determine whether the webpage contains social media profiles.

Here's the URL:
{{url}}

Here's the HTML content:
{{htmlContent}}

Based on the content, does this page contain social media profiles? Explain your reasoning.

Respond in a JSON format with 'containsSocialMediaProfiles' (boolean) and 'reason' (string).`,
});

const classifyWebpageContentFlow = ai.defineFlow(
  {
    name: 'classifyWebpageContentFlow',
    inputSchema: ClassifyWebpageContentInputSchema,
    outputSchema: ClassifyWebpageContentOutputSchema,
  },
  async input => {
    const {output} = await classifyWebpageContentPrompt(input);
    return output!;
  }
);
