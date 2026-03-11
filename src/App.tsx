import { useState, useEffect, useCallback } from 'react';

// ═══════════════════════════════════════════════════════
// DONNÉES PAR DÉFAUT
// ═══════════════════════════════════════════════════════

const PIECES_DEFAULT = [
  {
    id: 'salon1',
    nom: 'Salon principal',
    emoji: '🛋️',
    couleur: '#FF6B6B',
    responsable: 'moi',
  },
  {
    id: 'salon2',
    nom: 'Salon secondaire',
    emoji: '📺',
    couleur: '#FF8E53',
    responsable: 'moi',
  },
  {
    id: 'cuisine',
    nom: 'Cuisine',
    emoji: '🍳',
    couleur: '#FFD93D',
    responsable: 'elle',
  },
  {
    id: 'sdb',
    nom: 'Salle de bain',
    emoji: '🛁',
    couleur: '#6BCB77',
    responsable: 'partage',
  },
  {
    id: 'wc',
    nom: 'WC',
    emoji: '🚽',
    couleur: '#4D96FF',
    responsable: 'partage',
  },
  {
    id: 'chambre1',
    nom: 'Chambre principale',
    emoji: '🛏️',
    couleur: '#C77DFF',
    responsable: 'partage',
  },
  {
    id: 'chambre2',
    nom: 'Chambre enfant 1',
    emoji: '🧸',
    couleur: '#FF6BB5',
    responsable: 'elle',
  },
  {
    id: 'chambre3',
    nom: 'Chambre enfant 2',
    emoji: '🎨',
    couleur: '#FF9A3C',
    responsable: 'elle',
  },
  {
    id: 'balcon',
    nom: 'Balcon',
    emoji: '🌿',
    couleur: '#06D6A0',
    responsable: 'moi',
  },
  {
    id: 'loggia',
    nom: 'Loggia',
    emoji: '☀️',
    couleur: '#FFB347',
    responsable: 'moi',
  },
  {
    id: 'buanderie',
    nom: 'Buanderie',
    emoji: '🧺',
    couleur: '#A8DADC',
    responsable: 'elle',
  },
];

const TACHES_DEFAULT = [
  // QUOTIDIEN
  {
    id: 't1',
    nom: 'Ranger les jouets',
    pieceId: 'salon1',
    frequence: 'quotidien',
    responsable: 'moi',
    actif: true,
  },
  {
    id: 't2',
    nom: 'Essuyer la table après repas',
    pieceId: 'salon1',
    frequence: 'quotidien',
    responsable: 'moi',
    actif: true,
  },
  {
    id: 't3',
    nom: 'Faire la vaisselle',
    pieceId: 'cuisine',
    frequence: 'quotidien',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't4',
    nom: 'Essuyer les plans de travail',
    pieceId: 'cuisine',
    frequence: 'quotidien',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't5',
    nom: 'Passer un coup de balai cuisine',
    pieceId: 'cuisine',
    frequence: 'quotidien',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't6',
    nom: 'Rincer le lavabo',
    pieceId: 'sdb',
    frequence: 'quotidien',
    responsable: 'partage',
    actif: true,
  },
  // HEBDOMADAIRE
  {
    id: 't7',
    nom: "Passer l'aspirateur",
    pieceId: 'salon1',
    frequence: 'hebdo',
    responsable: 'moi',
    actif: true,
  },
  {
    id: 't8',
    nom: "Passer l'aspirateur",
    pieceId: 'salon2',
    frequence: 'hebdo',
    responsable: 'moi',
    actif: true,
  },
  {
    id: 't9',
    nom: 'Nettoyer les plaques',
    pieceId: 'cuisine',
    frequence: 'hebdo',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't10',
    nom: 'Laver le sol cuisine',
    pieceId: 'cuisine',
    frequence: 'hebdo',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't11',
    nom: 'Nettoyer la douche',
    pieceId: 'sdb',
    frequence: 'hebdo',
    responsable: 'partage',
    actif: true,
  },
  {
    id: 't12',
    nom: 'Nettoyer les WC',
    pieceId: 'wc',
    frequence: 'hebdo',
    responsable: 'partage',
    actif: true,
  },
  {
    id: 't13',
    nom: 'Changer les draps enfants',
    pieceId: 'chambre2',
    frequence: 'hebdo',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't14',
    nom: 'Faire une lessive',
    pieceId: 'buanderie',
    frequence: 'hebdo',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't15',
    nom: 'Étendre et ranger le linge',
    pieceId: 'buanderie',
    frequence: 'hebdo',
    responsable: 'elle',
    actif: true,
  },
  // MENSUEL
  {
    id: 't16',
    nom: 'Nettoyer le frigo',
    pieceId: 'cuisine',
    frequence: 'mensuel',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't17',
    nom: 'Détartrer la douche',
    pieceId: 'sdb',
    frequence: 'mensuel',
    responsable: 'partage',
    actif: true,
  },
  {
    id: 't18',
    nom: 'Passer la serpillière salon',
    pieceId: 'salon1',
    frequence: 'mensuel',
    responsable: 'moi',
    actif: true,
  },
  {
    id: 't19',
    nom: 'Nettoyer le balcon',
    pieceId: 'balcon',
    frequence: 'mensuel',
    responsable: 'moi',
    actif: true,
  },
  // OCCASIONNEL
  {
    id: 't20',
    nom: 'Faire les vitres',
    pieceId: 'salon1',
    frequence: 'occasionnel',
    responsable: 'moi',
    actif: true,
  },
  {
    id: 't21',
    nom: 'Laver les rideaux',
    pieceId: 'chambre1',
    frequence: 'occasionnel',
    responsable: 'partage',
    actif: true,
  },
  {
    id: 't22',
    nom: 'Désinfecter le four',
    pieceId: 'cuisine',
    frequence: 'occasionnel',
    responsable: 'elle',
    actif: true,
  },
  {
    id: 't23',
    nom: 'Nettoyer la loggia',
    pieceId: 'loggia',
    frequence: 'occasionnel',
    responsable: 'moi',
    actif: true,
  },
  {
    id: 't24',
    nom: 'Vider et nettoyer les placards',
    pieceId: 'cuisine',
    frequence: 'occasionnel',
    responsable: 'elle',
    actif: true,
  },
];

