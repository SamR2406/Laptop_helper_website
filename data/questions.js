import {
  Apple,
  BatteryCharging,
  BatteryFull,
  BriefcaseBusiness,
  Code2,
  Gamepad2,
  GraduationCap,
  Laptop,
  Monitor,
  Palette,
  Plug,
  PoundSterling,
  Route,
  ShieldQuestion,
  Sparkles,
  Train,
  Weight,
  Wind
} from "lucide-react";

export const questions = [
  {
    id: "use_case",
    title: "What will you mainly use it for?",
    options: [
      { value: "office", title: "Office & productivity", description: "Spreadsheets, documents, video calls", icon: BriefcaseBusiness },
      { value: "student", title: "Student", description: "University work, light multitasking, portability", icon: GraduationCap },
      { value: "gaming", title: "Gaming", description: "AAA titles, high performance, good GPU", icon: Gamepad2 },
      { value: "creative", title: "Creative work", description: "Video editing, design, photo editing", icon: Palette },
      { value: "programming", title: "Programming", description: "Development, terminals, multiple windows", icon: Code2 },
      { value: "general", title: "General use", description: "Browsing, streaming, everyday tasks", icon: Laptop }
    ]
  },
  {
    id: "battery",
    title: "How important is battery life?",
    options: [
      { value: "all_day", title: "All day", description: "I need 8+ hours away from a plug", icon: BatteryFull },
      { value: "half_day", title: "Half day", description: "4-6 hours is fine, I'm often near a socket", icon: BatteryCharging },
      { value: "not_important", title: "Not important", description: "I'm mostly at a desk", icon: Plug }
    ]
  },
  {
    id: "budget",
    title: "What's your budget?",
    options: [
      { value: "under_400", title: "Under £400", description: "Reliable basics without overspending", icon: PoundSterling },
      { value: "400_700", title: "£400-£700", description: "A stronger everyday laptop with room to grow", icon: PoundSterling },
      { value: "700_1000", title: "£700-£1000", description: "Premium feel or stronger specialist performance", icon: PoundSterling },
      { value: "over_1000", title: "Over £1000", description: "Best displays, build quality and performance", icon: Sparkles }
    ]
  },
  {
    id: "portability",
    title: "How important is portability?",
    options: [
      { value: "very", title: "Very", description: "Lightweight and slim, I carry it everywhere", icon: Wind },
      { value: "somewhat", title: "Somewhat", description: "Occasional travel, not too heavy", icon: Train },
      { value: "not_at_all", title: "Not at all", description: "I want the biggest screen and best specs", icon: Monitor }
    ]
  },
  {
    id: "os",
    title: "Do you have an OS preference?",
    options: [
      { value: "Windows", title: "Windows", description: "Familiar, wide software support", icon: ShieldQuestion },
      { value: "macOS", title: "macOS", description: "Apple ecosystem, premium build", icon: Apple },
      { value: "no_preference", title: "No preference", description: "Show me the best option regardless", icon: Route }
    ]
  }
];
