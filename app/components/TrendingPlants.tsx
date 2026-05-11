import PlantCard from "./PlantCard";

export default function TrendingPlants() {

  const plants = [
    {
      image: "/images/plant1.png",
      name: "Snake Plant",
      price: 25,
    },
    {
      image: "/images/plant2.png",
      name: "Aloe Vera",
      price: 20,
    },
    {
      image: "/images/plant3.png",
      name: "Peace Lily",
      price: 30,
    },
  ];

  return (
    <section className="px-8 py-16 bg-green-50">

      <h1 className="text-4xl font-bold mb-8 text-green-900">
        Trending Plants
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {plants.map((plant, index) => (
          <PlantCard
            key={index}
            image={plant.image}
            name={plant.name}
            price={plant.price}
          />
        ))}

      </div>

    </section>
  );
}