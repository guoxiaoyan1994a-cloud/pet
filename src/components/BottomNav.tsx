import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function BottomNav() {
  const location = useLocation();
  const { pathname } = location;

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { name: '首页', path: '/home', icon: 'home' },
    { name: '收藏', path: '/favorites', icon: 'favorite' },
    { name: '消息', path: '/messages', icon: 'chat_bubble', badge: true },
    { name: '我的', path: '/profile', icon: 'person' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 pb-safe">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors group relative w-16",
              isActive(item.path) 
                ? "text-primary" 
                : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            )}
          >
            <div className="relative">
              <span 
                className={cn(
                  "material-symbols-outlined text-[28px] transition-all duration-200",
                  isActive(item.path) && "fill-current"
                )}
                style={{ fontVariationSettings: isActive(item.path) ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              {item.badge && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900" />
              )}
            </div>
            <span className={cn(
              "text-[10px] leading-none transition-all",
              isActive(item.path) ? "font-bold" : "font-medium"
            )}>
              {item.name}
            </span>
          </Link>
        ))}
      </div>
      {/* iOS Home Indicator Spacer */}
      <div className="h-5 w-full" />
    </div>
  );
}
