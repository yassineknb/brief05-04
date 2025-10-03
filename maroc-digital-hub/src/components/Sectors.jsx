import React from "react";

function Sectors() {
  const sectors = [
    { name: "Intelligence Artificielle", count: 127, color: "blue" },
    { name: "Fintech", count: 89, color: "green" },
    { name: "E-commerce", count: 156, color: "purple" },
    { name: "Tourisme", count: 73, color: "orange" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-2xl font-bold text-center mb-10">
        Secteurs en Tendance
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {sectors.map((s, i) => (
          <div
            key={i}
            className="bg-white shadow rounded-xl p-6 text-center"
          >
            <div
              className={`text-${s.color}-600 text-4xl font-bold mb-3`}
            >
              {s.count}
            </div>
            <h3 className="font-semibold">{s.name}</h3>
            <p className="text-gray-500">startups</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Sectors;
