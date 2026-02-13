const Homepics = [
  "/living1.png",
  "/living2.png",
  "/living3.png",
  "/living4.png",
];

const Enrol = () => {
  return (
    <section
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="w-full bg-[#f5efe6] py-20 px-6 md:px-0 flex justify-center"
    >
      <div className="w-full md:w-[70%] flex flex-col items-center gap-16">

        {/* Heading Section */}
        <div className="flex flex-col items-center gap-5 text-center">
          <h1 className="text-2xl md:text-4xl font-extrabold text-[#7c3f00] md:w-[75%]">
            Transform Your Home with{" "}
            <span className="text-orange-600">Comfort, Style</span> and{" "}
            <span className="text-orange-600">Timeless Quality</span>
          </h1>

          <p className="text-gray-600 md:w-[65%] text-sm md:text-lg">
            Discover beautifully crafted furniture designed to bring warmth,
            elegance, and long-lasting comfort to your living spaces.
          </p>

          <a
            href="/products"
            className="px-6 py-3 bg-orange-600 text-white rounded-lg shadow-md hover:bg-orange-700 transition duration-300"
          >
            Shop Collection
          </a>
        </div>

        {/* Image Showcase */}
        <div className="flex justify-between items-end gap-3 md:gap-6 h-40 md:h-64 w-full">
          {Homepics.map((pics, index) => (
            <img
              key={index}
              src={pics}
              alt="EliteCraft furniture"
              className={`w-[23%] h-full object-cover rounded-xl shadow-md transition duration-500 
                ${index === 1 || index === 2 ? "md:-mb-10" : "md:mb-0"}
              `}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Enrol;
