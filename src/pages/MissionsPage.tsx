import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Terminal, 
  Shield, 
  Zap, 
  Network, 
  ChevronRight,
  Code
} from 'lucide-react';
import { MOCK_MISSIONS } from '@shared/mock-arena';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
const categoryIcons: Record<string, any> = {
  Linux: Terminal,
  Web: Shield,
  Network: Network,
  Binary: Code,
  OSINT: Search
};
const difficultyColors: Record<string, string> = {
  Facile: "bg-green-500/10 text-green-500 border-green-500/20",
  Moyen: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  Difficile: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  Expert: "bg-red-500/10 text-red-500 border-red-500/20"
};
export function MissionsPage() {
  const [search, setSearch] = useState("");
  const filteredMissions = MOCK_MISSIONS.filter(m => 
    m.title.toLowerCase().includes(search.toLowerCase()) || 
    m.category.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-black tracking-tight mb-4">MISSIONS HUB</h1>
        <p className="text-muted-foreground text-lg">Sélectionnez votre prochain objectif. Gagnez de l'XP et augmentez votre rang.</p>
      </header>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
          <Input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher une mission, une techno, une catégorie..." 
            className="pl-12 h-14 bg-black/40 border-white/10 rounded-xl focus:border-primary/50 transition-all"
          />
        </div>
        <Button variant="outline" className="h-14 px-6 gap-2 border-white/10 hover:bg-white/5 rounded-xl">
          <Filter className="size-5" /> Filtres
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMissions.map((mission, i) => {
          const Icon = categoryIcons[mission.category] || Zap;
          return (
            <motion.div 
              key={mission.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="glass-panel flex flex-col p-6 rounded-2xl border-white/5 hover:border-primary/30 transition-all group h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="size-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/5">
                  <Icon className="text-primary size-6" />
                </div>
                <Badge variant="outline" className={difficultyColors[mission.difficulty]}>
                  {mission.difficulty}
                </Badge>
              </div>
              <div className="flex-1">
                <div className="text-xs text-primary font-mono tracking-widest uppercase mb-2">{mission.category}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{mission.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {mission.description}
                </p>
              </div>
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="text-primary size-4" />
                  <span className="font-black text-white">{mission.xp} XP</span>
                </div>
                <Button className="bg-primary/10 text-primary hover:bg-primary hover:text-black border border-primary/20 transition-all font-bold group">
                  S'INFILTRER <ChevronRight className="ml-1 size-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
      {filteredMissions.length === 0 && (
        <div className="text-center py-20 glass-panel rounded-3xl border-dashed border-white/10">
          <Search className="size-12 text-muted-foreground mx-auto mb-4 opacity-20" />
          <h3 className="text-xl font-bold mb-2">Aucun objectif trouvé</h3>
          <p className="text-muted-foreground">Ajustez vos filtres ou effectuez une nouvelle recherche.</p>
        </div>
      )}
    </div>
  );
}