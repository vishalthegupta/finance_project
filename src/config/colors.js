// Centralized color configuration for financial categories
export const categoryColors = {
  income: {
    bg: 'bg-teal-500',
    bgGradient: 'from-teal-500 to-teal-600',
    bgLight: 'bg-teal-50',
    text: 'text-teal-600',
    textLight: 'text-teal-500',
    button: 'bg-teal-500 hover:bg-teal-600',
    hover: 'hover:bg-teal-600',
    border: 'border-teal-500',
    ring: 'ring-teal-500',
    color: 'teal'
  },
  expense: {
    bg: 'bg-rose-500',
    bgGradient: 'from-rose-500 to-rose-600',
    bgLight: 'bg-rose-50',
    text: 'text-rose-600',
    textLight: 'text-rose-500',
    button: 'bg-rose-500 hover:bg-rose-600',
    hover: 'hover:bg-rose-600',
    border: 'border-rose-500',
    ring: 'ring-rose-500',
    color: 'rose'
  },
  investment: {
    bg: 'bg-indigo-500',
    bgGradient: 'from-indigo-500 to-indigo-600',
    bgLight: 'bg-indigo-50',
    text: 'text-indigo-600',
    textLight: 'text-indigo-500',
    button: 'bg-indigo-500 hover:bg-indigo-600',
    hover: 'hover:bg-indigo-600',
    border: 'border-indigo-500',
    ring: 'ring-indigo-500',
    color: 'indigo'
  },
  loan: {
    bg: 'bg-orange-400',
    bgGradient: 'from-orange-400 to-orange-500',
    bgLight: 'bg-orange-50',
    text: 'text-orange-600',
    textLight: 'text-orange-500',
    button: 'bg-orange-400 hover:bg-orange-500',
    hover: 'hover:bg-orange-500',
    border: 'border-orange-400',
    ring: 'ring-orange-400',
    color: 'orange'
  },
  app: {
    // Application-wide colors for general buttons/elements
    bg: 'bg-[#141414]',
    bgLight: 'bg-gray-100',
    text: 'text-white',
    button: 'bg-[#141414] hover:bg-gray-800',
    hover: 'hover:bg-gray-800',
    secondary: 'bg-gray-500 hover:bg-gray-600'
  }
};

// Helper function to get colors by category name
export const getColorsByCategory = (category) => {
  const categoryLower = category?.toLowerCase();
  return categoryColors[categoryLower] || categoryColors.app;
};

// Helper function to get raw color name (for dynamic Tailwind classes)
export const getColorName = (category) => {
  const categoryLower = category?.toLowerCase();
  return categoryColors[categoryLower]?.color || 'gray';
};
