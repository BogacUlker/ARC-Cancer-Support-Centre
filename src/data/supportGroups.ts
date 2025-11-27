import { SupportGroup } from "@/types";

export const supportGroups: SupportGroup[] = [
  {
    id: "1",
    name: "Cancer Type Support",
    description:
      "Connect with others facing similar diagnoses. We offer specialized groups for breast, lung, prostate, colorectal, and other cancer types.",
    type: "cancer-specific",
    schedule: "Multiple sessions weekly",
    icon: "heart-pulse",
    meetingDay: "Monday, Wednesday, Friday",
    meetingTime: "10:00 AM - 11:30 AM",
    isVirtual: false,
  },
  {
    id: "2",
    name: "Caregivers Circle",
    description:
      "A safe space for those caring for loved ones with cancer. Share experiences, learn coping strategies, and find support from others who understand.",
    type: "caregivers",
    schedule: "Tuesdays & Thursdays",
    icon: "hand-holding-heart",
    meetingDay: "Tuesday, Thursday",
    meetingTime: "6:00 PM - 7:30 PM",
    isVirtual: true,
  },
  {
    id: "3",
    name: "Young Adults (18-39)",
    description:
      "Cancer at any age is challenging, but young adults face unique concerns. Connect with peers navigating life, career, and relationships during treatment.",
    type: "young-adults",
    schedule: "Wednesdays",
    icon: "users",
    meetingDay: "Wednesday",
    meetingTime: "7:00 PM - 8:30 PM",
    isVirtual: true,
  },
  {
    id: "4",
    name: "Survivor Wellness",
    description:
      "For those who have completed treatment. Focus on life after cancer, managing survivorship challenges, and thriving in your new normal.",
    type: "survivors",
    schedule: "Saturdays",
    icon: "sun",
    meetingDay: "Saturday",
    meetingTime: "10:00 AM - 11:30 AM",
    isVirtual: false,
  },
  {
    id: "5",
    name: "Newly Diagnosed",
    description:
      "Just received a diagnosis? This group provides immediate support, helps navigate first steps, and connects you with essential resources.",
    type: "newly-diagnosed",
    schedule: "Weekly drop-in",
    icon: "compass",
    meetingDay: "Monday",
    meetingTime: "2:00 PM - 3:30 PM",
    isVirtual: false,
  },
  {
    id: "6",
    name: "Bereavement Support",
    description:
      "For those who have lost a loved one to cancer. A compassionate space to process grief and find comfort in shared understanding.",
    type: "bereavement",
    schedule: "Thursdays",
    icon: "heart",
    meetingDay: "Thursday",
    meetingTime: "4:00 PM - 5:30 PM",
    isVirtual: true,
  },
];
