import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Flame, Search, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Recipes = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const recipes = [
    {
      id: 1,
      title: "Grilled Salmon with Quinoa",
      description: "Healthy omega-3 rich salmon with protein-packed quinoa",
      calories: 450,
      time: 30,
      servings: 2,
      rating: 4.8,
      difficulty: "Easy",
      tags: ["High Protein", "Keto-Friendly"],
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
    },
    {
      id: 2,
      title: "Mediterranean Chickpea Bowl",
      description: "Vibrant vegetarian bowl loaded with fresh vegetables",
      calories: 380,
      time: 20,
      servings: 2,
      rating: 4.6,
      difficulty: "Easy",
      tags: ["Vegetarian", "High Fiber"],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    },
    {
      id: 3,
      title: "Chicken Stir-Fry",
      description: "Quick and flavorful Asian-inspired chicken with vegetables",
      calories: 420,
      time: 25,
      servings: 4,
      rating: 4.7,
      difficulty: "Medium",
      tags: ["High Protein", "Low Carb"],
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
    },
    {
      id: 4,
      title: "Greek Salad with Grilled Chicken",
      description: "Fresh Mediterranean salad with lean protein",
      calories: 350,
      time: 15,
      servings: 2,
      rating: 4.5,
      difficulty: "Easy",
      tags: ["Low Calorie", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
    },
    {
      id: 5,
      title: "Sweet Potato Buddha Bowl",
      description: "Nutritious plant-based bowl with roasted sweet potatoes",
      calories: 410,
      time: 35,
      servings: 2,
      rating: 4.9,
      difficulty: "Medium",
      tags: ["Vegan", "High Fiber"],
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    },
    {
      id: 6,
      title: "Lean Turkey Meatballs",
      description: "Protein-rich meatballs with marinara sauce",
      calories: 390,
      time: 40,
      servings: 4,
      rating: 4.7,
      difficulty: "Medium",
      tags: ["High Protein", "Family Friendly"],
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&q=80",
    },
  ];

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Recipes</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Find the perfect meal for your taste and nutritional goals
          </p>
          
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by recipe name, ingredients, or tags..."
              className="pl-10 h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
                  {recipe.difficulty}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{recipe.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{recipe.description}</p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {recipe.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-secondary" />
                    <span>{recipe.calories} cal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{recipe.time} min</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-accent" />
                    <span>{recipe.servings} servings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span>{recipe.rating}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <Link to={`/recipe/${recipe.id}`}>View Recipe</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recipes;
