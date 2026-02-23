const mongoose = require('mongoose');

// Modèle RegleSegmentation
// Liste toutes les règles métier qui déterminent le segment d'un client
const regleSegmentationSchema = new mongoose.Schema({
    // Univers de marché principal (Ex: "Détail", "Corporate")
    univers_marche: { type: String, required: true },

    // Marché (Ex: "Professionnels", "Privé")
    marche: { type: String, required: true },

    // Segment final attribué si la règle est validée
    segment: { type: String, required: true },

    // Sous-segment optionnel
    sous_segment: { type: String },

    // Plage d'âge pour que la règle s'applique
    age_min: { type: Number, default: 0 },
    age_max: { type: Number, default: 999 },

    // Seuils financiers minimaux requis
    seuil_revenus_min: { type: Number, default: 0 },
    seuil_avoirs_min: { type: Number, default: 0 },

    // Les listes INCLUSES / EXCLUSES sont typées de façon native en Array de Strings
    // Cela permet d'utiliser des opérateurs MongoDB performants comme le $in ou $nin
    categories_incluses: [{ type: String }],

    secteurs_inclus: [{ type: String }],
    secteurs_exclus: [{ type: String }],

    // Autres critères spécifiques (utilise Mixed pour stocker un objet structuré souple s'il y en a)
    // Permet de stocker n'importe quelle structure JSON propre
    autres_criteres: { type: mongoose.Schema.Types.Mixed, default: {} }

}, {
    // Ajoute automatiquement createdAt et updatedAt
    timestamps: true
});

module.exports = mongoose.model('RegleSegmentation', regleSegmentationSchema);
