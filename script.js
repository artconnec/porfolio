// ==================== MESSAGES ET INTERACTIONS ====================

/**
 * Affiche un message de bienvenue interactif
 */
function afficherMessage() {
    // Créer une modal/alerte personnalisée
    const message = `
    🎉 Bienvenue! 🎉
    
    Merci d'avoir cliqué sur le bouton!
    
    Vous explorez maintenant ma page personnelle.
    Découvrez mes passions et n'hésitez pas à me contacter.
    
    Amusez-vous bien! 😊
    `;
    
    // Option 1: Utiliser alert (simple)
    alert(message);
    
    // Option 2: Afficher un message dans la console
    console.log('%c🌟 MERCI DE VOTRE VISITE! 🌟', 'font-size: 20px; color: #6366f1; font-weight: bold;');
    console.log('%cVous explorez ma page personnelle', 'font-size: 14px; color: #64748b;');
    
    // Ajouter un effet visuel au bouton
    const button = event.target;
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 100);
}

/**
 * Redirige vers la page CV
 */
function afficherCv() {
    window.location.href = 'cv.html';
}

/**
 * Affiche l'adresse email
 */
function afficherEmail() {
    const email = 'kouakou1.djaha@.edu.ci';
    const message = `Envoyez-moi un email à:\n\n${email}\n\nJ'attends votre message avec impatience!`;
    alert(message);
    
    // Copier l'email au presse-papiers (optionnel)
    copierAuPressePapiers(email);
}

/**
 * Affiche une surprise amusante
 */
function afficherSurprise() {
    const surprises = [
        'Surprise! Vous êtes formidable!',
        'Vous avez du potentiel illimité!',
        'Chaque jour est une nouvelle opportunité!',
        'Continuez comme ça, vous êtes sur la bonne voie!',
        'Vos rêves sont à portée de main!',
        'Vous faites une différence dans ce monde!',
        'Votre détermination est inspirante!',
        'Vous êtes une perle rare!',
        'Vous êtes un super-héros!',
        'La vie est une belle aventure!',
        'Préparez-vous pour des choses incroyables!',
        'Chaque moment compte!'
    ];
    
    // Sélectionner une surprise aléatoire
    const surprise = surprises[Math.floor(Math.random() * surprises.length)];
    alert(surprise);
    
    // Créer un effet confettis simple
    creerConfettis();
}

/**
 * Copie du texte au presse-papiers
 */
function copierAuPressePapiers(texte) {
    navigator.clipboard.writeText(texte).then(() => {
        console.log('Email copié au presse-papiers!');
    }).catch(() => {
        console.log('Email: ' + texte);
    });
}

/**
 * Crée un effet de confettis simple
 */
function creerConfettis() {
    const couleurs = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = couleurs[Math.floor(Math.random() * couleurs.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        // Animer la chute du confetti
        const vitesse = Math.random() * 3 + 2;
        const duree = Math.random() * 2000 + 2000;
        
        let position = 0;
        const interval = setInterval(() => {
            position += vitesse;
            confetti.style.top = position + 'px';
            confetti.style.opacity = 1 - (position / window.innerHeight);
            
            if (position > window.innerHeight) {
                confetti.remove();
                clearInterval(interval);
            }
        }, 10);
    }
}

// ==================== ÉVÉNEMENTS DE PAGE ====================

/**
 * Initialiser la page au chargement
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('%c Page Personnelle Chargée!', 'font-size: 16px; color: #10b981; font-weight: bold;');
    
    // Ajouter des événements aux boutons
    const boutons = document.querySelectorAll('button');
    boutons.forEach(bouton => {
        bouton.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Ajouter une animation au défilement
    ajouterAnimationDefilement();
    
    // Afficher un message de bienvenue dans la console
    afficherMessageConsole();
});

/**
 * Ajoute une animation lors du défilement de la page
 */
function ajouterAnimationDefilement() {
    const cards = document.querySelectorAll('.about-card, .highlight-item');
    
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, options);
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

/**
 * Affiche un message stylisé dans la console
 */
function afficherMessageConsole() {
    console.clear();
    console.log(`
    %c╔════════════════════════════════════════════╗
    ║  Bienvenue sur Ma Page Personnelle!     ║
    ║                                            ║
    ║  Merci de votre visite!                    ║
    ║  N'hésitez pas à explorer et à interagir   ║
    ║  avec les éléments de la page            ║
    ╚════════════════════════════════════════════╝
    `, 'color: #6366f1; font-weight: bold; font-size: 12px;');
}

/**
 * Ajouter des curseurs animés sur les liens
 */
document.addEventListener('mousemove', function(e) {
    const links = document.querySelectorAll('a, button');
    links.forEach(link => {
        const rect = link.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Optionnel: Ajouter un effet de glow si souhaité
    });
});

// ==================== SCROLL SMOOTH NAVIGATION ====================

/**
 * Gère la navigation lisse vers les sections
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==================== DÉTECTION DE THÈME ====================

/**
 * Détecte et applique le thème sombre si préféré
 */
function initialiserTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (prefersDark.matches) {
        console.log(' Mode sombre détecté');
        // Vous pouvez appliquer des styles sombres ici
    } else {
        console.log(' Mode clair détecté');
    }
}

// Appeler à l'initialisation
initialiserTheme();

// ==================== GESTION DES ERREURS ====================

window.addEventListener('error', function(e) {
    console.error('Une erreur est survenue:', e.message);
});

// ==================== ANALYTICS SIMPLE ====================

/**
 * Enregistre les clics sur les boutons pour tracker l'engagement
 */
function trackerClics() {
    document.querySelectorAll('button').forEach(bouton => {
        bouton.addEventListener('click', function() {
            const nomBouton = this.textContent.trim();
            console.log(`Utilisateur a cliqué sur: "${nomBouton}"`);
        });
    });
}

trackerClics();
