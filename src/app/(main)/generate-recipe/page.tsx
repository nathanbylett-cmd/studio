'use client';

import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { generateRecipeAction } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const initialState = {
  recipe: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      Generate Recipe
    </Button>
  );
}

export default function GenerateRecipePage() {
  const [state, formAction] = useFormState(generateRecipeAction, initialState);

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <div className="space-y-2 text-center">
        <Sparkles className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold font-headline">AI Recipe Assistant</h1>
        <p className="text-muted-foreground">
          Don't know what to cook? Provide some keywords and let AI create a recipe for you!
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recipe Generator</CardTitle>
          <CardDescription>Enter ingredients, themes, or dish types.</CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="keywords">Keywords</Label>
              <Input
                id="keywords"
                name="keywords"
                placeholder="e.g., chicken, broccoli, spicy, quick"
                required
              />
              <p className="text-sm text-muted-foreground">
                Comma-separated words that describe your desired dish.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Extra details (optional)</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="e.g., A healthy weeknight meal, gluten-free, serves 2"
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      {state.error && (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{state.error}</p>
          </CardContent>
        </Card>
      )}

      {state.recipe && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{state.recipe.recipeName}</CardTitle>
            {state.recipe.notes && <CardDescription>{state.recipe.notes}</CardDescription>}
          </CardHeader>
          <CardContent className="space-y-6">
            <Separator />
            <div>
              <h3 className="text-xl font-bold font-headline mb-3">Ingredients</h3>
              <div className="prose prose-sm max-w-none text-foreground dark:text-foreground">
                <ul className="list-disc pl-5 space-y-1">
                  {state.recipe.ingredients.split('\n').map((item, index) => item.trim() && <li key={index}>{item.replace(/^- /, '')}</li>)}
                </ul>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="text-xl font-bold font-headline mb-3">Instructions</h3>
              <div className="prose prose-sm max-w-none text-foreground dark:text-foreground">
                <ol className="list-decimal pl-5 space-y-2">
                  {state.recipe.instructions.split('\n').map((item, index) => item.trim() && <li key={index}>{item.replace(/^\d+\.\s*/, '')}</li>)}
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
