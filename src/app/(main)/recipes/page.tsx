'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { RECIPES } from '@/lib/mock-data';
import { RecipeCard } from '@/components/recipe/recipe-card';
import { RecipeListItem } from '@/components/recipe/recipe-list-item';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, X, LayoutGrid, List } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import type { Recipe } from '@/lib/types';

type ViewMode = 'grid' | 'list';

export default function RecipesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [ratingFilter, setRatingFilter] = useState('all');

  const filteredRecipes = useMemo(() => {
    let recipes: Recipe[] = [...RECIPES];

    // Filter by search term
    if (searchTerm.trim() !== '') {
      const lowercasedTerm = searchTerm.toLowerCase();
      recipes = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(lowercasedTerm) ||
        recipe.description.toLowerCase().includes(lowercasedTerm) ||
        recipe.keywords.some(k => k.toLowerCase().includes(lowercasedTerm))
      );
    }

    // Filter by rating
    if (ratingFilter !== 'all') {
      const minRating = parseInt(ratingFilter, 10);
      recipes = recipes.filter(recipe => recipe.rating >= minRating);
    }

    return recipes;
  }, [searchTerm, ratingFilter]);


  const clearSearch = () => {
    setSearchTerm('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault(); // Prevent form submission if any
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          My Recipes
        </h1>
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <div className="relative flex-1 w-full sm:w-auto">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search recipes..."
              className="pl-8 pr-8 w-full"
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
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="5">5 Stars</SelectItem>
                <SelectItem value="4">4+ Stars</SelectItem>
                <SelectItem value="3">3+ Stars</SelectItem>
                <SelectItem value="2">2+ Stars</SelectItem>
                <SelectItem value="1">1+ Stars</SelectItem>
              </SelectContent>
            </Select>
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
      </div>

      {filteredRecipes.length > 0 ? (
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
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No recipes found. Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
