import React from "react";

function FeaturedStartup() {
  return (
    <section className="bg-yellow-100 py-16">
      <div className="max-w-6xl mx-auto bg-white shadow rounded-2xl flex overflow-hidden">
        <div className="p-10 flex-1">
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
            Startup du Mois
          </span>
          <h2 className="text-2xl font-bold mt-4">AgriTech Solutions</h2>
          <p className="text-gray-600 mt-3">
            Révolutionnant l’agriculture marocaine avec des solutions IoT et IA
            pour optimiser les rendements et réduire la consommation d’eau.
          </p>
          <div className="flex gap-8 mt-6 text-sm font-semibold">
            <span>50+ <br /> <span className="text-gray-500">Agriculteurs</span></span>
            <span>30% <br /> <span className="text-gray-500">Économie d’eau</span></span>
            <span>2M€ <br /> <span className="text-gray-500">Levée de fonds</span></span>
          </div>
          <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg">
            Découvrir
          </button>
        </div>
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
            alt="AgriTech"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default FeaturedStartup;
