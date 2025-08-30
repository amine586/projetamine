import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import NewsletterForm from './components/NewsletterForm';
import SendNewsletter from './components/SendNewsletter';
import SubscriberList from './components/SubscriberList';
import Dashboard from './components/Dashboard';  // Importer le composant Dashboard
import EmailHistory from './components/EmailHistory';  // Importer le composant EmailHistory
import GenerateContent from './components/GenerateContent';  // Importer le composant GenerateContent
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Gestion de Newsletter</h1>
          <p>Abonnez-vous à notre newsletter ou envoyez-la à vos abonnés</p>
        </header>

        <nav>
          <Link to="/newsletter" className="nav-button">Formulaire d'abonnement</Link>
          <Link to="/send-newsletter" className="nav-button">Envoyer la newsletter</Link>
          <Link to="/subscribers" className="nav-button">Liste des abonnés</Link>
          <Link to="/dashboard" className="nav-button">Tableau de bord</Link> 
          <Link to="/email-history" className="nav-button">Historique des Envois</Link> 
          <Link to="/generate-content" className="nav-button">Générer du Contenu GPT-4</Link>  {/* Nouveau lien */}
        </nav>

        <Routes>
          <Route path="/newsletter" element={<NewsletterForm />} />
          <Route path="/send-newsletter" element={<SendNewsletter />} />
          <Route path="/subscribers" element={<SubscriberList />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/email-history" element={<EmailHistory />} />
          <Route path="/generate-content" element={<GenerateContent />} /> {/* Nouvelle route */}
          <Route path="/" element={<h2>Bienvenue sur la page d'accueil</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
