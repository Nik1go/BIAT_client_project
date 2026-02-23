const mongoose = require('mongoose');

// Modèle Client
// Représente les informations financières et professionnelles d'un client bancaire
const clientSchema = new mongoose.Schema({
    // L'identifiant (id_client) de la base de données relationnelle est remplacé par _id généré automatiquement par MongoDB

    // Type détaillé du client (Ex: "Particulier", "Professionnel", "Entreprise")
    type_client: { type: String, required: true },

    // Résident ou non-résident
    statut_residence: { type: String },

    // Âge du client
    age: { type: Number, min: 0 },

    // Moyenne Mensuelle des Mouvements (Revenus)
    revenus_mmm: { type: Number, default: 0 },

    // Total des avoirs Vue, Réglementée, Dépôt
    total_avoirs_vrd: { type: Number, default: 0 },

    // Chiffre d'Affaires de l'activité (pour les pros/entreprises)
    chiffre_affaires: { type: Number, default: 0 },

    // Total des engagements / crédits en cours
    engagements: { type: Number, default: 0 },

    // Libellé de la profession
    profession: { type: String },

    // Code catégorie du client (typé en String car il peut y avoir des "0" initiaux, ex: "07000")
    code_categorie_client: { type: String },

    // Code du secteur d'activité NAF/NACE (typé String)
    code_secteur_activite: { type: String },

    // Indicateur d'activité du client
    est_client_inactif: { type: Boolean, default: false }

}, {
    // Ajoute automatiquement createdAt et updatedAt
    timestamps: true
});

module.exports = mongoose.model('Client', clientSchema);
