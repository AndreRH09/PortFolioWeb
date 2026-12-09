import Image from "next/image";
import { projects } from "@/lib/data";
import ProjectDialog from "./project-dialog";

const ORDER = [5, 1, 2, 3, 4]; // Auzangate first, full width

export default function Projects() {
  const list = ORDER.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
  return (
    <section id="projects" className="blk">
      <div className="wrap">
        <h2 className="disp h2">Selected work</h2>
        <div className="posters">
          {list.map((p, i) => (
            <article key={p.id} className={`card${i === 0 ? " wide" : ""}`} data-reveal>
              <div className="shot">
                <Image
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  fill
                  sizes={i === 0 ? "(max-width: 760px) 100vw, 1240px" : "(max-width: 760px) 100vw, 620px"}
                  priority={i === 0}
                />
              </div>
              <div className="cap">
                <h3 className="disp">{p.title}</h3>
                <span className="mono">{p.tech.slice(0, 4).join(" / ")}</span>
              </div>
              <p className="desc">{p.description}</p>
              <div className="row">
                {p.live && <a className="btn solid" href={p.live} target="_blank" rel="noopener noreferrer">Live site</a>}
                <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">Code</a>
                <ProjectDialog title={p.title}>
                  <div><h4>Problem</h4><p>{p.problem}</p></div>
                  <div><h4>Solution</h4><p>{p.solution}</p></div>
                  <div><h4>Context</h4><p>{p.context}</p></div>
                  {"gallery" in p && p.gallery && (
                    <div className="pd-gal">
                      {p.gallery.map((g) => (
                        <figure key={g.src}>
                          <Image src={g.src} alt={`${p.title}: ${g.caption}`} width={800} height={600} sizes="(max-width: 760px) 100vw, 420px" />
                          <figcaption>{g.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                  <ul className="tags" aria-label="Technologies">
                    {p.tech.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </ProjectDialog>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
