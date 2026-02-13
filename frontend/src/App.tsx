import "./App.css";
import Intro from "./components/Intro";
import Benefits from "./components/Benefits";
import CarroselContainer from "./components/CarroselContainer";
import Offer from "./components/Offer";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Intro />
      <Benefits/>
      <CarroselContainer/>
      <Offer/>
      <Reviews/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;
