function Animations() {
  return (
    <div className="w-full bg-gradient-to-b from-slate-50 to-white text-slate-900">

      {/* HEADER */}
      <div className="flex flex-col items-center text-center px-4 pt-16">

        <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-700! bg-clip-text text-transparent changing-color">
          Animaciones
        </h2>

        <p className="text-lg text-slate-600 max-w-2xl leading-relaxed animated-text">
          Aquí encontrarás <span className="font-bold">animaciones creadas por mí</span> utilizando únicamente CSS.
          <br />
          Me gusta explorar cómo dar vida a interfaces sin depender de librerías externas.
          <br />
          Más animaciones próximamente.
        </p>
      </div>


      {/* PERSONAJE CARD */}
      <div className="flex justify-center px-4 -my-5 -mb-18">
          <div className="personaje">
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

      {/* ABEJA */}
      <div className="py-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-[60px]">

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

      </div>

    </div>
  )
}

export default Animations