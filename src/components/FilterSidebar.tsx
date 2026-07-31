'use client';

import { useFilterStore } from '@/store/useFilterStore';

const capacityOptions = [2, 4, 6, 8, 14, 23];
const batteryOptions = ['Lithium-ion', 'Lead-acid'];

export default function FilterSidebar({ categories }: { categories?: string[] }) {
  const { categories: selectedCategories, passengerCapacity, batteryType, toggleCategory, togglePassengerCapacity, toggleBatteryType, resetFilters } = useFilterStore();
  const hasActiveFilters = selectedCategories.length > 0 || passengerCapacity.length > 0 || batteryType.length > 0;
  const categoryList = categories && categories.length > 0 ? categories : ['Electric Golf Carts', 'Utility & Cargo Trucks', 'Sightseeing & Shuttle Buses', 'Off-Road/Hunting Buggies', 'Patrol & Emergency EVs'];

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white rounded-xl border border-slate-200 p-5 sticky top-28">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-slate-800">Filters</h2>
          {hasActiveFilters && <button onClick={resetFilters} className="text-xs text-emerald-600 hover:text-emerald-700 font-medium transition-colors">Clear All</button>}
        </div>

        <div className="mb-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Vehicle Category</h3>
          <div className="space-y-1.5">
            {categoryList.map((cat) => (
              <label key={cat} className={`flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors text-sm ${selectedCategories.includes(cat) ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-50'}`}>
                <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => toggleCategory(cat)} className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                {cat}
              </label>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Passenger Capacity</h3>
          <div className="flex flex-wrap gap-1.5">
            {capacityOptions.map((cap) => (
              <button key={cap} onClick={() => togglePassengerCapacity(cap)} className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${passengerCapacity.includes(cap) ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-400'}`}>
                {cap} {cap === 1 ? 'seat' : 'seats'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Battery Type</h3>
          <div className="space-y-1.5">
            {batteryOptions.map((type) => (
              <label key={type} className={`flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors text-sm ${batteryType.includes(type) ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-50'}`}>
                <input type="checkbox" checked={batteryType.includes(type)} onChange={() => toggleBatteryType(type)} className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                {type}
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
