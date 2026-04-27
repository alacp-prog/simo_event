import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import 'leaflet/dist/leaflet.css';

const DetailCommandeModal = ({ selectedCmd, onClose, etatDetails, typeCommandeMap }) => {
  if (!selectedCmd) return null;

  // Conversion sûre en float
  const latitude = parseFloat(selectedCmd?.latitude);
  const longitude = parseFloat(selectedCmd?.longitude);

  const hasValidPosition =
    !isNaN(latitude) && !isNaN(longitude);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 overflow-auto p-4"
      >
        <div className="bg-white rounded-lg p-6 max-w-3xl w-full text-black max-h-[90vh] overflow-auto relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-700 hover:text-gray-900"
            aria-label="Fermer modal"
          >
            <X className="w-6 h-6" />
          </button>

          <h2 className="text-2xl font-semibold mb-4">Détails commande #{selectedCmd.commandeId}</h2>

          <p><strong>Type :</strong> {typeCommandeMap[selectedCmd.type_commande] || 'Inconnu'}</p>
          <p><strong>Client :</strong> {selectedCmd.clientName}</p>
          <p><strong>Chauffeur :</strong> {selectedCmd.chauffeurName}</p>
          <p><strong>Date passation :</strong> {selectedCmd.date_passation ? new Date(selectedCmd.date_passation).toLocaleString() : 'N/A'}</p>
          <p><strong>Date livraison :</strong> {selectedCmd.date_livraison ? new Date(selectedCmd.date_livraison).toLocaleString() : 'N/A'}</p>
          <p><strong>État :</strong> {etatDetails[selectedCmd.etat]?.label || 'Inconnu'}</p>

          {hasValidPosition ? (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">📍 Position géographique du client</h3>

              <div className="bg-gray-100 p-4 rounded shadow mb-4 text-sm">
                <p><strong>Latitude :</strong> {latitude}</p>
                <p><strong>Longitude :</strong> {longitude}</p>
                <a
                  href={`https://www.google.com/maps?q=${latitude},${longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Voir sur Google Maps
                </a>
              </div>

              <div style={{ height: '300px', width: '100%' }} className="rounded overflow-hidden shadow">
                <MapContainer
                  center={[latitude, longitude]}
                  zoom={13}
                  scrollWheelZoom={false}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[latitude, longitude]}>
                    <Popup>Position du client</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          ) : (
            <p className="mt-6 text-red-600 font-semibold">Aucune position géographique disponible.</p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DetailCommandeModal;
