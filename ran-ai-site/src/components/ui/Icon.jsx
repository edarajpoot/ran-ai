import {
  ChartNoAxesCombined,
  Code,
  Eye,
  Lightbulb,
  MessageCircle,
  PenTool,
  Puzzle,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  HeartPulse,
  Landmark,
  Truck,
  Headset,
  ShoppingCart,
  Trophy,
  Megaphone,
} from 'lucide-react'

// Only the icons listed here are bundled. To use another one from
// https://lucide.dev/icons, import it above and add it to this map.
const ICONS = {
  ChartNoAxesCombined,
  Code,
  Eye,
  Lightbulb,
  MessageCircle,
  PenTool,
  Puzzle,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  HeartPulse,
  Landmark,
  Truck,
  Headset,
  ShoppingCart,
  Trophy,
  Megaphone,
}

/** Renders a lucide icon by name, falling back to <Code />. */
export default function Icon({ name, size = 24 }) {
  const Component = ICONS[name] ?? Code
  return <Component size={size} aria-hidden="true" />
}
