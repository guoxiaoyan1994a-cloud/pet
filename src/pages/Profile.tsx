import { currentUser } from '@/lib/mockData';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24">
      {/* Header / Profile Section */}
      <div className="flex flex-col px-6 pt-12 pb-8 bg-white dark:bg-slate-900/50">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">个人中心</h1>
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">settings</span>
          </button>
        </div>
        
        <div className="flex items-center gap-5">
          <div className="relative">
            <div 
              className="size-20 rounded-full bg-primary/20 border-2 border-white dark:border-slate-800 overflow-hidden shadow-sm bg-cover bg-center" 
              style={{ backgroundImage: `url(${currentUser.avatar})` }}
            />
            <div className="absolute -bottom-1 -right-1 bg-primary text-slate-900 p-0.5 rounded-full border-2 border-white dark:border-slate-800">
              <span className="material-symbols-outlined text-[14px] font-bold">check</span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{currentUser.name}</h2>
              <span className="bg-primary/15 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">PRO</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5 flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              已实名认证
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">ID: {currentUser.id}</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="flex px-6 -mt-4 mb-6 relative z-10">
        <div className="w-full flex justify-between p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex flex-col items-center flex-1">
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">{currentUser.stats.favorites}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">收藏</span>
          </div>
          <div className="w-px h-8 bg-slate-100 dark:bg-slate-800 self-center"></div>
          <div className="flex flex-col items-center flex-1">
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">{currentUser.stats.published}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">已发布</span>
          </div>
          <div className="w-px h-8 bg-slate-100 dark:bg-slate-800 self-center"></div>
          <div className="flex flex-col items-center flex-1">
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">{currentUser.stats.pending}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">待审核</span>
          </div>
        </div>
      </div>

      {/* Menu Groups */}
      <div className="flex flex-col gap-6 px-4 mb-20">
        {/* Group 1 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
          <button className="w-full flex items-center gap-4 px-4 py-4 active:bg-slate-50 dark:active:bg-slate-800 transition-colors border-b border-slate-50 dark:border-slate-800/50">
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <span className="material-symbols-outlined text-[24px]">description</span>
            </div>
            <span className="flex-1 text-left font-medium text-slate-700 dark:text-slate-200">我的申请</span>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-4 active:bg-slate-50 dark:active:bg-slate-800 transition-colors border-b border-slate-50 dark:border-slate-800/50">
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <span className="material-symbols-outlined text-[24px]">pets</span>
            </div>
            <span className="flex-1 text-left font-medium text-slate-700 dark:text-slate-200">我的发布</span>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-4 active:bg-slate-50 dark:active:bg-slate-800 transition-colors">
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <span className="material-symbols-outlined text-[24px]">badge</span>
            </div>
            <span className="flex-1 text-left font-medium text-slate-700 dark:text-slate-200">实名认证</span>
            <div className="flex items-center gap-1">
              <span className="text-sm text-slate-400 dark:text-slate-500">已完成</span>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </div>
          </button>
        </div>

        {/* Group 2 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
          <button className="w-full flex items-center gap-4 px-4 py-4 active:bg-slate-50 dark:active:bg-slate-800 transition-colors border-b border-slate-50 dark:border-slate-800/50">
            <div className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 p-2 rounded-lg">
              <span className="material-symbols-outlined text-[24px]">settings_suggest</span>
            </div>
            <span className="flex-1 text-left font-medium text-slate-700 dark:text-slate-200">系统设置</span>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-4 active:bg-slate-50 dark:active:bg-slate-800 transition-colors">
            <div className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 p-2 rounded-lg">
              <span className="material-symbols-outlined text-[24px]">help</span>
            </div>
            <span className="flex-1 text-left font-medium text-slate-700 dark:text-slate-200">帮助中心</span>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </button>
        </div>

        {/* Logout */}
        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 rounded-2xl bg-white dark:bg-slate-900 text-rose-500 font-bold shadow-sm border border-slate-100 dark:border-slate-800 active:bg-rose-50 dark:active:bg-rose-950/20 transition-colors"
        >
          退出登录
        </button>
      </div>
    </div>
  );
}
