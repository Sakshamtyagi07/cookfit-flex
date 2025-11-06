import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Trash2, AlertCircle } from "lucide-react";

const Pantry = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const pantryItems = [
    { id: 1, name: "Chicken Breast", quantity: "500g", category: "Protein", expiresIn: 3 },
    { id: 2, name: "Brown Rice", quantity: "1kg", category: "Grains", expiresIn: 90 },
    { id: 3, name: "Broccoli", quantity: "2 heads", category: "Vegetables", expiresIn: 5 },
    { id: 4, name: "Eggs", quantity: "12", category: "Protein", expiresIn: 10 },
    { id: 5, name: "Olive Oil", quantity: "500ml", category: "Oils", expiresIn: 180 },
    { id: 6, name: "Tomatoes", quantity: "6", category: "Vegetables", expiresIn: 4 },
    { id: 7, name: "Greek Yogurt", quantity: "500g", category: "Dairy", expiresIn: 7 },
    { id: 8, name: "Quinoa", quantity: "500g", category: "Grains", expiresIn: 120 },
    { id: 9, name: "Salmon Fillet", quantity: "300g", category: "Protein", expiresIn: 2 },
    { id: 10, name: "Spinach", quantity: "200g", category: "Vegetables", expiresIn: 3 },
  ];

  const filteredItems = pantryItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getExpiryStatus = (days: number) => {
    if (days <= 3) return { variant: "destructive" as const, label: "Expires Soon!" };
    if (days <= 7) return { variant: "secondary" as const, label: `${days} days left` };
    return { variant: "outline" as const, label: `${days} days left` };
  };

  const categories = ["All", "Protein", "Vegetables", "Grains", "Dairy", "Oils"];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">My Pantry</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Manage your ingredients and reduce food waste
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search ingredients..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button size="lg" className="sm:w-auto">
              <Plus className="mr-2 h-5 w-5" /> Add Ingredient
            </Button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <Button key={category} variant="outline" className="rounded-full">
              {category}
            </Button>
          ))}
        </div>

        {/* Warning for expiring items */}
        {pantryItems.filter(item => item.expiresIn <= 3).length > 0 && (
          <Card className="mb-6 border-destructive">
            <CardContent className="flex items-center gap-3 p-4">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <p className="text-sm">
                You have {pantryItems.filter(item => item.expiresIn <= 3).length} ingredients expiring soon. 
                <Button variant="link" className="px-2 h-auto">View recipes</Button>
              </p>
            </CardContent>
          </Card>
        )}

        {/* Pantry Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => {
            const expiryStatus = getExpiryStatus(item.expiresIn);
            return (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{item.name}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Quantity</p>
                    <p className="font-medium">{item.quantity}</p>
                  </div>
                  <Badge {...expiryStatus} className="w-full justify-center">
                    {expiryStatus.label}
                  </Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recipe Suggestions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-2xl">Recipe Suggestions</CardTitle>
            <p className="text-muted-foreground">
              Based on your available ingredients
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                <div>
                  <p className="font-medium">Grilled Chicken with Quinoa</p>
                  <p className="text-sm text-muted-foreground">Uses: Chicken, Quinoa, Broccoli</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                <div>
                  <p className="font-medium">Mediterranean Salmon Bowl</p>
                  <p className="text-sm text-muted-foreground">Uses: Salmon, Tomatoes, Spinach</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                <div>
                  <p className="font-medium">Veggie Stir-Fry with Rice</p>
                  <p className="text-sm text-muted-foreground">Uses: Broccoli, Rice, Eggs</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Pantry;
