import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Award, Flame, Target, TrendingUp, Trophy } from "lucide-react";

const Dashboard = () => {
  const badges = [
    { id: 1, name: "7-Day Streak", icon: "🔥", earned: true, description: "Logged meals for 7 days straight" },
    { id: 2, name: "Health Champion", icon: "🏆", earned: true, description: "Met calorie goals for 30 days" },
    { id: 3, name: "Recipe Explorer", icon: "👨‍🍳", earned: true, description: "Tried 20 different recipes" },
    { id: 4, name: "Meal Prep Master", icon: "📅", earned: false, description: "Planned 4 weeks in advance" },
    { id: 5, name: "Veggie Lover", icon: "🥬", earned: true, description: "Ate vegetables every day for a week" },
    { id: 6, name: "Protein Power", icon: "💪", earned: false, description: "Met protein goals for 14 days" },
  ];

  const weeklyStats = [
    { day: "Mon", calories: 1850, goal: 2000 },
    { day: "Tue", calories: 1920, goal: 2000 },
    { day: "Wed", calories: 2050, goal: 2000 },
    { day: "Thu", calories: 1880, goal: 2000 },
    { day: "Fri", calories: 1950, goal: 2000 },
    { day: "Sat", calories: 2100, goal: 2000 },
    { day: "Sun", calories: 1900, goal: 2000 },
  ];

  const macros = [
    { name: "Protein", current: 142, goal: 150, unit: "g", color: "bg-primary" },
    { name: "Carbs", current: 180, goal: 200, unit: "g", color: "bg-secondary" },
    { name: "Fat", current: 55, goal: 65, unit: "g", color: "bg-accent" },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nutrition Dashboard</h1>
          <p className="text-xl text-muted-foreground">
            Track your progress and stay motivated
          </p>
        </div>

        {/* Today's Summary */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Calories Today</p>
                  <p className="text-3xl font-bold">1,850</p>
                  <p className="text-xs text-muted-foreground">/ 2,000 goal</p>
                </div>
                <Flame className="h-12 w-12 text-secondary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
                  <p className="text-3xl font-bold">14</p>
                  <p className="text-xs text-muted-foreground">days</p>
                </div>
                <Target className="h-12 w-12 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Recipes Tried</p>
                  <p className="text-3xl font-bold">47</p>
                  <p className="text-xs text-muted-foreground">this month</p>
                </div>
                <TrendingUp className="h-12 w-12 text-accent" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Badges Earned</p>
                  <p className="text-3xl font-bold">{badges.filter(b => b.earned).length}</p>
                  <p className="text-xs text-muted-foreground">/ {badges.length} total</p>
                </div>
                <Trophy className="h-12 w-12 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Weekly Progress */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Weekly Calorie Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyStats.map((stat, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{stat.day}</span>
                        <span className="text-sm text-muted-foreground">
                          {stat.calories} / {stat.goal} cal
                        </span>
                      </div>
                      <Progress 
                        value={(stat.calories / stat.goal) * 100} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Macros */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Today's Macros</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {macros.map((macro, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{macro.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {macro.current}{macro.unit} / {macro.goal}{macro.unit}
                      </span>
                    </div>
                    <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${macro.color} transition-all duration-500`}
                        style={{ width: `${(macro.current / macro.goal) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Gamification */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Award className="h-6 w-6 text-primary" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-lg border transition-all ${
                      badge.earned
                        ? "bg-primary/5 border-primary"
                        : "bg-muted/30 border-border opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{badge.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold">{badge.name}</p>
                          {badge.earned && (
                            <Badge variant="secondary" className="text-xs">
                              Earned
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {badge.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary to-secondary text-primary-foreground">
              <CardContent className="pt-6 text-center">
                <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-300" />
                <h3 className="text-2xl font-bold mb-2">Level 8</h3>
                <p className="text-sm opacity-90 mb-4">Health Enthusiast</p>
                <Progress value={65} className="h-2 mb-2 bg-white/20" />
                <p className="text-xs opacity-75">350 / 500 XP to Level 9</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
