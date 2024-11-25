// src/utils/statusColors.ts
export const statusColors: Record<string, string> = {
    // Quotes
    'quote_created': 'bg-blue-400 bg-opacity-70 text-white',
    'purchaser_review': 'bg-yellow-400 bg-opacity-70 text-white',
    'admin_review': 'bg-purple-400 bg-opacity-70 text-white',
    'sales_review': 'bg-teal-400 bg-opacity-70 text-white',
    'client_confirmation': 'bg-orange-400 bg-opacity-70 text-white',
    'final_admin_approval': 'bg-gray-600 bg-opacity-70 text-white',
    'approved': 'bg-green-400 bg-opacity-70 text-white',
    'rejected': 'bg-red-400 bg-opacity-70 text-white',
    'canceled': 'bg-gray-300 bg-opacity-70 text-white',
  
    // Orders
    'order_pending': 'bg-blue-400 bg-opacity-70 text-white',
    'order_review': 'bg-yellow-400 bg-opacity-70 text-white',
    'manufacturer_confirmation': 'bg-teal-400 bg-opacity-70 text-white',
    'in_production': 'bg-orange-400 bg-opacity-70 text-white',
    'ready_to_ship': 'bg-blue-500 bg-opacity-70 text-white',
    'shipped': 'bg-indigo-400 bg-opacity-70 text-white',
    'delivered': 'bg-green-500 bg-opacity-70 text-white',
    'completed': 'bg-teal-500 bg-opacity-70 text-white',
    'cancelled': 'bg-gray-300 bg-opacity-70 text-white',
  };
  
  