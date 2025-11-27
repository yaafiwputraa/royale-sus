import React, { useState, useEffect } from 'react';
import { Users, VenetianMask, Eye, EyeOff, Crown, Swords, Target, HelpCircle, RefreshCw, Skull, ShieldAlert, AlertTriangle, ImageOff, Play, LogOut, Sparkles, Check, X } from 'lucide-react';

// --- DATASETS (ENHANCED TAGS FOR BETTER SIMILARITY) ---
// Added explicit 'building', 'spell', 'troop' tags to help the algorithm
const CARDS_DB = [
  // --- COMMONS ---
  { id: 'skeletons', name: 'Skeletons', type: 'Swarm', tags: ['troop', 'ground', 'cycle'] },
  { id: 'ice-spirit', name: 'Ice Spirit', type: 'Spirit', tags: ['troop', 'freeze', 'kamikaze'] },
  { id: 'fire-spirit', name: 'Fire Spirit', type: 'Spirit', tags: ['troop', 'splash', 'kamikaze'] },
  { id: 'electro-spirit', name: 'Electro Spirit', type: 'Spirit', tags: ['troop', 'stun', 'chain'] },
  { id: 'heal-spirit', name: 'Heal Spirit', type: 'Spirit', tags: ['troop', 'heal'] },
  { id: 'goblins', name: 'Goblins', type: 'Swarm', tags: ['troop', 'ground', 'melee'] },
  { id: 'spear-goblins', name: 'Spear Goblins', type: 'Swarm', tags: ['troop', 'ground', 'range', 'swarm'] },
  { id: 'bats', name: 'Bats', type: 'Swarm', tags: ['troop', 'air', 'swarm'] },
  { id: 'zap', name: 'Zap', type: 'Spell', tags: ['spell', 'stun', 'small_damage'] },
  { id: 'giant-snowball', name: 'Giant Snowball', type: 'Spell', tags: ['spell', 'slow', 'knockback'] },
  { id: 'archers', name: 'Archers', type: 'Support', tags: ['troop', 'ground', 'range'] },
  { id: 'arrows', name: 'Arrows', type: 'Spell', tags: ['spell', 'damage', 'splash'] },
  { id: 'knight', name: 'Knight', type: 'Mini Tank', tags: ['troop', 'ground', 'melee'] },
  { id: 'minions', name: 'Minions', type: 'Swarm', tags: ['troop', 'air', 'swarm'] },
  { id: 'bomber', name: 'Bomber', type: 'Support', tags: ['troop', 'splash', 'ground'] },
  { id: 'cannon', name: 'Cannon', type: 'Building', tags: ['building', 'defense'] },
  { id: 'goblin-gang', name: 'Goblin Gang', type: 'Swarm', tags: ['troop', 'ground', 'swarm'] },
  { id: 'skeleton-barrel', name: 'Skeleton Barrel', type: 'Win Condition', tags: ['troop', 'air', 'swarm'] },
  { id: 'firecracker', name: 'Firecracker', type: 'Support', tags: ['troop', 'splash', 'range', 'knockback'] },
  { id: 'royal-delivery', name: 'Royal Delivery', type: 'Spell', tags: ['spell', 'splash', 'defense'] },
  { id: 'skeleton-dragons', name: 'Skeleton Dragons', type: 'Support', tags: ['troop', 'air', 'splash'] },
  { id: 'mortar', name: 'Mortar', type: 'Win Condition', tags: ['building', 'siege'] },
  { id: 'tesla', name: 'Tesla', type: 'Building', tags: ['building', 'defense', 'air_ground'] },
  { id: 'barbarians', name: 'Barbarians', type: 'Swarm', tags: ['troop', 'ground', 'melee'] },
  { id: 'minion-horde', name: 'Minion Horde', type: 'Swarm', tags: ['troop', 'air', 'swarm'] },
  { id: 'rascals', name: 'Rascals', type: 'Mini Tank', tags: ['troop', 'defense', 'swarm'] },
  { id: 'royal-giant', name: 'Royal Giant', type: 'Win Condition', tags: ['troop', 'tank', 'range', 'building_target'] },
  { id: 'elite-barbarians', name: 'Elite Barbarians', type: 'Win Condition', tags: ['troop', 'fast', 'high_damage'] },
  { id: 'royal-recruits', name: 'Royal Recruits', type: 'Swarm', tags: ['troop', 'shield', 'defense'] },

  // --- RARES ---
  { id: 'ice-golem', name: 'Ice Golem', type: 'Mini Tank', tags: ['troop', 'kite', 'building_target'] },
  { id: 'tombstone', name: 'Tombstone', type: 'Building', tags: ['building', 'spawner', 'defense'] },
  { id: 'dart-goblin', name: 'Dart Goblin', type: 'Support', tags: ['troop', 'fast', 'range'] },
  { id: 'earthquake', name: 'Earthquake', type: 'Spell', tags: ['spell', 'building_damage', 'slow'] },
  { id: 'elixir-golem', name: 'Elixir Golem', type: 'Win Condition', tags: ['troop', 'tank', 'building_target'] },
  { id: 'mega-minion', name: 'Mega Minion', type: 'Support', tags: ['troop', 'air', 'high_damage'] },
  { id: 'battle-healer', name: 'Battle Healer', type: 'Mini Tank', tags: ['troop', 'heal', 'ground'] },
  { id: 'musketeer', name: 'Musketeer', type: 'Support', tags: ['troop', 'range', 'ground'] },
  { id: 'mini-pekka', name: 'Mini P.E.K.K.A', type: 'Mini Tank', tags: ['troop', 'high_damage', 'ground'] },
  { id: 'hog-rider', name: 'Hog Rider', type: 'Win Condition', tags: ['troop', 'fast', 'building_target'] },
  { id: 'valkyrie', name: 'Valkyrie', type: 'Mini Tank', tags: ['troop', 'splash', 'ground', 'melee'] },
  { id: 'battle-ram', name: 'Battle Ram', type: 'Win Condition', tags: ['troop', 'charge', 'building_target'] },
  { id: 'zappies', name: 'Zappies', type: 'Support', tags: ['troop', 'stun', 'split'] },
  { id: 'flying-machine', name: 'Flying Machine', type: 'Support', tags: ['troop', 'air', 'range'] },
  { id: 'bomb-tower', name: 'Bomb Tower', type: 'Building', tags: ['building', 'splash', 'defense'] },
  { id: 'furnace', name: 'Furnace', type: 'Building', tags: ['building', 'spawner'] },
  { id: 'goblin-cage', name: 'Goblin Cage', type: 'Building', tags: ['building', 'defense', 'counter_push'] },
  { id: 'fireball', name: 'Fireball', type: 'Spell', tags: ['spell', 'damage', 'knockback'] },
  { id: 'wizard', name: 'Wizard', type: 'Support', tags: ['troop', 'splash', 'range'] },
  { id: 'goblin-hut', name: 'Goblin Hut', type: 'Building', tags: ['building', 'spawner'] },
  { id: 'inferno-tower', name: 'Inferno Tower', type: 'Building', tags: ['building', 'defense', 'tank_killer'] },
  { id: 'royal-hogs', name: 'Royal Hogs', type: 'Win Condition', tags: ['troop', 'swarm', 'building_target'] },
  { id: 'giant', name: 'Giant', type: 'Win Condition', tags: ['troop', 'tank', 'building_target'] },
  { id: 'goblin-demolisher', name: 'Goblin Demolisher', type: 'Win Condition', tags: ['troop', 'explosive', 'building_target'] },
  { id: 'elixir-collector', name: 'Elixir Collector', type: 'Building', tags: ['building', 'production'] },
  { id: 'rocket', name: 'Rocket', type: 'Spell', tags: ['spell', 'high_damage'] },
  { id: 'barbarian-hut', name: 'Barbarian Hut', type: 'Building', tags: ['building', 'spawner'] },
  { id: 'three-musketeers', name: 'Three Musketeers', type: 'Win Condition', tags: ['troop', 'high_cost', 'range'] },
  { id: 'suspicious-bush', name: 'Suspicious Bush', type: 'Win Condition', tags: ['troop', 'stealth', 'building_target'] },

  // --- EPICS ---
  { id: 'mirror', name: 'Mirror', type: 'Spell', tags: ['spell', 'duplicate'] },
  { id: 'barbarian-barrel', name: 'Barbarian Barrel', type: 'Spell', tags: ['spell', 'ground', 'small_damage'] },
  { id: 'wall-breakers', name: 'Wall Breakers', type: 'Win Condition', tags: ['troop', 'fast', 'building_target'] },
  { id: 'rage', name: 'Rage', type: 'Spell', tags: ['spell', 'speed', 'damage'] },
  { id: 'skeleton-army', name: 'Skeleton Army', type: 'Swarm', tags: ['troop', 'swarm', 'ground'] },
  { id: 'goblin-barrel', name: 'Goblin Barrel', type: 'Win Condition', tags: ['spell', 'swarm'] },
  { id: 'guards', name: 'Guards', type: 'Swarm', tags: ['troop', 'shield', 'ground'] },
  { id: 'tornado', name: 'Tornado', type: 'Spell', tags: ['spell', 'pull'] },
  { id: 'clone', name: 'Clone', type: 'Spell', tags: ['spell', 'clone', 'swarm'] },
  { id: 'baby-dragon', name: 'Baby Dragon', type: 'Support', tags: ['troop', 'air', 'splash', 'tanky'] },
  { id: 'dark-prince', name: 'Dark Prince', type: 'Mini Tank', tags: ['troop', 'charge', 'splash', 'shield'] },
  { id: 'hunter', name: 'Hunter', type: 'Support', tags: ['troop', 'shotgun', 'defense'] },
  { id: 'freeze', name: 'Freeze', type: 'Spell', tags: ['spell', 'freeze'] },
  { id: 'poison', name: 'Poison', type: 'Spell', tags: ['spell', 'damage_over_time'] },
  { id: 'void', name: 'Void', type: 'Spell', tags: ['spell', 'damage'] },
  { id: 'balloon', name: 'Balloon', type: 'Win Condition', tags: ['troop', 'air', 'building_target'] },
  { id: 'witch', name: 'Witch', type: 'Support', tags: ['troop', 'splash', 'summoner'] },
  { id: 'prince', name: 'Prince', type: 'Mini Tank', tags: ['troop', 'charge', 'ground'] },
  { id: 'bowler', name: 'Bowler', type: 'Mini Tank', tags: ['troop', 'knockback', 'splash'] },
  { id: 'executioner', name: 'Executioner', type: 'Support', tags: ['troop', 'splash', 'range'] },
  { id: 'cannon-cart', name: 'Cannon Cart', type: 'Mini Tank', tags: ['troop', 'range', 'shield'] },
  { id: 'electro-dragon', name: 'Electro Dragon', type: 'Support', tags: ['troop', 'air', 'chain'] },
  { id: 'giant-skeleton', name: 'Giant Skeleton', type: 'Tank', tags: ['troop', 'bomb', 'tank'] },
  { id: 'goblin-giant', name: 'Goblin Giant', type: 'Win Condition', tags: ['troop', 'tank', 'building_target'] },
  { id: 'x-bow', name: 'X-Bow', type: 'Win Condition', tags: ['building', 'siege'] },
  { id: 'lightning', name: 'Lightning', type: 'Spell', tags: ['spell', 'stun', 'high_damage'] },
  { id: 'pekka', name: 'P.E.K.K.A', type: 'Tank', tags: ['troop', 'tank', 'high_damage', 'ground'] },
  { id: 'golem', name: 'Golem', type: 'Win Condition', tags: ['troop', 'tank', 'building_target'] },
  { id: 'electro-giant', name: 'Electro Giant', type: 'Win Condition', tags: ['troop', 'tank', 'building_target', 'zap'] },
  { id: 'goblin-drill', name: 'Goblin Drill', type: 'Win Condition', tags: ['building', 'spawner'] }, // Drill is technically a building
  { id: 'electro-titan', name: 'Electro Titan', type: 'Tank', tags: ['troop', 'aura', 'ground'] },
  { id: 'goblin-curse', name: 'Goblin Curse', type: 'Spell', tags: ['spell', 'damage_amp', 'transform'] },

  // --- LEGENDARIES ---
  { id: 'the-log', name: 'The Log', type: 'Spell', tags: ['spell', 'knockback', 'ground'] },
  { id: 'miner', name: 'Miner', type: 'Win Condition', tags: ['troop', 'anywhere', 'mini_tank'] },
  { id: 'princess', name: 'Princess', type: 'Support', tags: ['troop', 'long_range', 'splash'] },
  { id: 'ice-wizard', name: 'Ice Wizard', type: 'Support', tags: ['troop', 'slow', 'splash'] },
  { id: 'royal-ghost', name: 'Royal Ghost', type: 'Mini Tank', tags: ['troop', 'invisible', 'splash'] },
  { id: 'bandit', name: 'Bandit', type: 'Mini Tank', tags: ['troop', 'dash', 'ground'] },
  { id: 'fisherman', name: 'Fisherman', type: 'Support', tags: ['troop', 'pull', 'ground'] },
  { id: 'electro-wizard', name: 'Electro Wizard', type: 'Support', tags: ['troop', 'stun', 'range'] },
  { id: 'inferno-dragon', name: 'Inferno Dragon', type: 'Support', tags: ['troop', 'air', 'ramp_up'] },
  { id: 'phoenix', name: 'Phoenix', type: 'Support', tags: ['troop', 'air', 'rebirth'] },
  { id: 'magic-archer', name: 'Magic Archer', type: 'Support', tags: ['troop', 'pierce', 'range'] },
  { id: 'lumberjack', name: 'Lumberjack', type: 'Mini Tank', tags: ['troop', 'fast', 'rage'] },
  { id: 'night-witch', name: 'Night Witch', type: 'Support', tags: ['troop', 'melee', 'summoner'] },
  { id: 'mother-witch', name: 'Mother Witch', type: 'Support', tags: ['troop', 'curse', 'range'] },
  { id: 'ram-rider', name: 'Ram Rider', type: 'Win Condition', tags: ['troop', 'charge', 'snare'] },
  { id: 'graveyard', name: 'Graveyard', type: 'Win Condition', tags: ['spell', 'spawner'] },
  { id: 'sparky', name: 'Sparky', type: 'Win Condition', tags: ['troop', 'high_damage', 'splash'] },
  { id: 'mega-knight', name: 'Mega Knight', type: 'Tank', tags: ['troop', 'jump', 'splash', 'tank'] },
  { id: 'lava-hound', name: 'Lava Hound', type: 'Win Condition', tags: ['troop', 'tank', 'air'] },
  { id: 'goblin-machine', name: 'Goblin Machine', type: 'Win Condition', tags: ['troop', 'tank', 'rocket'] },

  // --- CHAMPIONS ---
  { id: 'golden-knight', name: 'Golden Knight', type: 'Champion', tags: ['troop', 'dash', 'chain'] },
  { id: 'skeleton-king', name: 'Skeleton King', type: 'Champion', tags: ['troop', 'tank', 'summoner'] },
  { id: 'archer-queen', name: 'Archer Queen', type: 'Champion', tags: ['troop', 'range', 'invisible'] },
  { id: 'mighty-miner', name: 'Mighty Miner', type: 'Champion', tags: ['troop', 'drill', 'bomb'] },
  { id: 'monk', name: 'Monk', type: 'Champion', tags: ['troop', 'reflect', 'tank'] },
  { id: 'little-prince', name: 'Little Prince', type: 'Champion', tags: ['troop', 'ramp_up', 'range'] },
];

