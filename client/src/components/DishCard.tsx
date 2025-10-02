import { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DishCardProps {
  name: string;
  restaurant: string;
  price: number;
  discount?: number;
  image: string;
  onAddToCart?: () => void;
  onToggleFavorite?: (isFavorite: boolean) => void;
}

export default function DishCard({
  name,
  restaurant,
  price,
  discount,
  image,
  onAddToCart,
  onToggleFavorite,
}: DishCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavoriteClick = () => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    onToggleFavorite?.(newFavoriteState);
  };

  const discountedPrice = discount ? price - (price * discount) / 100 : price;

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 group" data-testid="card-dish">
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-primary/20 to-destructive/20 flex items-center justify-center">
          <span className="text-6xl">{image}</span>
        </div>
        {discount && (
          <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground" data-testid="badge-discount">
            {discount}% OFF
          </Badge>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 right-3 bg-background/80 backdrop-blur-sm ${
            isFavorite ? "text-destructive" : ""
          }`}
          onClick={handleFavoriteClick}
          data-testid="button-favorite"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
        </Button>
      </div>

      <div className="p-4">
        <h3 className="font-poppins font-semibold text-lg mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{restaurant}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {discount ? (
              <>
                <span className="text-xl font-bold">${discountedPrice.toFixed(2)}</span>
                <span className="text-sm text-muted-foreground line-through">${price.toFixed(2)}</span>
              </>
            ) : (
              <span className="text-xl font-bold">${price.toFixed(2)}</span>
            )}
          </div>
          <Button
            size="icon"
            className="opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-primary to-destructive"
            onClick={onAddToCart}
            data-testid="button-add-to-cart"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
