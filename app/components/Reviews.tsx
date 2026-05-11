export default function Reviews() {
  return (
    <section className="px-8 py-16">

      <h1 className="text-4xl font-bold mb-8">
        Customer Reviews
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="p-6 shadow-md rounded-xl">
          <p>
            Amazing quality plants and fast delivery!
          </p>

          <h3 className="mt-4 font-bold">
            - Rahul
          </h3>
        </div>

        <div className="p-6 shadow-md rounded-xl">
          <p>
            My room looks so much better now.
          </p>

          <h3 className="mt-4 font-bold">
            - Priya
          </h3>
        </div>

        <div className="p-6 shadow-md rounded-xl">
          <p>
            Affordable and beautiful plants.
          </p>

          <h3 className="mt-4 font-bold">
            - Aman
          </h3>
        </div>

      </div>

    </section>
  );
}