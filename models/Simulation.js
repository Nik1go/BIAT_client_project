const mongoose = require('mongoose');

// Modèle Simulation
// Sauvegarde l'historique d'une segmentation client
const simulationSchema = new mongoose.Schema({
    // Référence (jointure) vers le client évalué. 
    // Utilisation d'un ObjectId pur pour permettre un vrai `.populate('client')`
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client',
        required: true
    },

    // Référence (jointure) vers la règle qui a matché et attribué le segment
    regle_attribuee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RegleSegmentation',
        required: true
    },

    // Date de la simulation. Utilise Date.now par défaut au moment de l'insertion
    date_simulation: {
        type: Date,
        default: Date.now
    }
}, {
    // On conserve également timestamps au cas où l'on voudrait tracer des mises à jour de simulations
    timestamps: true
});

module.exports = mongoose.model('Simulation', simulationSchema);
