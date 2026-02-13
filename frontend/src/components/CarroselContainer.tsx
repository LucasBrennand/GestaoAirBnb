const cards = [
  {
    id: 1,
    title: "Fotografia Profissional",
    descricao: "Fotos incriveis personalizadas",
    imagem:
      "https://a0.muscache.com/im/pictures/81dca5d6-5a86-49bc-8eca-4a8610a07d27.jpg",
    imagemDescricao: "airbnb",
  },
  {
    id: 2,
    title: "Fotografia Profissional",
    descricao: "Fotos incriveis personalizadas",
    imagem:
      "https://a0.muscache.com/im/pictures/81dca5d6-5a86-49bc-8eca-4a8610a07d27.jpg",
    imagemDescricao: "airbnb",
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

function CarroselContainer() {
  return (
    <section className="flex flex-col bg-gray-100 p-4 md:p-8 justify-center shadow-xs items-center text-center">
      <div className="p-3">
        <h1 className="text-2xl md:text-3xl border-b-2 border-gray-200 p-3 font-bold text-blue-950 max-w-2xl">
          Transforme seu Imóvel em um Airbnb de Sucesso.
        </h1>
        <h2 className="p-1 text-base md:text-lg">
          Serviços profissionais para as suas Hospedagens
        </h2>
      </div>
      <div className="grid gap-8 md:gap-16 justify-center items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-cols-auto w-full max-w-6xl">
        {cards.map((card) => {
          return (
            <div
              key={card.id}
              className="flex flex-col shadow-lg bg-white rounded-lg overflow-hidden"
            >
              <img
                className="w-full h-auto"
                src={card.imagem}
                alt={card.imagemDescricao}
              />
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

export default CarroselContainer;
