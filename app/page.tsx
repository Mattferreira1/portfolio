"use client";
import { ArrowDown } from "lucide-react";
import SkillsList from "./components/skillsList/Index";
import { useRef } from "react";
import "./globals.css";
function Page() {
  const aboutMeRef = useRef<HTMLDivElement | null>(null);

  return (
    <main className="w-full flex flex-col bg-linear-to-br from-gray-900 via-slate-800 to-indigo-700 overflow-hidden p-4 space-y-4">
      <section className="w-full h-dvh flex flex-col items-center justify-center relative">
        <div className="flex flex-col items-center justify-center max-w-lg gap-5">
          <h1 className="text-3xl font-sans font-semibold text-zinc-100 text-center animate-fadeIn">
            Desenvolvedor Fullstack
          </h1>
          <p className="text-base text-zinc-400 text-center animate-slideToRight">
            Transformando ideias em soluções digitais, do frontend ao backend,
            com paixão e expertise.
          </p>
        </div>
        <div>
          <SkillsList />
        </div>
        <button
          onClick={() => {
            // const aboutMeSection = document.getElementById("aboutMe");
            // aboutMeSection?.scrollIntoView({ behavior: "smooth" });
            aboutMeRef.current?.scrollIntoView({ behavior: "smooth" });
          }}
          className="absolute bottom-7 flex flex-col items-center gap-1 animate-bounce animate-infinite cursor-pointer"
        >
          <p className="text-center text-base text-zinc-400">Ver mais</p>
          <ArrowDown className="h-5 w-5 text-zinc-400 " />
        </button>
      </section>

      <section
        className="w-full flex flex-col bg-slate-800 rounded-xl py-8 px-10 mx-auto "
        ref={aboutMeRef}
      >
        <div className=" w-full">
          <h2 className="text-xl font-semibold text-zinc-100">Sobre mim</h2>
          <p className="text-zinc-400">
            Sou um desenvolvedor fullstack apaixonado por criar soluções
            digitais inovadoras. Com habilidades em tanto o frontend quanto o
            backend, busco sempre entregar experiências excepcionais aos meus
            clientes.
          </p>
        </div>
        <div className="w-full mt-5 border-2 border-slate-500 rounded-2xl p-4 ">
          <h2 className="mb-3 text-xl font-semibold text-zinc-100">
            Tech Skills
          </h2>
          <div className="grid grid-cols-2 gap-4 justify-items-center">
            {[
              { name: "JavaScript" },
              { name: "Typescript" },
              { name: "Node.Js" },
              { name: "React" },
              { name: "Next.Js" },
              { name: "Tailwind CSS" },
              { name: "Prisma ORM" },
              { name: "Git" },
              { name: "MySQl" },
            ].map((skill, index) => (
              <div
                className={`w-11/12 shrink-0 items-center gap-2 bg-slate-700 rounded-xl p-4 flex hover:scale-105 transition-transform duration-300 animate-slideToTop  border-2 border-slate-600`}
                key={index}
                style={{
                  animationDelay: `${(index + 1) * 100}ms`,
                }}
              >
                <p className="text-zinc-100 font-normal font-sans truncate text-ellipsis">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-700 rounded-xl h-dvh py-8 px-10" id="appear">
        <div className=" w-1/2">
          <h2 className="text-xl font-semibold text-zinc-100">Projetos</h2>
          <p className="text-zinc-400">
            Aqui estão alguns dos meus projetos mais recentes. Cada um deles
            representa um desafio único e a evolução das minhas habilidades como
            desenvolvedor.
          </p>
        </div>
      </section>

      <section className="bg-slate-800 rounded-xl h-dvh py-8 px-10">
        <div className=" w-1/2">
          <h2 className="text-xl font-semibold text-zinc-100">Contato</h2>
          <p className="text-zinc-400">
            Estou sempre aberto a novas oportunidades e colaborações. Se você
            tem um projeto em mente ou quer discutir sobre tecnologia, sinta-se
            à vontade para me contatar.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Page;
