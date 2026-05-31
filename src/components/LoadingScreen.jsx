import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-background px-4 text-brand-text">
      <div className="flex w-full max-w-sm flex-col items-center gap-5 rounded-[2rem] border border-brand-border bg-white/70 px-8 py-10 text-center shadow-sm backdrop-blur-xl">
        <motion.div
          className="relative h-16 w-16"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
        >
          <div className="absolute inset-0 rounded-full border border-brand-border" />
          <div className="absolute inset-2 rounded-full border border-brand-primary/40 border-t-transparent" />
        </motion.div>
        <div className="space-y-1">
          <p className="font-serif text-2xl italic text-brand-text">
            Loading experience
          </p>
          <p className="text-sm text-brand-text/60">
            Preparing the Devotech Solutions interface
          </p>
        </div>
      </div>
    </div>
  );
}

