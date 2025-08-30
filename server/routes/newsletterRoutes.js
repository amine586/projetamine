const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController'); // Vérifiez l'importation ici

// Route pour l'abonnement à la newsletter
router.post('/subscribe', newsletterController.subscribe);

// Route pour l'envoi de la newsletter
router.post('/send-newsletter', newsletterController.sendNewsletter);

// Route pour récupérer la liste des abonnés
router.get('/subscribers', newsletterController.getSubscribers);

// Route pour récupérer les statistiques des emails envoyés
router.get('/email-stats', newsletterController.getEmailStats);

// Route pour récupérer l'historique des emails envoyés
router.get('/email-history', newsletterController.getEmailHistory);

// Route pour mettre à jour un abonné
router.put('/update-subscriber/:id', newsletterController.updateSubscriber);  // Vérifiez cette ligne

// Route pour supprimer un abonné
router.delete('/delete-subscriber/:id', newsletterController.deleteSubscriber);

module.exports = router;
