const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ─────────────────────────────────────────────
// Moteur de règles (mock)
// ─────────────────────────────────────────────

function calculerSegmentation(data) {
    const revenus = parseFloat(data.revenus) || 0;
    const avoirs = parseFloat(data.avoirs) || 0;
    const ca = parseFloat(data.chiffreAffaires) || 0;
    const engagements = parseFloat(data.engagements) || 0;
    const age = parseInt(data.age) || 0;
    const typeClient = data.typeClient;

    let segment = '';
    let sousSegment = '';
    let couleur = '';
    let icone = '';
    let description = '';

    if (typeClient === 'Personne Morale') {
        // ── Règles Personne Morale ──
        if (ca > 5000 && avoirs > 500) {
            segment = 'Corporate Premium';
            sousSegment = 'Grande Entreprise';
            couleur = '#6366f1';
            icone = '🏛️';
            description = 'Client structurant à fort potentiel de PNB. Entreprise à chiffre d\'affaires élevé avec des avoirs significatifs. Éligible aux services de Cash Management, Trade Finance et aux lignes de crédit corporate. Un Chargé d\'Affaires dédié est recommandé.';
        } else if (ca > 1000 && avoirs > 100) {
            segment = 'Corporate';
            sousSegment = 'PME';
            couleur = '#8b5cf6';
            icone = '🏢';
            description = 'Petite ou Moyenne Entreprise avec une activité confirmée. Profil éligible aux produits de financement (crédit d\'exploitation, leasing) et aux solutions de gestion de trésorerie. Suivi régulier par un conseiller entreprise.';
        } else {
            segment = 'Micro-Entreprise';
            sousSegment = 'TPE';
            couleur = '#a78bfa';
            icone = '🏪';
            description = 'Très Petite Entreprise en phase de démarrage ou à faible volume. Offre adaptée : compte professionnel, TPE/monétique, et micro-crédit. Accompagnement via le réseau agence avec des solutions digitales simplifiées.';
        }
    } else if (typeClient === 'Professionnel') {
        // ── Règles Professionnel ──
        if (ca > 2000 && revenus > 5) {
            segment = 'Professionnel Premium';
            sousSegment = 'Profession Libérale - Haut Revenu';
            couleur = '#0ea5e9';
            icone = '💼';
            description = 'Professionnel à haut revenu avec une activité florissante. Profil à double potentiel (privé + professionnel). Éligible aux offres packagées premium, crédit habitat, épargne structurée et assurance vie. Relation privilégiée recommandée.';
        } else if (ca > 500) {
            segment = 'Professionnel';
            sousSegment = 'Activité établie';
            couleur = '#38bdf8';
            icone = '📋';
            description = 'Professionnel avec une activité stable et un chiffre d\'affaires confirmé. Candidat aux produits de financement professionnel, assurance multirisque et solutions de paiement. Suivi conseiller dédié en agence.';
        } else {
            segment = 'Professionnel';
            sousSegment = 'Activité émergente';
            couleur = '#7dd3fc';
            icone = '🌱';
            description = 'Professionnel en début d\'activité avec un potentiel de montée en gamme. Offre d\'accompagnement : compte pro, facilité de caisse, et conseil en structuration. À revoir dans 12 mois pour réévaluation du segment.';
        }
    } else {
        // ── Règles Particulier ──
        if (revenus > 10 && avoirs > 500) {
            segment = 'Banque Privée';
            sousSegment = 'Wealth Management';
            couleur = '#d97706';
            icone = '👑';
            description = 'Client fortuné nécessitant une gestion patrimoniale sur-mesure. Éligible aux services de Banque Privée : gestion sous mandat, OPCVM, conseil fiscal et successoral. Relation dédiée avec un Banquier Privé. Confidentialité et excellence de service requises.';
        } else if (revenus > 4 && avoirs > 100) {
            segment = 'Haut de Gamme';
            sousSegment = 'Affluent';
            couleur = '#059669';
            icone = '⭐';
            description = 'Client à revenus confortables et épargne significative. Profil Affluent éligible aux offres premium : carte Gold/Platinum, épargne diversifiée, crédit immobilier à conditions avantageuses. Conseil patrimonial recommandé pour fidélisation.';
        } else if (revenus > 2 && avoirs > 30) {
            segment = 'Bonne Gamme';
            sousSegment = 'Potentiel';
            couleur = '#0284c7';
            icone = '📈';
            description = 'Client au profil intermédiaire avec un potentiel d\'évolution vers le segment Affluent. Revenus et avoirs en croissance. Proposer des produits d\'épargne programmée, assurance vie et crédit à la consommation. À monitorer pour upgrade.';
        } else if (age < 30 && revenus > 0) {
            segment = 'Grand Public';
            sousSegment = 'Jeune Actif';
            couleur = '#7c3aed';
            icone = '🎓';
            description = 'Jeune client en début de carrière avec un potentiel de montée en gamme à moyen terme. Offre adaptée : pack jeune, carte prépayée/internationale, crédit études, et solutions digitales. Stratégie de fidélisation à long terme.';
        } else {
            segment = 'Grand Public';
            sousSegment = 'Standard';
            couleur = '#64748b';
            icone = '👤';
            description = 'Client au profil standard avec des revenus et avoirs limités. Offre de base : compte courant, carte de débit, virements et prélèvements. Orienter vers les canaux digitaux pour les opérations courantes. Potentiel de cross-selling modéré.';
        }
    }

    return { segment, sousSegment, couleur, icone, description };
}

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────

// Page formulaire
app.get('/', (req, res) => {
    res.render('formulaire');
});

// Traitement du formulaire
app.post('/simulation', (req, res) => {
    const data = req.body;
    const resultat = calculerSegmentation(data);

    res.render('resultat', {
        data,
        resultat
    });
});

// ─────────────────────────────────────────────
// Démarrage du serveur
// ─────────────────────────────────────────────

app.listen(PORT, () => {
    console.log(`\n  🏦  Simulateur de Segmentation Bancaire`);
    console.log(`  ─────────────────────────────────────`);
    console.log(`  → Serveur démarré sur http://localhost:${PORT}\n`);
});
