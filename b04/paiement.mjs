const payer = (montant, telephone) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof montant !== 'number' || montant <= 0) {
                reject(new Error('Montant invalide'));
                return;
        }
            if (telephone.length !== 8 ||Number.isNaN(Number(telephone))) {
                reject(new Error('Numéro de téléphone invalide'));
                return;
        }
            resolve({statut: 'REUSSI', montant ,telephone, reference: `OM-${Date.now()}`});
    }, 2000);
});
};

async function principal() {
    try {
        const recu = await payer(6500, '70123456');
        console.log('Paiement réussi :', recu);

        const texte = JSON.stringify(recu);
        console.log('En JSON :', texte);

        const objet = JSON.parse(texte);
        console.log('Montant relu depuis le JSON :', objet.montant);

    } catch (erreur) {
        console.log('Échec :', erreur.message);
    }


    try {
        const recu = await payer(0, '70123456');
        console.log('Paiement réussi :', recu);
    } catch (erreur) {
        console.log('Échec :', erreur.message);
    }

    try {
        const recu = await payer(900, '7012');
        console.log('Paiement réussi :', recu);
    } catch (erreur) {
        console.log('Échec :', erreur.message);
    }
}

principal();