type PlantCardProps = {
  image: string;
  name: string;
  price: number;
};

export default function PlantCard({
  image,
  name,
  price,
}: PlantCardProps) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">

      <img
        src={image}
        alt={name}
        className="w-full h-64 object-cover rounded-xl"
      />

      <h2 className="mt-4 text-2xl font-semibold text-green-900">
        {name}
      </h2>

      <p className="text-green-700 font-bold text-lg mt-2">
        ${price}
      </p>

      <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
        Add to Cart
      </button>

    </div>
  );
}