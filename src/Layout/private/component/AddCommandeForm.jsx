import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Config des icônes leaflet (obligatoire pour affichage correct)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
});

const LocationPicker = ({ setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
};

const submitCommande = async (data) => {
  try {
    const response = await fetch('http://localhost/back-taxi819/commandes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.message || 'Erreur lors de l’envoi de la commande');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur API:', error.message);
    throw error;
  }
};

const AddCommandeModal = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    clientId: '',
    chauffeurId: '',
    type: '',
    date_passation: new Date().toISOString().slice(0, 16),
    position: { lat: 36.8065, lng: 10.1815 },
    note_client: 0,
    remarque: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.clientId.trim()) errs.clientId = 'L’ID client est requis';
    if (!formData.chauffeurId.trim()) errs.chauffeurId = 'L’ID chauffeur est requis';
    if (!formData.type) errs.type = 'Le type de commande est requis';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleVote = (value) => {
    if (isSubmitting) return;
    setFormData((prev) => ({ ...prev, note_client: value }));
  };

  const handleMarkerDrag = (e) => {
    const { lat, lng } = e.target.getLatLng();
    setFormData((prev) => ({ ...prev, position: { lat, lng } }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await submitCommande(formData);
      if (onSubmit) onSubmit(formData);
      onClose();
    } catch {
      alert('Erreur lors de l’enregistrement de la commande');
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-lg"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title" className="text-2xl font-extrabold mb-6 text-blue-900 text-center">
          Ajouter une commande
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5 text-gray-800" noValidate>
          {/* Client ID */}
          <div>
            <input
              name="clientId"
              placeholder="ID du client"
              value={formData.clientId}
              onChange={handleChange}
              className={`w-full border p-3 rounded transition ${
                errors.clientId ? 'border-red-500' : 'border-gray-300 focus:border-blue-600'
              }`}
              disabled={isSubmitting}
              aria-invalid={!!errors.clientId}
              aria-describedby="clientId-error"
              required
            />
            {errors.clientId && (
              <p id="clientId-error" className="text-red-600 mt-1 text-sm">
                {errors.clientId}
              </p>
            )}
          </div>

          {/* Chauffeur ID */}
          <div>
            <input
              name="chauffeurId"
              placeholder="ID du chauffeur"
              value={formData.chauffeurId}
              onChange={handleChange}
              className={`w-full border p-3 rounded transition ${
                errors.chauffeurId ? 'border-red-500' : 'border-gray-300 focus:border-blue-600'
              }`}
              disabled={isSubmitting}
              aria-invalid={!!errors.chauffeurId}
              aria-describedby="chauffeurId-error"
              required
            />
            {errors.chauffeurId && (
              <p id="chauffeurId-error" className="text-red-600 mt-1 text-sm">
                {errors.chauffeurId}
              </p>
            )}
          </div>

          {/* Type de commande */}
          <div>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={`w-full border p-3 rounded transition ${
                errors.type ? 'border-red-500' : 'border-gray-300 focus:border-blue-600'
              }`}
              disabled={isSubmitting}
              aria-invalid={!!errors.type}
              aria-describedby="type-error"
              required
            >
              <option value="">-- Sélectionner un type --</option>
              <option value="1">Demande taxi</option>
              <option value="2">Réservation taxi</option>
              <option value="3">Recharger la batterie</option>
              <option value="4">Déverrouiller une porte</option>
            </select>
            {errors.type && (
              <p id="type-error" className="text-red-600 mt-1 text-sm">
                {errors.type}
              </p>
            )}
          </div>

          {/* Date passation */}
          <div>
            <label
              htmlFor="date_passation"
              className="block mb-1 font-medium text-gray-700"
            >
              Date de passation
            </label>
            <input
              id="date_passation"
              type="datetime-local"
              name="date_passation"
              value={formData.date_passation}
              onChange={handleChange}
              className="w-full border p-3 rounded focus:border-blue-600 transition"
              disabled={isSubmitting}
              required
            />
          </div>

          {/* Carte */}
          <div className="h-64 border rounded shadow-md overflow-hidden mb-4">
            <MapContainer
              center={[formData.position.lat, formData.position.lng]}
              zoom={13}
              scrollWheelZoom={true}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker
                position={[formData.position.lat, formData.position.lng]}
                draggable={true}
                eventHandlers={{ dragend: handleMarkerDrag }}
              />
              <LocationPicker
                setPosition={(pos) =>
                  setFormData((prev) => ({ ...prev, position: pos }))
                }
              />
            </MapContainer>
          </div>

          {/* Coordonnées lat/lng */}
          <div className="flex gap-3 mb-4">
            <input
              placeholder="Latitude"
              value={formData.position.lat.toFixed(6)}
              readOnly
              className="flex-1 border p-3 rounded bg-gray-100 text-gray-700"
              aria-label="Latitude"
            />
            <input
              placeholder="Longitude"
              value={formData.position.lng.toFixed(6)}
              readOnly
              className="flex-1 border p-3 rounded bg-gray-100 text-gray-700"
              aria-label="Longitude"
            />
          </div>

          {/* Note client */}
          <div>
            <label className="block mb-2 text-gray-700 font-semibold">
              Note du client :
            </label>
            <div className="flex gap-2 select-none" role="radiogroup" aria-label="Note du client">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => handleVote(star)}
                  className={`cursor-pointer text-3xl transition-transform duration-150 ease-in-out hover:scale-125 ${
                    formData.note_client >= star ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                  role="radio"
                  aria-checked={formData.note_client === star}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleVote(star);
                  }}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Remarque */}
          <div>
            <textarea
              name="remarque"
              placeholder="Remarque du client"
              onChange={handleChange}
              rows={3}
              className="w-full border p-3 rounded resize-none focus:border-blue-600 transition"
              disabled={isSubmitting}
              value={formData.remarque}
            />
          </div>

          {/* Boutons */}
          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 border border-gray-400 rounded hover:bg-gray-100 transition"
              disabled={isSubmitting}
            >
              Annuler
            </button>
            <button
              type="submit"
              className={`px-5 py-2 rounded text-white transition ${
                isSubmitting
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCommandeModal;
