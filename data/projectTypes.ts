export type ProjectType = {
  id: string;
  name: string;
  description: string;
  icon: string;
  modules: string[];
};

export const projectTypes: ProjectType[] = [
  {
    id: "saas",
    name: "SaaS Application",
    description:
      "Build a subscription-based web application with authentication and payments.",
    icon: "🚀",
    modules: [
      "Authentication",
      "Dashboard",
      "Stripe Payments",
      "Database",
      "User Management",
    ],
  },

  {
    id: "marketplace",
    name: "Marketplace",
    description:
      "Build a platform where users can buy and sell products or services.",
    icon: "🛒",
    modules: [
      "Authentication",
      "Product Listings",
      "Search",
      "Payments",
      "User Profiles",
    ],
  },

  {
    id: "ecommerce",
    name: "E-Commerce Store",
    description:
      "Build an online store with products, cart functionality and checkout.",
    icon: "🏪",
    modules: [
      "Product Catalog",
      "Shopping Cart",
      "Checkout",
      "Payments",
      "Admin Dashboard",
    ],
  },

  {
    id: "social",
    name: "Social Platform",
    description:
      "Build a social application where users can create and interact with content.",
    icon: "💬",
    modules: [
      "Authentication",
      "User Profiles",
      "Posts",
      "Comments",
      "Likes",
      "Notifications",
    ],
  },

  {
    id: "dashboard",
    name: "Admin Dashboard",
    description:
      "Build an internal dashboard for managing users, data and analytics.",
    icon: "📊",
    modules: [
      "Authentication",
      "Analytics",
      "User Management",
      "Data Tables",
      "Settings",
    ],
  },
];