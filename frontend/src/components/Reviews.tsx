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
];

function Reviews() {
  return (
    <section className="flex flex-col bg-gray-300 p-4 md:p-8 justify-center shadow-xs items-center text-center">
      <div className="p-3">
        <h1 className="text-2xl md:text-3xl border-b-2 border-gray-200 p-3 font-bold text-blue-950 max-w-2xl">
          Depoimentos de Nossos Clientes.
        </h1>
        <h2 className="p-1 text-base md:text-lg">
          O que nossos clientes dizem sobre nós
        </h2>
      </div>
      <div className="grid gap-8 md:gap-16 grid-cols-1 md:grid-cols-2 auto-cols-auto w-full max-w-6xl">
        {cards.map((card) => {
          return (
            <div
              key={card.id}
              className="flex flex-col shadow-lg justify-start p-5 bg-white rounded-lg"
            >
              <div className="flex flex-row items-center gap-5">
                <img
                  src={card.imagem}
                  className="w-20 h-20 rounded-full"
                  alt=""
                />
                <div className="flex flex-col text-left">
                  <h2>Ana Carla</h2>
                  <h3>******</h3>
                </div>
              </div>
              <p className="text-left mt-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptas, harum?
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Reviews;
