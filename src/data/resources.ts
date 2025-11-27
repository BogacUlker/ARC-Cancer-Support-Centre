import { Resource } from "@/types";

export const resources: Resource[] = [
  {
    id: "1",
    title: "Understanding Your Cancer Diagnosis",
    excerpt:
      "A comprehensive guide to help you understand what happens after receiving a cancer diagnosis, from tests to treatment planning.",
    type: "guide",
    category: "Getting Started",
    readingTime: 15,
    publishedAt: "2024-01-15",
    tags: ["diagnosis", "getting started", "treatment planning"],
  },
  {
    id: "2",
    title: "Managing Treatment Side Effects",
    excerpt:
      "Practical tips and strategies for coping with common side effects of cancer treatment, including fatigue, nausea, and more.",
    type: "article",
    category: "Treatment",
    readingTime: 8,
    publishedAt: "2024-01-20",
    tags: ["side effects", "treatment", "coping strategies"],
  },
  {
    id: "3",
    title: "Nutrition During Cancer Treatment",
    excerpt:
      "Expert advice on maintaining proper nutrition during treatment, with meal ideas and tips for managing appetite changes.",
    type: "guide",
    category: "Wellness",
    readingTime: 12,
    publishedAt: "2024-01-18",
    tags: ["nutrition", "wellness", "diet"],
  },
  {
    id: "4",
    title: "Talking to Your Children About Cancer",
    excerpt:
      "Age-appropriate guidance for having honest, supportive conversations with children about a family member's cancer diagnosis.",
    type: "article",
    category: "Family",
    readingTime: 10,
    publishedAt: "2024-01-22",
    tags: ["family", "children", "communication"],
  },
  {
    id: "5",
    title: "Financial Resources for Cancer Patients",
    excerpt:
      "A directory of financial assistance programs, insurance navigation tips, and resources to help manage the cost of cancer care.",
    type: "guide",
    category: "Practical Support",
    readingTime: 20,
    publishedAt: "2024-01-10",
    tags: ["financial", "insurance", "assistance programs"],
  },
  {
    id: "6",
    title: "Mindfulness Meditation for Cancer Patients",
    excerpt:
      "Watch this guided meditation video designed specifically for those going through cancer treatment.",
    type: "video",
    category: "Wellness",
    readingTime: 15,
    publishedAt: "2024-01-25",
    tags: ["meditation", "mindfulness", "stress relief"],
  },
  {
    id: "7",
    title: "Survivor Stories: Finding Hope After Diagnosis",
    excerpt:
      "Listen to inspiring stories from cancer survivors sharing their journey, challenges, and triumphs.",
    type: "podcast",
    category: "Inspiration",
    readingTime: 30,
    publishedAt: "2024-01-28",
    tags: ["survivor stories", "hope", "inspiration"],
  },
  {
    id: "8",
    title: "National Cancer Institute Resources",
    excerpt:
      "Access comprehensive cancer information, clinical trial databases, and research from the National Cancer Institute.",
    type: "external",
    category: "Research",
    publishedAt: "2024-01-05",
    tags: ["research", "clinical trials", "NCI"],
    externalUrl: "https://www.cancer.gov",
  },
];

export const resourceCategories = [
  "All Resources",
  "Getting Started",
  "Treatment",
  "Wellness",
  "Family",
  "Practical Support",
  "Inspiration",
  "Research",
];
