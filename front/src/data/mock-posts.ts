import type { Post } from "@/lib/types"

export const mockPosts: Post[] = [
  {
    id: "1",
    slug: "first-trimester-nutrition-guide",
    title: "Essential Nutrition Guide for Your First Trimester",
    subtitle: "Building healthy habits for you and your growing baby",
    excerpt:
      "Discover the key nutrients your body needs during the first trimester and how to manage morning sickness while maintaining a healthy diet.",
    tags: ["pregnancy", "nutrition", "first-trimester"],
    coverImage: "/pregnant-woman-eating-healthy-meal.png",
    author: "Dr. Sarah Johnson",
    publishedAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
    status: "published",
    readingTime: 5,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "Why First Trimester Nutrition Matters",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "The first trimester is a critical time for your baby's development. During these first 12 weeks, your baby's major organs and systems begin to form. Proper nutrition during this time can help ensure healthy development and may reduce the risk of birth defects.",
        order: 2,
      },
      {
        id: "s3",
        type: "title",
        content: "Essential Nutrients to Focus On",
        level: "h2",
        order: 3,
      },
      {
        id: "s4",
        type: "paragraph",
        content:
          "Folic acid is perhaps the most important nutrient during early pregnancy. It helps prevent neural tube defects and supports your baby's brain and spinal cord development. Aim for 400-800 micrograms daily through supplements and folate-rich foods like leafy greens, citrus fruits, and fortified cereals.",
        order: 4,
      },
      {
        id: "s5",
        type: "image",
        url: "/colorful-fruits-and-vegetables-rich-in-folate.png",
        alt: "Colorful array of folate-rich foods including spinach, oranges, and fortified cereals",
        caption: "Folate-rich foods to include in your first trimester diet",
        order: 5,
      },
    ],
  },
  {
    id: "2",
    slug: "postpartum-recovery-timeline",
    title: "Your Postpartum Recovery: What to Expect Week by Week",
    subtitle: "A comprehensive guide to healing after childbirth",
    excerpt:
      "Understanding the postpartum recovery process can help you prepare for the weeks ahead and know what's normal during this important healing time.",
    tags: ["postpartum", "recovery", "healing"],
    coverImage: "/new-mother-resting-with-baby.png",
    author: "Dr. Maria Rodriguez",
    publishedAt: "2024-01-10T14:30:00Z",
    updatedAt: "2024-01-10T14:30:00Z",
    status: "published",
    readingTime: 7,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "The First Week: Immediate Recovery",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "The first week after delivery is all about rest and initial healing. Your body has just accomplished something incredible, and it needs time to recover. You may experience bleeding (lochia), cramping as your uterus contracts back to its normal size, and breast changes as your milk comes in.",
        order: 2,
      },
      {
        id: "s3",
        type: "title",
        content: "Weeks 2-6: Gradual Healing",
        level: "h2",
        order: 3,
      },
      {
        id: "s4",
        type: "paragraph",
        content:
          "During this period, you'll gradually start to feel more like yourself. Bleeding should decrease and eventually stop, and you may begin to feel ready for light activities. However, it's important to listen to your body and not rush the recovery process.",
        order: 4,
      },
    ],
  },
  {
    id: "3",
    slug: "newborn-sleep-patterns-guide",
    title: "Understanding Your Newborn's Sleep Patterns",
    subtitle: "Helping your baby (and you) get better rest",
    excerpt:
      "Learn about normal newborn sleep patterns and gentle strategies to help establish healthy sleep habits from the very beginning.",
    tags: ["newborn", "sleep", "baby-care"],
    coverImage: "/peaceful-sleeping-newborn-baby.png",
    author: "Lisa Chen, Certified Sleep Consultant",
    publishedAt: "2024-01-08T09:15:00Z",
    updatedAt: "2024-01-08T09:15:00Z",
    status: "published",
    readingTime: 6,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "What's Normal for Newborn Sleep",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "Newborns typically sleep 14-17 hours per day, but this sleep is broken into short periods of 2-4 hours. This is completely normal and necessary for their development. Their sleep cycles are much shorter than adults, and they spend more time in REM sleep, which is crucial for brain development.",
        order: 2,
      },
    ],
  },
  {
    id: "4",
    slug: "breastfeeding-basics-new-moms",
    title: "Breastfeeding Basics: A Guide for New Moms",
    subtitle: "Everything you need to know to get started",
    excerpt:
      "Starting your breastfeeding journey can feel overwhelming. This comprehensive guide covers the basics to help you feel confident and prepared.",
    tags: ["breastfeeding", "newborn", "postpartum"],
    coverImage: "/mother-breastfeeding-newborn-baby.png",
    author: "Jennifer Walsh, IBCLC",
    publishedAt: "2024-01-05T11:20:00Z",
    updatedAt: "2024-01-05T11:20:00Z",
    status: "published",
    readingTime: 8,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "Getting Started: The First Few Days",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "The first few days of breastfeeding are a learning experience for both you and your baby. Your body is producing colostrum, a nutrient-rich first milk that's perfect for your newborn's needs. Don't worry if it seems like there's not much - a little goes a long way!",
        order: 2,
      },
    ],
  },
  {
    id: "5",
    slug: "managing-pregnancy-anxiety",
    title: "Managing Anxiety During Pregnancy: You're Not Alone",
    subtitle: "Practical strategies for mental wellness",
    excerpt:
      "Pregnancy can bring up many emotions, including anxiety. Learn healthy coping strategies and when to seek additional support.",
    tags: ["mental-health", "pregnancy", "anxiety"],
    coverImage: "/pregnant-woman-meditating-peacefully.png",
    author: "Dr. Amanda Foster, Perinatal Psychologist",
    publishedAt: "2024-01-03T16:45:00Z",
    updatedAt: "2024-01-03T16:45:00Z",
    status: "published",
    readingTime: 6,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "Understanding Pregnancy Anxiety",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "It's completely normal to feel anxious during pregnancy. Your body is changing, your life is about to change dramatically, and there are so many unknowns. Some level of worry is expected, but if anxiety is interfering with your daily life, it's important to address it.",
        order: 2,
      },
    ],
  },
  {
    id: "6",
    slug: "baby-proofing-checklist",
    title: "The Ultimate Baby-Proofing Checklist",
    subtitle: "Keeping your little explorer safe",
    excerpt:
      "As your baby becomes more mobile, it's time to think about safety. This comprehensive checklist will help you create a safe environment for your curious little one.",
    tags: ["baby-care", "safety", "newborn"],
    coverImage: "/baby-crawling-in-safe-living-room.png",
    author: "Mark Thompson, Child Safety Expert",
    publishedAt: "2024-01-01T08:00:00Z",
    updatedAt: "2024-01-01T08:00:00Z",
    status: "published",
    readingTime: 5,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "When to Start Baby-Proofing",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "Most experts recommend starting to baby-proof your home when your little one is around 4-6 months old, before they become mobile. This gives you time to identify potential hazards and make necessary changes before your baby starts crawling and exploring.",
        order: 2,
      },
    ],
  },
  {
    id: "7",
    slug: "postpartum-depression-support",
    title: "Recognizing and Getting Help for Postpartum Depression",
    subtitle: "You deserve support and care",
    excerpt:
      "Postpartum depression affects many new mothers. Learn the signs, understand that it's not your fault, and discover resources for getting help.",
    tags: ["mental-health", "postpartum", "depression"],
    coverImage: "/supportive-hands-reaching-out-to-help.png",
    author: "Dr. Rachel Green, Maternal Mental Health Specialist",
    publishedAt: "2023-12-28T13:30:00Z",
    updatedAt: "2023-12-28T13:30:00Z",
    status: "published",
    readingTime: 7,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "Understanding Postpartum Depression",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "Postpartum depression is a serious but treatable condition that affects up to 20% of new mothers. It's different from the 'baby blues' and involves persistent feelings of sadness, anxiety, and exhaustion that interfere with daily functioning.",
        order: 2,
      },
    ],
  },
  {
    id: "8",
    slug: "healthy-pregnancy-exercise",
    title: "Safe and Effective Exercise During Pregnancy",
    subtitle: "Staying active for you and your baby",
    excerpt:
      "Regular exercise during pregnancy can benefit both you and your baby. Learn which activities are safe and how to modify your routine as your body changes.",
    tags: ["pregnancy", "exercise", "health"],
    coverImage: "/prenatal-yoga-woman.png",
    author: "Dr. Kevin Park, Sports Medicine",
    publishedAt: "2023-12-25T10:15:00Z",
    updatedAt: "2023-12-25T10:15:00Z",
    status: "published",
    readingTime: 6,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "Benefits of Exercise During Pregnancy",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "Regular exercise during pregnancy can help reduce back pain, improve mood, boost energy levels, and may even lead to easier labor and delivery. It can also help prevent excessive weight gain and reduce the risk of gestational diabetes.",
        order: 2,
      },
    ],
  },
  {
    id: "9",
    slug: "preparing-for-labor-birth-plan",
    title: "Creating Your Birth Plan: What to Consider",
    subtitle: "Preparing for your baby's arrival",
    excerpt:
      "A birth plan can help you communicate your preferences for labor and delivery. Learn what to include and how to stay flexible when the big day arrives.",
    tags: ["pregnancy", "birth-plan", "labor"],
    coverImage: "/pregnant-couple-planning-for-birth.png",
    author: "Midwife Sarah Williams",
    publishedAt: "2023-12-22T14:00:00Z",
    updatedAt: "2023-12-22T14:00:00Z",
    status: "published",
    readingTime: 8,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "What is a Birth Plan?",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "A birth plan is a document that outlines your preferences for labor, delivery, and immediate postpartum care. It's a way to communicate your wishes to your healthcare team and can help you feel more prepared and in control during this important time.",
        order: 2,
      },
    ],
  },
  {
    id: "10",
    slug: "introducing-solid-foods-baby",
    title: "Starting Solids: A Guide to Baby's First Foods",
    subtitle: "Making mealtime fun and nutritious",
    excerpt:
      "Ready to introduce solid foods to your baby? Learn when to start, which foods to try first, and how to make this exciting milestone safe and enjoyable.",
    tags: ["baby-care", "nutrition", "feeding"],
    coverImage: "/baby-eating-first-solid-foods.png",
    author: "Pediatric Nutritionist Emma Davis",
    publishedAt: "2023-12-20T09:30:00Z",
    updatedAt: "2023-12-20T09:30:00Z",
    status: "published",
    readingTime: 7,
    sections: [
      {
        id: "s1",
        type: "title",
        content: "When to Start Solid Foods",
        level: "h2",
        order: 1,
      },
      {
        id: "s2",
        type: "paragraph",
        content:
          "Most babies are ready to start solid foods around 6 months of age. Look for signs of readiness like sitting up with support, showing interest in food, and the ability to move food from the front to the back of their mouth.",
        order: 2,
      },
    ],
  },
]
