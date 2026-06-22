export default function ProfilePage() {
  return (
    <div className="p-8 bg-white min-h-screen">
      {/* Titlu Pagina */}
      <h1 className="text-3xl font-black uppercase mb-10 border-b-4 border-black inline-block">
        Profil Jucător
      </h1>

      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Partea Stângă: Avatar și Info de Bază */}
        <div className="flex flex-col items-center w-48 shrink-0">
          {/* Avatar Box - Reparata pentru incadrare */}
          <div className="w-48 h-48 bg-gray-200 border-4 border-black flex items-center justify-center p-2 text-center overflow-hidden">
            <span className="text-3xl font-black uppercase break-all leading-none">
              Turkish
            </span>
          </div>
          
          {/* Buton Schimbă Poza */}
          <button className="mt-4 text-[10px] font-black uppercase border-2 border-black px-2 py-1 hover:bg-black hover:text-white transition-all">
            SCHIMBĂ POZA boss
          </button>
          
          {/* Nume și Data sub Avatar */}
          <div className="text-center mt-6">
            <h2 className="text-2xl font-black uppercase tracking-tighter">TURKISH</h2>
            <p className="text-gray-500 text-xs font-bold uppercase mt-1">Membru din: 2005</p>
          </div>
        </div>

        {/* Partea Dreaptă: Detalii și Abilități */}
        <div className="flex-1 space-y-8">
          
          {/* Informații Cont */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-1">
              <label className="text-xs font-black uppercase text-gray-400">Email</label>
              <p className="border-b-2 border-black pb-1 font-bold break-all">andrei.turculet@emanuel.ro</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black uppercase text-gray-400">Telefon</label>
              <p className="border-b-2 border-black pb-1 font-bold">0737 668 626</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black uppercase text-gray-400">Poziție Preferată</label>
              <p className="border-b-2 border-black pb-1 font-bold">Atacant (Spiker)</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black uppercase text-gray-400">Înălțime</label>
              <p className="border-b-2 border-black pb-1 font-bold">181 cm</p>
            </div>
          </div>

          {/* Secțiune Abilități (Skill Tree) */}
          <div className="bg-[#1a1f2b] text-white p-8 space-y-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-black uppercase tracking-widest text-orange-500">Skill Tree</h3>
            
            <div className="space-y-5">
              {/* Serviciu */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>SERVICIU</span>
                  <span>80%</span>
                </div>
                <div className="w-full h-3 bg-gray-700">
                  <div className="h-full bg-orange-500 w-[80%] transition-all duration-500"></div>
                </div>
              </div>

              {/* Atac */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>ATAC</span>
                  <span>95%</span>
                </div>
                <div className="w-full h-3 bg-gray-700">
                  <div className="h-full bg-orange-500 w-[95%] transition-all duration-500"></div>
                </div>
              </div>

              {/* Recepție */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>RECEPȚIE</span>
                  <span>65%</span>
                </div>
                <div className="w-full h-3 bg-gray-700">
                  <div className="h-full bg-orange-500 w-[65%] transition-all duration-500"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}