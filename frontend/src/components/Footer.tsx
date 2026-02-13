function Footer() {
  return (
    <footer className="w-full flex flex-col md:flex-row justify-center md:justify-evenly items-center gap-4 md:gap-0 p-4 bg-orange-100 relative">
      <h1 className="font-bold text-lg">Sua Gestão</h1>
      <ul className="flex flex-col md:flex-row gap-2 md:gap-4">
        <li className="border-b-2 md:border-b-0 md:border-r-2 border-gray-200 pr-4 pb-2 md:pb-0">
          <a href="">Sobre Nós</a>
        </li>
        <li className="border-b-2 md:border-b-0 md:border-r-2 border-gray-200 pr-4 pb-2 md:pb-0">
          <a href="">Nosso Serviços</a>
        </li>
        <li>
          <a href="">Contato</a>
        </li>
      </ul>
    </footer>
  );
}

export default Footer;
