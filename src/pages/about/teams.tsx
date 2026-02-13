const teamsData = [
  {
    firstName: "Joshua",
    lastName: "Saleh",
    role: "Founder & CEO",
    img: "/team1.png",
  },
  {
    firstName: "Sophia",
    lastName: "James",
    role: "Co-Founder & Operations Director",
    img: "/team2.png",
  },
  {
    firstName: "Godswill",
    lastName: "Nwachukwu",
    role: "Marketing Director",
    img: "/team3.png",
  },
  {
    firstName: "Maryjane",
    lastName: "Uzochukwu",
    role: "Production & Quality Manager",
    img: "/team4.png",
  },
  {
    firstName: "Prince",
    lastName: "Jehosaphat",
    role: "Lead Furniture Designer",
    img: "/team5.png",
  },
  {
    firstName: "Emmanuel",
    lastName: "John",
    role: "Technical & Systems Manager",
    img: "/team6.png",
  },
];

const Teams = () => {
  return (
    <section
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="w-full bg-[#f3e8d7] py-16 px-6 md:px-0 flex flex-col items-center gap-10"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-[#7c3f00]">
        Meet The EliteCraft Team
      </h2>

      <main className="w-full md:w-[80%] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {teamsData.map((member, index) => (
          <article
            key={index}
            className="flex flex-col items-center gap-4 text-center group"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-md group-hover:shadow-xl transition duration-300">
              <img
                src={member.img}
                alt={`${member.firstName} ${member.lastName}`}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-base md:text-lg font-semibold text-[#7c3f00]">
              {member.firstName} {member.lastName}
            </h3>

            <p className="text-sm md:text-base text-gray-600">
              {member.role}
            </p>
          </article>
        ))}
      </main>
    </section>
  );
};

export default Teams;
