interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مكتملة':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'قيد المعالجة':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'قيد الشحن':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'معلقة':
        return 'bg-gray-50 text-gray-700 border-gray-200';
      case 'ملغاة':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(status)}`}>
      {status}
    </span>
  );
}