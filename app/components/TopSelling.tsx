import PlantCard from "./PlantCard";

export default function TopSelling() {

  const plants = [
    {
      image: "/images/plant1.png",
      name: "Monstera",
      price: 40,
    },
    {
      image: "/images/plant2.png",
      name: "Cactus",
      price: 18,
    },
    {
      image: "/images/plant3.png",
      name: "Spider Plant",
      price: 22,
    },
  ];

  return (
    <section className="px-8 py-16 bg-gray-100">

      <h1 className="text-4xl font-bold mb-8 text-green-900">
        Top Selling Plants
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