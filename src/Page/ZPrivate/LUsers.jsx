import React, { useEffect, useState } from 'react';
import { UsersRound, Plus, Trash, Edit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AddClientModal from '../../Layout/private/component/AddClientModal';
import EditDriverModal from '../../Layout/private/component/EditDriverModal';

const LUsers = () => {
  const fixateur = '1';

  // State local
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [message, setMessage] = useState('');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [localError, setLocalError] = useState('');
  const [localSuccess, setLocalSuccess] = useState('');
  const [editChauffeurData, setEditChauffeurData] = useState({
    _id: '', nom: '', prenom: '', email: '', tel: '', typeuser: '2', statut: '',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [statutFilter, setStatutFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");

  // Utilitaire pour récupérer l'ID utilisateur en toute sécurité
  const getUserId = (user) => user._id || user.id || null;

  // Fonction fetchUsers
  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);
    setMessage('');
    try {
      const response = await fetch(`http://localhost/back-taxi819/users?fixateur=${fixateur}`);
      if (!response.ok) {
        const data = await response.json();
        setIsError(true);
        setMessage(data.error || "Erreur lors de la récupération des utilisateurs.");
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

  // Appel au chargement
  useEffect(() => {
    fetchUsers();
  }, [fixateur]);


  const filteredUsers = users.filter(user => {
    if (statutFilter === "all") return true;
    return String(user.statut) === statutFilter;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const nameA = a.nom.toLowerCase();
    const nameB = b.nom.toLowerCase();
    return sortOrder === "asc" ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
  });

  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentUsers = sortedUsers.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = async (userId) => {
    if (!userId) {
      alert('ID utilisateur invalide');
      return;
    }
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce client ?")) return;

    try {
      const response = await fetch(`http://localhost/back-taxi819/users/${userId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        alert("Client supprimé avec succès !");
        fetchUsers(); // refresh
      } else {
        alert(data.error || "Erreur lors de la suppression.");
      }
    } catch {
      alert("Erreur de connexion au serveur.");
    }
  };

  // Modification utilisateur (mise à jour)
  const handleUpdateUser = async (updatedUserData) => {
    if (!updatedUserData._id) {
      setLocalError('ID utilisateur manquant pour la mise à jour');
      return;
    }
    try {
      const response = await fetch(`http://localhost/back-taxi819/users/${updatedUserData._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUserData),
      });

      const data = await response.json();

      if (response.ok) {
        setLocalSuccess('Mise à jour réussie !');
        fetchUsers();
        setTimeout(() => setIsEditModalOpen(false), 1500);
      } else {
        setLocalError(data.error || 'Erreur lors de la mise à jour.');
      }
    } catch {
      setLocalError('Erreur réseau ou serveur.');
    }
  };

  const handleEditClick = (user) => {
    const id = getUserId(user);
    if (!id) {
      alert('Impossible de modifier cet utilisateur (ID manquant)');
      return;
    }
    setEditChauffeurData({
      _id: id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      tel: user.tel,
      statut: String(user.statut),
    });
    setIsEditModalOpen(true);
    setLocalError('');
    setLocalSuccess('');
  };

  const handleEditChauffeurChange = (e) => {
    setEditChauffeurData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // JSX (le même que dans ton code initial, en remplaçant les appels Redux par les states et fonctions locales)

  return (
    <div className="relative min-h-screen flex flex-col items-center bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800">
      {/* Header */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center px-4 md:px-8 mt-8 mb-4 gap-4">
        <div className="flex items-center gap-2 text-white text-2xl md:text-3xl">
          <UsersRound className="w-20 h-20 text-yellow-300" />
          <h1>Liste des clients</h1>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          style={{ backgroundColor: '#48abcd' }}
          className="hover:brightness-110 text-white px-4 py-2 rounded-md text-sm md:text-base font-semibold shadow flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4 text-white" />
          Ajouter client
        </button>
      </div>

      {/* Filtres */}
      <div className="w-full max-w-6xl px-4 md:px-8 mb-4 flex flex-col md:flex-row justify-between items-center gap-4 text-white">
        <div className="flex items-center gap-2">
          <label htmlFor="statutFilter">Statut:</label>
          <select
            id="statutFilter"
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
        <div className="flex items-center gap-2">
          <label htmlFor="sortOrder">Trier par nom:</label>
          <select
            id="sortOrder"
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
      <div className="w-full px-4 overflow-x-auto max-w-6xl">
        {isLoading ? (
          <p className="text-center text-white text-lg">Chargement des clients ...</p>
        ) : isError ? (
          <p className="text-center text-red-300 text-lg">Erreur: {message}</p>
        ) : currentUsers.length > 0 ? (
          <>
            <table className="min-w-full bg-white rounded-xl shadow text-sm">
              <thead>
                <tr className="bg-[#48abcd] text-white">
                  <th className="p-3 text-left">Nom</th>
                  <th className="p-3 text-left">Prénom</th>
                  <th className="p-3 text-left">Téléphone</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Statut</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((user, index) => (
                  <tr key={getUserId(user) || index} className="border-b hover:bg-gray-50">
                    <td className="p-3">{user.nom}</td>
                    <td className="p-3">{user.prenom}</td>
                    <td className="p-3">{user.tel}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.statut === '1' || user.statut === 1
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {user.statut === '1' || user.statut === 1 ? 'actif' : 'inactif'}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex justify-center items-center gap-2 flex-wrap">
                        <button
                          onClick={() => handleEditClick(user)}
                          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center"
                        >
                          <Edit className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(getUserId(user))}
                          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center"
                        >
                          <Trash className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 mt-6 text-white">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
              >
                Précédent
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`px-3 py-1 rounded ${
                    currentPage === index + 1
                      ? 'bg-yellow-400 text-black font-bold'
                      : 'bg-gray-600'
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
              >
                Suivant
              </button>
            </div>
          </>
        ) : (
          <p className="text-center py-4 text-white text-lg w-full">Aucun client trouvé.</p>
        )}
      </div>

      {/* Modales */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-center px-4"
            variants={{
              visible: { opacity: 1 },
              hidden: { opacity: 0 },
            }}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setIsAddModalOpen(false)}
          >
            <motion.div
              variants={{
                hidden: { y: "-30%", opacity: 0, scale: 0.95 },
                visible: {
                  y: "0%", opacity: 1, scale: 1,
                  transition: { type: "spring", stiffness: 300, damping: 25 }
                },
              }}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <AddClientModal onClose={() => setIsAddModalOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEditModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-center px-4"
            variants={{
              visible: { opacity: 1 },
              hidden: { opacity: 0 },
            }}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setIsEditModalOpen(false)}
          >
            <motion.div
              variants={{
                hidden: { y: "-30%", opacity: 0, scale: 0.95 },
                visible: {
                  y: "0%", opacity: 1, scale: 1,
                  transition: { type: "spring", stiffness: 300, damping: 25 }
                },
              }}
              initial="hidden"
              animate="visible"
              exit="hidden"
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

export default LUsers;
