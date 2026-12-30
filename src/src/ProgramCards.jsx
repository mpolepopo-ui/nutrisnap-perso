export function ProgramCards({ programs, selectedId, effectiveId, onSelect, bmi }) {
  return (
    <div className="space-y-3">
      {bmi !== null && bmi < 16 && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
          <strong>IMC très bas ({bmi}) :</strong> priorité à la sécurité et à un avis médical avant tout objectif intensif.
        </div>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        {programs.map((prog) => {
          const isSelected = prog.id === selectedId;
          const isRecommended = prog.id === effectiveId && effectiveId !== selectedId;

          return (
            <button
              key={prog.id}
              type="button"
              onClick={() => onSelect(prog.id)}
              className={`rounded-2xl border p-3.5 text-left transition ${
                isSelected
                  ? "border-emerald-500 bg-emerald-500/15"
                  : "border-slate-700 bg-slate-900 hover:border-slate-500"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-white">{prog.label}</span>
                {isRecommended && (
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    Conseillé
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Facteur : ×{prog.kcalFactor} · Protéines : {prog.proteinPerKg} g/kg
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
