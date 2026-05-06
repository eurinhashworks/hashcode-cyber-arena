export const MOCK_CURRENT_USER = {
  id: 'user-001',
  name: 'Alex "Root" Vance',
  handle: '@root_vance',
  level: 12,
  rank: 'Infiltrateur de Niveau 2',
  xp: 4250,
  nextLevelXp: 5000,
  streak: 15,
  badges: [
    { id: 'b1', name: 'Premier Sang', icon: 'ShieldAlert', color: 'text-red-500' },
    { id: 'b2', name: 'Sorcier Linux', icon: 'Terminal', color: 'text-cyan-500' },
    { id: 'b3', name: 'Veilleur OSINT', icon: 'Search', color: 'text-green-500' }
  ]
};
export const MOCK_MISSIONS = [
  {
    id: 'm1',
    title: 'Analyse de Logs SSH',
    category: 'Linux',
    difficulty: 'Facile',
    xp: 250,
    description: 'Identifiez l\'adresse IP de l\'attaquant dans le fichier auth.log fourni.'
  },
  {
    id: 'm2',
    title: 'Injection SQL Manuelle',
    category: 'Web',
    difficulty: 'Moyen',
    xp: 500,
    description: 'Contournez le formulaire de login sans utiliser d\'outils automatisés.'
  },
  {
    id: 'm3',
    title: 'Déchiffrement Wi-Fi (PCAP)',
    category: 'Network',
    difficulty: 'Difficile',
    xp: 1200,
    description: 'Extrayez le handshake WPA2 à partir d\'une capture réseau et trouvez la clé.'
  },
  {
    id: 'm4',
    title: 'Exploitation Buffer Overflow',
    category: 'Binary',
    difficulty: 'Expert',
    xp: 2500,
    description: 'Réécrivez l\'adresse de retour pour exécuter un shellcode personnalisé.'
  },
  {
    id: 'm5',
    title: 'Traque Metadata OSINT',
    category: 'OSINT',
    difficulty: 'Moyen',
    xp: 450,
    description: 'Trouvez la localisation exacte de la photo à partir des métadonnées EXIF.'
  }
];
export const MOCK_LEADERBOARD = [
  { id: '1', name: 'GhostZero', level: 42, xp: 85400, streak: 124 },
  { id: '2', name: 'CyberWitch', level: 38, xp: 72100, streak: 45 },
  { id: '3', name: 'NullPointer', level: 35, xp: 68900, streak: 67 },
  { id: '4', name: 'ShadowByte', level: 31, xp: 54000, streak: 12 },
  { id: '5', name: 'Root_Vance', level: 12, xp: 4250, streak: 15 },
  { id: '6', name: 'PacketSniffer', level: 10, xp: 3200, streak: 5 }
];