import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Gift, Leaf, ShoppingCart, Star, Coins, Ticket } from "lucide-react";
import { toast } from "sonner@2.0.3";

const ecoProducts = [
  {
    id: 1,
    name: "Bamboo Water Bottle",
    description: "Eco-friendly reusable water bottle made from sustainable bamboo",
    points: 250,
    category: "eco-products",
    image: "https://images.unsplash.com/photo-1621848684419-eab31d0f2c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGVjb3xlbnwxfHx8fDE3NTc1MTEwOTJ8MA&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  },
  {
    id: 2,
    name: "Organic Cotton Tote Bag",
    description: "Durable, washable tote bag perfect for grocery shopping",
    points: 180,
    category: "eco-products",
    image: "https://images.unsplash.com/photo-1621848684419-eab31d0f2c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGVjb3xlbnwxfHx8fDE3NTc1MTEwOTJ8MA&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  },
  {
    id: 3,
    name: "Solar Power Bank",
    description: "Charge your devices using clean solar energy",
    points: 450,
    category: "eco-products",
    image: "https://images.unsplash.com/photo-1621848684419-eab31d0f2c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGVjb3xlbnwxfHx8fDE3NTc1MTEwOTJ8MA&ixlib=rb-4.1.0&q=80&w=300",
    inStock: false
  },
  {
    id: 4,
    name: "Reusable Food Containers Set",
    description: "BPA-free containers for plastic-free food storage",
    points: 320,
    category: "eco-products",
    image: "https://images.unsplash.com/photo-1621848684419-eab31d0f2c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGVjb3xlbnwxfHx8fDE3NTc1MTEwOTJ8MA&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  }
];

const seeds = [
  {
    id: 5,
    name: "Neem Tree Seeds (Pack of 10)",
    description: "Fast-growing medicinal tree, excellent for air purification",
    points: 100,
    category: "seeds",
    co2Absorption: "38 kg/year",
    growthTime: "3-5 years",
    image: "https://images.unsplash.com/photo-1706171526638-92487ca347c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwcGxhbnRpbmclMjBzdHVkZW50cyUyMGVudmlyb25tZW50fGVufDF8fHx8MTc1NzUxMTA4OHww&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  },
  {
    id: 6,
    name: "Tulsi Plant Seeds (Pack of 5)",
    description: "Sacred basil plant with medicinal properties",
    points: 50,
    category: "seeds",
    co2Absorption: "5 kg/year",
    growthTime: "2-3 months",
    image: "https://images.unsplash.com/photo-1706171526638-92487ca347c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwcGxhbnRpbmclMjBzdHVkZW50cyUyMGVudmlyb25tZW50fGVufDF8fHx8MTc1NzUxMTA4OHww&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  },
  {
    id: 7,
    name: "Mango Tree Saplings (Pack of 3)",
    description: "Fruit-bearing tree that provides shade and oxygen",
    points: 200,
    category: "seeds",
    co2Absorption: "28 kg/year",
    growthTime: "3-5 years",
    image: "https://images.unsplash.com/photo-1706171526638-92487ca347c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwcGxhbnRpbmclMjBzdHVkZW50cyUyMGVudmlyb25tZW50fGVufDF8fHx8MTc1NzUxMTA4OHww&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  }
];

const vouchers = [
  {
    id: 8,
    name: "₹100 Eco Store Voucher",
    description: "Redeem at any participating eco-friendly store",
    points: 300,
    category: "vouchers",
    validUntil: "Dec 2025",
    image: "https://images.unsplash.com/photo-1621848684419-eab31d0f2c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGVjb3xlbnwxfHx8fDE3NTc1MTEwOTJ8MA&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  },
  {
    id: 9,
    name: "₹250 Book Store Credit",
    description: "Purchase educational books on environment and sustainability",
    points: 600,
    category: "vouchers",
    validUntil: "Dec 2025",
    image: "https://images.unsplash.com/photo-1621848684419-eab31d0f2c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGVjb3xlbnwxfHx8fDE3NTc1MTEwOTJ8MA&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  },
  {
    id: 10,
    name: "Cash Reward ₹500",
    description: "Direct cash transfer to your account",
    points: 1500,
    category: "cash",
    validUntil: "Immediate",
    image: "https://images.unsplash.com/photo-1621848684419-eab31d0f2c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyZSUyMGVjb3xlbnwxfHx8fDE3NTc1MTEwOTJ8MA&ixlib=rb-4.1.0&q=80&w=300",
    inStock: true
  }
];

const allItems = [...ecoProducts, ...seeds, ...vouchers];

function RewardCard({ item, userPoints = 1250 }: { item: any, userPoints?: number }) {
  const canAfford = userPoints >= item.points;
  
  const handleRedeem = () => {
    if (!canAfford) {
      toast.error("Not enough eco points!");
      return;
    }
    
    if (!item.inStock) {
      toast.error("Item currently out of stock!");
      return;
    }
    
    toast.success(`${item.name} redeemed successfully! Check your rewards section.`);
  };

  return (
    <Card className={`${!item.inStock ? 'opacity-60' : ''}`}>
      <CardContent className="p-0">
        <div className="relative">
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          {!item.inStock && (
            <div className="absolute inset-0 bg-black/50 rounded-t-lg flex items-center justify-center">
              <Badge variant="destructive">Out of Stock</Badge>
            </div>
          )}
        </div>
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-medium">{item.name}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </div>
          
          {item.category === "seeds" && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <Leaf className="w-3 h-3 text-green-500" />
                <span>CO₂ absorption: {item.co2Absorption}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Star className="w-3 h-3 text-yellow-500" />
                <span>Growth time: {item.growthTime}</span>
              </div>
            </div>
          )}
          
          {item.validUntil && (
            <p className="text-xs text-muted-foreground">Valid until: {item.validUntil}</p>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Coins className="w-4 h-4 text-green-600" />
              <span className="font-bold text-green-600">{item.points}</span>
            </div>
            <Button 
              size="sm" 
              onClick={handleRedeem}
              disabled={!canAfford || !item.inStock}
              variant={canAfford && item.inStock ? "default" : "outline"}
            >
              {!canAfford ? `Need ${item.points - userPoints} more` : "Redeem"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function RewardsStore() {
  const userPoints = 1250;
  
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Rewards Store</h1>
          <p className="text-muted-foreground">Redeem your eco points for sustainable rewards</p>
        </div>
        <Card className="px-4 py-2">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-green-600" />
            <span className="font-bold text-green-600">{userPoints}</span>
            <span className="text-sm text-muted-foreground">points</span>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Items</TabsTrigger>
          <TabsTrigger value="eco-products">Eco Products</TabsTrigger>
          <TabsTrigger value="seeds">Seeds & Plants</TabsTrigger>
          <TabsTrigger value="vouchers">Vouchers & Cash</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allItems.map((item) => (
              <RewardCard key={item.id} item={item} userPoints={userPoints} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="eco-products">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecoProducts.map((item) => (
              <RewardCard key={item.id} item={item} userPoints={userPoints} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="seeds">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seeds.map((item) => (
              <RewardCard key={item.id} item={item} userPoints={userPoints} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="vouchers">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vouchers.map((item) => (
              <RewardCard key={item.id} item={item} userPoints={userPoints} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Recent Redemptions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="w-5 h-5" />
            Recent Redemptions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { item: "Bamboo Water Bottle", points: 250, date: "2 days ago", status: "Delivered" },
              { item: "Neem Tree Seeds (Pack of 10)", points: 100, date: "1 week ago", status: "Delivered" },
              { item: "₹100 Eco Store Voucher", points: 300, date: "2 weeks ago", status: "Used" },
            ].map((redemption, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium">{redemption.item}</p>
                  <p className="text-sm text-muted-foreground">{redemption.date}</p>
                </div>
                <div className="text-right">
                  <Badge 
                    variant={redemption.status === "Delivered" ? "default" : "secondary"}
                    className={redemption.status === "Delivered" ? "bg-green-100 text-green-800" : ""}
                  >
                    {redemption.status}
                  </Badge>
                  <p className="text-sm text-muted-foreground">-{redemption.points} pts</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}