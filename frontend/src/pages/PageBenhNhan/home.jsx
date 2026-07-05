import Navbar from "../../components/Layout/NavbarBenhNhan";
import Hero from "../../components/Layout/Hero";
import Services from "../../components/Layout/Services";
import Doctors from "../../components/Layout/Doctor";
import Footer from "../../components/Layout/FooterBenhNhan";
import Contact from "../../components/Layout/Contact";
import AI from "../AiCode/AISymptom";
export default function HomeBenhNhan() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Doctors />
      <AI />
      <Footer />
    </>
  );
}