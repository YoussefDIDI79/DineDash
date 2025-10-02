import RestaurantCard from "../RestaurantCard";

export default function RestaurantCardExample() {
  return (
    <RestaurantCard
      name="Pizza Paradise"
      cuisine="Italian"
      rating={4.8}
      deliveryTime="25-30 min"
      minOrder="$15"
      logo="PP"
      onOrderClick={() => console.log("Order clicked")}
    />
  );
}
