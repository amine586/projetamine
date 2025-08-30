import React, { useEffect, useState } from 'react';
import './Dashboard.css';  // Assurez-vous de créer ce fichier pour le style
import { Line } from 'react-chartjs-2';  // Importer le graphique
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';  // Importer Chart.js pour enregistrer les composants
import { RingLoader } from 'react-spinners';  // Importer un indicateur de chargement

// Enregistrer les composants nécessaires pour les graphiques
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  // Utilisation de useEffect pour récupérer les statistiques des emails
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/email-stats');
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des statistiques');
        }

        const data = await response.json();
        console.log('Données reçues:', data);  // Afficher les données reçues dans la console pour débogage
        setStats(data);  // Mettre à jour les statistiques avec les données reçues
      } catch (err) {
        setError(err.message);  // Gérer l'erreur
        console.error('Erreur lors de la récupération des statistiques:', err);
      }
    };

    fetchStats();
  }, []);

  // Configuration du graphique
  const data = {
    labels: ['Emails envoyés', 'Total abonnés'],  // Labels sur l'axe des X
    datasets: [
      {
        label: 'Statistiques',
        data: [
          stats?.totalEmails || 0,  // Si `stats` existe, afficher `totalEmails`, sinon afficher 0
          stats?.totalSubscribers || 0,  // Remplacer "totalOpened" par "totalSubscribers"
        ],
        borderColor: 'rgba(75,192,192,1)',  // Couleur de la ligne du graphique
        backgroundColor: 'rgba(75,192,192,0.2)',  // Couleur de fond sous la ligne
        fill: true,  // Remplir sous la ligne
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Tableau de Bord</h2>

      {/* Affichage des erreurs si elles existent */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Si les statistiques sont disponibles, afficher les cartes et le graphique */}
      {stats ? (
        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Emails envoyés</h3>
            <p>{stats.totalEmails || 0}</p>  {/* Affiche 0 si `totalEmails` est `null` */}
          </div>

          <div className="stat-card">
            <h3>Total abonnés</h3> {/* Remplacé "Total ouvertures" par "Total abonnés" */}
            <p>{stats.totalSubscribers || 0}</p>  {/* Affiche 0 si `totalSubscribers` est `null` */}
          </div>

          {/* Affichage du graphique des statistiques */}
          <div className="chart-container">
            <h3>Graphique des statistiques</h3>
            <Line
              data={data}
              options={{
                responsive: true,
                maintainAspectRatio: false,  // Permet au graphique de remplir l'espace
                scales: {
                  y: {
                    beginAtZero: true,  // Commence l'axe des Y à zéro
                    ticks: {
                      stepSize: 1,  // Définir l'incrément des valeurs sur l'axe Y
                    },
                  },
                },
              }}
            />
          </div>
        </div>
      ) : (
        // Affichage d'un indicateur de chargement si `stats` est encore `null`
        <div className="loading-spinner">
          <RingLoader color="#36d7b7" size={60} />
        </div>
      )}
    </div>
  );
}

export default Dashboard;
