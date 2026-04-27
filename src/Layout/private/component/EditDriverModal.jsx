import React from 'react';
import { X } from 'lucide-react';

const EditDriverModal = ({
  onClose,
  editChauffeurData,
  handleChange,
  onUpdate,          // fonction fetch passée en prop
  localError,
  localSuccess
}) => {

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(editChauffeurData);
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
        Modifier les détails d'utilisateur
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {['nom', 'prenom', 'email', 'tel'].map(field => (
          <div key={field}>
            <label className="block text-sm font-medium text-gray-700">
              {field.charAt(0).toUpperCase() + field.slice(1)}:
            </label>
            <input
              type={field === 'email' ? 'email' : 'text'}
              name={field}
              value={editChauffeurData[field]}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        ))}
        <div>
          <label className="block text-sm font-medium text-gray-700">Statut :</label>
          <select
            name="statut"
            value={editChauffeurData.statut}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="1">Actif</option>
            <option value="0">Inactif</option>
          </select>
        </div>
        {localError && <div className="text-red-500 text-sm">{localError}</div>}
        {localSuccess && <div className="text-green-600 text-sm">{localSuccess}</div>}
        <button
          type="submit"
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md"
        >
          Mettre à jour
        </button>
      </form>
    </div>
  );
};

export default EditDriverModal;
