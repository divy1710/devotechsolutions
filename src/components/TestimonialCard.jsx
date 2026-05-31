import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialCard({ testimonial }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 240, damping: 18 }}
      className="glass-panel h-full rounded-3xl p-6"
    >
      <Quote className="h-8 w-8 text-cyan-300/70" />
      <p className="mt-5 text-sm leading-7 text-slate-300">
        “{testimonial.review}”
      </p>
      <div className="mt-6 flex items-center gap-4">
        <img
          src={testimonial.photo}
          alt={testimonial.name}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-white/10"
          loading="lazy"
        />
        <div>
          <h3 className="font-semibold text-white">{testimonial.name}</h3>
          <p className="text-sm text-slate-400">
            {testimonial.position} · {testimonial.company}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
