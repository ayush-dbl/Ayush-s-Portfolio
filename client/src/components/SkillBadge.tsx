import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
  name: string;
  proficiency: number;
  delay?: number;
}

export function SkillBadge({ name, proficiency, delay = 0 }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -2 }}
    >
      <Badge
        variant="secondary"
        className="text-base py-2 px-4 rounded-full border border-border/50 bg-white hover:border-primary/50 transition-colors shadow-sm"
      >
        <span className="mr-2 font-medium">{name}</span>
        {proficiency > 0 && (
          <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md">
            {proficiency}%
          </span>
        )}
      </Badge>
    </motion.div>
  );
}