const FREQUENCES = [
  { id: 'quotidien', label: 'Quotidien', emoji: '🌅', jours: 1 },
  { id: 'hebdo', label: 'Hebdomadaire', emoji: '📅', jours: 7 },
  { id: 'mensuel', label: 'Mensuel', emoji: '🗓️', jours: 30 },
  { id: 'occasionnel', label: 'Occasionnel', emoji: '✨', jours: null },
];

const RESPONSABLES = [
  { id: 'moi', label: 'Moi', emoji: '👨', couleur: '#4D96FF' },
  { id: 'elle', label: 'Elle', emoji: '👩', couleur: '#FF6BB5' },
  { id: 'partage', label: 'Partagé', emoji: '🤝', couleur: '#6BCB77' },
];

// ═══════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════

const today = () => new Date().toDateString();

const joursDepuis = (dateStr) => {
  if (!dateStr) return 999;
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

const estEnRetard = (tache, historique) => {
  const freq = FREQUENCES.find((f) => f.id === tache.frequence);
  if (!freq || !freq.jours) return false;
  const derniere = historique[tache.id];
  return joursDepuis(derniere) >= freq.jours;
};

const confetti = (x, y) => {
  const colors = [
    '#FF6B6B',
    '#FFD93D',
    '#6BCB77',
    '#4D96FF',
    '#C77DFF',
    '#FF6BB5',
  ];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed; width:8px; height:8px; border-radius:50%;
      background:${colors[i % colors.length]};
      left:${x}px; top:${y}px; pointer-events:none; z-index:9999;
      animation: confetti-fly 0.8s ease-out forwards;
      --dx: ${(Math.random() - 0.5) * 120}px;
      --dy: ${(Math.random() - 0.5) * 120}px;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
};

// ═══════════════════════════════════════════════════════
// COMPOSANTS UI
// ═══════════════════════════════════════════════════════

const Badge = ({ children, color }) => (
  <span
    style={{
      background: color + '22',
      color,
      border: `1px solid ${color}44`,
      borderRadius: 20,
      padding: '2px 10px',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 0.5,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const Avatar = ({ responsable }) => {
  const r = RESPONSABLES.find((x) => x.id === responsable);
  if (!r) return null;
  return (
    <span
      style={{
        background: r.couleur + '22',
        color: r.couleur,
        borderRadius: 20,
        padding: '2px 8px',
        fontSize: 11,
        fontWeight: 700,
        border: `1px solid ${r.couleur}44`,
      }}
    >
      {r.emoji} {r.label}
    </span>
  );
};

// ═══════════════════════════════════════════════════════
// COMPOSANT PRINCIPAL
// ═══════════════════════════════════════════════════════

export default function MenageFlow() {
  const [pieces, setPieces] = useState(PIECES_DEFAULT);
  const [taches, setTaches] = useState(TACHES_DEFAULT);
  const [historique, setHistorique] = useState({}); // { tacheId: dateString }
  const [vue, setVue] = useState('aujourd'); // aujourd | pieces | toutes | config
  const [pieceActive, setPieceActive] = useState(null);
  const [profil, setProfil] = useState('moi'); // moi | elle | tous
  const [confettiAnim, setConfettiAnim] = useState(null);
  const [showAddTache, setShowAddTache] = useState(false);
  const [showEditPiece, setShowEditPiece] = useState(null);
  const [newTache, setNewTache] = useState({
    nom: '',
    pieceId: pieces[0].id,
    frequence: 'hebdo',
    responsable: 'moi',
  });
  const [celebrationTache, setCelebrationTache] = useState(null);

  // Persistance
  useEffect(() => {
    const saved = localStorage.getItem('menageflow_v1');
    if (saved) {
      try {
        const d = JSON.parse(saved);
        if (d.pieces) setPieces(d.pieces);
        if (d.taches) setTaches(d.taches);
        if (d.historique) setHistorique(d.historique);
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'menageflow_v1',
      JSON.stringify({ pieces, taches, historique })
    );
  }, [pieces, taches, historique]);

  // Cocher une tâche
  const cocherTache = useCallback((tacheId, e) => {
    const rect = e?.currentTarget?.getBoundingClientRect?.();
    if (rect) confetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setCelebrationTache(tacheId);
    setTimeout(() => setCelebrationTache(null), 600);
    setHistorique((h) => ({ ...h, [tacheId]: new Date().toISOString() }));
  }, []);

  // Tâches d'aujourd'hui filtrées
  const tachesAujourd = taches.filter((t) => {
    if (!t.actif) return false;
    if (t.frequence === 'occasionnel') return false;
    const freq = FREQUENCES.find((f) => f.id === t.frequence);
    if (!freq) return false;
    const jours = joursDepuis(historique[t.id]);
    return jours >= freq.jours;
  });

  const tachesFiltrees = (liste) => {
    if (profil === 'tous') return liste;
    return liste.filter(
      (t) => t.responsable === profil || t.responsable === 'partage'
    );
  };

  const tachesEnRetard = tachesAujourd.filter((t) => {
    const jours = joursDepuis(historique[t.id]);
    const freq = FREQUENCES.find((f) => f.id === t.frequence);
    return freq && jours >= freq.jours * 1.5;
  });

  const faitAujourd = taches.filter((t) => {
    const d = historique[t.id];
    return d && new Date(d).toDateString() === today();
  }).length;

  // Ajouter tâche
  const ajouterTache = () => {
    if (!newTache.nom.trim()) return;
    const t = { ...newTache, id: 't_' + Date.now(), actif: true };
    setTaches((prev) => [...prev, t]);
    setNewTache({
      nom: '',
      pieceId: pieces[0].id,
      frequence: 'hebdo',
      responsable: 'moi',
    });
    setShowAddTache(false);
  };

  const supprimerTache = (id) =>
    setTaches((prev) => prev.filter((t) => t.id !== id));

  const changerResponsablePiece = (pieceId, responsable) => {
    setPieces((prev) =>
      prev.map((p) => (p.id === pieceId ? { ...p, responsable } : p))
    );
    setTaches((prev) =>
      prev.map((t) => (t.pieceId === pieceId ? { ...t, responsable } : t))
    );
  };

  const demarrerOccasionnel = (tacheId) => {
    setHistorique((h) => {
      const nouvel = { ...h };
      delete nouvel[tacheId];
      return nouvel;
    });
  };

  // ── RENDU CARTE TÂCHE ──
  const CarteTache = ({ tache, showPiece = false }) => {
    const piece = pieces.find((p) => p.id === tache.pieceId);
    const freq = FREQUENCES.find((f) => f.id === tache.frequence);
    const faite =
      historique[tache.id] &&
      new Date(historique[tache.id]).toDateString() === today();
    const retard = estEnRetard(tache, historique) && !faite;
    const celebration = celebrationTache === tache.id;

    return (
      <div
        style={{
          background: faite ? '#f0fff4' : retard ? '#fff5f5' : 'white',
          border: `2px solid ${
            faite ? '#6BCB77' : retard ? '#FF6B6B' : '#f0f0f0'
          }`,
          borderRadius: 16,
          padding: '14px 16px',
          marginBottom: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          transition: 'all 0.3s',
          opacity: faite ? 0.7 : 1,
          transform: celebration ? 'scale(1.03)' : 'scale(1)',
          boxShadow: retard
            ? '0 2px 12px #FF6B6B33'
            : faite
            ? '0 2px 8px #6BCB7733'
            : '0 2px 8px #0001',
        }}
      >
        {/* Bouton cocher */}
        <button
          onClick={(e) => !faite && cocherTache(tache.id, e)}
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: 'none',
            cursor: faite ? 'default' : 'pointer',
            background: faite
              ? '#6BCB77'
              : retard
              ? '#FF6B6B22'
              : piece?.couleur + '22',
            color: faite ? 'white' : piece?.couleur,
            fontSize: 18,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            transform: celebration ? 'rotate(360deg) scale(1.3)' : 'none',
          }}
        >
          {faite ? '✓' : piece?.emoji || '○'}
        </button>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              fontSize: 15,
              color: faite ? '#888' : '#1a1a1a',
              textDecoration: faite ? 'line-through' : 'none',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {tache.nom}
          </div>
          <div
            style={{
              display: 'flex',
              gap: 6,
              flexWrap: 'wrap',
              marginTop: 4,
              alignItems: 'center',
            }}
          >
            {showPiece && piece && (
              <Badge color={piece.couleur}>
                {piece.emoji} {piece.nom}
              </Badge>
            )}
            <Badge
              color={
                freq?.id === 'quotidien'
                  ? '#FF8E53'
                  : freq?.id === 'hebdo'
                  ? '#4D96FF'
                  : freq?.id === 'mensuel'
                  ? '#C77DFF'
                  : '#888'
              }
            >
              {freq?.emoji} {freq?.label}
            </Badge>
            <Avatar responsable={tache.responsable} />
            {retard && <Badge color="#FF6B6B">⚠️ En retard</Badge>}
            {tache.frequence === 'occasionnel' && (
              <button
                onClick={() => demarrerOccasionnel(tache.id)}
                style={{
                  background: '#FF6B6B22',
                  color: '#FF6B6B',
                  border: '1px solid #FF6B6B44',
                  borderRadius: 20,
                  padding: '2px 10px',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                ▶ Lancer
              </button>
            )}
          </div>
        </div>

        <button
          onClick={() => supprimerTache(tache.id)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#ccc',
            fontSize: 16,
            padding: 4,
            flexShrink: 0,
          }}
        >
          🗑️
        </button>
      </div>
    );
  };

  // ── VUES ──
  const VueAujourdhui = () => {
    const liste = tachesFiltrees(tachesAujourd);
    const urgentes = liste.filter((t) => {
      const jours = joursDepuis(historique[t.id]);
      const freq = FREQUENCES.find((f) => f.id === t.frequence);
      return freq && jours >= freq.jours * 1.5;
    });
    const normales = liste.filter((t) => !urgentes.includes(t));
    const faites = taches.filter(
      (t) =>
        historique[t.id] &&
        new Date(historique[t.id]).toDateString() === today()
    );

    return (
      <div>
        {/* Score du jour */}
        <div
          style={{
            background:
              'linear-gradient(135deg, #FF6B6B, #FFD93D, #6BCB77, #4D96FF)',
            borderRadius: 20,
            padding: '20px 24px',
            marginBottom: 24,
            color: 'white',
            boxShadow: '0 8px 32px #FF6B6B44',
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              opacity: 0.9,
              marginBottom: 4,
            }}
          >
            ✨ Aujourd'hui
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1 }}>
            {faites.length}
          </div>
          <div style={{ fontSize: 14, opacity: 0.9 }}>
            tâche{faites.length !== 1 ? 's' : ''} accomplie
            {faites.length !== 1 ? 's' : ''} 🎉
          </div>
          {liste.length > 0 && (
            <div
              style={{
                marginTop: 12,
                background: '#ffffff33',
                borderRadius: 10,
                height: 8,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  background: 'white',
                  borderRadius: 10,
                  width: `${Math.min(
                    100,
                    (faites.length / (faites.length + liste.length)) * 100
                  )}%`,
                  transition: 'width 0.5s',
                }}
              />
            </div>
          )}
        </div>

        {urgentes.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: '#FF6B6B',
                marginBottom: 10,
                letterSpacing: 1,
              }}
            >
              🔴 URGENT — À faire maintenant
            </div>
            {urgentes.map((t) => (
              <CarteTache key={t.id} tache={t} showPiece />
            ))}
          </div>
        )}

        {normales.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: '#4D96FF',
                marginBottom: 10,
                letterSpacing: 1,
              }}
            >
              📋 À faire aujourd'hui
            </div>
            {normales.map((t) => (
              <CarteTache key={t.id} tache={t} showPiece />
            ))}
          </div>
        )}

        {liste.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              background: '#f0fff4',
              borderRadius: 20,
              border: '2px dashed #6BCB77',
            }}
          >
            <div style={{ fontSize: 48 }}>🎉</div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 18,
                color: '#6BCB77',
                marginTop: 8,
              }}
            >
              Tout est propre !
            </div>
            <div style={{ color: '#888', marginTop: 4 }}>
              Profite de ta journée 😊
            </div>
          </div>
        )}

        {/* Tâches occasionnelles */}
        <div style={{ marginTop: 24 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: '#888',
              marginBottom: 10,
              letterSpacing: 1,
            }}
          >
            ✨ TÂCHES OCCASIONNELLES
          </div>
          {tachesFiltrees(
            taches.filter((t) => t.actif && t.frequence === 'occasionnel')
          ).map((t) => (
            <CarteTache key={t.id} tache={t} showPiece />
          ))}
        </div>
      </div>
    );
  };

  const VuePieces = () => (
    <div>
      {pieceActive ? (
        <div>
          <button
            onClick={() => setPieceActive(null)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#4D96FF',
              fontWeight: 700,
              fontSize: 14,
              marginBottom: 16,
              padding: 0,
            }}
          >
            ← Retour aux pièces
          </button>
          {(() => {
            const piece = pieces.find((p) => p.id === pieceActive);
            const tachesPiece = tachesFiltrees(
              taches.filter((t) => t.pieceId === pieceActive && t.actif)
            );
            return (
              <div>
                <div
                  style={{
                    background: piece.couleur,
                    borderRadius: 20,
                    padding: '20px 24px',
                    marginBottom: 20,
                    color: 'white',
                    boxShadow: `0 8px 24px ${piece.couleur}66`,
                  }}
                >
                  <div style={{ fontSize: 32 }}>{piece.emoji}</div>
                  <div style={{ fontSize: 24, fontWeight: 900, marginTop: 4 }}>
                    {piece.nom}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      display: 'flex',
                      gap: 8,
                      flexWrap: 'wrap',
                    }}
                  >
                    {RESPONSABLES.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => changerResponsablePiece(piece.id, r.id)}
                        style={{
                          background:
                            piece.responsable === r.id ? 'white' : '#ffffff33',
                          color:
                            piece.responsable === r.id
                              ? piece.couleur
                              : 'white',
                          border: 'none',
                          borderRadius: 20,
                          padding: '6px 14px',
                          fontWeight: 700,
                          fontSize: 13,
                          cursor: 'pointer',
                        }}
                      >
                        {r.emoji} {r.label}
                      </button>
                    ))}
                  </div>
                </div>
                {tachesPiece.length === 0 ? (
                  <div
                    style={{ textAlign: 'center', color: '#888', padding: 32 }}
                  >
                    Aucune tâche pour cette pièce
                  </div>
                ) : (
                  tachesPiece.map((t) => <CarteTache key={t.id} tache={t} />)
                )}
              </div>
            );
          })()}
        </div>
      ) : (
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}
        >
          {pieces.map((piece) => {
            const tachesPiece = taches.filter(
              (t) => t.pieceId === piece.id && t.actif
            );
            const enRetard = tachesPiece.filter((t) =>
              estEnRetard(t, historique)
            ).length;
            const faitesAuj = tachesPiece.filter(
              (t) =>
                historique[t.id] &&
                new Date(historique[t.id]).toDateString() === today()
            ).length;
            return (
              <button
                key={piece.id}
                onClick={() => setPieceActive(piece.id)}
                style={{
                  background: 'white',
                  border: `3px solid ${piece.couleur}`,
                  borderRadius: 18,
                  padding: '18px 14px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow:
                    enRetard > 0
                      ? `0 4px 16px ${piece.couleur}55`
                      : '0 2px 8px #0001',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {enRetard > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      background: '#FF6B6B',
                      color: 'white',
                      borderRadius: '50%',
                      width: 20,
                      height: 20,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 10,
                      fontWeight: 900,
                    }}
                  >
                    {enRetard}
                  </div>
                )}
                <div style={{ fontSize: 28 }}>{piece.emoji}</div>
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 13,
                    color: '#1a1a1a',
                    marginTop: 6,
                    lineHeight: 1.2,
                  }}
                >
                  {piece.nom}
                </div>
                <div style={{ fontSize: 11, color: '#888', marginTop: 4 }}>
                  {tachesPiece.length} tâche
                  {tachesPiece.length !== 1 ? 's' : ''}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    background: piece.couleur + '22',
                    color: piece.couleur,
                    borderRadius: 10,
                    padding: '3px 8px',
                    fontSize: 11,
                    fontWeight: 700,
                    display: 'inline-block',
                  }}
                >
                  {RESPONSABLES.find((r) => r.id === piece.responsable)?.emoji}{' '}
                  {RESPONSABLES.find((r) => r.id === piece.responsable)?.label}
                </div>
                {faitesAuj > 0 && (
                  <div
                    style={{
                      fontSize: 10,
                      color: '#6BCB77',
                      fontWeight: 700,
                      marginTop: 4,
                    }}
                  >
                    ✓ {faitesAuj} fait aujourd'hui
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  const VueToutesLesTaches = () => {
    const parFrequence = FREQUENCES.map((f) => ({
      ...f,
      taches: tachesFiltrees(
        taches.filter((t) => t.frequence === f.id && t.actif)
      ),
    }));
    return (
      <div>
        {parFrequence.map(
          (f) =>
            f.taches.length > 0 && (
              <div key={f.id} style={{ marginBottom: 28 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: '#555',
                    marginBottom: 12,
                    letterSpacing: 1,
                  }}
                >
                  {f.emoji} {f.label.toUpperCase()}
                </div>
                {f.taches.map((t) => (
                  <CarteTache key={t.id} tache={t} showPiece />
                ))}
              </div>
            )
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        fontFamily: "'Nunito', 'Segoe UI', sans-serif",
        background: '#fafafa',
        minHeight: '100vh',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        @keyframes confetti-fly {
          0% { transform: translate(0,0) scale(1); opacity: 1; }
          100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }
        button:active { transform: scale(0.96); }
      `}</style>

      {/* HEADER */}
      <div
        style={{
          background: 'white',
          borderBottom: '2px solid #f0f0f0',
          padding: '16px 20px 12px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 2px 16px #0001',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#1a1a1a' }}>
              🏠 MénageFlow
            </div>
            <div style={{ fontSize: 11, color: '#888', fontWeight: 600 }}>
              {faitAujourd} tâche{faitAujourd !== 1 ? 's' : ''} faite
              {faitAujourd !== 1 ? 's' : ''} aujourd'hui
              {tachesEnRetard.length > 0 && (
                <span style={{ color: '#FF6B6B', marginLeft: 8 }}>
                  • {tachesEnRetard.length} en retard
                </span>
              )}
            </div>
          </div>
          {/* Sélecteur profil */}
          <div style={{ display: 'flex', gap: 6 }}>
            {[{ id: 'tous', emoji: '👥' }, ...RESPONSABLES].map((r) => (
              <button
                key={r.id}
                onClick={() => setProfil(r.id)}
                style={{
                  background: profil === r.id ? '#1a1a1a' : '#f0f0f0',
                  color: profil === r.id ? 'white' : '#666',
                  border: 'none',
                  borderRadius: 20,
                  padding: '6px 12px',
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                {r.emoji} {r.id === 'tous' ? 'Tous' : r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENU */}
      <div
        style={{ maxWidth: 600, margin: '0 auto', padding: '20px 16px 100px' }}
      >
        {vue === 'aujourd' && <VueAujourdhui />}
        {vue === 'pieces' && <VuePieces />}
        {vue === 'toutes' && <VueToutesLesTaches />}
      </div>

      {/* MODAL AJOUT TÂCHE */}
      {showAddTache && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: '#000a',
            zIndex: 200,
            display: 'flex',
            alignItems: 'flex-end',
          }}
          onClick={() => setShowAddTache(false)}
        >
          <div
            style={{
              background: 'white',
              borderRadius: '24px 24px 0 0',
              padding: 24,
              width: '100%',
              maxWidth: 600,
              margin: '0 auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 20 }}>
              ➕ Nouvelle tâche
            </div>

            <input
              value={newTache.nom}
              onChange={(e) =>
                setNewTache((n) => ({ ...n, nom: e.target.value }))
              }
              placeholder="Ex : Faire les vitres..."
              style={{
                width: '100%',
                padding: '14px 16px',
                borderRadius: 14,
                border: '2px solid #f0f0f0',
                fontSize: 15,
                fontFamily: 'inherit',
                marginBottom: 14,
                outline: 'none',
              }}
            />

            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#888',
                  marginBottom: 8,
                }}
              >
                PIÈCE
              </div>
              <select
                value={newTache.pieceId}
                onChange={(e) =>
                  setNewTache((n) => ({ ...n, pieceId: e.target.value }))
                }
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 14,
                  border: '2px solid #f0f0f0',
                  fontSize: 14,
                  fontFamily: 'inherit',
                }}
              >
                {pieces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.emoji} {p.nom}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#888',
                  marginBottom: 8,
                }}
              >
                FRÉQUENCE
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {FREQUENCES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() =>
                      setNewTache((n) => ({ ...n, frequence: f.id }))
                    }
                    style={{
                      background:
                        newTache.frequence === f.id ? '#1a1a1a' : '#f0f0f0',
                      color: newTache.frequence === f.id ? 'white' : '#666',
                      border: 'none',
                      borderRadius: 20,
                      padding: '8px 16px',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    {f.emoji} {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#888',
                  marginBottom: 8,
                }}
              >
                RESPONSABLE
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {RESPONSABLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() =>
                      setNewTache((n) => ({ ...n, responsable: r.id }))
                    }
                    style={{
                      background:
                        newTache.responsable === r.id
                          ? r.couleur
                          : r.couleur + '22',
                      color:
                        newTache.responsable === r.id ? 'white' : r.couleur,
                      border: 'none',
                      borderRadius: 20,
                      padding: '8px 16px',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                      flex: 1,
                    }}
                  >
                    {r.emoji} {r.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={ajouterTache}
              style={{
                width: '100%',
                padding: '16px',
                background: '#1a1a1a',
                color: 'white',
                border: 'none',
                borderRadius: 16,
                fontSize: 16,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              ✅ Ajouter la tâche
            </button>
          </div>
        </div>
      )}

      {/* BARRE DE NAVIGATION BAS */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'white',
          borderTop: '2px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-around',
          padding: '10px 0 16px',
          boxShadow: '0 -4px 20px #0002',
          zIndex: 100,
        }}
      >
        {[
          { id: 'aujourd', emoji: '🌅', label: "Aujourd'hui" },
          { id: 'pieces', emoji: '🏠', label: 'Pièces' },
          { id: 'toutes', emoji: '📋', label: 'Toutes' },
        ].map((nav) => (
          <button
            key={nav.id}
            onClick={() => setVue(nav.id)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              color: vue === nav.id ? '#FF6B6B' : '#888',
              fontFamily: 'inherit',
              padding: '4px 16px',
            }}
          >
            <span style={{ fontSize: 22 }}>{nav.emoji}</span>
            <span style={{ fontSize: 10, fontWeight: 800 }}>{nav.label}</span>
          </button>
        ))}
        <button
          onClick={() => setShowAddTache(true)}
          style={{
            background: 'linear-gradient(135deg, #FF6B6B, #FFD93D)',
            border: 'none',
            cursor: 'pointer',
            borderRadius: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            color: 'white',
            padding: '4px 16px',
            boxShadow: '0 4px 16px #FF6B6B44',
          }}
        >
          <span style={{ fontSize: 22 }}>➕</span>
          <span style={{ fontSize: 10, fontWeight: 800 }}>Ajouter</span>
        </button>
      </div>
    </div>
  );
}
