interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

const STATUS_MAP: Record<string, { label: string; classes: string }> = {
  completed: { label: 'Completed', classes: 'bg-green-50 text-green-700 border border-green-200' },
  pending: { label: 'Pending', classes: 'bg-amber-50 text-amber-700 border border-amber-200' },
  failed: { label: 'Failed', classes: 'bg-red-50 text-red-700 border border-red-200' },
  refunded: { label: 'Refunded', classes: 'bg-purple-50 text-purple-700 border border-purple-200' },
  under_review: { label: 'Under Review', classes: 'bg-blue-50 text-blue-700 border border-blue-200' },
  requested: { label: 'Requested', classes: 'bg-slate-50 text-slate-700 border border-slate-200' },
  approved: { label: 'Approved', classes: 'bg-green-50 text-green-700 border border-green-200' },
  processed: { label: 'Processed', classes: 'bg-green-50 text-green-700 border border-green-200' },
  rejected: { label: 'Rejected', classes: 'bg-red-50 text-red-700 border border-red-200' },
  in_stock: { label: 'In Stock', classes: 'bg-green-50 text-green-700 border border-green-200' },
  low_stock: { label: 'Low Stock', classes: 'bg-amber-50 text-amber-700 border border-amber-200' },
  out_of_stock: { label: 'Out of Stock', classes: 'bg-red-50 text-red-700 border border-red-200' },
  low: { label: 'Low Risk', classes: 'bg-green-50 text-green-700 border border-green-200' },
  medium: { label: 'Medium Risk', classes: 'bg-amber-50 text-amber-700 border border-amber-200' },
  high: { label: 'High Risk', classes: 'bg-red-50 text-red-700 border border-red-200' },
};

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = STATUS_MAP[status] || { label: status, classes: 'bg-slate-50 text-slate-700 border border-slate-200' };
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-2.5 py-1';

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${config.classes} ${sizeClasses}`}>
      {config.label}
    </span>
  );
}
