import {
  Home, Footprints, PenLine, BookOpen, Flame, Heart,
  Star, Compass,
} from "lucide-react";

interface DockNavProps {
  current: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: "home", label: "首页", icon: Home },
  { id: "xingshen", label: "行深", icon: Footprints },
  { id: "copying", label: "经典", icon: PenLine },
  { id: "principles", label: "原理", icon: BookOpen },
  { id: "practice", label: "践行", icon: Flame },
  { id: "weishi", label: "见证", icon: Heart },
  { id: "rules", label: "社规", icon: Star },
  { id: "guide", label: "引导", icon: Compass },
];

export default function DockNav({ current, onNavigate }: DockNavProps) {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
      <div className="glass-dock rounded-2xl px-3 py-2 flex items-center gap-1 shadow-2xl shadow-black/30">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl transition-all duration-300 min-w-[48px] ${
                isActive
                  ? "bg-[#D4AF37]/15 text-[#D4AF37]"
                  : "text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#F1F5F9]/5"
              }`}
            >
              <Icon
                size={18}
                className={`mb-0.5 transition-transform duration-300 ${
                  isActive ? "scale-110" : ""
                }`}
              />
              <span className="text-[10px] font-medium leading-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
