const buttonStyle = {
  orangeButton:
    "bg-amber-600 p-2 md:p-1 w-full md:w-40 rounded font-bold hover:cursor-pointer shadow-md",
};
function Contact() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 p-6 md:p-11 bg-center min-h-52 bg-no-repeat w-full bg-cover text-white text-shadow-sm text-shadow-gray-950 bg-[url('https://m.media-amazon.com/images/I/81R2uU9l6tL._AC_UF894,1000_QL80_.jpg')]">
      <div className="flex flex-col gap-3 text-center backdrop-blur-sm p-4 rounded-lg">
        <h1 className="font-bold text-3xl md:text-4xl">
          Pronto para maximizar seu Airbnb?
        </h1>
        <h2 className="text-md md:text-lg">
          Entre em contato conosco e saiba mais!
        </h2>
      </div>
      <div className="flex flex-row gap-5 w-full md:w-auto px-4 md:px-0">
        <button className={buttonStyle.orangeButton}>Fale Conosco</button>
      </div>
    </div>
  );
}

export default Contact;
