import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Zap, Award, Star } from 'lucide-react';
import { MOCK_LEADERBOARD } from '@shared/mock-arena';
import { cn } from '@/lib/utils';
export function LeaderboardPage() {
  const topThree = MOCK_LEADERBOARD.slice(0, 3);
  const others = MOCK_LEADERBOARD.slice(3);
  return (
    <div className="space-y-12">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-5xl font-black tracking-tight mb-4">HALL OF FAME</h1>
        <p className="text-muted-foreground text-lg">L'élite de l'Arena. Seuls les agents les plus persévérants atteignent le sommet.</p>
      </header>
      {/* Podium Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-4xl mx-auto py-10">
        {/* 2nd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="order-2 md:order-1"
        >
          <div className="text-center pb-4">
            <Award className="size-10 text-slate-400 mx-auto mb-2" />
            <div className="size-24 rounded-3xl bg-slate-400/20 mx-auto p-1 border border-slate-400/30">
              <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${topThree[1].name}`} className="w-full h-full object-cover rounded-2xl" alt="" />
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-slate-400/20 text-center relative">
             <div className="font-bold text-lg mb-1">{topThree[1].name}</div>
             <div className="text-xs text-muted-foreground uppercase font-mono">Niveau {topThree[1].level}</div>
             <div className="mt-4 text-slate-400 font-black">{topThree[1].xp.toLocaleString()} XP</div>
          </div>
        </motion.div>
        {/* 1st Place */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="order-1 md:order-2 scale-110 relative z-10"
        >
          <div className="text-center pb-6">
            <Trophy className="size-14 text-yellow-500 mx-auto mb-2 animate-pulse-glow" />
            <div className="size-28 rounded-3xl bg-yellow-500/20 mx-auto p-1 border-2 border-yellow-500 shadow-yellow-500/40">
              <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${topThree[0].name}`} className="w-full h-full object-cover rounded-2xl" alt="" />
            </div>
          </div>
          <div className="glass-panel p-8 rounded-3xl border-yellow-500/30 text-center shadow-lg shadow-yellow-500/10">
             <div className="font-black text-2xl mb-1 text-glow-cyan">{topThree[0].name}</div>
             <div className="text-xs text-yellow-500 uppercase font-mono tracking-widest">LÉGENDE DE L'ARENA</div>
             <div className="mt-4 text-white text-xl font-black">{topThree[0].xp.toLocaleString()} XP</div>
             <Star className="absolute top-2 right-2 text-yellow-500 size-4" />
          </div>
        </motion.div>
        {/* 3rd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="order-3"
        >
          <div className="text-center pb-4">
            <Award className="size-10 text-amber-700 mx-auto mb-2" />
            <div className="size-20 rounded-3xl bg-amber-700/20 mx-auto p-1 border border-amber-700/30">
              <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${topThree[2].name}`} className="w-full h-full object-cover rounded-2xl" alt="" />
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-amber-700/20 text-center">
             <div className="font-bold text-lg mb-1">{topThree[2].name}</div>
             <div className="text-xs text-muted-foreground uppercase font-mono">Niveau {topThree[2].level}</div>
             <div className="mt-4 text-amber-700 font-black">{topThree[2].xp.toLocaleString()} XP</div>
          </div>
        </motion.div>
      </div>
      {/* Table Section */}
      <div className="max-w-4xl mx-auto">
        <div className="glass-panel rounded-3xl border-white/5 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5 border-b border-white/5 text-xs text-muted-foreground uppercase font-mono text-left">
                <th className="px-6 py-4">Rang</th>
                <th className="px-6 py-4">Agent</th>
                <th className="px-6 py-4">Niveau</th>
                <th className="px-6 py-4">XP Total</th>
                <th className="px-6 py-4 text-right">Série</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MOCK_LEADERBOARD.map((user, i) => (
                <motion.tr 
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "group transition-colors",
                    user.name === "Root_Vance" ? "bg-primary/5" : "hover:bg-white/5"
                  )}
                >
                  <td className="px-6 py-4">
                    <span className={cn(
                      "font-mono text-lg font-bold",
                      i < 3 ? "text-primary" : "text-muted-foreground"
                    )}>
                      #{i + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-white/5 overflow-hidden border border-white/10 shrink-0">
                        <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${user.name}`} alt="" />
                      </div>
                      <span className={cn(
                        "font-bold",
                        user.name === "Root_Vance" && "text-primary"
                      )}>
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs px-2 py-1 bg-white/5 rounded border border-white/10">LVL {user.level}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Zap className="size-4 text-primary" />
                      <span className="font-black">{user.xp.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-2 text-orange-500 font-bold">
                      <Flame className="size-4" />
                      {user.streak}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}