'use client';

import { FilterType } from '@/app/page';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount
}: FilterBarProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: activeCount + completedCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount }
  ];

  return (
    <div className="flex gap-1">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            filter === f.value
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-gray-500 hover:bg-gray-200'
          }`}
        >
          {f.label}
          <span
            className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${
              filter === f.value ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
