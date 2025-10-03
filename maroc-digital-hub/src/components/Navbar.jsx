import React from "react";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-12 py-4 bg-white shadow">
      <h1 className="text-2xl font-bold">
        <span className="text-blue-600">Morocco</span>Hub
      </h1>

      <ul className="flex gap-8 text-gray-700">
        <li>Accueil</li>
        <li>Événements</li>
        <li>Startups</li>
        <li>Dashboard</li>
        <li>Discussions</li>
        <li>Mes évènements</li>
      </ul>

      <div className="flex gap-4">
        <button className="text-gray-600">Connexion</button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          S’inscrire
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
