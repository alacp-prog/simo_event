import React, { useEffect, useState } from 'react';
import { Package, Plus, Edit, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AddCommandeModal from '../../Layout/private/component/AddCommandeForm';
import DetailCommandeModal from '../../Layout/private/component/DetailCommandeModal';

const ITEMS_PER_PAGE = 19;

// Fonctions utilitaires pour le filtre date
const isSameDay = (date1, date2) =>
  date1.getFullYear() === date2.getFullYear() &&
  date1.getMonth() === date2.getMonth() &&
  date1.getDate() === date2.getDate();

const isYesterday = (date) => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return isSameDay(date, yesterday);
};

const isInCurrentWeek = (date) => {
  const now = new Date();
  const firstDayOfWeek = new Date(now);
  firstDayOfWeek.setDate(now.getDate() - now.getDay());
  firstDayOfWeek.setHours(0, 0, 0, 0);
  const lastDayOfWeek = new Date(firstDayOfWeek);
  lastDayOfWeek.setDate(firstDayOfWeek.getDate() + 6);
  lastDayOfWeek.setHours(23, 59, 59, 999);
  return date >= firstDayOfWeek && date <= lastDayOfWeek;
};

const isInCurrentMonth = (date) => {
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth()
  );
};

const LCommende = () => {
  const [commandes, setCommandes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [message, setMessage] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCmd, setSelectedCmd] = useState(null);
  const [etatEditModalOpen, setEtatEditModalOpen] = useState(false);
  const [etatSelected, setEtatSelected] = useState(null);
  const [cmdToEdit, setCmdToEdit] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  // Filtres
  const [filterEtat, setFilterEtat] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterDateOption, setFilterDateOption] = useState('all');
  const [filterDateCustom, setFilterDateCustom] = useState('');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  const etatDetails = {
    0: { label: 'Annulée', color: 'bg-red-600', emoji: '🔴', tooltip: 'Commande annulée' },
    1: { label: 'En cours', color: 'bg-yellow-500', emoji: '🟡', tooltip: 'Commande en cours de traitement' },
    2: { label: 'Confirmée', color: 'bg-green-600', emoji: '🟢', tooltip: 'Commande confirmée' },
    3: { label: 'Terminée', color: 'bg-gray-600', emoji: '✅', tooltip: 'Commande terminée' },
  };

  const typeCommandeMap = {
    1: 'Demande taxi',
    2: 'Réservation taxi',
    3: 'Recharger la batterie',
    4: 'Déverrouiller ',
  };

  // Récupération des commandes depuis backend
  const fetchCommandes = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch('http://localhost/back-taxi819/commandes');
      const data = await response.json();
      if (!response.ok) {
        setIsError(true);
        setMessage(data.error || 'Erreur serveur');
      } else {
        setCommandes(data);
      }
    } catch (error) {
      setIsError(true);
      setMessage('Erreur réseau ou serveur');
      console.error('Erreur lors du fetch commandes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommandes();
  }, []);

  // Ouvre modal modifier état
  const openEtatEditModal = (cmd) => {
    setCmdToEdit(cmd);
    setEtatSelected(Number(cmd.etat));
    setEtatEditModalOpen(true);
  };

  // Sauvegarde état modifié
  const handleEtatSave = async () => {
    if (cmdToEdit && etatSelected !== null) {
      try {
        const response = await fetch(`http://localhost/back-taxi819/commandes/${cmdToEdit.commandeId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ etat: etatSelected }),
        });
        const result = await response.json();
        if (response.ok) {
          setCommandes((prev) =>
            prev.map((cmd) =>
              cmd.commandeId === cmdToEdit.commandeId ? { ...cmd, etat: etatSelected } : cmd
            )
          );
          setEtatEditModalOpen(false);
          setCmdToEdit(null);
        } else {
          alert('Erreur: ' + result.error);
        }
      } catch (error) {
        alert('Erreur réseau');
        console.error('Erreur réseau:', error);
      }
    }
  };

  // Filtrage des commandes
  const filteredCommandes = commandes.filter((cmd) => {
    const etatMatch = filterEtat === 'all' || parseInt(filterEtat, 10) === Number(cmd.etat);
    const typeMatch = filterType === 'all' || parseInt(filterType, 10) === Number(cmd.type_commande);

    let dateMatch = true;
    if (filterDateOption !== 'all') {
      const cmdDate = new Date(cmd.date_passation);
      const today = new Date();

      switch (filterDateOption) {
        case 'today':
          dateMatch = isSameDay(cmdDate, today);
          break;
        case 'yesterday':
          dateMatch = isYesterday(cmdDate);
          break;
        case 'week':
          dateMatch = isInCurrentWeek(cmdDate);
          break;
        case 'month':
          dateMatch = isInCurrentMonth(cmdDate);
          break;
        case 'other':
          if (filterDateCustom) {
            const filterDateObj = new Date(filterDateCustom);
            dateMatch = cmdDate.setHours(0, 0, 0, 0) === filterDateObj.setHours(0, 0, 0, 0);
          } else {
            dateMatch = true;
          }
          break;
        default:
          dateMatch = true;
      }
    }
    return etatMatch && typeMatch && dateMatch;
  });

  // Pagination
  const pageCount = Math.ceil(filteredCommandes.length / ITEMS_PER_PAGE);
  const paginatedCommandes = filteredCommandes.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const goToPage = (page) => {
    if (page < 1) page = 1;
    else if (page > pageCount) page = pageCount;
    setCurrentPage(page);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filterEtat, filterType, filterDateOption, filterDateCustom]);

  return (
    <div className="p-4 md:p-6 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 min-h-screen text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Package className="w-8 h-8" /> Liste des Commandes
        </h1>
        <button
          className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded shadow"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus className="inline-block mr-2" /> Ajouter commande
        </button>
      </div>

      {/* Filtres */}
      <div className="mb-4 flex flex-wrap gap-4 items-center">
        <div>
          <label htmlFor="filterEtat" className="mr-2 font-semibold text-white">
            Filtrer par état :
          </label>
          <select
            id="filterEtat"
            className="rounded p-2 text-black"
            value={filterEtat}
            onChange={(e) => setFilterEtat(e.target.value)}
          >
            <option value="all">Tous</option>
            {Object.entries(etatDetails).map(([key, val]) => (
              <option key={key} value={key}>
                {val.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filterType" className="mr-2 font-semibold text-white">
            Filtrer par type :
          </label>
          <select
            id="filterType"
            className="rounded p-2 text-black"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">Tous</option>
            {Object.entries(typeCommandeMap).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filterDateOption" className="mr-2 font-semibold text-white">
            Filtrer par date :
          </label>
          <select
            id="filterDateOption"
            className="rounded p-2 text-black"
            value={filterDateOption}
            onChange={(e) => setFilterDateOption(e.target.value)}
          >
            <option value="all">Toutes les dates</option>
            <option value="today">Aujourd’hui</option>
            <option value="yesterday">Hier</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="other">Autre date</option>
          </select>
          {filterDateOption === 'other' && (
            <input
              type="date"
              value={filterDateCustom}
              onChange={(e) => setFilterDateCustom(e.target.value)}
              className="ml-2 rounded p-2 text-black"
            />
          )}
        </div>

        <button
          className="ml-2 bg-gray-300 text-black px-3 py-1 rounded hover:bg-gray-400"
          onClick={() => {
            setFilterEtat('all');
            setFilterType('all');
            setFilterDateOption('all');
            setFilterDateCustom('');
          }}
          title="Réinitialiser les filtres"
        >
          Réinitialiser
        </button>
      </div>

      {/* Messages chargement / erreur */}
      {isLoading && <p>Chargement...</p>}
      {isError && <p className="text-red-300">Erreur : {message}</p>}

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border border-collapse border-gray-200 bg-white text-black text-sm md:text-base">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="border px-2 py-2 md:px-4">#</th>
              <th className="border px-2 py-2 md:px-4">Type</th>
              <th className="border px-2 py-2 md:px-4">Client</th>
              <th className="border px-2 py-2 md:px-4">Chauffeur</th>
              <th className="border px-2 py-2 md:px-4">Date passation</th>
              <th className="border px-2 py-2 md:px-4">État</th>
              <th className="border px-2 py-2 md:px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedCommandes.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center p-4">
                  Aucune commande trouvée.
                </td>
              </tr>
            )}

            {paginatedCommandes.map((cmd, index) => (
              <tr
                key={cmd.commandeId}
                className={index % 2 === 0 ? 'bg-gray-100' : ''}
              >
                <td className="border px-2 py-1 md:px-4">{cmd.commandeId}</td>
                <td className="border px-2 py-1 md:px-4">
                  {typeCommandeMap[cmd.type_commande] || 'Inconnu'}
                </td>
                <td className="border px-2 py-1 md:px-4">{cmd.clientName}</td>
                <td className="border px-2 py-1 md:px-4">{cmd.chauffeurName}</td>
                <td className="border px-2 py-1 md:px-4">
                  {new Date(cmd.date_passation).toLocaleString()}
                </td>
                <td className="border px-2 py-1 md:px-4">
                  <span
                    className={`inline-block px-2 py-1 rounded text-white text-xs md:text-sm cursor-default ${etatDetails[cmd.etat]?.color}`}
                    title={etatDetails[cmd.etat]?.tooltip}
                  >
                    {etatDetails[cmd.etat]?.emoji} {etatDetails[cmd.etat]?.label}
                  </span>
                </td>
                <td className="border px-2 py-1 md:px-4 text-center space-x-2">
                  <button
                    title="Détails"
                    onClick={() => {
                      setSelectedCmd(cmd);
                      setDetailModalOpen(true);
                    }}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Info />
                  </button>
                  <button
                    title="Modifier état"
                    onClick={() => openEtatEditModal(cmd)}
                    className="text-yellow-600 hover:text-yellow-800"
                  >
                    <Edit />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="mt-4 flex justify-center gap-2 flex-wrap">
          <button
            className="px-3 py-1 rounded bg-gray-300 hover:bg-gray-400 text-black"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Précédent
          </button>
          {[...Array(pageCount)].map((_, i) => (
            <button
              key={i}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-300 text-black hover:bg-gray-400'
              }`}
              onClick={() => goToPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="px-3 py-1 rounded bg-gray-300 hover:bg-gray-400 text-black"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === pageCount}
          >
            Suivant
          </button>
        </div>
      )}

      {/* Modal Ajout commande */}
<AnimatePresence>
  {isAddModalOpen && (
    <AddCommandeModal
      onClose={() => setIsAddModalOpen(false)}
      onRefresh={fetchCommandes} // ✅ NE PAS changer ce nom
    />
  )}
</AnimatePresence>

      {/* Modal modification état */}
      <AnimatePresence>
        {etatEditModalOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          >
            <div className="bg-white rounded p-6 max-w-sm w-full text-black">
              <h2 className="text-xl font-semibold mb-4">
                Modifier état commande #{cmdToEdit?.commandeId}
              </h2>
              <select
                value={etatSelected}
                onChange={(e) => setEtatSelected(Number(e.target.value))}
                className="w-full p-2 mb-4 border rounded"
              >
                {Object.entries(etatDetails).map(([key, val]) => (
                  <option key={key} value={key}>
                    {val.label}
                  </option>
                ))}
              </select>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setEtatEditModalOpen(false)}
                  className="px-4 py-2 rounded border border-gray-400 hover:bg-gray-200"
                >
                  Annuler
                </button>
                <button
                  onClick={handleEtatSave}
                  className="px-4 py-2 rounded bg-blue-700 text-white hover:bg-blue-800"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal détail commande */}
      <AnimatePresence>
        {detailModalOpen && selectedCmd && (
          <DetailCommandeModal
            selectedCmd={selectedCmd}
            onClose={() => {
              setDetailModalOpen(false);
              setSelectedCmd(null);
            }}
            etatDetails={etatDetails}
            typeCommandeMap={typeCommandeMap}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default LCommende;
