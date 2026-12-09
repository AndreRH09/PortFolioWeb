import type { IconType } from "react-icons";
import {
  SiTypescript, SiOpenjdk, SiPython, SiCplusplus, SiDotnet, SiDart, SiKotlin,
  SiNextdotjs, SiReact, SiAngular, SiTailwindcss, SiFlutter, SiJetpackcompose,
  SiSpringboot, SiNestjs, SiPrisma, SiSupabase, SiPostgresql, SiMysql,
  SiGooglecloud, SiVercel, SiDocker, SiGit, SiGithub,
} from "react-icons/si";
import { skillGroups, skillsAlso } from "@/lib/data";
import Spotlight from "./spotlight";

const ICONS: Record<string, IconType> = {
  TypeScript: SiTypescript, Java: SiOpenjdk, Python: SiPython, "C++": SiCplusplus, "C#": SiDotnet, Dart: SiDart, Kotlin: SiKotlin,
  "Next.js": SiNextdotjs, React: SiReact, Angular: SiAngular, "Tailwind CSS": SiTailwindcss, Flutter: SiFlutter, "Jetpack Compose": SiJetpackcompose,
  "Spring Boot": SiSpringboot, NestJS: SiNestjs, Prisma: SiPrisma, Supabase: SiSupabase, PostgreSQL: SiPostgresql, MySQL: SiMysql,
  "Google Cloud": SiGooglecloud, Vercel: SiVercel, Docker: SiDocker, Git: SiGit, GitHub: SiGithub,
};

export default function Skills() {
  return (
    <section id="skills" className="blk">
      <div className="wrap">
        <h2 className="disp h2">Skills</h2>
        <Spotlight>
          {skillGroups.map((g) => (
            <div key={g.label} className="sg">
              <h3>{g.label}</h3>
              <ul className="tiles">
                {g.items.map((name) => {
                  const Icon = ICONS[name];
                  return (
                    <li key={name} className="tile">
                      {Icon && <Icon aria-hidden="true" />}
                      <span>{name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <p className="also">Also: {skillsAlso}</p>
        </Spotlight>
      </div>
    </section>
  );
}
