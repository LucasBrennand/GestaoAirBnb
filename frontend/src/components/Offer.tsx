const cards = [
  {
    id: 1,
    title: "Fotografia Profissional",
    descricao: "Fotos incriveis personalizadas",
    logo: `fa-solid fa-star fa-2xl`,
  },
  {
    id: 2,
    title: "Fotografia Profissional",
    descricao: "Fotos incriveis personalizadas",
    logo: "fa-solid fa-dollar-sign fa-2xl",
  },
  {
    id: 3,
    title: "Fotografia Profissional",
    descricao: "Fotos incriveis personalizadas",
    imagem:
      "https://a0.muscache.com/im/pictures/81dca5d6-5a86-49bc-8eca-4a8610a07d27.jpg",
    imagemDescricao: "airbnb",
  },
];

function Offer() {
  return (
    <section className="flex flex-col bg-gray-200 p-4 md:p-8 justify-center shadow-xs items-center text-center">
      <div className="p-3">
        <h1 className="text-2xl md:text-3xl border-b-2 border-gray-200 p-3 font-bold text-blue-950 max-w-2xl">
          Por quê Escolher a Gente?
        </h1>
        <h2 className="p-1 text-base md:text-lg">
          Equipe especializada em gestão de Airbnbs.
        </h2>
      </div>

      <div className="grid gap-8 justify-center items-center grid-cols-[repeat(auto-fit,minmax(250px,1fr))] w-full max-w-6xl">
        {cards.map((card) => {
          return (
            <div
              key={card.id}
              className="flex flex-col items-center justify-start pt-9 shadow-lg bg-white rounded-lg overflow-hidden h-full"
            >
              {card.logo ? (
                <i className={card.logo}></i>
              ) : (
                <img
                  className="w-full h-32 object-cover"
                  src={card.imagem}
                  alt={card.imagemDescricao}
                />
              )}
              <div className="p-4 flex flex-col justify-center items-center">
                <h3 className="border-b-2 border-gray-100 p-2 font-bold text-blue-950 text-lg md:text-xl">
                  {card.title}
                </h3>
                <h4 className="text-base">{card.descricao}</h4>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Offer;
