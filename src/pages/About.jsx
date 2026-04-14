import GitHubIcon from '@mui/icons-material/GitHub';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';

function About() {
  return (
    <div className="w-full bg-slate-50 text-slate-900">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">

        {/* FOTO */}
        <div className="flex justify-center">
          <div className="relative">

            {/* Imagen */}
            <div className="relative w-[325px] h-[325px] lg:w-[500px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/img/Yo.jpeg"
                alt="Andrey"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>

        {/* TEXTO */}
        <div className="fadeInLeft-animation">
          <h2 className="text-4xl font-bold mb-6">
            Un poco sobre mí
          </h2>

          <p className="text-lg leading-relaxed text-slate-700">
            Me apasiona el desarrollo web y la creación de soluciones que realmente aporten valor.
            Disfruto transformar ideas en aplicaciones funcionales, cuidando tanto la experiencia del usuario como la eficiencia del sistema.
            <br />

            He trabajado en proyectos donde no solo desarrollo interfaces, sino también soluciones para{" "}
            <span className="font-bold">automatizar procesos</span>,
            reduciendo tareas manuales y mejorando la productividad mediante herramientas como AWS y generación de documentos automatizados.
            <br />

            Además, tengo experiencia trabajando con{" "}
            <span className="font-bold">bases de datos y SQL</span>,
            diseñando estructuras eficientes y asegurando un manejo correcto de la información.
            Me interesa construir aplicaciones completas donde frontend, backend y datos trabajen en armonía.
            <br />

            Siempre busco seguir aprendiendo, mejorar mis habilidades y enfrentar nuevos retos que me permitan crecer como desarrollador.
          </p>

          {/* BOTONES CONTACTO */}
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
      </section>

      {/* ABEJA */}
      <section className="py-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-[60px] text-white">

        <div className="fondo">
          <div className="bee">
            <div className="bee-animation">

              <div className="wings">
                <div className="bee-wings"></div>
                <div className="bee-wings1"></div>
              </div>

              <div className="flex">
                <div className="bee-antennae"><div className="dot"></div></div>
                <div className="bee-antennae1"><div className="dot"></div></div>
              </div>

              <div className="bee-body">
                <div className="bee-face">
                  <div className="bee-eyes">
                    <div className="bee-kawaii"></div>
                  </div>

                  <div className="bee-mouth"></div>

                  <div className="bee-eyes">
                    <div className="bee-kawaii bee-kawaii1"></div>
                  </div>
                </div>

                <div className="bee-line1"></div>
                <div className="bee-line2"></div>
              </div>

              <div className="bee-foot1"></div>
              <div className="bee-foot2"></div>
              <div className="bee-foot3"></div>
              <div className="bee-tail"></div>

            </div>
          </div>
        </div>

      </section>

      {/* HOBBIES */}
      <section className="max-w-6xl mx-auto px-6 py-10">

        <h2 className="text-3xl font-bold text-center mb-12">
          Mis Hobbies
        </h2>

        <div className="space-y-12">

          {/* CARD */}
          <div className="grid lg:grid-cols-2 gap-10 items-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

            <img
              src="/img/game.png"
              className="rounded-xl shadow-md"
            />

            <div>
              <h3 className="text-xl font-semibold mb-3">Programación</h3>
              <p className="text-slate-700 leading-relaxed">
                Me interesa crear experiencias interactivas y juegos divertidos.
                He trabajado con Java y actualmente utilizo C# en{" "}
                <span className="font-semibold">Unity</span> para mejorar la calidad
                y flexibilidad de mis proyectos.
                Además de los juegos también me gusta crear aplicaciones para automatizar procesos repetitivos y ahorrar tiempo de trabajo.

              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

            <div>
              <h3 className="text-xl font-semibold mb-3">Juegos de mesa</h3>
              <p className="text-slate-700 leading-relaxed">
                Les tengo un gran cariño. La primera vez que jugué ajedrez no entendía
                nada pero al mismo tiempo me dejaba con ganas de entenderlo y volverme mejor, se convirtió en mi juego de mesa
                favorito, por lo general lo juego online
                en la página <span><a
                  href="https://www.chess.com/"
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  chess.com
                </a></span>, aquí hay problemas diarios y se pueden jugar partidas competitivas. Además del ajedrez, me gusta jugar 4 en fila, damas chinas, parchís, jenga entre otros.{" "}

              </p>
            </div>

            <img
              src="/img/chess.png"
              className="rounded-xl shadow-md"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

            <img
              src="/img/The-Witness.jpg"
              className="rounded-xl shadow-md"
            />

            <div>
              <h3 className="text-xl font-semibold mb-3">Videojuegos</h3>
              <p className="text-slate-700 leading-relaxed">
                Me gustan los juegos competitivos o de pensar.
                Por ejemplo, disfruto experiencias como{" "}
                <span className="font-semibold">The Witness</span>, que desafían
                la lógica con puzzles en mundo abierto.
                Por otro lado, también disfruto de videojuegos competitivos como es el caso de League of Legends.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className='grid justify-content-center text-center mb-4'>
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
      </footer>

    </div>
  )
}

export default About