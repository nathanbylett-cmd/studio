'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RECIPES } from '@/lib/mock-data';
import { RecipeCard } from '@/components/recipe/recipe-card';
import { RecipeListItem } from '@/components/recipe/recipe-list-item';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, LayoutGrid, List } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

type ViewMode = 'grid' | 'list';

export default function RecipesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [filteredRecipes, setFilteredRecipes] = useState(RECIPES);

  const handleSearch = () => {
    if (searchTerm.trim() === '') {
      setFilteredRecipes(RECIPES);
      return;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    const results = RECIPES.filter(recipe =>
      recipe.title.toLowerCase().includes(lowercasedTerm) ||
      recipe.description.toLowerCase().includes(lowercasedTerm) ||
      recipe.keywords.some(k => k.toLowerCase().includes(lowercasedTerm))
    );
    setFilteredRecipes(results);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setFilteredRecipes(RECIPES);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          My Recipes
        </h1>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search recipes..."
              className="pl-8 pr-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            {searchTerm && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full text-muted-foreground"
                onClick={clearSearch}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Clear search</span>
              </Button>
            )}
          </div>
          <Tabs
            value={viewMode}
            onValueChange={(value) => setViewMode(value as ViewMode)}
          >
            <TabsList>
              <TabsTrigger value="grid">
                <LayoutGrid className="h-4 w-4" />
                <span className="sr-only">Grid View</span>
              </TabsTrigger>
              <TabsTrigger value="list">
                <List className="h-4 w-4" />
                <span className="sr-only">List View</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div>
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRecipes.map((recipe) => (
              <Link href={`/recipes/${recipe.id}`} key={recipe.id} className="block">
                <RecipeCard recipe={recipe} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRecipes.map((recipe) => (
               <Link href={`/recipes/${recipe.id}`} key={recipe.id} className="block">
                 <RecipeListItem recipe={recipe} />
               </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
