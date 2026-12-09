import CrackLoop from "@/components/motion/CrackLoop";
import { cvUrl } from "@/lib/data";

export default function Hero() {
  return (
    <section id="hero">
      <CrackLoop />
      <div className="wrap hero-in">
        <div className="hero-txt">
          <h1>
            <span className="disp n1">Andre Renzo</span>
            <span className="n2">Añazco Huamanquispe</span>
          </h1>
          <p className="lede">
            Full-stack developer in Arequipa, Peru. I build fast, accessible web and mobile products, from API to interface.
          </p>
          <div className="row" style={{ paddingTop: 6 }}>
            <a className="btn solid lg" href={cvUrl} download>Download CV</a>
            <a className="btn lg" href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </section>
  );
}
