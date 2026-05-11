export default function HeroBanner() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-8 py-20 bg-green-50">

      <div className="max-w-xl">

        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-green-900">
          Bring Nature Into Your Home
        </h1>

        <p className="mt-6 text-gray-600 text-lg">
          Discover beautiful indoor plants that
          refresh your room and your mood.
        </p>

        <button className="mt-8 bg-green-600 text-white px-7 py-3 rounded-lg hover:bg-green-700 transition-all">
          Explore Plants
        </button>

      </div>

      <img
        src="/images/hero.png"
        alt="Plant"
        className="w-[300px] md:w-[450px] mb-10 md:mb-0"
      />

    </section>
  );
}