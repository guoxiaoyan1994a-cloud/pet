import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPetById } from '@/lib/api';
import { cn } from '@/lib/utils';

export default function PetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPet = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await fetchPetById(id);
        setPet(data);
        setError(null);
      } catch (err) {
        setError('获取宠物详情失败');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadPet();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white">
      <div className="size-12 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
      <p className="text-slate-400 font-medium">详情加载中...</p>
    </div>
  );

  if (error || !pet) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-6 bg-white">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-2">{error || '找不到该宠物'}</h2>
        <p className="text-slate-400">可能该宠物已被领养或链接失效</p>
      </div>
      <button
        onClick={() => navigate(-1)}
        className="w-full max-w-xs h-14 bg-slate-900 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-all"
      >
        返回上一页
      </button>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-white dark:bg-slate-950 pb-24">
      {/* Hero Image */}
      <div className="relative w-full aspect-[4/5] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${pet.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        {/* Header Actions */}
        <div className="absolute top-12 left-0 right-0 px-5 flex justify-between items-center z-20">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-black/40 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">arrow_back_ios_new</span>
          </button>
        </div>

        {/* Pagination Dots (Visual) */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-1.5">
          <div className="h-1 w-5 rounded-full bg-white" />
          <div className="h-1 w-1.5 rounded-full bg-white/40" />
          <div className="h-1 w-1.5 rounded-full bg-white/40" />
        </div>
      </div>

      {/* Content Sheet */}
      <div className="px-6 -mt-6 relative z-10 bg-white dark:bg-slate-950 rounded-t-[32px] pt-8 pb-32">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-bold tracking-tight">{pet.name}</h1>
              <span className="bg-primary/10 text-[#00b368] dark:text-primary px-3 py-0.5 rounded-full text-xs font-medium">
                待领养
              </span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <span className="text-sm">{pet.location} • 距离 {pet.distance}</span>
            </div>
          </div>
        </div>

        {/* Basic Info */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4">基础信息</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#f8fafc] dark:bg-slate-900/50">
              <span className="material-symbols-outlined text-primary mb-2" style={{ fontVariationSettings: "'FILL' 0" }}>calendar_today</span>
              <span className="text-sm font-bold">{pet.age}</span>
              <span className="text-[11px] text-slate-400 mt-1">年龄</span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#f8fafc] dark:bg-slate-900/50">
              <span className="material-symbols-outlined text-primary mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
              <span className="text-sm font-bold">{pet.weight || '未知'}</span>
              <span className="text-[11px] text-slate-400 mt-1">体重</span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#f8fafc] dark:bg-slate-900/50">
              <span className="material-symbols-outlined text-primary mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span>
              <span className="text-sm font-bold">{pet.breed.split(' ')[0]}</span>
              <span className="text-[11px] text-slate-400 mt-1">品种</span>
            </div>
          </div>
        </div>

        {/* Health Record */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4">健康档案</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-4 bg-[#f8fafc] dark:bg-slate-900/50 rounded-2xl">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-xl">medication</span>
              </div>
              <div>
                <p className="text-[14px] font-bold">疫苗情况</p>
                <p className="text-[12px] text-slate-400">{pet.vaccine || '未知'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#f8fafc] dark:bg-slate-900/50 rounded-2xl">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-xl">content_cut</span>
              </div>
              <div>
                <p className="text-[14px] font-bold">绝育情况</p>
                <p className="text-[12px] text-slate-400">{pet.neutered || '未知'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* About Me */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-3">关于我</h3>
          <div className="relative">
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-[15px]">
              {pet.description}
            </p>
            <button className="text-primary text-sm font-bold mt-2">阅读更多</button>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-6 pb-10 bg-white dark:bg-slate-950 border-t border-slate-50 dark:border-slate-800 flex items-center gap-4 z-50">
        <button
          onClick={() => alert('已添加到收藏')}
          className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-400 active:scale-95 transition-transform shadow-sm hover:text-red-500 hover:border-red-100"
        >
          <span className="material-symbols-outlined text-2xl">favorite</span>
        </button>
        <button
          onClick={() => alert('申请已提交，我们会尽快联系您！')}
          className="flex-1 h-14 bg-primary text-slate-900 font-bold text-lg rounded-2xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all hover:bg-primary/90"
        >
          申请领养
        </button>
      </div>
    </div>
  );
}
