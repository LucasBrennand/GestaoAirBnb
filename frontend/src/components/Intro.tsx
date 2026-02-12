const buttonStyle = {
  orangeButton: "bg-amber-600 p-1 w-40 rounded font-bold hover:cursor-pointer shadow-md",
  whiteButton: "bg-white text-black shadow-md p-1 w-40 rounded font-bold hover:cursor-pointer",
};
function Intro() {
  return (
    <div className="flex flex-col items-center gap-3 p-11 bg-left h-96 bg-no-repeat w-dvw bg-cover  text-white text-shadow-xs text-shadow-gray-950 bg-[url('https://m.media-amazon.com/images/I/81R2uU9l6tL._AC_UF894,1000_QL80_.jpg')]">
      <div className="flex flex-col gap-3 shadow-2xs backdrop-blur-xs p-1  rounded-4xl">
        <h1 className="font-bold text-4xl">Gestão Profissional de Airbnbs</h1>
        <h2 className="text-lg">
          Cuidamos de seu imóvel. Maximize sua renda com tranquilidade
        </h2>
      </div>
      <div className="flex flex-row gap-5">
        <button className={buttonStyle.orangeButton}>Saiba Mais</button>
        <button className={buttonStyle.whiteButton}>Fale Conosco</button>
      </div>
    </div>
  );
}

export default Intro;
