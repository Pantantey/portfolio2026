import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import Button from "../components/Button"
import projects from "../data/projects"

import GitHubIcon from '@mui/icons-material/GitHub';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';


function Home() {
  const navigate = useNavigate()

  // TYPEWRITER
  const textStart = "¡Hola! Soy "
  const name = "Andrey Fernández"
  const fullText = textStart + name

  const [text, setText] = useState("")

  useEffect(() => {
    if (text.length < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, text.length + 1))
      }, 35)

      return () => clearTimeout(timeout)
    }
  }, [text, fullText])

  const finished = text.length === fullText.length

  return (
    <div className="bg-slate-50 text-slate-900 overflow-x-hidden">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-3xl" />
          <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-rose-300/20 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 lg:grid-cols-2 ">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm">
              Bienvenido a mi portafolio de desarrollo web.
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                {text.slice(0, textStart.length)}

                <span className="text-emerald-600">
                  {text.slice(textStart.length)}
                </span>

                <span className={`ml-1 ${finished ? "animate-blink" : ""}`}>
                  |
                </span>
              </h1>

              <p className="max-w-xl text-lg leading-8 text-slate-600">
                Me apasiona crear aplicaciones web modernas, soluciones para automatizar procesos y sistemas que trabajen bien con datos y bases SQL.
                Disfruto construir proyectos útiles, claros y visualmente atractivos.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={() => navigate("/about")} variant="dark">
                Sobre mí
              </Button>
              <Button onClick={() => navigate("/animations")} variant="outline">
                Ver animaciones
              </Button>
            </div>

            <div className="grid w-full max-w-xl grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm lg:-ms-1 text-slate-500">Enfoque</p>
                <p className="mt-1 lg:-ms-1 font-semibold">Web + automatización</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Tecnologías</p>
                <p className="mt-1 font-semibold">React, AWS, SQL</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Objetivo</p>
                <p className="mt-1 font-semibold">Soluciones útiles</p>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Contacto
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/Pantantey/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-black font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <GitHubIcon /> GitHub
                </a>
                <a
                  href="https://wa.me/+50687638876"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-emerald-500! font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
                <a
                  href="mailto:andrey99fr@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <EmailIcon /> Email
                </a>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-400/20 via-white to-sky-400/20 blur-2xl" />

            <div className="min-h-[560px] relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,0.12)] backdrop-blur flex flex-col items-center justify-center">

              <div className="flex flex-col items-center">
                {/* PERSONAJE */}
                <div className="flex justify-center scale-70 sm:scale-80">
                  <div className="personaje" style={{ marginBottom: "0px" }}>

                    <div className="pelo"></div>

                    <div className="cabeza">
                      <div className="ojo ojo-izq">
                        <div className="pupila">
                          <div className="ojo-centro"></div>
                          <div className="ojo-brillo"></div>
                        </div>
                      </div>

                      <div className="ojo ojo-der">
                        <div className="pupila">
                          <div className="ojo-centro"></div>
                          <div className="ojo-brillo"></div>
                        </div>
                      </div>

                      <div className="nariz"></div>
                      <div className="boca"></div>
                    </div>

                    <div className="pecho">
                      <div className="brazo-izq">
                        <div className="mangas"></div>
                      </div>
                    </div>

                    <div className="brazo-der">
                      <div className="mangas"></div>
                    </div>

                  </div>
                </div>
              </div>


              {/* CARDS DE INFO */}
              <div className="grid w-full gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900 p-4 text-white">
                  <p className="text-sm text-slate-300">Intereses</p>
                  <p className="mt-1 font-semibold">Desarrollo web, SQL y automatización</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Estilo</p>
                  <p className="mt-1 font-semibold">Moderno, funcional e intuitivo</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-3xl font-bold tracking-tight mb-6">Algunos de mis Proyectos</h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={project.images[0]}
                alt={project.title}
                className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="p-3 space-y-3">
                <h3 className="text-xl font-semibold">{project.title}</h3>

                <div className="text-justify">
                <p className="text-sm text-slate-600 line-clamp-4">
                  {project.description}
                </p>

                </div>

                <Button onClick={() => navigate(`/project/${project.id}`)}>
                  Ver más
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home