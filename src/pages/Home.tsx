import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, BookOpen, Calendar, ChefHat, Leaf, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Home = () => {
  const features = [
    {
      icon: ChefHat,
      title: "AI-Powered Recipes",
      description: "Get personalized recipe recommendations based on your preferences and available ingredients.",
    },
    {
      icon: Leaf,
      title: "Nutrition Tracking",
      description: "Track calories, macros, and micronutrients with detailed nutritional analytics.",
    },
    {
      icon: Calendar,
      title: "Meal Planning",
      description: "Plan your weekly meals effortlessly with our intelligent meal planner.",
    },
    {
      icon: BookOpen,
      title: "Smart Pantry",
      description: "Manage your ingredients and get recipe suggestions to minimize food waste.",
    },
    {
      icon: ShoppingBag,
      title: "Grocery Automation",
      description: "Auto-generate shopping lists based on your meal plans and missing ingredients.",
    },
    {
      icon: Sparkles,
      title: "Gamification",
      description: "Earn badges and level up as you maintain healthy eating habits and cooking skills.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  <Sparkles className="h-4 w-4" />
                  AI-Powered Meal Planning
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Cook Smarter,{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Eat Healthier
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                Personalized meal plans, intelligent recipe recommendations, and smart pantry management—all powered by AI to help you achieve your health goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg" asChild>
                  <Link to="/recipes">
                    Explore Recipes <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg" asChild>
                  <Link to="/meal-planner">Plan Your Meals</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
              <img
                src={heroImage}
                alt="Fresh ingredients and healthy cooking"
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Everything You Need for Healthy Living
            </h2>
            <p className="text-xl text-muted-foreground">
              CookFit'nFlex combines cutting-edge AI with practical tools to make meal planning effortless and enjoyable.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <Card className="relative overflow-hidden p-12 md:p-16 bg-gradient-to-br from-primary to-secondary">
            <div className="relative z-10 text-center max-w-3xl mx-auto text-primary-foreground">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Your Cooking?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of users who are already cooking smarter and eating healthier with CookFit'nFlex.
              </p>
              <Button size="lg" variant="secondary" className="text-lg" asChild>
                <Link to="/recipes">
                  Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
