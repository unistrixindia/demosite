import React from "react";
import * as Icons from "lucide-react";

interface IconProps extends Omit<React.ComponentProps<"svg">, "ref"> {
  name: string;
  className?: string;
  size?: number;
}

export default function Icon({ name, className = "", size = 20, ...props }: IconProps) {
  // Map our custom keys to Lucide components
  const map: Record<string, React.ComponentType<any>> = {
    Ruler: Icons.Ruler,
    Layers: Icons.Layers,
    Cpu: Icons.Cpu,
    Bridge: Icons.Waypoints, // Waypoints has an structural cable-bridge layout
    ShieldAlert: Icons.ShieldAlert,
    Grid: Icons.Grid,
    Workflow: Icons.Workflow,
    Tv: Icons.Tv,
    HardHat: Icons.HardHat,
    Compass: Icons.Compass,
    Construction: Icons.Construction,
    Check: Icons.Check,
    Star: Icons.Star,
    Menu: Icons.Menu,
    X: Icons.X,
    ChevronDown: Icons.ChevronDown,
    ChevronUp: Icons.ChevronUp,
    ArrowRight: Icons.ArrowRight,
    Activity: Icons.Activity,
    RulerHorizontal: Icons.DraftingCompass,
    Settings: Icons.Settings,
    FileText: Icons.FileText,
    Building: Icons.Building,
    MapPin: Icons.MapPin,
    Calendar: Icons.Calendar,
    DollarSign: Icons.DollarSign,
    Anchor: Icons.Anchor
  };

  const LucideIcon = map[name] || Icons.HelpCircle;

  return <LucideIcon className={className} size={size} {...props} />;
}
