import DishCard from "../DishCard";

export default function DishCardExample() {
  return (
    <DishCard
      name="Margherita Pizza"
      restaurant="Pizza Paradise"
      price={18.99}
      discount={20}
      image="🍕"
      onAddToCart={() => console.log("Added to cart")}
      onToggleFavorite={(isFav) => console.log("Favorite:", isFav)}
    />
  );
}
