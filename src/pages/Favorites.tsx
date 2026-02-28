import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { pets } from '@/lib/mockData';
import { cn } from '@/lib/utils';

export default function Favorites() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const favoritePets = pets.filter(pet => pet.isFavorite);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-4 pt-12 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold tracking-tight">收藏</h1>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">search</span>
          </button>
        </div>
        
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button 
            onClick={() => setFilter('all')}
            className={cn(
              "flex-1 py-1.5 text-sm font-medium rounded-md transition-all",
              filter === 'all' 
                ? "bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white" 
                : "text-slate-500 dark:text-slate-400"
            )}
          >
            全部宠物
          </button>
          <button 
            onClick={() => setFilter('adopted')}
            className={cn(
              "flex-1 py-1.5 text-sm font-medium rounded-md transition-all",
              filter === 'adopted' 
                ? "bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white" 
                : "text-slate-500 dark:text-slate-400"
            )}
          >
            已领养
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1">
        {favoritePets.map((pet) => (
          <div 
            key={pet.id}
            onClick={() => navigate(`/pet/${pet.id}`)}
            className="group relative overflow-hidden bg-white dark:bg-slate-900 cursor-pointer"
          >
            <div className="flex items-center gap-4 px-4 py-4 border-b border-slate-50 dark:border-slate-800/50">
              <div className="relative shrink-0">
                <div 
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl size-20 shadow-sm border border-slate-100 dark:border-slate-800" 
                  style={{ backgroundImage: `url(${pet.image})` }}
                />
              </div>
              <div className="flex flex-1 flex-col min-w-0">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold truncate">{pet.name}</h3>
                  <span className="text-primary material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{pet.breed} · {pet.age}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                    {pet.gender === 'male' ? '雄性' : '雌性'}
                  </span>
                  {pet.tags.slice(0, 1).map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {/* Swipe Action (Visual only) */}
            <div className="absolute inset-y-0 right-0 w-20 bg-red-500 flex items-center justify-center translate-x-full group-hover:translate-x-0 transition-transform duration-300">
              <span className="material-symbols-outlined text-white">delete</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
