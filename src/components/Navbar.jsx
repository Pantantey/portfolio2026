import { Link, NavLink, useLocation } from "react-router-dom"
import { useState, useEffect, useRef, useMemo } from "react"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({})
  const linksRef = useRef([])
  const location = useLocation()

  const routes = useMemo(() => [
    { path: "/", label: "Proyectos" },
    { path: "/animations", label: "Animaciones" },
    { path: "/about", label: "Sobre mí" }
  ], [])

  useEffect(() => {
    const index = routes.findIndex(r => r.path === location.pathname)

    if (linksRef.current[index]) {
      const el = linksRef.current[index]

      setIndicatorStyle({
        width: el.offsetWidth + "px",
        left: el.offsetLeft + "px"
      })
    }
  }, [location.pathname, routes])

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b">

      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="text-xl text-slate-800! font-bold bg-gradient-to-r bg-clip-text text-transparent"
        >
          Andrey Fernández
        </Link>

        {/* HAMBURGUESA */}
        <button
          className="md:hidden relative w-6 h-5"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`absolute w-6 h-0.5 bg-black transition top-0 ${isOpen ? "rotate-45 top-2" : ""}`}></span>
          <span className={`absolute w-6 h-0.5 bg-black transition top-2 ${isOpen ? "opacity-0" : ""}`}></span>
          <span className={`absolute w-6 h-0.5 bg-black transition top-4 ${isOpen ? "-rotate-45 top-2" : ""}`}></span>
        </button>

        {/* DESKTOP */}
        <div className="relative hidden md:flex gap-8">

          {routes.map((route, i) => (
            <NavLink
              key={route.path}
              to={route.path}
              ref={el => (linksRef.current[i] = el)}
              className={({ isActive }) =>
                `relative pb-1 transition ${isActive ? "text-slate-800!" : "text-slate-800! hover:text-emerald-600"
                }`
              }
            >
              {route.label}
            </NavLink>
          ))}

          <span
            className="absolute bottom-0 h-[2px] bg-black transition-all duration-300"
            style={indicatorStyle}
          />

        </div>

      </nav>

      {/* MOBILE */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-60 py-4" : "max-h-0"
          }`}
      >
        <div className="flex flex-col items-center gap-4">

          {routes.map(route => (
            <NavLink
              key={route.path}
              to={route.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                isActive ? "text-red-600 font-semibold" : "text-slate-700"
              }
            >
              {route.label}
            </NavLink>
          ))}

        </div>
      </div>

    </header>
  )
}

export default Navbar