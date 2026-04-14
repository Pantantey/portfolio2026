import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Button from "../components/Button"
import projects from "../data/projects"

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)

  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Proyecto no encontrado</h2>
        <p className="mt-3 text-slate-600">
          No pude encontrar el proyecto que estás buscando.
        </p>
        <div className="mt-6 flex justify-center">
          <Button onClick={() => navigate("/")} variant="dark">
            Volver al inicio
          </Button>
        </div>
      </div>
    )
  }

  const prevSlide = () => {
    setCurrent((value) =>
      value === 0 ? project.images.length - 1 : value - 1
    )
  }

  const nextSlide = () => {
    setCurrent((value) =>
      value === project.images.length - 1 ? 0 : value + 1
    )
  }

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-4 py-10">

        {/* HEADER */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
        </div>

        {/* GRID */}
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr]">

          {/* IZQUIERDA */}
          <div className="space-y-6">

            {/* CARRUSEL */}
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">

              {/* TRACK */}
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${current * 100}%)`,
                }}
              >
                {project.images.map((img, index) => (
                  <div
                    key={index}
                    className="w-full h-[420px] flex items-center justify-center bg-slate-100 flex-shrink-0"
                  >
                    <img
                      src={img}
                      alt={project.title}
                      className="max-h-full max-w-full object-contain rounded-xl border border-slate-200 shadow-sm"
                    />
                  </div>
                ))}
              </div>

              {/* BOTONES */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/70 px-4 py-3 text-white hover:bg-slate-950 transition"
                  >
                    ❮
                  </button>

                  <button
                    onClick={nextSlide}
                    className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/70 px-4 py-3 text-white hover:bg-slate-950 transition"
                  >
                    ❯
                  </button>
                </>
              )}
            </div>

            {/* GALERÍA */}
            {project.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {project.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                      current === index
                        ? "border-emerald-500 scale-105 shadow-md"
                        : "border-slate-200 hover:border-slate-300 hover:scale-105"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${project.title} ${index + 1}`}
                      className="h-20 w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* LINK */}
            {project.link && (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm text-center">
                <h3 className="text-lg font-semibold mb-3">
                  ¿Te interesa? Aquí puedes utilizarlo
                </h3>

                <Button href={project.link} variant="outline">
                  Abrir proyecto
                </Button>
              </div>
            )}

          </div>

          {/* DERECHA */}
          <div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">
                Descripción
              </h2>

              <p className="whitespace-pre-line leading-8 text-slate-700">
                {project.description}
              </p>
            </div>
          </div>

        </div>

      </section>
    </div>
  )
}

export default ProjectDetail