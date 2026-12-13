import React from 'react';
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { EventSearchFilters } from '../types/event.types';

interface EventSearchBarProps {
  filters: EventSearchFilters;
  onChange: (next: EventSearchFilters) => void;
  onSearch: (e: React.FormEvent) => void;
  onReset: () => void;
}

export function EventSearchBar({
  filters,
  onChange,
  onSearch,
  onReset,
}: EventSearchBarProps) {
  const update = (field: keyof EventSearchFilters, value: string) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <form
      onSubmit={onSearch}
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg space-y-4"
    >
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
        <SlidersHorizontal className="h-4 w-4 text-indigo-400" />
        <span>Search & Filter Events</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          aria-label="Search by event name"
          placeholder="Event name..."
          value={filters.name ?? ''}
          onChange={(e) => update('name', e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
        />

        <input
          type="text"
          aria-label="Filter by venue"
          placeholder="Venue..."
          value={filters.venue ?? ''}
          onChange={(e) => update('venue', e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
        />

        <select
          aria-label="Filter by category"
          value={filters.category ?? ''}
          onChange={(e) => update('category', e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          <option value="CONCERT">Concert</option>
          <option value="CONFERENCE">Conference</option>
          <option value="SPORTS">Sports</option>
          <option value="THEATRE">Theatre</option>
          <option value="OTHER">Other</option>
        </select>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            step="0.01"
            aria-label="Minimum price"
            placeholder="Min $"
            value={filters.minPrice ?? ''}
            onChange={(e) => update('minPrice', e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <input
            type="number"
            min="0"
            step="0.01"
            aria-label="Maximum price"
            placeholder="Max $"
            value={filters.maxPrice ?? ''}
            onChange={(e) => update('maxPrice', e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 max-w-lg">
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <span className="shrink-0">From</span>
            <input
              type="date"
              aria-label="Start date"
              value={filters.startDate ?? ''}
              onChange={(e) => update('startDate', e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-1.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <span className="shrink-0">To</span>
            <input
              type="date"
              aria-label="End date"
              value={filters.endDate ?? ''}
              onChange={(e) => update('endDate', e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-1.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </label>
        </div>

        <div className="flex items-center gap-2.5 justify-end">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 transition-colors cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            Apply Filters
          </button>
        </div>
      </div>
    </form>
  );
}
