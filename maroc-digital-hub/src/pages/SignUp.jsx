import React from "react";

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Inscription</h2>
        <form>
          <input name="name" placeholder="Nom" className="w-full mb-3 p-2 border rounded" />
          <input name="email" placeholder="Email" className="w-full mb-3 p-2 border rounded" />
          <input name="password" placeholder="Mot de passe" type="password" className="w-full mb-4 p-2 border rounded" />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">S'inscrire</button>
        </form>
      </div>
    </div>
  );
}
