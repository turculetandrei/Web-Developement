
export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      {/* Caseta de Login stilizată */}
      <div className="w-full max-w-md bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        
        {/* Header Login */}
        <div className="text-center mb-10">
          <div className="inline-block bg-orange-500 border-2 border-black p-3 mb-4 rotate-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-2xl font-black text-black uppercase tracking-tighter">VOLLEY HUB</span>
          </div>
          <h2 className="text-xl font-black uppercase tracking-tight">Acces Platformă</h2>
          <p className="text-gray-500 font-bold text-xs uppercase mt-2">Introduceți datele de jucator smechers</p>
        </div>

        {/* Formular */}
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-black">Email Jucător</label>
            <input 
              type="email" 
              placeholder="nume@emanuel.ro"
              className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:bg-orange-50 focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-black">Parolă</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:bg-orange-50 focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-black text-white p-4 font-black uppercase tracking-widest hover:bg-orange-500 hover:text-black transition-all border-2 border-black shadow-[4px_4px_0px_0px_rgba(249,115,22,1)] active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            Autentificare
          </button>
        </form>

        {/* Link-uri extra */}
        <div className="mt-8 flex justify-between items-center text-[10px] font-black uppercase border-t-2 border-black pt-6">
          <a href="#" className="hover:text-orange-500 underline">Am uitat parola</a>
          <a href="#" className="hover:text-orange-500 underline">Cont nou boss</a>
        </div>
      </div>
    </div>
  );
}