const getCardImage = (id) => `https://raw.githubusercontent.com/royaleapi/cr-api-assets/master/cards-75/${id}.png`;

// --- HELPER FOR LOCAL STORAGE ---
const getInitialState = (key, defaultValue) => {
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return defaultValue;
    }
  }
  return defaultValue;
};

// --- UI COMPONENTS ---

const CardImage = ({ id, name, type, size = 'md' }) => {
    const [error, setError] = useState(false);
    const sizeClasses = size === 'lg' ? 'w-48 h-60' : size === 'sm' ? 'w-16 h-20' : 'w-32 h-40';
    const textClasses = size === 'sm' ? 'text-[9px]' : 'text-sm';

    if (error) {
        return (
            <div className={`${sizeClasses} bg-slate-800/80 rounded-xl border-2 border-slate-600 flex flex-col items-center justify-center p-2 text-center shadow-inner`}>
                <ImageOff className="w-6 h-6 text-slate-500 mb-1" />
                <span className={`font-bold text-slate-300 leading-tight ${textClasses}`}>{name}</span>
            </div>
        );
    }

    return (
        <img 
            src={getCardImage(id)} 
            alt={name}
            className={`${sizeClasses} object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] transform transition-transform duration-500 hover:scale-110 hover:-rotate-2`}
            onError={() => setError(true)}
        />
    );
};

