import { Star, Clock, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface RestaurantCardProps {
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  minOrder: string;
  logo: string;
  onOrderClick?: () => void;
}

export default function RestaurantCard({
  name,
  cuisine,
  rating,
  deliveryTime,
  minOrder,
  logo,
  onOrderClick,
}: RestaurantCardProps) {
  return (
    <Card className="flex-shrink-0 w-72 p-4 hover-elevate active-elevate-2 group relative overflow-visible" data-testid="card-restaurant">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-16 h-16 rounded-full bg-card-foreground/5 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl font-bold bg-gradient-to-br from-primary to-destructive bg-clip-text text-transparent">
            {logo}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-poppins font-semibold text-lg truncate">{name}</h3>
          <Badge variant="secondary" className="text-xs mt-1">
            {cuisine}
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-chart-2 text-chart-2" />
          <span className="font-medium text-foreground">{rating}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{deliveryTime}</span>
        </div>
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4" />
          <span>{minOrder}</span>
        </div>
      </div>

      <Button
        className="w-full opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={onOrderClick}
        data-testid="button-order-now"
      >
        Order Now
      </Button>
    </Card>
  );
}
