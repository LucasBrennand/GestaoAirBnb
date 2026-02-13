function Footer() {
  return (
    <footer className="w-full flex justify-evenly items-center h-10 bg-transparent absolute">
      <h1>Sua Gestão</h1>
      <ul className="flex gap-1.5">
        <li className="border-r-2 border-gray-100">
          <a href="">Sobre Nós</a>
        </li>
        <li>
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
