import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, Clock, Flame, Heart, Share2, Star, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const RecipeDetail = () => {
  const { id } = useParams();

  // Mock data - would come from API/state management
  const recipe = {
    id: id,
    title: "Grilled Salmon with Quinoa",
    description: "A perfectly balanced meal featuring omega-3 rich salmon paired with protein-packed quinoa and fresh vegetables",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200&q=80",
    calories: 450,
    time: 30,
    servings: 2,
    difficulty: "Easy",
    rating: 4.8,
    tags: ["High Protein", "Keto-Friendly", "Heart Healthy"],
    ingredients: [
      { name: "Salmon fillet", amount: "2 (6oz each)" },
      { name: "Quinoa", amount: "1 cup" },
      { name: "Olive oil", amount: "2 tbsp" },
      { name: "Lemon", amount: "1" },
      { name: "Garlic", amount: "3 cloves" },
      { name: "Cherry tomatoes", amount: "1 cup" },
      { name: "Spinach", amount: "2 cups" },
      { name: "Salt and pepper", amount: "to taste" },
    ],
    instructions: [
      "Rinse quinoa thoroughly and cook according to package directions (usually 15 minutes in 2 cups water).",
      "While quinoa cooks, season salmon fillets with salt, pepper, and minced garlic.",
      "Heat 1 tbsp olive oil in a pan over medium-high heat. Cook salmon skin-side down for 5 minutes.",
      "Flip salmon and cook for another 4-5 minutes until cooked through.",
      "In another pan, sauté spinach and cherry tomatoes with remaining olive oil for 3-4 minutes.",
      "Fluff quinoa with a fork and mix in the sautéed vegetables.",
      "Serve salmon over quinoa, garnish with lemon wedges.",
      "Season to taste and enjoy your healthy meal!",
    ],
    nutrition: {
      calories: 450,
      protein: 42,
      carbs: 38,
      fat: 18,
      fiber: 6,
      sodium: 220,
    },
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <Button variant="ghost" className="mb-6" asChild>
          <Link to="/recipes">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Recipes
          </Link>
        </Button>

        {/* Hero Image */}
        <div className="relative h-96 rounded-3xl overflow-hidden mb-8">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex flex-wrap gap-2 mb-4">
              {recipe.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3">{recipe.title}</h1>
            <p className="text-lg opacity-90">{recipe.description}</p>
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Clock className="h-8 w-8 text-primary mb-2" />
              <p className="text-2xl font-bold">{recipe.time}</p>
              <p className="text-sm text-muted-foreground">minutes</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Users className="h-8 w-8 text-secondary mb-2" />
              <p className="text-2xl font-bold">{recipe.servings}</p>
              <p className="text-sm text-muted-foreground">servings</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Flame className="h-8 w-8 text-accent mb-2" />
              <p className="text-2xl font-bold">{recipe.calories}</p>
              <p className="text-sm text-muted-foreground">calories</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Star className="h-8 w-8 text-yellow-500 fill-yellow-500 mb-2" />
              <p className="text-2xl font-bold">{recipe.rating}</p>
              <p className="text-sm text-muted-foreground">rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button size="lg" asChild>
            <Link to="/meal-planner">
              <Calendar className="mr-2 h-5 w-5" /> Add to Meal Plan
            </Link>
          </Button>
          <Button variant="outline" size="lg">
            <Heart className="mr-2 h-5 w-5" /> Save Recipe
          </Button>
          <Button variant="outline" size="lg">
            <Share2 className="mr-2 h-5 w-5" /> Share
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Ingredients & Instructions */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Ingredients</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                      <div>
                        <span className="font-medium">{ingredient.name}</span>
                        <span className="text-muted-foreground"> - {ingredient.amount}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <p className="pt-1">{instruction}</p>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Nutrition Info */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-2xl">Nutrition Facts</CardTitle>
                <p className="text-sm text-muted-foreground">Per serving</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Calories</span>
                    <span className="text-2xl font-bold">{recipe.nutrition.calories}</span>
                  </div>
                  <Separator />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Protein</span>
                    <span className="font-semibold">{recipe.nutrition.protein}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carbohydrates</span>
                    <span className="font-semibold">{recipe.nutrition.carbs}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fat</span>
                    <span className="font-semibold">{recipe.nutrition.fat}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fiber</span>
                    <span className="font-semibold">{recipe.nutrition.fiber}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sodium</span>
                    <span className="font-semibold">{recipe.nutrition.sodium}mg</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
