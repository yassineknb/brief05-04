import React from "react";

function Events() {
  const events = [
    { date: "15 Janvier 2024", title: "Startup Pitch Day", desc: "Compétition de pitch pour startups émergentes", city: "Casablanca", img: "https://images.unsplash.com/photo-1515165562835-c4c8e51e1a3c" },
    { date: "22 Janvier 2024", title: "Fintech Summit", desc: "L’avenir de la finance digitale au Maroc", city: "Rabat", img: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51" },
    { date: "28 Janvier 2024", title: "AI Workshop", desc: "Formation sur l’IA appliquée", city: "Marrakech", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d" },
  ];

  return (
    <section className="py-16 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-10">Événements à Venir</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((e, i) => (
          <div key={i} className="bg-white shadow rounded-xl overflow-hidden">
            <img src={e.img} alt={e.title} className="h-40 w-full object-cover" />
            <div className="p-6">
              <p className="text-blue-600 text-sm">{e.date}</p>
              <h3 className="font-semibold mt-2">{e.title}</h3>
              <p className="text-gray-600 text-sm">{e.desc}</p>
              <div className="flex justify-between items-center mt-4 text-sm">
                <span className="text-gray-500">{e.city}</span>
                <button className="text-blue-600">S’inscrire</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Events;
