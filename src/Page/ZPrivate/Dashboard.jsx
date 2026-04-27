import React, { useEffect, useState } from 'react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    chauffeurs: 0,
    clients: 0,
    commandes: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const clientsRes = await fetch('http://localhost/back-taxi819/users/countClients');
        const clientsData = await clientsRes.json();

        const chauffeursRes = await fetch('http://localhost/back-taxi819/users/countChauffeurs');
        const chauffeursData = await chauffeursRes.json();

        const commandesRes = await fetch('http://localhost/back-taxi819/commandes/count');
        const commandesData = await commandesRes.json();

        setStats({
          chauffeurs: chauffeursData.total_chauffeurs || 0,
          clients: clientsData.total_clients || 0,
          commandes: commandesData.total_commandes || 0,
        });
      } catch (error) {
        console.error("Erreur lors de la récupération des statistiques :", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-6 px-4">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:justify-between md:items-center mb-10">
          <h2 className="font-bold text-3xl md:text-4xl text-center md:text-left">
            Bienvenue sur le tableau de bord
          </h2>
          <div className="flex flex-wrap gap-4 items-center justify-center md:justify-end w-full md:w-auto">
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Chauffeurs */}
          <div className="bg-white rounded-2xl p-6 shadow flex flex-col">
            <div className="text-blue-700 text-base sm:text-lg mb-2 font-semibold">
              Nombre des Chauffeurs
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-blue-900">
              {stats.chauffeurs}
            </div>
            <div className="text-blue-600 text-sm mt-auto">
              Actifs <span className="text-green-500 font-bold">+10%</span>
            </div>
          </div>

          {/* Clients */}
          <div className="bg-white rounded-2xl p-6 shadow flex flex-col">
            <div className="text-blue-700 text-base sm:text-lg mb-2 font-semibold">
              Nombre des Clients
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-blue-900">
              {stats.clients}
            </div>
            <div className="text-blue-600 text-sm mt-auto">
              Nouveaux ce mois <span className="text-green-500 font-bold">+15%</span>
            </div>
          </div>

          {/* Commandes */}
          <div className="bg-white rounded-2xl p-6 shadow flex flex-col">
            <div className="text-blue-700 text-base sm:text-lg mb-2 font-semibold">
              Nombre des Commandes
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-blue-900">
              {stats.commandes}
            </div>
            <div className="text-blue-600 text-sm mt-auto">
              Traitées <span className="text-green-500 font-bold">+8%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
