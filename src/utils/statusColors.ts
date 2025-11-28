export const statusColors: Record<string, any> = {
  approved: {
    bg: "bg-green-900/30",
    text: "text-green-300",
    ring: "ring-1 ring-green-500/30"
  },
  rejected: {
    bg: "bg-red-900/30",
    text: "text-red-300",
    ring: "ring-1 ring-red-500/30"
  },
  canceled: {
    bg: "bg-gray-800",
    text: "text-gray-300",
    ring: "ring-1 ring-gray-600/40"
  },
  cancelled: {
    bg: "bg-gray-800",
    text: "text-gray-300",
    ring: "ring-1 ring-gray-600/40"
  },
  order_pending: {
    bg: "bg-yellow-900/30",
    text: "text-yellow-300",
    ring: "ring-1 ring-yellow-500/30"
  },
  in_production: {
    bg: "bg-blue-900/30",
    text: "text-blue-300",
    ring: "ring-1 ring-blue-500/30"
  },
  shipped: {
    bg: "bg-indigo-900/30",
    text: "text-indigo-300",
    ring: "ring-1 ring-indigo-500/30"
  },
  delivered: {
    bg: "bg-emerald-900/30",
    text: "text-emerald-300",
    ring: "ring-1 ring-emerald-500/30"
  },
  completed: {
    bg: "bg-teal-900/30",
    text: "text-teal-300",
    ring: "ring-1 ring-teal-500/30"
  },
  // Fallback (unknown statuses)
  default: {
    bg: "bg-gray-700",
    text: "text-gray-200",
    ring: "ring-1 ring-gray-500/40"
  }
};
