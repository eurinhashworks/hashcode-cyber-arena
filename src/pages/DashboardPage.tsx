import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Flame, 
  Zap, 
  Target, 
  TrendingUp, 
  Award,
  Terminal,
  ShieldCheck,
  Search
} from 'lucide-react';
import { MOCK_CURRENT_USER } from '@shared/mock-arena';
import { Progress } from '@/components/ui/progress';
const iconMap: Record<string, any> = {
  ShieldAlert: ShieldCheck,
  Terminal: Terminal,
  Search: Search
};
export function DashboardPage() {
  const user = MOCK_CURRENT_USER;
  const xpPercent = (user.xp / user.nextLevelXp) * 100;
  return (
    <div className="space-y-10">
      {/* Header Profile Section */}
      <section className="glass-panel p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center border-primary/20">
        <div className="relative">
          <div className="size-32 rounded-3xl bg-gradient-to-br from-primary to-secondary p-1">
            <div className="w-full h-full rounded-[1.4rem] bg-black flex items-center justify-center overflow-hidden">
              <img 
                src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${user.name}`} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 size-10 bg-primary text-black rounded-xl font-black flex items-center justify-center shadow-cyan-glow border-2 border-black">
            {user.level}
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-black mb-1">{user.name}</h1>
          <p className="text-primary font-mono text-sm tracking-widest mb-6">{user.rank.toUpperCase()}</p>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono text-muted-foreground uppercase">
              <span>Niveau {user.level}</span>
              <span>{user.xp} / {user.nextLevelXp} XP</span>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${xpPercent}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-primary to-secondary shadow-cyan-glow"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Classement", value: "#5", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-500/10" },
          { label: "Série Actuelle", value: `${user.streak} Jours`, icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10" },
          { label: "Total XP", value: user.xp.toLocaleString(), icon: Zap, color: "text-primary", bg: "bg-primary/10" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 rounded-2xl border-white/5 flex items-center gap-6"
          >
            <div className={`size-14 rounded-xl ${stat.bg} flex items-center justify-center shrink-0`}>
              <stat.icon className={`${stat.color} size-7`} />
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest font-mono">{stat.label}</div>
              <div className="text-2xl font-black">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-10">
        {/* Missions Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Target className="text-primary size-6" />
            <h2 className="text-2xl font-bold tracking-tight">Missions Recommandées</h2>
          </div>
          <div className="space-y-4">
            {[1, 2].map((m) => (
              <div key={m} className="glass-panel p-5 rounded-2xl border-white/5 hover:border-primary/30 transition-all group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-xs text-primary font-mono mb-1">LINUX / MOYEN</div>
                    <h3 className="text-lg font-bold">Infiltration de Serveur v2</h3>
                  </div>
                  <div className="bg-primary/10 px-3 py-1 rounded-lg text-primary text-xs font-black">+450 XP</div>
                </div>
                <div className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  Le système cible présente une vulnérabilité critique sur le service SSH. Explorez les logs pour trouver un vecteur d'entrée.
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* Badges Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Award className="text-secondary size-6" />
            <h2 className="text-2xl font-bold tracking-tight">Badges Récents</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {user.badges.map((badge) => {
              const IconComp = iconMap[badge.icon] || ShieldCheck;
              return (
                <div key={badge.id} className="glass-panel p-4 rounded-2xl text-center border-white/5 hover:scale-105 transition-transform cursor-help">
                  <div className={`size-12 rounded-full mx-auto mb-3 bg-white/5 flex items-center justify-center ${badge.color}`}>
                    <IconComp className="size-6" />
                  </div>
                  <div className="text-xs font-bold leading-tight">{badge.name}</div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}