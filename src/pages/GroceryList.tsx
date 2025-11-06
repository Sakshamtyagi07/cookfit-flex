import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, ShoppingCart, Trash2, Download } from "lucide-react";

const GroceryList = () => {
  const [groceryItems, setGroceryItems] = useState([
    { id: 1, name: "Chicken Breast", quantity: "1kg", category: "Protein", checked: false },
    { id: 2, name: "Broccoli", quantity: "2 heads", category: "Vegetables", checked: false },
    { id: 3, name: "Brown Rice", quantity: "1kg", category: "Grains", checked: false },
    { id: 4, name: "Greek Yogurt", quantity: "500g", category: "Dairy", checked: true },
    { id: 5, name: "Olive Oil", quantity: "500ml", category: "Oils", checked: false },
    { id: 6, name: "Salmon Fillet", quantity: "500g", category: "Protein", checked: false },
    { id: 7, name: "Spinach", quantity: "200g", category: "Vegetables", checked: false },
    { id: 8, name: "Eggs", quantity: "12", category: "Protein", checked: false },
  ]);

  const toggleItem = (id: number) => {
    setGroceryItems(items =>
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const categories = [...new Set(groceryItems.map(item => item.category))];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Grocery List</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Shopping list automatically generated from your meal plan
          </p>

          <div className="flex flex-wrap gap-3">
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Export List
            </Button>
            <Button variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              Add Custom Item
            </Button>
            <Button variant="outline">Clear Checked</Button>
          </div>
        </div>

        {/* Summary */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-primary">
                {groceryItems.length}
              </p>
              <p className="text-sm text-muted-foreground">Total Items</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-secondary">
                {groceryItems.filter(item => item.checked).length}
              </p>
              <p className="text-sm text-muted-foreground">Items Checked</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-accent">
                {categories.length}
              </p>
              <p className="text-sm text-muted-foreground">Categories</p>
            </CardContent>
          </Card>
        </div>

        {/* Grocery Items by Category */}
        <div className="space-y-6">
          {categories.map(category => (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="text-xl flex items-center justify-between">
                  <span>{category}</span>
                  <Badge variant="secondary">
                    {groceryItems.filter(item => item.category === category).length} items
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {groceryItems
                    .filter(item => item.category === category)
                    .map(item => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                      >
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={() => toggleItem(item.id)}
                          className="h-5 w-5"
                        />
                        <div className="flex-1">
                          <p className={`font-medium ${item.checked ? 'line-through text-muted-foreground' : ''}`}>
                            {item.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {item.quantity}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Store Suggestions */}
        <Card className="mt-8 bg-muted/30">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-primary" />
              Nearby Stores
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <div className="text-left">
                  <p className="font-medium">Whole Foods Market</p>
                  <p className="text-sm text-muted-foreground">0.8 miles away • Open until 10 PM</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <div className="text-left">
                  <p className="font-medium">Trader Joe's</p>
                  <p className="text-sm text-muted-foreground">1.2 miles away • Open until 9 PM</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <div className="text-left">
                  <p className="font-medium">Safeway</p>
                  <p className="text-sm text-muted-foreground">1.5 miles away • Open 24 hours</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GroceryList;
