import { messages } from '@/lib/mockData';
import { cn } from '@/lib/utils';

export default function Messages() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pb-24">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 px-4 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold tracking-tight">消息</h1>
          <div className="flex gap-4">
            <button className="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">search</span>
            </button>
            <button className="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">settings</span>
            </button>
          </div>
        </div>
        <div className="flex gap-6">
          <a className="relative pb-2 text-sm font-semibold text-slate-900 dark:text-slate-100 border-b-2 border-primary" href="#">
            会话
          </a>
          <a className="relative pb-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700" href="#">
            通知
          </a>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="divide-y divide-slate-50 dark:divide-slate-800">
          {messages.map((msg) => (
            <div key={msg.id} className="flex items-center gap-4 px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
              <div className="relative">
                {msg.type === 'system' ? (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">notifications_active</span>
                  </div>
                ) : (
                  <div 
                    className="h-14 w-14 rounded-2xl bg-center bg-cover bg-no-repeat shadow-sm border border-slate-100 dark:border-slate-800" 
                    style={{ backgroundImage: `url(${msg.avatar})` }}
                  />
                )}
                {msg.unread && (
                  <div className={cn(
                    "absolute -top-1 -right-1 flex items-center justify-center rounded-full bg-red-500 text-white border-2 border-white dark:border-slate-900",
                    msg.unreadCount ? "h-5 w-5 text-[10px] font-bold" : "h-4 w-4"
                  )}>
                    {msg.unreadCount}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-base font-bold text-slate-900 dark:text-slate-100 truncate pr-2">{msg.title}</p>
                  <p className="text-xs text-slate-400 shrink-0">{msg.time}</p>
                </div>
                <p className={cn(
                  "text-sm line-clamp-1 mt-0.5",
                  msg.unread ? "font-medium text-slate-700 dark:text-slate-300" : "text-slate-500 dark:text-slate-400"
                )}>
                  {msg.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
