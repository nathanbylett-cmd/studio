import { config } from 'dotenv';
config();

import '@/ai/flows/improve-recipe-instructions.ts';
import '@/ai/flows/suggest-recipe-title.ts';
import '@/ai/flows/generate-recipe-from-keywords.ts';
import '@/ai/flows/adjust-recipe.ts';
