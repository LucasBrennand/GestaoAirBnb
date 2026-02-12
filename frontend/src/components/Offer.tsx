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
    logo: "fa-solid fa-dollar-sign fa-2xl"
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
    <section className="flex flex-col bg-gray-200 p-3 justify-center shadow-xs items-center text-center">
      <div className="p-3">
        <h1 className="text-2xl border-b-2 border-gray-200 p-3 font-bold text-blue-950 max-w-200">
          Por quê Escolher a Gente?
        </h1>
        <h2 className="p-1">Equipe especializada em gestão de Airbnbs.</h2>
      </div>

      <div className="grid gap-2 lg:gap-16 justify-center items-center grid-cols-[repeat(auto-fit,minmax(250px,1fr))] w-[70%]">
        {cards.map((card) => {
          return (
            <div key={card.id} className="flex flex-col items-center justify-center min-h-30 pt-9 shadow-xs bg-white">
              <i className={card.logo}></i>
              <div className="p-4 flex flex-col justify-center items-center">
                <h3 className="border-b-2 border-gray-100 p-2 w-50 font-bold text-blue-950">
                  {card.title}
                </h3>
                <h4>{card.descricao}</h4>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Offer;