const Button = ({ children, onClick, variant = 'primary', disabled = false, className = '' }) => {
    const variants = {
        primary: "bg-[#4A8DFF] border-b-[6px] border-[#2A5DAB] text-white hover:brightness-110 active:border-b-0 active:translate-y-[6px]",
        danger: "bg-[#FF4D4D] border-b-[6px] border-[#990000] text-white hover:brightness-110 active:border-b-0 active:translate-y-[6px]",
        success: "bg-[#66CC33] border-b-[6px] border-[#336600] text-white hover:brightness-110 active:border-b-0 active:translate-y-[6px]",
        gold: "bg-[#FFCC00] border-b-[6px] border-[#CC9900] text-[#553300] hover:brightness-110 active:border-b-0 active:translate-y-[6px]", 
        purple: "bg-[#B54DFF] border-b-[6px] border-[#660099] text-white hover:brightness-110 active:border-b-0 active:translate-y-[6px]",
        secondary: "bg-[#555] border-b-[6px] border-[#333] text-gray-200 hover:brightness-110 active:border-b-0 active:translate-y-[6px]"
    };

    return (
        <button 
            onClick={onClick}
            disabled={disabled}
            className={`w-full py-4 rounded-xl font-black uppercase text-sm md:text-base tracking-widest shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

const Panel = ({ children, className = '' }) => (
    <div className={`bg-black/60 backdrop-blur-md border-2 border-white/20 p-6 rounded-3xl shadow-2xl relative overflow-hidden ${className}`}>
        <div className="absolute top-0 left-0 w-full h-1 bg-white/20"></div>
        {children}
    </div>
);

const RangeSlider = ({ label, value, min, max, onChange, colorClass = "accent-[#FFCC00]" }) => (
    <div className="mb-6 bg-black/40 p-4 rounded-xl border border-white/10">
        <div className="flex justify-between mb-3 items-end">
            <label className="text-xs font-bold text-[#FFCC00] uppercase tracking-widest drop-shadow-md">{label}</label>
            <span className="text-2xl font-black text-white drop-shadow-md">{value}</span>
        </div>
        <input 
            type="range" min={min} max={max} value={value} 
            onChange={onChange}
            className={`w-full h-4 bg-gray-800 rounded-full appearance-none cursor-pointer border-2 border-black/50 ${colorClass}`}
        />
    </div>
);

// --- MAIN APP ---

export default function ClashImpostorApp() {
  const [phase, setPhase] = useState(() => getInitialState('rs_phase', 'setup')); 
  const [settings, setSettings] = useState(() => getInitialState('rs_settings', {
    playerCount: 4,
    impostorCount: 1,
    smartImpostor: true,
    showRoles: true, 
  }));
  
  const [players, setPlayers] = useState(() => getInitialState('rs_players', []));
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(() => getInitialState('rs_idx', 0));
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [voteTarget, setVoteTarget] = useState(null);
  
  const [gameData, setGameData] = useState(() => getInitialState('rs_gamedata', {
    civilianCard: null,
    impostorCard: null,
    firstSpeaker: '',
    caughtImpostor: null,
    eliminatedCount: 0,
    turnLog: [],
  }));

  const [guessSelection, setGuessSelection] = useState(() => getInitialState('rs_guess', ''));
  const [winner, setWinner] = useState(() => getInitialState('rs_winner', null)); 
  const [winReason, setWinReason] = useState(() => getInitialState('rs_reason', ''));

  useEffect(() => {
    localStorage.setItem('rs_phase', JSON.stringify(phase));
    localStorage.setItem('rs_settings', JSON.stringify(settings));
    localStorage.setItem('rs_players', JSON.stringify(players));
    localStorage.setItem('rs_idx', JSON.stringify(currentPlayerIndex));
    localStorage.setItem('rs_gamedata', JSON.stringify(gameData));
    localStorage.setItem('rs_guess', JSON.stringify(guessSelection));
    localStorage.setItem('rs_winner', JSON.stringify(winner));
    localStorage.setItem('rs_reason', JSON.stringify(winReason));
  }, [phase, settings, players, currentPlayerIndex, gameData, guessSelection, winner, winReason]);

  const handleNameChange = (id, val) => {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, name: val } : p));
  };

  const initializeGame = () => {
    let activePlayers = [...players].map(p => ({
      ...p,
      name: p.name.trim() || `Player ${p.id + 1}`,
      isAlive: true,
      isImpostor: false,
      card: null
    }));

    const impostorIndices = [];
    while (impostorIndices.length < settings.impostorCount) {
      const r = Math.floor(Math.random() * activePlayers.length);
      if (!impostorIndices.includes(r)) impostorIndices.push(r);
    }

    // --- NEW SIMILARITY LOGIC ---
    const civCard = CARDS_DB[Math.floor(Math.random() * CARDS_DB.length)];
    let impCard;

    if (settings.smartImpostor) {
      const getSimilarityScore = (a, b) => {
        // Strict Category Check: Building must match Building, Troop match Troop, Spell match Spell
        const aIsBuilding = a.tags.includes('building');
        const bIsBuilding = b.tags.includes('building');
        const aIsSpell = a.tags.includes('spell');
        const bIsSpell = b.tags.includes('spell');

        // If category doesn't match, IMMEDIATE DISQUALIFY (Score -100)
        if (aIsBuilding !== bIsBuilding) return -100;
        if (aIsSpell !== bIsSpell) return -100;

        let score = 0;
        if (a.type === b.type) score += 1;
        const sharedTags = a.tags.filter(t => b.tags.includes(t));
        score += sharedTags.length;
        return score;
      };

      // 1. Try Strict Match
      let similar = CARDS_DB.filter(c => c.id !== civCard.id && getSimilarityScore(c, civCard) >= 3);
      
      // 2. Fallback
      if (similar.length === 0) {
        similar = CARDS_DB.filter(c => c.id !== civCard.id && getSimilarityScore(c, civCard) >= 1);
      }

      // 3. Random within Same Category (Final Fallback)
      if (similar.length === 0) {
         similar = CARDS_DB.filter(c => {
             if (c.id === civCard.id) return false;
             const cIsBuilding = c.tags.includes('building');
             const civIsBuilding = civCard.tags.includes('building');
             const cIsSpell = c.tags.includes('spell');
             const civIsSpell = civCard.tags.includes('spell');
             return cIsBuilding === civIsBuilding && cIsSpell === civIsSpell;
         });
      }

      impCard = similar.length > 0 
        ? similar[Math.floor(Math.random() * similar.length)] 
        : CARDS_DB.find(c => c.id !== civCard.id);
        
    } else {
      const others = CARDS_DB.filter(c => c.id !== civCard.id);
      impCard = others[Math.floor(Math.random() * others.length)];
    }

    activePlayers = activePlayers.map((p, idx) => {
      const isImp = impostorIndices.includes(idx);
      return {
        ...p,
        isImpostor: isImp,
        card: isImp ? impCard : civCard,
      };
    });

    setWinner(null);
    setWinReason('');
    setGuessSelection('');
    setPlayers(activePlayers);
    setGameData({
      civilianCard: civCard,
      impostorCard: impCard,
      firstSpeaker: activePlayers[Math.floor(Math.random() * activePlayers.length)].name,
      caughtImpostor: null,
      eliminatedCount: 0,
      turnLog: []
    });
    setCurrentPlayerIndex(0);
    setPhase('reveal');
  };

  const exitGame = () => {
    localStorage.removeItem('rs_phase');
    localStorage.removeItem('rs_players');
    localStorage.removeItem('rs_idx');
    localStorage.removeItem('rs_gamedata');
    localStorage.removeItem('rs_guess');
    localStorage.removeItem('rs_winner');
    localStorage.removeItem('rs_reason');

    const tempPlayers = Array.from({ length: settings.playerCount }, (_, i) => ({ id: i, name: '' }));
    setPlayers(tempPlayers);
    setPhase('setup');
  };

  const requestVote = (targetId) => setVoteTarget(targetId);

  const confirmVote = () => {
    if (voteTarget === null) return;
    const target = players.find(p => p.id === voteTarget);
    setVoteTarget(null);

    if (target.isImpostor) {
      setGameData(prev => ({ ...prev, caughtImpostor: target }));
      setPhase('guess');
    } else {
      const newPlayers = players.map(p => p.id === voteTarget ? { ...p, isAlive: false } : p);
      setPlayers(newPlayers);
      
      const aliveImpostors = newPlayers.filter(p => p.isImpostor && p.isAlive).length;
      const aliveCivilians = newPlayers.filter(p => !p.isImpostor && p.isAlive).length;
      
      if (aliveImpostors >= aliveCivilians) {
        setWinner('impostor');
        setWinReason('Impostor Dominance');
        setPhase('end');
      } else if (aliveImpostors === 0) {
        setWinner('civilian');
        setWinReason('All Impostors Eliminated');
        setPhase('end');
      } else {
        setGameData(prev => ({ 
          ...prev, 
          turnLog: [...prev.turnLog, `${target.name} eliminated. Role: CIVILIAN.`] 
        }));
      }
    }
  };

  const handleImpostorGuess = () => {
    const caughtImp = gameData.caughtImpostor;
    
    if (guessSelection === gameData.civilianCard.id) {
      // CLUTCH WIN
      setWinner('impostor');
      setWinReason(`Impostor ${caughtImp.name} Clutched it!`);
      setPhase('end');
    } else {
      // WRONG GUESS -> ELIMINATE IMPOSTOR -> CHECK IF GAME ENDS
      const newPlayers = players.map(p => p.id === caughtImp.id ? { ...p, isAlive: false } : p);
      setPlayers(newPlayers);

      const aliveImpostors = newPlayers.filter(p => p.isImpostor && p.isAlive).length;

      if (aliveImpostors === 0) {
          // ALL IMPOSTORS DEAD -> CIVILIANS WIN
          setWinner('civilian');
          setWinReason(`Impostor ${caughtImp.name} failed guess. Civilians Win!`);
          setPhase('end');
      } else {
          // GAME CONTINUES
          setGameData(prev => ({ 
            ...prev, 
            caughtImpostor: null,
            turnLog: [...prev.turnLog, `Impostor ${caughtImp.name} failed guess and was executed. Game ON!`] 
          }));
          setGuessSelection(''); // Reset selection
          setPhase('playing');
      }
    }
  };

  // --- RENDERERS ---

  const renderSetup = () => (
    <div className="space-y-8 animate-in fade-in zoom-in duration-500 pb-24">
      <Panel>
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/10">
            <div className="bg-[#FFCC00] p-2 rounded-lg shadow-lg rotate-3">
                <RefreshCw className="w-6 h-6 text-[#553300]" />
            </div>
            <h2 className="text-xl font-black text-white uppercase tracking-wide drop-shadow-md">
                Battle Settings
            </h2>
        </div>
        
        <RangeSlider 
            label="Players" 
            value={settings.playerCount} min={3} max={15}
            onChange={(e) => {
              const count = parseInt(e.target.value);
              setSettings(s => ({
                ...s, 
                playerCount: count,
                impostorCount: Math.min(s.impostorCount, Math.floor(count/2))
              }));
            }}
            colorClass="accent-[#4A8DFF]"
        />

        <RangeSlider 
            label="Impostors" 
            value={settings.impostorCount} min={1} max={Math.floor(settings.playerCount / 2)}
            onChange={(e) => setSettings(s => ({ ...s, impostorCount: parseInt(e.target.value) }))}
            colorClass="accent-[#FF4D4D]"
        />

        <div className="space-y-4 mt-8">
          {[
            { label: 'Smart Impostor', sub: 'Strict Mode (Min. 2 Matches)', key: 'smartImpostor', color: 'bg-[#66CC33]', activeBorder: 'border-[#336600]' },
            { label: 'Show Identity', sub: 'Reveal role text on card', key: 'showRoles', color: 'bg-[#4A8DFF]', activeBorder: 'border-[#2A5DAB]' }
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 bg-black/30 rounded-2xl border border-white/10">
                <div>
                <span className="block font-black text-white text-sm uppercase tracking-wide">{item.label}</span>
                <span className="text-[10px] text-gray-400 font-bold">{item.sub}</span>
                </div>
                <button 
                onClick={() => setSettings(s => ({ ...s, [item.key]: !s[item.key] }))}
                className={`w-14 h-8 rounded-full transition-all duration-300 flex items-center px-1 border-2 ${settings[item.key] ? `${item.color} ${item.activeBorder} justify-end` : 'bg-gray-700 border-gray-600 justify-start'}`}
                >
                <div className="w-5 h-5 bg-white rounded-full shadow-md"></div>
                </button>
            </div>
          ))}
        </div>
      </Panel>

      <Button variant="gold" onClick={() => {
            const tempPlayers = Array.from({ length: settings.playerCount }, (_, i) => ({ id: i, name: '' }));
            setPlayers(tempPlayers);
            setPhase('names');
      }}>
        Next Setup
      </Button>
    </div>
  );

  const renderNames = () => (
    <div className="space-y-6 animate-in slide-in-from-right duration-500 pb-24">
      <Panel>
        <h2 className="text-xl font-black text-white mb-6 text-center uppercase tracking-widest drop-shadow-md">
            Enter Names
        </h2>
        <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-2 custom-scrollbar">
          {players.map((p, idx) => (
            <div key={p.id} className="group flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#2A5DAB] border-b-4 border-[#1A3D7B] text-white font-black flex items-center justify-center text-lg shadow-lg">
                {idx + 1}
              </div>
              <input 
                type="text" 
                placeholder={`Player ${idx + 1}`}
                value={p.name}
                onChange={(e) => handleNameChange(p.id, e.target.value)}
                className="flex-1 p-4 bg-black/40 border-2 border-white/10 rounded-xl focus:border-[#FFCC00] focus:bg-black/60 outline-none transition-all font-bold text-white placeholder-gray-500 uppercase tracking-wide"
              />
            </div>
          ))}
        </div>
      </Panel>
      <Button variant="success" onClick={initializeGame}>
        Start Battle <Play className="w-5 h-5 fill-current" />
      </Button>
    </div>
  );

  const renderReveal = () => {
    const player = players[currentPlayerIndex];
    // FIX FOR BLIND MODE: Use neutral colors if showRoles is false
    const glowColor = settings.showRoles 
        ? (player.isImpostor ? 'bg-red-500/30' : 'bg-blue-500/30') 
        : 'bg-[#FFCC00]/20'; 

    return (
      <div className="flex flex-col h-full justify-center items-center animate-in zoom-in duration-300 p-4">
        <Panel className="w-full max-w-md !p-0">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#2A5DAB] to-[#4A8DFF] p-6 text-center border-b-4 border-[#1A3D7B]">
            <h3 className="text-blue-200 text-[10px] font-black uppercase tracking-[0.2em] mb-1">CURRENT TURN</h3>
            <h2 className="text-3xl font-black text-white truncate drop-shadow-[0_2px_0_rgba(0,0,0,0.5)]">{player.name}</h2>
          </div>

          <div className="p-8 flex flex-col items-center min-h-[420px] justify-center relative bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-20">
            {/* Background Glow */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[90px] ${isCardVisible ? glowColor : ''}`}></div>

            {!isCardVisible ? (
              <div className="text-center space-y-8 relative z-10 w-full animate-in fade-in duration-500">
                <div className="w-32 h-44 bg-[#1A3D7B] rounded-2xl border-4 border-[#4A8DFF] flex items-center justify-center mx-auto shadow-2xl rotate-3 transition-transform hover:rotate-6 hover:scale-105">
                   <span className="text-6xl text-white/20 font-black">?</span>
                </div>
                <p className="text-gray-300 font-bold px-4 uppercase text-sm tracking-wide">
                  Pass device to <br/> <strong className="text-[#FFCC00] text-lg">{player.name}</strong>
                </p>
                <Button variant="primary" onClick={() => setIsCardVisible(true)}>
                  <Eye className="w-5 h-5" /> REVEAL CARD
                </Button>
              </div>
            ) : (
              <div className="text-center w-full animate-in zoom-in duration-300 relative z-10">
                <div className="relative inline-block group mb-6">
                    {/* Sparkles for flavor */}
                   <Sparkles className="absolute -top-6 -right-6 text-yellow-400 w-8 h-8 animate-bounce" />
                   
                  <div className="relative transform hover:scale-110 transition-transform duration-300">
                    <CardImage id={player.card.id} name={player.card.name} type={player.card.type} size="lg" />
                  </div>
                  
                  {settings.showRoles && (
                    <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-xl text-xs font-black text-white shadow-[0_4px_0_rgba(0,0,0,0.5)] whitespace-nowrap border-2 ${player.isImpostor ? 'bg-[#FF4D4D] border-[#990000]' : 'bg-[#4A8DFF] border-[#2A5DAB]'} uppercase tracking-widest`}>
                        {player.isImpostor ? 'IMPOSTOR' : 'CIVILIAN'}
                    </div>
                  )}
                </div>
                
                <h3 className="text-2xl font-black text-white mb-1 drop-shadow-md uppercase mt-4">{player.card.name}</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">{player.card.type}</p>

                {settings.showRoles && player.isImpostor && (
                   <div className="bg-[#990000]/40 border-l-4 border-[#FF4D4D] p-3 rounded-r-xl text-xs text-red-200 mb-6 font-bold text-left">
                      🤫 BLEND IN! The real card is similar.
                   </div>
                )}

                <Button variant="secondary" onClick={() => {
                    setIsCardVisible(false);
                    if (currentPlayerIndex < players.length - 1) setCurrentPlayerIndex(prev => prev + 1);
                    else setPhase('playing');
                  }}>
                  <EyeOff className="w-5 h-5" /> HIDE & PASS
                </Button>
              </div>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="bg-black/40 p-4 flex justify-center gap-2 border-t border-white/10">
            {players.map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all duration-300 shadow-sm ${i === currentPlayerIndex ? 'bg-[#FFCC00] w-8' : i < currentPlayerIndex ? 'bg-[#4A8DFF] w-3' : 'bg-gray-700 w-2'}`}></div>
            ))}
          </div>
        </Panel>
      </div>
    );
  };

  const renderPlaying = () => (
    <div className="space-y-6 pb-24 animate-in slide-in-from-bottom duration-500">
      
      {/* Turn Banner */}
      <div className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] p-6 rounded-3xl shadow-xl relative overflow-hidden border-2 border-[#A78BFA] group">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
        <div className="relative z-10">
            <h2 className="text-[10px] font-black text-[#E9D5FF] uppercase tracking-[0.2em] mb-3">FIRST SPEAKER</h2>
            <div className="flex items-center gap-4">
                <div className="bg-white text-[#6D28D9] px-6 py-3 rounded-2xl font-black text-xl shadow-[0_4px_0_rgba(0,0,0,0.2)]">
                    {gameData.firstSpeaker}
                </div>
                <div className="flex-1">
                    <p className="text-white font-bold text-sm leading-tight">Start the discussion!</p>
                    <p className="text-[#E9D5FF] text-xs">Explain your card.</p>
                </div>
            </div>
        </div>
        <Swords className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12 group-hover:rotate-45 transition-transform duration-700" />
      </div>

      {/* Logs */}
      {gameData.turnLog.length > 0 && (
        <div className="bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 p-4 rounded-2xl space-y-2 max-h-40 overflow-y-auto">
           {gameData.turnLog.map((log, i) => (
               <div key={i} className="flex items-center gap-2 text-xs font-bold text-red-200">
                   <Skull className="w-3 h-3 text-[#FF4D4D]" /> {log}
               </div>
           ))}
        </div>
      )}

      {/* Grid */}
      <div>
        <h3 className="text-gray-400 text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2 px-1">
          <Target className="w-4 h-4 text-[#FF4D4D]" /> Vote to Eliminate
        </h3>
        <div className="grid grid-cols-2 gap-3">
            {players.map(p => (
                <button 
                    key={p.id}
                    disabled={!p.isAlive}
                    onClick={() => requestVote(p.id)}
                    className={`relative p-4 rounded-2xl border-2 transition-all duration-200 group overflow-hidden ${
                        !p.isAlive 
                        ? 'bg-black/60 border-gray-800 opacity-50 grayscale cursor-not-allowed' 
                        : 'bg-black/40 border-gray-700 hover:border-[#FF4D4D] hover:bg-[#FF4D4D]/10 hover:scale-[1.02] active:scale-95'
                    }`}
                >
                    <div className="flex justify-between items-start mb-3 relative z-10">
                        <span className={`font-black text-sm truncate block max-w-[80%] uppercase ${!p.isAlive ? 'text-gray-600 line-through' : 'text-white'}`}>
                            {p.name}
                        </span>
                        {p.isAlive ? (
                            <div className="w-3 h-3 bg-[#66CC33] rounded-full shadow-[0_0_10px_#66CC33] animate-pulse"></div>
                        ) : (
                            <Skull className="w-4 h-4 text-gray-600" />
                        )}
                    </div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wide relative z-10">
                        {p.isAlive ? 'Active' : 'Eliminated'}
                    </div>
                </button>
            ))}
        </div>
      </div>

      {/* Modal */}
      {voteTarget !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-200">
            <Panel className="w-full max-w-sm border-[#FF4D4D] animate-in zoom-in duration-300">
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-[#FF4D4D]/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-[#FF4D4D]">
                        <AlertTriangle className="w-10 h-10 text-[#FF4D4D]" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 uppercase italic">Eliminate?</h3>
                    <p className="text-gray-300 font-bold">
                        Vote out <span className="text-[#FF4D4D] text-lg bg-black/50 px-2 rounded mx-1">{players.find(p => p.id === voteTarget)?.name}</span>?
                    </p>
                </div>
                <div className="flex gap-4">
                    <Button variant="secondary" onClick={() => setVoteTarget(null)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmVote}>
                        ELIMINATE
                    </Button>
                </div>
            </Panel>
        </div>
      )}
    </div>
  );

  const renderGuess = () => {
    const sortedCards = [...CARDS_DB].sort((a, b) => a.name.localeCompare(b.name));
    return (
      <div className="space-y-6 animate-in zoom-in duration-300 pb-24">
         <div className="bg-[#990000] border-4 border-[#FF4D4D] text-white p-8 rounded-3xl shadow-2xl text-center mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-20"></div>
            <VenetianMask className="w-40 h-40 absolute -right-8 -top-8 text-black/30 rotate-12" />
            
            <h2 className="text-3xl font-black uppercase italic drop-shadow-[0_4px_0_rgba(0,0,0,0.5)] mb-2 relative z-10">Impostor Caught!</h2>
            <p className="font-bold text-red-100 text-sm relative z-10">
               <span className="text-[#FFCC00] bg-black/40 px-2 py-0.5 rounded border border-white/10">{gameData.caughtImpostor?.name}</span>'s Last Chance!
            </p>
         </div>

         <Panel>
            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Guess Civilian Card</label>
            <select 
                className="w-full p-4 border-2 border-gray-600 rounded-xl bg-black/60 focus:border-[#B54DFF] outline-none text-white font-bold appearance-none cursor-pointer uppercase"
                value={guessSelection}
                onChange={(e) => setGuessSelection(e.target.value)}
            >
                <option value="">-- Tap to Select --</option>
                {sortedCards.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>

            {guessSelection && (
                <div className="mt-8 flex justify-center animate-in fade-in slide-in-from-bottom-4">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-[#B54DFF]/40 blur-xl rounded-full"></div>
                        <div className="relative transform hover:scale-105 transition-transform">
                            <CardImage 
                                id={guessSelection} 
                                name={sortedCards.find(c => c.id === guessSelection)?.name} 
                                type="Selected Guess" 
                                size="md"
                            />
                        </div>
                         <div className="absolute -top-3 -right-3 bg-[#FFCC00] text-[#553300] text-[10px] font-black px-3 py-1 rounded-full shadow-lg border-2 border-white uppercase tracking-wider">
                            YOUR GUESS
                        </div>
                    </div>
                </div>
            )}
        </Panel>

        <Button variant="purple" onClick={handleImpostorGuess} disabled={!guessSelection}>
          CONFIRM GUESS
        </Button>
      </div>
    );
  };

  const renderEnd = () => (
    <div className="min-h-full flex flex-col items-center animate-in zoom-in duration-500 pb-24 pt-8">
      <div className="mb-8 relative animate-bounce">
        {/* Glow Effect Behind Image */}
        <div className={`absolute inset-0 blur-[60px] opacity-60 ${winner === 'civilian' ? 'bg-[#4A8DFF]' : 'bg-[#FF4D4D]'}`}></div>
        
        {winner === 'civilian' ? (
            // --- CIVILIAN WIN IMAGE ---
            <div className="relative z-10">
                <img 
                    src="/civilian_logo.jpg" 
                    alt="Civilian Win" 
                    className="w-40 h-40 object-cover rounded-[2rem] shadow-[0_10px_0_#1A3D7B] border-4 border-[#8AC0FF]"
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                    }}
                />
                {/* Fallback Icon */}
                <div className="hidden bg-gradient-to-b from-[#4A8DFF] to-[#2A5DAB] p-8 rounded-[2rem] shadow-[0_10px_0_#1A3D7B] border-4 border-[#8AC0FF]">
                    <ShieldAlert className="w-24 h-24 text-white drop-shadow-md" />
                </div>
            </div>
        ) : (
            // --- IMPOSTOR WIN IMAGE ---
            <div className="relative z-10">
                <img 
                    src="/impostor_logo.jpg" 
                    alt="Impostor Win" 
                    className="w-40 h-40 object-cover rounded-[2rem] shadow-[0_10px_0_#660000] border-4 border-[#FF8888]"
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                    }}
                />
                {/* Fallback Icon */}
                <div className="hidden bg-gradient-to-b from-[#FF4D4D] to-[#990000] p-8 rounded-[2rem] shadow-[0_10px_0_#660000] border-4 border-[#FF8888]">
                    <VenetianMask className="w-24 h-24 text-white drop-shadow-md" />
                </div>
            </div>
        )}
        
        <div className="absolute -top-6 -right-6 bg-[#FFCC00] p-3 rounded-2xl shadow-[0_4px_0_#CC9900] border-2 border-white z-20">
            <Crown className="w-8 h-8 text-[#553300] fill-current" />
        </div>
      </div>
      
      <h1 className={`text-5xl font-black uppercase tracking-tighter text-center leading-none mb-3 drop-shadow-[0_4px_0_rgba(0,0,0,1)] stroke-black ${winner === 'civilian' ? 'text-[#4A8DFF]' : 'text-[#FF4D4D]'}`}>
        {winner === 'civilian' ? 'CIVILIANS WIN' : 'IMPOSTOR WINS'}
      </h1>
      <p className="text-white font-bold text-center uppercase tracking-widest text-xs mb-10 bg-black/60 px-4 py-2 rounded-full border border-white/20">{winReason}</p>

      {/* Card Reveal */}
      <div className="w-full grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-b from-[#2A5DAB]/80 to-[#1A3D7B]/80 p-4 rounded-2xl border-2 border-[#4A8DFF] flex flex-col items-center shadow-lg">
             <span className="text-[10px] font-black text-[#8AC0FF] uppercase tracking-widest mb-3">Civilian Card</span>
             <CardImage id={gameData.civilianCard.id} name={gameData.civilianCard.name} type="Civilian" size="sm" />
          </div>
          <div className="bg-gradient-to-b from-[#990000]/80 to-[#660000]/80 p-4 rounded-2xl border-2 border-[#FF4D4D] flex flex-col items-center shadow-lg">
             <span className="text-[10px] font-black text-[#FF8888] uppercase tracking-widest mb-3">Impostor Card</span>
             <CardImage id={gameData.impostorCard.id} name={gameData.impostorCard.name} type="Impostor" size="sm" />
          </div>
      </div>

      {/* Player List Result */}
      <div className="w-full bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden mb-8">
          {players.map(p => (
              <div key={p.id} className="flex justify-between items-center p-4 border-b border-white/10 last:border-0">
                  <span className={`font-bold uppercase text-sm ${p.isAlive ? 'text-white' : 'text-gray-500 line-through'}`}>{p.name}</span>
                  <div className="flex items-center gap-2">
                      {p.isImpostor ? (
                          <span className="text-[10px] bg-[#FF4D4D] text-white px-2 py-1 rounded font-black border-b-2 border-[#990000]">IMP</span>
                      ) : (
                          <span className="text-[10px] bg-[#4A8DFF] text-white px-2 py-1 rounded font-black border-b-2 border-[#2A5DAB]">CIV</span>
                      )}
                  </div>
              </div>
          ))}
      </div>

      <div className="flex flex-col gap-3 w-full">
        <Button variant="success" onClick={initializeGame}>
            <RefreshCw className="w-5 h-5" /> Play Again
        </Button>
        <Button variant="secondary" onClick={exitGame}>
            <LogOut className="w-5 h-5" /> Exit Game
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1c2c] to-[#4a1c40] font-sans flex justify-center selection:bg-[#4A8DFF] selection:text-white overflow-hidden">
      
      {/* BACKGROUND IMAGE CLASH ROYALE LEGENDARY ARENA */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        style={{ backgroundImage: "url('https://wallpapers.com/images/hd/clash-royale-night-party-u368i2r9enc9mqmj.jpg')" }}
      ></div>
      {/* Gradient Overlay for Readability */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>

      <div className="w-full max-w-md min-h-screen flex flex-col relative z-10 border-x border-white/5 bg-black/20 backdrop-blur-sm">
        
        {/* Top Bar */}
        <header className="px-6 py-4 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-[#FFCC00] to-[#FF9900] p-1.5 rounded-lg shadow-[0_0_15px_rgba(255,204,0,0.6)] border border-[#FFFF00]">
                <Crown className="w-6 h-6 text-white fill-current drop-shadow-sm" />
            </div>
            <h1 className="font-black text-xl tracking-wider italic text-white drop-shadow-[0_2px_0_rgba(0,0,0,1)] uppercase">
                Royale <span className="text-[#FF4D4D]">Sus</span>
            </h1>
          </div>
          {phase !== 'setup' && phase !== 'names' && (
             <div className="bg-black/60 border border-white/20 px-3 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-widest backdrop-blur-md">
                {players.filter(p => p.isAlive).length} Alive
             </div>
          )}
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar px-6 pt-6 pb-12">
            {phase === 'setup' && renderSetup()}
            {phase === 'names' && renderNames()}
            {phase === 'reveal' && renderReveal()}
            {phase === 'playing' && renderPlaying()}
            {phase === 'guess' && renderGuess()}
            {phase === 'end' && renderEnd()}
        </main>
      </div>
    </div>
  );
}