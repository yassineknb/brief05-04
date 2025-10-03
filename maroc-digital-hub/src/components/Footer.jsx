import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-8 mt-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold">
            <span className="text-blue-500">Morocco</span>Hub
          </h1>
          <p className="mt-4 text-gray-400">
            L’écosystème digital du Maroc qui connecte startups, investisseurs
            et talents.
          </p>
          <div className="flex gap-3 mt-4">
            <button className="bg-blue-600 p-2 rounded">F</button>
            <button className="bg-blue-600 p-2 rounded">T</button>
            <button className="bg-blue-600 p-2 rounded">In</button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Plateforme</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Startups</li>
            <li>Investisseurs</li>
            <li>Événements</li>
            <li>Ressources</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Centre d’aide</li>
            <li>Contact</li>
            <li>Confidentialité</li>
            <li>Conditions</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Newsletter</h3>
          <p className="text-gray-400">Restez informé des dernières actualités</p>
          <div className="flex mt-4">
            <input
              type="email"
              placeholder="Votre email"
              className="px-3 py-2 rounded-l-lg text-black"
            />
            <button className="bg-blue-600 px-4 rounded-r-lg">→</button>
          </div>
        </div>
      </div>
      <p className="text-center text-gray-500 mt-10">
        © 2024 MoroccoHub. Tous droits réservés.
      </p>
    </footer>
  );
}

export default Footer;
