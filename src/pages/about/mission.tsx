const Aboutpics = [
  "/living-room.png",
  "/craftsmanship.png",
  "/furniture-showroom.png",
];

const Mission = () => {
  return (
    <section
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="w-full px-6 md:px-0 py-16 flex items-center justify-center bg-[#f5efe6]"
    >
      <div className="w-full md:w-[80%] flex flex-col gap-12">

        {/* Heading */}
        <div className="flex flex-col items-center text-center gap-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#7c3f00]">
            About EliteCraft Furniture
          </h1>
          <p className="md:w-[70%] text-gray-600">
            Creating comfortable, stylish, and functional furniture designed
            to enhance everyday living and bring warmth into every home.
          </p>
        </div>

        {/* Image Gallery */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {Aboutpics.map((pics, index) => (
            <img
              key={index}
              src={pics}
              alt="EliteCraft furniture"
              className="w-full h-64 object-cover rounded-xl shadow-md"
            />
          ))}
        </div>

        {/* Mission Content */}
        <div className="w-full flex flex-col md:flex-row gap-10 items-center">

          {/* Text Section */}
          <article className="w-full md:w-1/2 flex flex-col gap-5">
            <h3 className="text-xl md:text-2xl font-bold text-[#7c3f00]">
              Our Mission
            </h3>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              At EliteCraft Furniture, our mission is to design and deliver
              premium-quality furniture that blends comfort, durability, and
              timeless style. We are committed to creating pieces that not only
              beautify homes but also provide lasting comfort for families and elders.
            </p>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              We focus on thoughtful craftsmanship, quality materials, and
              practical functionality — ensuring every product enhances the
              everyday living experience.
            </p>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Our goal is simple: to bring comfort, quality, and elegance into
              every home, one piece of furniture at a time.
            </p>
          </article>

          {/* Side Image */}
          <article className="w-full md:w-1/2">
            <img
              src="/about-showcase.png"
              alt="Furniture craftsmanship"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </article>
        </div>
      </div>
    </section>
  );
};

export default Mission;
