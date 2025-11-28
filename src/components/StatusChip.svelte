<script lang="ts">
  import { statusColors } from '../utils/statusColors';

  export let status: string;

  // If unknown status → gray pill
  const chip = statusColors[status] || statusColors.default;

  const statusTranslations: Record<string, string> = {
    // Quotes
    quote_created: 'Cotización creada',
    purchaser_review: 'Revisión del comprador',
    admin_review: 'Revisión del administrador',
    sales_review: 'Revisión de ventas',
    client_confirmation: 'Confirmación del cliente',
    final_admin_approval: 'Aprobación final del administrador',
    approved: 'Aprobado',
    rejected: 'Rechazado',
    canceled: 'Cancelado',

    // Orders
    order_pending: 'Orden pendiente',
    order_review: 'Revisión de orden',
    manufacturer_confirmation: 'Confirmación del fabricante',
    in_production: 'En producción',
    ready_to_ship: 'Listo para enviar',
    shipped: 'Enviado',
    delivered: 'Entregado',
    completed: 'Completado',
    cancelled: 'Cancelado'
  };

  const translatedStatus =
    statusTranslations[status] || status.replace(/_/g, ' ');
</script>

<span
  class={`px-2.5 py-1 rounded-full text-xs font-medium 
           ${chip.bg} ${chip.text} ${chip.ring}`}
>
  {translatedStatus}
</span>
