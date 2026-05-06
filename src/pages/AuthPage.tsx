import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Terminal, Github, Chrome, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
export function AuthPage() {
  const navigate = useNavigate();
  const handleLogin = (provider: string) => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: `Connexion à l'Arena via ${provider}...`,
        success: 'Accès autorisé. Bienvenue, Agent.',
        error: 'Échec de la connexion.',
      }
    );
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 blur-[120px]" />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="size-16 bg-primary rounded-2xl flex items-center justify-center shadow-cyan-glow mx-auto mb-6">
            <Terminal className="text-black size-8" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-glow-cyan mb-2">ACCÈS TERMINAL</h1>
          <p className="text-muted-foreground">Authentification requise pour entrer dans l'Arena.</p>
        </div>
        <div className="glass-panel p-8 rounded-3xl border-white/10 space-y-4">
          <Button 
            onClick={() => handleLogin('GitHub')}
            variant="outline" 
            className="w-full h-14 border-white/10 hover:bg-white/5 bg-black/40 text-lg flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            <Github className="size-6" /> Continuer avec GitHub
          </Button>
          <Button 
            onClick={() => handleLogin('Google')}
            variant="outline" 
            className="w-full h-14 border-white/10 hover:bg-white/5 bg-black/40 text-lg flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            <Chrome className="size-6" /> Continuer avec Google
          </Button>
          <div className="pt-6 border-t border-white/5">
            <div className="flex items-start gap-3 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl">
              <ShieldAlert className="text-yellow-500 size-5 mt-0.5 shrink-0" />
              <p className="text-xs text-yellow-500/80 leading-relaxed">
                En vous connectant, vous acceptez les règles d'engagement de l'Arena. Toute tentative de triche entraînera une suspension permanente.
              </p>
            </div>
          </div>
        </div>
        <p className="text-center mt-8 text-xs text-muted-foreground uppercase tracking-widest opacity-50">
          Powered by Global Security Protocol v4.2
        </p>
      </motion.div>
    </div>
  );
}