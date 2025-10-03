import React from "react";
import { useNavigate } from "react-router-dom";
import CountUp from "react-countup";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white text-center py-28 px-6">
        <h1 className="text-5xl font-extrabold mb-4">Maroc Digital Hub</h1>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          Connectez startups, investisseurs et talents pour dynamiser
          l’écosystème numérique marocain 🚀
        </p>

        {/* Barre de recherche */}
        <div className="flex justify-center gap-4">
          <input
            className="px-4 py-3 rounded-l-lg w-96 text-gray-800"
            placeholder="Rechercher une startup..."
          />
          <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-r-lg font-semibold">
            Rechercher
          </button>
        </div>
      </section>

      {/* Statistiques */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center py-20 px-10 bg-gray-100">
        <div>
          <h2 className="text-4xl font-bold text-blue-700">
            <CountUp end={120} duration={3} />+
          </h2>
          <p className="mt-2">Startups inscrites</p>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-blue-700">
            <CountUp end={50} duration={3} />+
          </h2>
          <p className="mt-2">Investisseurs</p>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-blue-700">
            <CountUp end={25} duration={3} />+
          </h2>
          <p className="mt-2">Événements</p>
        </div>
      </section>

      {/* Événements */}
      <section className="p-12">
        <h2 className="text-3xl font-bold text-center mb-10">
          📅 Événements à venir
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Exemple Event Card */}
          {[
            { title: "Hackathon AI", date: "15 Octobre 2025", lieu: "Rabat" },
            { title: "Startup Demo Day", date: "22 Novembre 2025", lieu: "Casablanca" },
            { title: "Forum Digital Africa", date: "10 Décembre 2025", lieu: "Marrakech" },
          ].map((event, idx) => (
            <div key={idx} className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-600">{event.date} • {event.lieu}</p>
              <button
                onClick={() => navigate("/signup")}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                S’inscrire
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
