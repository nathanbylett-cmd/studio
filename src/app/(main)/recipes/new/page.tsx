'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function NewRecipePage() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log('New Recipe Data:', data);

    toast({
      title: 'Recipe Saved!',
      description: 'Your new recipe has been saved to the console.',
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <form onSubmit={handleSubmit}>
        <div className="space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold font-headline">Create a New Recipe</h1>
            <p className="text-muted-foreground">
              Fill out the details below to add a new recipe to your vault.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Give your recipe a name and a short description.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Recipe Title</Label>
                <Input id="title" name="title" placeholder="e.g., Chewy Chocolate Chip Cookies" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" placeholder="A short, enticing summary of your dish." />
              </div>
               <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input id="keywords" name="keywords" placeholder="e.g., dessert, baking, weeknight dinner" />
                <p className="text-sm text-muted-foreground">Separate keywords with commas.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
              <CardDescription>Provide timing and serving size information.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                 <div className="space-y-2">
                    <Label htmlFor="prepTime">Prep Time</Label>
                    <Input id="prepTime" name="prepTime" placeholder="e.g., 15 mins" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="cookTime">Cook Time</Label>
                    <Input id="cookTime" name="cookTime" placeholder="e.g., 30 mins" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="servings">Servings</Label>
                    <Input id="servings" name="servings" placeholder="e.g., 4 servings" />
                </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ingredients & Instructions</CardTitle>
              <CardDescription>List what's needed and the steps to make it.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="ingredients">Ingredients</Label>
                    <Textarea
                        id="ingredients"
                        name="ingredients"
                        placeholder="List each ingredient on a new line."
                        rows={10}
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="instructions">Instructions</Label>
                    <Textarea
                        id="instructions"
                        name="instructions"
                        placeholder="List each step on a new line."
                        rows={15}
                    />
                </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle>Image</CardTitle>
                <CardDescription>Add a visual for your recipe.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button type="button" variant="outline" disabled>Upload Image</Button>
                <p className="text-sm text-muted-foreground mt-2">Image upload functionality is not available in this demo.</p>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg">Save Recipe</Button>
          </div>
        </div>
      </form>
    </div>
  );
}
