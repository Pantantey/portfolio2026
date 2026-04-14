function Button({
  children,
  onClick,
  href,
  variant = "primary"
}) {

  const baseStyles =
    "px-5 py-2 rounded-lg font-medium transition inline-block text-center"

  const variants = {
    primary:
      "bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 hover:shadow-md active:scale-[0.98] transition-all duration-200",

    outline:
      "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white active:scale-[0.98] transition-all duration-200",

    dark:
      "bg-slate-900 text-white shadow-sm hover:bg-slate-800 hover:shadow-md active:scale-[0.98] transition-all duration-200"
  }

  const className = `${baseStyles} ${variants[variant]}`

  // Si es link externo
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    )
  }

  // Si es botón normal
  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  )
}

export default Button