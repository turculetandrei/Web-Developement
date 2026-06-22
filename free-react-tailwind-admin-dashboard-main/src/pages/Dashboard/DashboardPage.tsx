export default function DashboardPage() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header-ul paginii */}
      <div className="mb-8">
        <h1 className="text-3xl font-black uppercase tracking-tight text-black">
          Panou Control
        </h1>
      </div>

      {/* 1. Grid-ul de Carduri Rapide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <span className="text-xs font-bold uppercase text-orange-500">Activitate</span>
          <h3 className="text-xl font-bold mt-1 tracking-tighter uppercase">3 Meciuri Viitoare</h3>
        </div>

        <div className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(249,115,22,1)]">
          <span className="text-xs font-bold uppercase text-black">Portofel</span>
          <h3 className="text-xl font-bold mt-1 tracking-tighter uppercase">120 RON</h3>
        </div>

        <div className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
          <span className="text-xs font-bold uppercase text-gray-400">Status Cont</span>
          <h3 className="text-xl font-black mt-1 uppercase text-green-500">Activ</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* 2. Coloana Stângă (2/3): Analiza Terenului */}
        <div className="lg:col-span-2 space-y-10">
          <div className="p-8 bg-[#1a1f2b] border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white">
            <h3 className="text-lg font-black uppercase mb-8 text-orange-500 tracking-widest">Pozitiile in teren </h3>
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="relative w-48 h-64 border-4 border-white grid grid-cols-3 grid-rows-2 shrink-0">
                <div className="border border-white/20 flex items-center justify-center bg-orange-500/20 font-black">4</div>
                <div className="border border-white/20 flex items-center justify-center bg-orange-500/80 font-black">3</div>
                <div className="border border-white/20 flex items-center justify-center bg-orange-500/10 font-black">2</div>
                <div className="border border-white/20 flex items-center justify-center bg-orange-500/40 font-black">5</div>
                <div className="border border-white/20 flex items-center justify-center bg-orange-500/30 font-black">6</div>
                <div className="border border-white/20 flex items-center justify-center bg-orange-500/20 font-black">1</div>
                <div className="absolute top-1/2 left-0 w-full h-1 bg-white shadow-[0_0_15px_white] z-10"></div>
              </div>
              <div className="w-full space-y-4">
                <div className="bg-white/5 p-4 border-l-4 border-orange-500">
                  <p className="text-[10px] text-gray-400 font-black uppercase">Eficiență Atac</p>
                  <p className="text-2xl font-black">78%</p>
                </div>
                <div className="bg-white/5 p-4 border-l-4 border-blue-500">
                  <p className="text-[10px] text-gray-400 font-black uppercase">Participări</p>
                  <p className="text-2xl font-black">30 / 30</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Feed Activitate Recentă */}
          <div className="bg-white border-2 border-black p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-black uppercase mb-6 border-b-2 border-black inline-block">Ultimul Antrenament</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <div>
                  <p className="font-black uppercase text-sm">Sala Polivalentă - Meci 6v6</p>
                  <p className="text-xs text-gray-400 font-bold">Joi, 30 Aprilie</p>
                </div>
                <div className="text-right">
                  <p className="text-green-500 font-black">+15 XP</p>
                  <p className="text-[10px] font-bold uppercase text-gray-400">MVP-ul Meciului</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Coloana Dreaptă (1/3): Obiective & Progress */}
        <div className="space-y-6">
          <div className="bg-black text-white p-6 border-2 border-black">
            <h3 className="text-sm font-black uppercase mb-4 text-orange-500 tracking-widest">Obiective Sezon</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black">
                  <span>PUNCTE ATAC</span>
                  <span>145 / 200</span>
                </div>
                <div className="w-full h-2 bg-gray-800">
                  <div className="h-full bg-orange-500 w-[72%]"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black">
                  <span>SERVICII ACE</span>
                  <span>12 / 20</span>
                </div>
                <div className="w-full h-2 bg-gray-800">
                  <div className="h-full bg-blue-500 w-[60%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-orange-500 border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h4 className="font-black uppercase text-sm mb-2">De imbunatatit</h4>
            <p className="text-xs font-bold leading-tight">„Nimic, esti bomba boss, tot asa”</p>
          </div>
        </div>

      </div>
    </div>
  );
}