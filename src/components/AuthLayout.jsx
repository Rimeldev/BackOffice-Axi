import React from "react";

// Composant AuthLayout réutilisable
export default function AuthLayout({
  leftImage,
  backgroundImage,
  logo,
  title,
  children,
}) {
  return (
    <div className="flex h-screen">
      {/* Partie gauche - Image */}
      <div
        className="w-1/2 bg-cover bg-center"
        style={{ backgroundImage: `url(${leftImage})` }}
      >
        <div className="w-full h-full bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Partie droite - Formulaire */}
      <div
        className="w-1/2 flex flex-col justify-center items-center bg-cover bg-center relative"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="z-10 w-3/4 max-w-sm">
          {/* Logo et titre */}
          <div className="mb-4 text-center">
            <img src={logo} alt="Logo" className="mx-auto w-40 mb-2" />
            <h1 className="text-xl font-poppins font-bold text-black">
              {title}
            </h1>
          </div>
          {/* Contenu du formulaire (children) */}
          {children}
        </div>
      </div>
    </div>
  );
}
