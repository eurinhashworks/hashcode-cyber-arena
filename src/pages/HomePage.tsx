import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, Shield, Zap, Users, ArrowRight, ShieldCheck, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function HomePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />
      {/* Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="size-10 bg-primary rounded-xl flex items-center justify-center shadow-cyan-glow">
            <Terminal className="text-black size-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-glow-cyan">HASHCODE</span>
        </div>
        <div className="flex gap-4">
          <Link to="/auth">
            <Button variant="ghost" className="text-white hover:text-primary">Connexion</Button>
          </Link>
          <Link to="/auth">
            <Button className="bg-primary text-black hover:bg-primary/90 font-bold px-6">REJOINDRE</Button>
          </Link>
        </div>
      </nav>
      <section className="max-w-7xl mx-auto px-4 py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              <Zap className="size-3" /> Accès Alpha Ouvert
            </div>
            <h1 className="text-6xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-6">
              DEVIENS <span className="text-primary text-glow-cyan italic">PLUS</span> QU'UN ÉTUDIANT.
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed">
              Entre dans l'Arena. Apprends la cybersécurité, le Linux et le réseau à travers des missions réelles et une progression RPG unique.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/auth">
                <Button size="lg" className="bg-primary text-black hover:bg-primary/80 h-14 px-10 text-lg font-bold group">
                  LANCER LA SÉQUENCE <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/leaderboard">
                <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 h-14 px-10 text-lg font-bold">
                  VOIR LE RANKING
                </Button>
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px]" />
              <div className="glass-panel border-primary/30 p-8 rounded-3xl relative overflow-hidden">
                <div className="flex items-center gap-4 mb-6">
                  <div className="size-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <ShieldCheck className="text-primary size-6" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-widest">Dernière Intrusion</div>
                    <div className="text-lg font-mono text-white">SYSTEM_BREACH::SUCCESS</div>
                  </div>
                </div>
                <div className="space-y-4 font-mono text-sm opacity-60">
                  <div className="text-primary">$ nmap -sV 192.168.1.1</div>
                  <div>Scanning ports...</div>
                  <div>Port 80/tcp open - Apache 2.4.41</div>
                  <div className="text-secondary">$ searchsploit apache 2.4</div>
                  <div className="text-red-400">Critical vulnerability detected!</div>
                </div>
                <div className="mt-8 flex justify-between items-end">
                  <div>
                    <div className="text-4xl font-black text-white">4.2k</div>
                    <div className="text-xs text-muted-foreground uppercase">Agents Actifs</div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-black text-primary">LVL 99</div>
                    <div className="text-xs text-muted-foreground uppercase">Capacité Max</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Missions Réelles", desc: "Des challenges inspirés de scénarios CTF réels pour forger tes compétences." },
            { icon: Zap, title: "Progression RPG", desc: "Gagne de l'XP, monte en niveau et débloque des badges exclusifs à chaque réussite." },
            { icon: Users, title: "Communauté", desc: "Collabore avec d'autres agents et grimpe au sommet du leaderboard mondial." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="glass-panel p-8 rounded-2xl border-white/5"
            >
              <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="text-primary size-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}