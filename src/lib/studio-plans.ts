import { packages } from '@data/pricing';
import type { VitraPlan } from '@/components/ui/vitra-pricing';

export const studioPlans: VitraPlan[] = packages.map((pack) => ({
  id: pack.id,
  name: pack.name,
  monthly: pack.price,
  yearly: pack.price,
  popular: pack.popular,
  features: pack.included.slice(0, 4),
}));
