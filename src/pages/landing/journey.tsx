const journeyData = [
  "/gallery1.png",
  "/gallery2.png",
  "/gallery3.png",
  "/gallery4.png",
  "/gallery5.png",
  "/gallery6.png",
  "/gallery7.png",
  "/gallery8.png",
  "/gallery9.png",
];

const Journey = () => {
  return (
    <section className="w-full py-20 flex flex-col items-center gap-6 bg-white">

      {/* Heading */}
      <div className="text-center flex flex-col gap-4 px-6">
        <h3 className="text-2xl md:text-3xl font-bold text-[#7c3f00]">
          Crafted Spaces. Beautiful Living.
        </h3>

        <p className="text-gray-600 md:w-[50%] mx-auto text-sm md:text-base">
          Explore some of our finest furniture collections designed to bring
          comfort, elegance, and timeless beauty into every home.
        </p>
      </div>

      {/* Gallery */}
      <div className="w-full flex justify-center bg-[#f5efe6] py-16 px-6 md:px-0">
        <main className="w-full md:w-[80%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {journeyData.map((image, index) => (
            <article
              key={index}
              className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
            >
              <img
                src={image}
                alt="EliteCraft furniture showcase"
                className="w-full h-72 object-cover hover:scale-105 transition duration-500"
              />
            </article>
          ))}
        </main>
      </div>
    </section>
  );
};

export default Journey;
