import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ChevronLeft, ChevronRight, Plus, Utensils } from "lucide-react";

const MealPlanner = () => {
  const [currentWeek, setCurrentWeek] = useState(0);

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snacks"];

  const plannedMeals = {
    Monday: {
      Breakfast: { name: "Greek Yogurt Parfait", calories: 320 },
      Lunch: { name: "Grilled Chicken Salad", calories: 420 },
      Dinner: { name: "Salmon with Quinoa", calories: 450 },
    },
    Tuesday: {
      Breakfast: { name: "Oatmeal with Berries", calories: 280 },
      Lunch: { name: "Turkey Wrap", calories: 380 },
      Dinner: { name: "Stir-Fry Vegetables", calories: 390 },
    },
    Wednesday: {
      Breakfast: { name: "Scrambled Eggs & Toast", calories: 340 },
      Lunch: { name: "Quinoa Bowl", calories: 410 },
    },
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Meal Planner</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Plan your weekly meals and track your nutrition goals
          </p>

          {/* Week Navigation */}
          <div className="flex items-center justify-between bg-muted/30 rounded-lg p-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentWeek(currentWeek - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span className="font-semibold">
                Week {currentWeek === 0 ? "This Week" : currentWeek > 0 ? `+${currentWeek}` : currentWeek}
              </span>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentWeek(currentWeek + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">12</p>
                <p className="text-sm text-muted-foreground">Meals Planned</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-secondary">1,850</p>
                <p className="text-sm text-muted-foreground">Avg. Daily Calories</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">24</p>
                <p className="text-sm text-muted-foreground">Ingredients Needed</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Button className="w-full">
                Generate Shopping List
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Meal Planning Grid */}
        <div className="space-y-6">
          {days.map((day) => (
            <Card key={day}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-xl">{day}</span>
                  {plannedMeals[day as keyof typeof plannedMeals] && (
                    <Badge variant="secondary">
                      {Object.values(plannedMeals[day as keyof typeof plannedMeals]).reduce(
                        (sum, meal) => sum + meal.calories,
                        0
                      )}{" "}
                      cal
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  {mealTypes.map((mealType) => {
                    const meal = plannedMeals[day as keyof typeof plannedMeals]?.[mealType as keyof typeof plannedMeals[keyof typeof plannedMeals]];
                    
                    return (
                      <div key={mealType} className="space-y-2">
                        <p className="font-medium text-sm text-muted-foreground">{mealType}</p>
                        {meal ? (
                          <div className="p-3 bg-muted/50 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
                            <div className="flex items-start justify-between mb-2">
                              <Utensils className="h-4 w-4 text-primary" />
                              <Badge variant="outline" className="text-xs">
                                {meal.calories} cal
                              </Badge>
                            </div>
                            <p className="text-sm font-medium">{meal.name}</p>
                          </div>
                        ) : (
                          <Button
                            variant="outline"
                            className="w-full h-24 border-dashed hover:border-primary hover:bg-primary/5"
                          >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Meal
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="mt-8 bg-gradient-to-br from-primary/10 to-secondary/10">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline">Auto-Generate Week</Button>
              <Button variant="outline">Copy Last Week</Button>
              <Button variant="outline">Clear All</Button>
              <Button variant="outline">Export Plan</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MealPlanner;
