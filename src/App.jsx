import "./index.css";
import ButtonGradient from "./assets/svg/ButtonGradient";
import Buttons from "./components/Buttons";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benifits from "./components/Benifits";
import Collaboration from "./components/Collaboration";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      
      <div className="pt-[4.7rem] lg:pt-[5.25rem] overflow-hidden">

        <Header/>
        <Hero/>
        <Benifits/>
        <Collaboration/>
        <Services/>
        <Pricing/>
        <Roadmap></Roadmap>
        <Footer></Footer>
      </div>

      <ButtonGradient />
    </>
  );
}

export default App;
