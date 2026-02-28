import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchPets } from '@/lib/api';
import { cn } from '@/lib/utils';

export default function Home() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [pets, setPets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'cat', label: '猫猫' },
    { id: 'dog', label: '狗狗' },
    { id: 'other', label: '其他' },
  ];

  useEffect(() => {
    const loadPets = async () => {
      setLoading(true);
      try {
        const data = await fetchPets(activeTab);
        setPets(data);
        setError(null);
      } catch (err) {
        setError('加载宠物列表失败');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadPets();
  }, [activeTab]);

  const filteredPets = pets;

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl px-5 pt-14 pb-4">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-50">
              <img
                alt="用户头像"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgCnsm7CsGtgpNNhk6Wg2c6lGzJ4s7INT3tPn3obHdleqv2C1DxFzdmtGcA45FXbNhEzhbbGQ1yIAr33n4-SMUTtICvOlbw8KZSt5cDIRAKFZSKZIPuVeS7dAvr1lRyXzqxZ_htPOen8uQvdFufnzeU2AIAz20cvXV0oAjGLZtcoaD_4Wi1NBxvDgXFtSmgG2bX5vn6MHGsiFLoERtVophuz3GPi8K953DWt0Nz-i9svdbrySluNo07KF_qruibBqDlFS8JTsw5zWv"
              />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">早上好</p>
              <h1 className="text-lg font-semibold tracking-tight">Alex</h1>
            </div>
          </div>
          <button className="relative p-2 rounded-full bg-slate-100/50 text-slate-600 hover:bg-slate-100 transition-colors">
            <span className="material-symbols-outlined text-[24px]">notifications</span>
            <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            className="w-full h-11 pl-11 pr-11 bg-slate-100 border-none rounded-xl text-[15px] focus:ring-0 placeholder:text-slate-400 outline-none"
            placeholder="寻找你未来的好伙伴..."
            type="text"
          />
          <div className="absolute inset-y-0 right-4 flex items-center text-primary">
            <span className="material-symbols-outlined text-[20px]">tune</span>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="px-5 py-4">
        <div className="flex gap-2.5 overflow-x-auto hide-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex h-9 shrink-0 items-center justify-center px-6 rounded-full text-[14px] font-medium transition-colors",
                activeTab === tab.id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Section Title */}
      <div className="px-5 flex items-center justify-between pt-2 pb-4">
        <h2 className="text-xl font-bold tracking-tight">待领养宠物</h2>
        <button className="text-primary text-sm font-medium">查看全部</button>
      </div>

      {/* Pet List */}
      <div className="px-5 space-y-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="size-12 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
            <p className="text-slate-400 font-medium">寻找萌宠中...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 p-6 rounded-2xl text-center">
            <p className="text-red-500 font-medium">{error}</p>
            <button
              onClick={() => setActiveTab(activeTab)} // Retry
              className="mt-3 px-4 py-2 bg-red-100 text-red-600 rounded-xl text-sm font-bold"
            >
              点击重试
            </button>
          </div>
        ) : filteredPets.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-slate-100 mb-4">pets</span>
            <p className="text-slate-400 font-medium">暂时没有找到符合条件的宠物</p>
          </div>
        ) : (
          filteredPets.map((pet) => (
            <div
              key={pet.id}
              onClick={() => navigate(`/pet/${pet.id}`)}
              className="bg-white rounded-[24px] overflow-hidden shadow-[0_4px_20px_-1px_rgba(0,0,0,0.05)] border border-slate-50 transition-all duration-300 active:scale-[0.98] cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  alt={pet.name}
                  className="w-full h-full object-cover"
                  src={pet.image}
                />
                <button className="absolute top-4 right-4 size-9 rounded-full bg-black/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:bg-black/20 transition-colors">
                  <span className={cn("material-symbols-outlined text-[20px]", pet.isFavorite ? "fill-current text-red-500" : "text-white")}>favorite</span>
                </button>
                {/* Only show tag on first item for demo visual match */}
                {pet.id === '1' && (
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-primary/90 text-white text-[11px] font-bold rounded-full backdrop-blur-sm">人气推荐</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-[20px] font-bold">{pet.name}</h3>
                      <div className={cn(
                        "size-5 rounded-full flex items-center justify-center",
                        pet.gender === 'male' ? "bg-blue-50 text-blue-500" : "bg-pink-50 text-pink-500"
                      )}>
                        <span className="material-symbols-outlined text-[14px] font-bold">
                          {pet.gender === 'male' ? 'male' : 'female'}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-500 text-[13px] mt-0.5">{pet.breed} • {pet.age}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {pet.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-slate-50 rounded-lg text-[12px] font-medium text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50 flex items-center text-slate-400 text-[12px]">
                  <span className="material-symbols-outlined text-[16px] mr-1 text-primary/70">location_on</span>
                  <span>{pet.location} ({pet.distance})</span>
                </div>
              </div>
            </div>
          )))}
      </div>
    </div>
  );
}
