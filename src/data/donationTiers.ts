import { DonationTier } from "@/types";

export const donationTiers: DonationTier[] = [
  {
    id: "1",
    amount: 25,
    title: "Comfort Kit",
    description: "Provide essential comfort items for one patient",
    impact:
      "Your gift provides a comfort kit with blankets, journals, and self-care items for someone beginning their cancer journey.",
  },
  {
    id: "2",
    amount: 50,
    title: "Support Session",
    description: "Fund one support group session",
    impact:
      "Your gift covers the cost of hosting one support group session, connecting patients and caregivers with understanding peers.",
    isPopular: true,
  },
  {
    id: "3",
    amount: 100,
    title: "Wellness Workshop",
    description: "Sponsor a wellness workshop",
    impact:
      "Your gift funds a wellness workshop teaching stress management, nutrition, or mindfulness to help patients thrive.",
  },
  {
    id: "4",
    amount: 250,
    title: "Family Support",
    description: "Support an entire family for one month",
    impact:
      "Your gift provides comprehensive support services for an entire family navigating cancer for one month.",
  },
];
