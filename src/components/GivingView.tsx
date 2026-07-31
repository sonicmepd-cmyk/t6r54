import React, { useState } from 'react';

export const GivingView: React.FC = () => {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState('100.000');
  const [giveType, setGiveType] = useState('Diezmo');
  const [showReceipt, setShowReceipt] = useState(false);

  const handleGenerateReceipt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName) return;
    setShowReceipt(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 lg:pb-12 animate-in fade-in duration-500">
      
      {/* Title & Scripture */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
          <span className="material-symbols-outlined text-sm">volunteer_activism</span>
          Gratitud & Generosidad
        </div>

        <h2 className="text-3xl font-extrabold text-[#0d2c4d]">
          Ofrendas y Diezmos
        </h2>

        <p className="text-slate-600 text-sm max-w-lg mx-auto">
          "Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre." — 2 Corintios 9:7
        </p>
      </div>

      {/* Bank Details Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0d2c4d] flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-2xl">account_balance</span>
            </div>
            <div>
              <h4 className="font-bold text-[#0d2c4d]">Transferencia Bancaria</h4>
              <p className="text-xs text-slate-500">Bancos en Paraguay</p>
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5 font-mono text-slate-700">
            <p><strong>Titular:</strong> Iglesia T.R.F. - A.D.</p>
            <p><strong>RUC:</strong> 80098765-4</p>
            <p><strong>Banco:</strong> Banco Familiar S.A.E.C.A.</p>
            <p><strong>Cta. Cte.:</strong> 01-884920-01</p>
            <p><strong>Alias / SIPAP:</strong> trf.ofrendas</p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-2xl">smartphone</span>
            </div>
            <div>
              <h4 className="font-bold text-[#0d2c4d]">Giros & Móvil</h4>
              <p className="text-xs text-slate-500">Tigo Money / Billeteras</p>
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5 font-mono text-slate-700">
            <p><strong>Billetera Tigo:</strong> 0981 123 456</p>
            <p><strong>Personal / Giros:</strong> 0973 987 654</p>
            <p><strong>Referencia:</strong> [Tu Nombre + Ofrenda]</p>
            <p><strong>Confirmación:</strong> Secretaría TRF</p>
          </div>
        </div>
      </section>

      {/* Digital Receipt Generator Form */}
      <section className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        <div className="border-b border-slate-200 pb-4">
          <h3 className="text-xl font-bold text-[#0d2c4d] flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-500">receipt_long</span>
            Comprobante Digital de Ofrenda
          </h3>
          <p className="text-xs text-slate-500 mt-1">Genera la constancia de tu aporte para la tesorería de la iglesia</p>
        </div>

        {showReceipt ? (
          <div className="bg-gradient-to-br from-blue-900 to-[#0d2c4d] text-white p-6 rounded-2xl shadow-xl space-y-4 border border-blue-800 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-start border-b border-blue-800/80 pb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-amber-400 font-bold">Constancia Oficial</p>
                <h4 className="text-xl font-extrabold text-white">Iglesia Restauración Familiar</h4>
                <p className="text-xs text-blue-200">Ministerio Asamblea de Dios • Pdte. Franco</p>
              </div>
              <div className="bg-white/10 p-2 rounded-lg text-right">
                <p className="text-[10px] text-blue-200">REC-2026-09</p>
                <p className="text-xs font-mono font-bold">{new Date().toLocaleDateString('es-PY')}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm font-sans">
              <div className="flex justify-between">
                <span className="text-blue-200">Hermanos/a:</span>
                <span className="font-bold text-amber-300">{donorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Concepto:</span>
                <span className="font-semibold">{giveType}</span>
              </div>
              <div className="flex justify-between text-base pt-2 border-t border-blue-800/80">
                <span className="text-blue-100 font-bold">Monto Declarado:</span>
                <span className="font-extrabold text-emerald-400 text-lg">₲ {amount} PYG</span>
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                onClick={() => setShowReceipt(false)}
                className="bg-amber-500 text-[#0d2c4d] font-bold px-5 py-2 rounded-xl text-xs hover:bg-amber-400 transition-all cursor-pointer"
              >
                Generar Nuevo Comprobante
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleGenerateReceipt} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0d2c4d] mb-1">Nombre Completo</label>
              <input
                type="text"
                required
                placeholder="Ej. Juan Pérez"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0d2c4d] mb-1">Concepto</label>
                <select
                  value={giveType}
                  onChange={(e) => setGiveType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm"
                >
                  <option value="Diezmo">Diezmo</option>
                  <option value="Ofrenda General">Ofrenda General</option>
                  <option value="Pro-Templo / Misiones">Pro-Templo / Misiones</option>
                  <option value="Semilla de Bendición">Semilla de Bendición</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0d2c4d] mb-1">Monto Estimado (₲ PYG)</label>
                <input
                  type="text"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0d2c4d] hover:bg-[#183d66] text-white py-3 rounded-xl font-bold text-sm transition-all shadow cursor-pointer"
            >
              Generar Constancia Digital
            </button>
          </form>
        )}
      </section>

    </div>
  );
};
