import React, { useEffect, useState } from 'react';
import { Car, Plus, Trash, Edit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AddDriverModal from '../../Layout/private/component/AddDriverModal';
import EditDriverModal from '../../Layout/private/component/EditDriverModal';

const LDriver = () => {
  const fixateur = '2';

  // State local
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [message, setMessage] = useState('');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editChauffeurData, setEditChauffeurData] = useState({
    id: '', nom: '', prenom: '', email: '', tel: '', typeuser: '2', statut: '',
  });
  const [localError, setLocalError] = useState('');
  const [localSuccess, setLocalSuccess] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [statutFilter, setStatutFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");

  const itemsPerPage = 10;

  // Utilitaire pour récupérer l'ID utilisateur
  const getUserId = (user) => user._id || user.id || null;

  // Fonction fetchUsers locale
  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);
    setMessage('');
    try {
      const response = await fetch(`http://localhost/back-taxi819/users?fixateur=${fixateur}`);
      if (!response.ok) {
        const data = await response.json();
        setIsError(true);
        setMessage(data.error || "Erreur lors de la récupération des chauffeurs.");
        setUsers([]);
      } else {
        const data = await response.json();
        setUsers(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      setIsError(true);
      setMessage("Erreur réseau ou serveur.");
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Appel fetchUsers au chargement et à chaque changement de fixateur
  useEffect(() => {
    fetchUsers();
  }, [fixateur]);

  // Mise à jour du message d'erreur local
  useEffect(() => {
    if (isError) setLocalError(message || 'Une erreur est survenue.');
  }, [isError, message]);

  // Filtrage des utilisateurs
  const filteredUsers = users.filter(user =>
    statutFilter === "all" || String(user.statut) === statutFilter
  );

  // Tri
  const sortedUsers = [...filteredUsers].sort((a, b) =>
    sortOrder === "asc" ? a.nom.localeCompare(b.nom) : b.nom.localeCompare(a.nom)
  );

  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
  const currentUsers = sortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = async (userId) => {
    if (!userId) {
      alert('ID utilisateur invalide');
      return;
    }
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce chauffeur ?")) return;

    try {
      const response = await fetch(`http://localhost/back-taxi819/users/${userId}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      if (response.ok) {
        alert("Chauffeur supprimé avec succès !");
        fetchUsers();
      } else {
        alert(data.error || "Erreur lors de la suppression.");
      }
    } catch {
      alert("Erreur de connexion au serveur.");
    }
  };

  const handleEditClick = (user) => {
    const id = getUserId(user);
    if (!id) {
      alert('ID utilisateur introuvable pour modification');
      return;
    }
    setEditChauffeurData({
      id: id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      tel: user.tel,
      statut: String(user.statut),
      typeuser: '2',
    });
    setIsEditModalOpen(true);
    setLocalError('');
    setLocalSuccess('');
  };

  const handleEditChauffeurChange = (e) => {
    setEditChauffeurData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdateUser = async (updatedUserData) => {
    if (!updatedUserData.id) {
      setLocalError("ID utilisateur manquant pour mise à jour.");
      return;
    }
    try {
      const response = await fetch(`http://localhost/back-taxi819/users/${updatedUserData.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUserData),
      });

      const data = await response.json();
      if (response.ok) {
        setLocalSuccess('Mise à jour réussie !');
        fetchUsers();
        setTimeout(() => setIsEditModalOpen(false), 1000);
      } else {
        setLocalError(data.error || 'Erreur lors de la mise à jour.');
      }
    } catch {
      setLocalError('Erreur réseau ou serveur.');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800">

      {/* En-tête */}
      <div className="w-full max-w-6xl flex justify-between items-center px-4 mt-8 mb-4 text-white">
        <div className="flex items-center gap-2 text-2xl">
          <Car className="w-10 h-10 text-yellow-300" />
          <h1>Liste des chauffeurs</h1>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-cyan-500 hover:brightness-110 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Ajouter chauffeur
        </button>
      </div>

      {/* Filtres */}
      <div className="w-full max-w-6xl px-4 mb-4 flex flex-wrap gap-4 text-white">
        <div>
          <label>Statut : </label>
          <select
            value={statutFilter}
            onChange={(e) => {
              setStatutFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="text-black rounded p-1"
          >
            <option value="all">Tous</option>
            <option value="1">Actif</option>
            <option value="0">Inactif</option>
          </select>
        </div>
        <div>
          <label>Trier par nom : </label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="text-black rounded p-1"
          >
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
          </select>
        </div>
      </div>

      {/* Tableau */}
      <div className="w-full px-4 max-w-6xl overflow-x-auto">
        {isLoading ? (
          <p className="text-white text-lg text-center">Chargement...</p>
        ) : isError ? (
          <p className="text-center text-red-300 text-lg">{message}</p>
        ) : currentUsers.length > 0 ? (
          <table className="min-w-full bg-white rounded-xl shadow text-sm">
            <thead>
              <tr className="bg-[#48abcd] text-white text-left">
                <th className="p-4">Nom</th>
                <th className="p-4">Prénom</th>
                <th className="p-4">Téléphone</th>
                <th className="p-4">Email</th>
                <th className="p-4">Statut</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user) => (
                <tr key={getUserId(user)} className="border-b hover:bg-gray-100">
                  <td className="p-4">{user.nom}</td>
                  <td className="p-4">{user.prenom}</td>
                  <td className="p-4">{user.tel}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      String(user.statut) === '1'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {String(user.statut) === '1' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEditClick(user)}
                        className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(getUserId(user))}
                        className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-white text-lg text-center">Aucun chauffeur trouvé.</p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex gap-2 text-white">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="bg-gray-700 px-3 py-1 rounded disabled:opacity-50"
          >
            Précédent
          </button>
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === idx + 1 ? 'bg-yellow-400 text-black font-bold' : 'bg-gray-600'
              }`}
            >
              {idx + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="bg-gray-700 px-3 py-1 rounded disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      )}

      {/* Modales */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-center px-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsAddModalOpen(false)}
          >
            <motion.div
              initial={{ y: "-30%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-30%", opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <AddDriverModal onClose={() => setIsAddModalOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEditModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-center px-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsEditModalOpen(false)}
          >
            <motion.div
              initial={{ y: "-30%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-30%", opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <EditDriverModal
                onClose={() => setIsEditModalOpen(false)}
                editChauffeurData={editChauffeurData}
                handleChange={handleEditChauffeurChange}
                onUpdate={handleUpdateUser}
                localError={localError}
                localSuccess={localSuccess}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LDriver;
