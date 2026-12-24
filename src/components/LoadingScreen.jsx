import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-background px-4 text-brand-navy">
      <div className="flex w-full max-w-xs flex-col items-center gap-4 rounded-2xl border border-brand-border bg-white px-8 py-9 text-center shadow-card">
        <motion.div
          className="relative h-12 w-12"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        >
          <div className="absolute inset-0 rounded-full border-2 border-slate-200" />
          <div className="absolute inset-0 rounded-full border-2 border-brand-primary border-t-transparent" />
        </motion.div>
        <div>
          <p className="text-sm font-semibold text-brand-navy">
            Loading DevoTech Solutions
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Preparing interface...
          </p>
        </div>
      </div>
    </div>
  );
}
