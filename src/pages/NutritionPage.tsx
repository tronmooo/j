import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, Utensils, Clock, Package } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Card } from "@/components/ui/card";

interface FoodItem {
  id: string;
  name: string;
  type: string;
  portion: string;
  schedule: string[];
  brand?: string;
  lastOrdered?: Date;
}

const NutritionPage = () => {
  const { toast } = useToast();
  const [isAddFoodOpen, setIsAddFoodOpen] = useState(false);

  // Mock data for demonstration
  const mockFoods: FoodItem[] = [
    {
      id: "1",
      name: "Hill's Science Diet Adult",
      type: "dry",
      portion: "1 cup",
      schedule: ["morning", "evening"],
      brand: "Hill's",
      lastOrdered: new Date("2025-03-15")
    },
    {
      id: "2",
      name: "Royal Canin Urinary SO",
      type: "prescription",
      portion: "1/2 can",
      schedule: ["night"],
      brand: "Royal Canin",
      lastOrdered: new Date("2025-04-01")
    }
  ];

  const handleAddFood = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Food Added",
      description: "New food item has been added to your pet's diet.",
      duration: 3000,
    });
    setIsAddFoodOpen(false);
  };

  const handleReorder = (food: FoodItem) => {
    toast({
      title: "Order Placed",
      description: `Reordered ${food.name}`,
      duration: 3000,
    });
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Utensils className="h-6 w-6" /> Nutrition Management
        </h1>
        <Dialog open={isAddFoodOpen} onOpenChange={setIsAddFoodOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Food
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Food</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddFood} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Food Name</Label>
                <Input id="name" placeholder="Enter food name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Input id="type" placeholder="Dry, Wet, etc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="portion">Portion Size</Label>
                <Input id="portion" placeholder="e.g., 1 cup" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Brand (Optional)</Label>
                <Input id="brand" placeholder="Brand name" />
              </div>
              <Button type="submit">Save Food</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="current-diet" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="current-diet">
            <Utensils className="mr-2 h-4 w-4" /> Current Diet
          </TabsTrigger>
          <TabsTrigger value="feeding-schedule">
            <Clock className="mr-2 h-4 w-4" /> Feeding Schedule
          </TabsTrigger>
          <TabsTrigger value="order-history">
            <Package className="mr-2 h-4 w-4" /> Order History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="current-diet" className="space-y-4">
          {mockFoods.map((food) => (
            <Card key={food.id} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{food.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {food.type} • {food.portion} • {food.brand}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Schedule: {food.schedule.join(", ")}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleReorder(food)}>
                    <Package className="mr-2 h-4 w-4" /> Reorder
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="feeding-schedule" className="space-y-4">
          {["Morning", "Afternoon", "Evening", "Night"].map((time) => (
            <Card key={time} className="p-4">
              <h3 className="font-medium mb-2">{time}</h3>
              <div className="text-sm text-muted-foreground">
                {mockFoods
                  .filter(food => food.schedule.includes(time.toLowerCase()))
                  .map(food => food.name)
                  .join(", ") || "No scheduled feedings"}
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="order-history" className="space-y-4">
          {mockFoods.map((food) => (
            food.lastOrdered && (
              <Card key={food.id} className="p-4">
                <h3 className="font-medium">{food.name}</h3>
                <p className="text-sm text-muted-foreground">
                  Last ordered: {food.lastOrdered.toLocaleDateString()}
                </p>
              </Card>
            )
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NutritionPage;
