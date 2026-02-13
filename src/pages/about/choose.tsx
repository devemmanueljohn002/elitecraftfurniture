const chooseData = [
  {
    title: "Premium Quality Craftsmanship",
    about:
      "Every piece of furniture is carefully crafted using high-quality materials to ensure durability, comfort, and long-lasting beauty.",
  },
  {
    title: "Comfort Designed for Elders",
    about:
      "Our collections are thoughtfully designed to provide maximum comfort, ease of use, and safety for elders and families.",
  },
  {
    title: "Stylish & Functional Designs",
    about:
      "We combine modern aesthetics with practical functionality, creating furniture that enhances both style and everyday living.",
  },
  {
    title: "Custom Furniture Solutions",
    about:
      "We offer tailored furniture options to suit your space, preferences, and lifestyle needs.",
  },
  {
    title: "Affordable Luxury",
    about:
      "Enjoy premium-quality furniture at competitive prices without compromising on comfort or design.",
  },
  {
    title: "Trusted by Hundreds of Families",
    about:
      "EliteCraft Furniture is trusted by families for delivering reliable, elegant, and comfortable home solutions.",
  },
];

const Choose = () => {
  return (
    <section
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="w-full bg-[#F3E8D7] flex items-center gap-8 flex-col py-16 px-6 md:px-0"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-[#7c3f00]">
        Why Choose EliteCraft Furniture
      </h2>

      <main className="w-full md:w-[80%] grid md:grid-cols-2 gap-6">
        {chooseData.map((item, index) => (
          <article
            key={index}
            className="bg-white shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] rounded-xl p-6 flex flex-col gap-4 hover:border-t-4 hover:border-orange-600 transition"
          >
            <img
              src="/furniture-icon.png"
              alt="Furniture icon"
              className="w-10 md:w-12"
            />

            <h3 className="text-lg md:text-xl font-semibold text-[#7c3f00]">
              {item.title}
            </h3>

            <p className="text-sm md:text-base text-gray-600">
              {item.about}
            </p>
          </article>
        ))}
      </main>
    </section>
  );
};

export default Choose;
