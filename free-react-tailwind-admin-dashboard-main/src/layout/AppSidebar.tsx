import { Link, useLocation } from "react-router";

const AppSidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Autentificare", path: "/volley/login" },
    { name: "Panou Control", path: "/volley/dashboard" },
    { name: "Detalii Antrenament", path: "/volley/match" },
    { name: "Profil Jucător", path: "/volley/profile" },
    { name: "Meciuri Disponibile", path: "/volley/explore-matches" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      
      {/*  LOGO NOU STILIZAT  */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          {/* Mingea de Volei Stilizată */}
          <div className="relative w-10 h-10 bg-black rounded-full border-2 border-black flex items-center justify-center overflow-hidden shrink-0">
            {/* Liniile interne ale mingii */}
            <div className="absolute inset-0 border-[1px] border-white/20 rounded-full"></div>
            <div className="absolute w-full h-[1px] bg-white/40 rotate-45"></div>
            <div className="absolute w-full h-[1px] bg-white/40 -rotate-45"></div>
            <div className="absolute inset-2 border-2 border-white/10 rounded-full"></div>
            
            {/* Punctul central portocaliu */}
            <div className="w-2 h-2 bg-orange-500 rounded-full z-10 shadow-[0_0_8px_#f97316]"></div>
          </div>

          {/* Textul Logo-ului */}
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter leading-none text-black">
              VOLLEY<span className="text-orange-500">HUB</span>
            </span>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 mt-1">
              Scouting System
            </span>
          </div>
        </div>
      </div>

      {/*  MENIU NAVIGARE */}
      <div className="flex-1 p-4">
        <div className="mb-4">
          <h3 className="text-[10px] font-black text-gray-400 uppercase mb-6 tracking-widest px-4">
            Platformă Volei
          </h3>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-none text-sm font-bold uppercase transition-all border-2 ${
                  isActive(item.path)
                    ? "bg-black text-white border-black shadow-[4px_4px_0px_0px_rgba(249,115,22,1)]"
                    : "text-gray-700 border-transparent hover:bg-gray-50 hover:border-black"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Footer Sidebar (Opțional) */}
      <div className="p-6 border-t border-gray-100">
        <p className="text-[10px] font-bold text-gray-400 uppercase">v1.0.4 PRO</p>
      </div>
    </aside>
  );
};

export default AppSidebar;