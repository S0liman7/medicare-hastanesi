import {
  Baby,
  Bone,
  Brain,
  Ear,
  Eye,
  HeartPulse,
  Hospital,
  ScanFace,
  Siren,
  Smile,
  Stethoscope,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

/** Maps the icon names stored on departments to lucide components (tree-shaken). */
const ICONS: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  'heart-pulse': HeartPulse,
  bone: Bone,
  baby: Baby,
  smile: Smile,
  eye: Eye,
  ear: Ear,
  brain: Brain,
  'scan-face': ScanFace,
  siren: Siren,
};

export function DepartmentIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = ICONS[name] ?? Hospital;
  return <Icon aria-hidden="true" {...props} />;
}
