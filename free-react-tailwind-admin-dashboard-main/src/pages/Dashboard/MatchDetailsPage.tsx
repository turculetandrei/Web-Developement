export default function MatchDetailsPage() {
  return (
    <div className="p-8 bg-white min-h-screen">
      {/* Header cu Badge */}
      <div className="flex items-center gap-4 mb-8">
        <h1 className="text-3xl font-black uppercase">Detalii Antrenament</h1>
        <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-200">
          CALIFICAT - OG Eastbull
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Coloana 1 & 2: Info Antrenament */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Caseta Locație & Timp */}
          <div className="border-l-4 border-black pl-6 space-y-2">
            <p className="text-gray-500 uppercase tracking-widest text-sm font-bold">Locație și Oră</p>
            <h2 className="text-2xl font-bold">Sala LPS, Oradea</h2>
            <p className="text-xl text-orange-600 font-medium">Joi, 8 Mai | 18:30 - 20:30</p>
          </div>

          {/* Lista Jucători (Tabel Simplu) */}
          <div>
            <h3 className="text-lg font-black uppercase mb-4">Jucători Înscriși (12/12)</h3>
            <div className="border-2 border-black divide-y-2 divide-black">
              {["Turkish", "Sergio Firu", "Predit Eric", "Rusnak Marus"].map((jucator, i) => (
                <div key={i} className="p-3 flex justify-between font-bold">
                  <span>{i + 1}. {jucator}</span>
                  <span className="text-gray-400 text-sm">PROGRES: 85%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coloana 3: Acțiuni / Sidebar mic */}
        <div className="space-y-4">
          <div className="bg-gray-100 p-6 rounded-none border-2 border-black">
            <h4 className="font-bold mb-2">Echipament Necesar:  (N-ai, nu vii!!!!!!!!)</h4>
            <ul className="text-sm space-y-2 list-disc pl-4">
              <li>Adidași sală </li>
              <li>Minge proprie </li>
              <li>Apă 1.5L</li>
            </ul>
          </div>
          
          <button className="w-full bg-black text-white p-4 font-bold hover:bg-orange-500 transition-colors">
            RETRAGE-TE DE LA MECI
          </button>
        </div>

      </div>
    </div>
  );
}