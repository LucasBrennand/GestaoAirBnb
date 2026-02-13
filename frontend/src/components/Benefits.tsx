const benefitsList = [
  {
    id: 1,
    titulo: "Administração Completa",
    descriçao: "Gestão total do seu Airbnb.",
    imagem:
      "https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U",
  },
  {
    id: 2,
    titulo: "Otimização de Lucros",
    descriçao: "Maior ocupaçaõ e rentabilidade.",
    imagem:
      "https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U",
  },
  {
    id: 3,
    titulo: "Suporte 24 horas",
    descriçao: "Atendimento sempre disponível.",
    imagem:
      "https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U",
  },
];

function Benefits() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 auto-cols-auto px-4 md:px-20 py-4 shadow-sm">
      {benefitsList.map((card) => {
        return (
          <div
            key={card.id}
            className="flex flex-col md:flex-row items-center text-center md:text-left justify-center gap-4 md:gap-2 border-b-2 md:border-b-0 md:border-r-2 border-gray-300 last-of-type:border-0 pb-8 md:pb-0"
          >
            <img src={card.imagem} alt="" className="w-20 h-20 rounded-full" />
            <div className="justify-self-start">
              <h1 className="font-bold text-lg md:text-xl">{card.titulo}</h1>
              <h2 className="text-base md:text-lg">{card.descriçao}</h2>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Benefits;
