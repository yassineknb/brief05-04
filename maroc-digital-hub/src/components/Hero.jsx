import React from "react";

function Hero() {
  return (
    <section className="bg-blue-600 text-white text-center py-20">
      <h1 className="text-5xl font-bold">
        L’écosystème digital du <span className="text-yellow-400">Maroc</span>
      </h1>
      <p className="mt-6 text-lg max-w-2xl mx-auto">
        Découvrez, connectez-vous et développez votre startup dans l’écosystème
        entrepreneurial marocain le plus dynamique.
      </p>

      <div className="mt-8 flex justify-center gap-3">
        <input
          type="text"
          placeholder="Rechercher des startups, secteurs, événements..."
          className="px-4 py-3 rounded-lg text-gray-800 w-96"
        />
        <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium">
          Publier ma startup
        </button>
      </div>
    </section>
  );
}

export default Hero;
