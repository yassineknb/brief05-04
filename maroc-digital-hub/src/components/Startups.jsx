import React from "react";

function Startups() {
  const startups = [
    { id: 1, name: "TechMorocco", desc: "Plateforme SaaS pour la gestion", city: "Casablanca", sector: "IA", color: "blue" },
    { id: 2, name: "FinPay", desc: "Solution de paiement mobile", city: "Rabat", sector: "Fintech", color: "green" },
    { id: 3, name: "ShopMaroc", desc: "Marketplace pour produits locaux", city: "Marrakech", sector: "E-commerce", color: "purple" },
    { id: 4, name: "TravelTech", desc: "Réservation intelligente", city: "Agadir", sector: "Tourisme", color: "orange" },
  ];

  return (
    <section className="py-16 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Dernières Startups</h2>
        <div className="flex gap-4">
          <select className="border rounded px-3 py-2">
            <option>Tous les secteurs</option>
          </select>
          <select className="border rounded px-3 py-2">
            <option>Toutes les villes</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {startups.map((s) => (
          <div key={s.id} className="bg-white shadow rounded-xl p-6">
            <div className={`w-10 h-10 flex items-center justify-center rounded-lg bg-${s.color}-500 text-white font-bold mb-4`}>
              {s.name[0] + s.name[1]}
            </div>
            <h3 className="font-semibold">{s.name}</h3>
            <p className="text-gray-500 text-sm">{s.desc}</p>
            <div className="flex justify-between mt-4 text-sm text-gray-400">
              <span>{s.sector}</span>
              <span>{s.city}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Startups;
