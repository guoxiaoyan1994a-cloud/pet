import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md bg-white shadow-none sm:shadow-2xl rounded-none sm:rounded-[3.5rem] overflow-hidden flex flex-col relative border-0 sm:border-[8px] border-black h-screen sm:h-[844px]">
        {/* Status Bar Placeholder */}
        <div className="h-12 w-full flex justify-between items-center px-8 pt-6">
          <span className="text-[15px] font-bold tracking-tight">9:41</span>
          <div className="flex gap-1.5 items-center">
            <span className="material-symbols-outlined text-[20px]">signal_cellular_4_bar</span>
            <span className="material-symbols-outlined text-[20px]">wifi</span>
            <span className="material-symbols-outlined text-[20px]">battery_full</span>
          </div>
        </div>

        <div className="flex-1 px-8 pt-10 flex flex-col">
          <div className="mb-10">
            <button 
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition-colors mb-6"
            >
              <span className="material-symbols-outlined text-black">arrow_back</span>
            </button>
            <h1 className="text-[34px] font-bold leading-tight tracking-tight text-black">
              创建账号
            </h1>
            <p className="mt-2 text-gray-500 text-base">
              填写以下信息完成注册
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 ml-1">昵称</label>
              <div className="flex items-center h-14 bg-white border-b-2 border-gray-100 focus-within:border-black transition-colors">
                <input 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-black text-lg px-0 placeholder:text-gray-300 outline-none" 
                  placeholder="请输入昵称" 
                  type="text" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 ml-1">手机号码</label>
              <div className="flex items-stretch h-14 bg-white border-b-2 border-gray-100 focus-within:border-black transition-colors">
                <div className="flex items-center pr-4">
                  <span className="text-black font-bold text-lg">+86</span>
                  <span className="material-symbols-outlined text-gray-300 text-sm ml-1">expand_more</span>
                </div>
                <input 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-black text-lg px-0 placeholder:text-gray-300 outline-none" 
                  placeholder="请输入手机号" 
                  type="tel" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 ml-1">短信验证码</label>
              <div className="flex items-center h-14 bg-white border-b-2 border-gray-100 focus-within:border-black transition-colors">
                <input 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-black text-lg px-0 placeholder:text-gray-300 tracking-[0.2em] outline-none" 
                  maxLength={6} 
                  placeholder="输入6位验证码" 
                  type="text" 
                />
                <button className="text-black text-sm font-bold h-full px-2 hover:opacity-70 transition-opacity">
                  获取验证码
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <button 
              onClick={() => navigate('/home')}
              className="w-full h-16 bg-black text-white font-bold text-lg rounded-2xl transition-all active:scale-[0.98] hover:bg-gray-900 shadow-xl shadow-black/10"
            >
              注册并登录
            </button>
          </div>

          <div className="mt-6 text-center">
            <span className="text-gray-500 text-sm">已有账号？</span>
            <button 
              onClick={() => navigate('/')}
              className="text-black font-bold text-sm ml-1 hover:underline"
            >
              立即登录
            </button>
          </div>

          <div className="flex-1"></div>

          <div className="pb-8">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative flex items-center mt-0.5">
                <input 
                  className="peer h-5 w-5 rounded-md border-2 border-gray-200 text-black focus:ring-0 focus:ring-offset-0 bg-white checked:bg-black checked:border-black transition-all appearance-none" 
                  type="checkbox" 
                />
                <span className="material-symbols-outlined absolute text-white text-[14px] opacity-0 peer-checked:opacity-100 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">check</span>
              </div>
              <span className="text-[13px] leading-snug text-gray-400">
                我已阅读并同意 PawAdopt 的 <a className="text-black font-bold hover:underline" href="#">隐私政策</a> 和 <a className="text-black font-bold hover:underline" href="#">用户协议</a>。
              </span>
            </label>
          </div>
        </div>
        
        <div className="h-1.5 w-36 bg-black/10 rounded-full mx-auto mb-2 absolute bottom-2 left-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
}
