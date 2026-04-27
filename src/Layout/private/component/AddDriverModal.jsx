import React, { useState } from 'react';
import { X } from 'lucide-react';

const AddDriverModal = ({ onClose }) => {
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    tel: '',
    email: '',
    password: '',
    confirmPassword: '',
    typeuser: 2,
    statut: 1,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // 🔴 Vérification côté client
    if (!form.nom || !form.prenom || !form.tel || !form.email || !form.password || !form.confirmPassword) {
      setError('Tous les champs sont obligatoires.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    try {
      const response = await fetch('http://localhost/back-taxi819/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: form.nom,
          prenom: form.prenom,
          tel: form.tel,
          email: form.email,
          password: form.password,
          typeuser: form.typeuser,
          statut: form.statut,
        }),
      });

      const data = await response.json();

      // 🔴 Gestion des erreurs HTTP (ex: 400, 409, 500)
      if (!response.ok) {
        if (data?.error) {
          setError(`Erreur : ${data.error}`);
        } else {
          setError('Une erreur est survenue lors de l’ajout du chauffeur.');
        }
        return;
      }

      // ✅ Succès
      if (data.message) {
        setSuccess('Chauffeur ajouté avec succès !');

        // Fermer la modale et recharger après un petit délai
        setTimeout(() => {
          onClose();
          window.location.reload();
        }, 1000);
      } else {
        setError('Erreur inconnue lors de la création du chauffeur.');
      }
    } catch (err) {
      // 🔴 Erreur réseau ou serveur
      setError('Impossible de contacter le serveur. Veuillez réessayer plus tard.');
    }
  };

  return (
    <div
      className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl w-full max-w-xl relative"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
        onClick={onClose}
      >
        <X size={24} />
      </button>

      <h2 className="text-2xl font-semibold text-indigo-700 mb-4 text-center">
        Ajouter un nouveau chauffeur
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {['nom', 'prenom', 'tel', 'email'].map((field) => (
          <div key={field}>
            <label className="block text-sm font-medium text-gray-700">
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              type={field === 'email' ? 'email' : 'text'}
              name={field}
              value={form[field]}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        ))}

        <div>
          <label className="block text-sm font-medium text-gray-700">Mot de passe</label>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Confirmer mot de passe</label>
          <input
            type={showPassword ? 'text' : 'password'}
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center mb-2">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
            className="mr-2"
          />
          <label className="text-xs text-gray-700 cursor-pointer">
            Afficher le mot de passe
          </label>
        </div>

        {/* 🔴 Affichage des erreurs ou messages de succès */}
        {error && <div className="text-red-500 text-sm font-semibold">{error}</div>}
        {success && <div className="text-green-600 text-sm font-semibold">{success}</div>}

        <button
          type="submit"
          className="mt-4 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md"
        >
          Enregistrer
        </button>
      </form>
    </div>
  );
};

export default AddDriverModal;
