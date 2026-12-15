
"use client";

import { useMemo, useState } from "react";
import { calculateRadarScore, parseCsv, type RadarProduct } from "@/lib/ranking";

const demo: RadarProduct[] = [
  { name: "Organizador multiuso", category: "Casa", orders: 86, clicks: 820, commission: 18, conversion: 7.4, rating: 4.8, source: "DEMONSTRAÇÃO" },
  { name: "Luminária LED recarregável", category: "Iluminação", orders: 72, clicks: 910, commission: 22, conversion: 6.8, rating: 4.7, source: "DEMONSTRAÇÃO" },
  { name: "Kit de potes herméticos", category: "Cozinha", orders: 64, clicks: 610, commission: 15, conversion: 8.1, rating: 4.9, source: "DEMONSTRAÇÃO" }
];

export default function Home() {
  const [products, setProducts] = useState<RadarProduct[]>(demo);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("Os itens iniciais são exemplos demonstrativos, não dados reais da Shopee.");

  const ranked = useMemo(
    () => products
      .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
      .map(p => ({ ...p, score: calculateRadarScore(p) }))
      .sort((a, b) => b.score - a.score),
    [products, query]
  );

  function importFile(file?: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rows = parseCsv(String(reader.result || ""));
      if (!rows.length) {
        setNotice("CSV não reconhecido. Inclua uma coluna Produto ou Nome.");
        return;
      }
      setProducts(rows);
      setNotice(`${rows.length} produto(s) importado(s). Análise baseada somente no CSV.`);
    };
    reader.readAsText(file, "UTF-8");
  }

  return (
    <main className="min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-orange-400">Radar de afiliados</p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">Shopee Radar <span className="text-orange-400">AI</span></h1>
            <p className="muted mt-2">Encontre oportunidades nos seus relatórios de desempenho.</p>
          </div>
          <div className="rounded-xl border border-orange-400/30 bg-orange-400/10 px-4 py-3 text-sm text-orange-200">MVP • Importação CSV</div>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="panel p-5">
            <p className="muted text-sm">Produtos analisados</p>
            <p className="mt-2 text-3xl font-bold">{products.length}</p>
          </div>
          <div className="panel p-5">
            <p className="muted text-sm">Maior pontuação</p>
            <p className="mt-2 text-3xl font-bold">{ranked[0]?.score ?? 0}<span className="text-base text-slate-400">/100</span></p>
          </div>
          <div className="panel p-5">
            <p className="muted text-sm">Origem dos dados</p>
            <p className="mt-2 text-xl font-semibold">{products.some(p => p.source === "CSV importado") ? "Seu CSV" : "Demonstração"}</p>
          </div>
        </section>

        <section className="panel mb-6 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Importar relatório</h2>
              <p className="muted mt-1 text-sm">Envie um arquivo CSV exportado da sua área de afiliados.</p>
            </div>
            <label className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white">
              Importar CSV
              <input type="file" accept=".csv,text/csv" className="hidden" onChange={e => importFile(e.target.files?.[0])} />
            </label>
          </div>
          <p className="muted mt-4 text-sm">{notice}</p>
        </section>

        <section className="panel overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-slate-700 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Ranking de oportunidades</h2>
              <p className="muted mt-1 text-sm">Pontuação indicativa calculada com os campos disponíveis.</p>
            </div>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar produto..." className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2 text-sm sm:max-w-xs" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-900/70 text-slate-400">
                <tr>
                  <th className="px-5 py-3">Produto</th>
                  <th className="px-3 py-3">Pedidos</th>
                  <th className="px-3 py-3">Cliques</th>
                  <th className="px-3 py-3">Comissão</th>
                  <th className="px-3 py-3">Conversão</th>
                  <th className="px-3 py-3">Nota</th>
                  <th className="px-5 py-3 text-right">Radar</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map((p, i) => (
                  <tr key={p.name + i} className="border-t border-slate-800">
                    <td className="px-5 py-4">
                      <div className="font-semibold">{p.name}</div>
                      <div className="muted mt-1 text-xs">{p.category} · {p.source || "CSV"}</div>
                    </td>
                    <td className="px-3 py-4">{p.orders}</td>
                    <td className="px-3 py-4">{p.clicks}</td>
                    <td className="px-3 py-4">R$ {p.commission.toFixed(2)}</td>
                    <td className="px-3 py-4">{p.conversion}%</td>
                    <td className="px-3 py-4">{p.rating.toFixed(1)}</td>
                    <td className="px-5 py-4 text-right"><span className="rounded-lg bg-orange-400/15 px-3 py-2 font-bold text-orange-300">{p.score}/100</span></td>
                  </tr>
                ))}
                {!ranked.length && <tr><td colSpan={7} className="px-5 py-10 text-center text-slate-400">Nenhum produto encontrado.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <p className="muted mt-5 text-center text-xs">Este MVP ainda não está conectado à API da Shopee. A integração oficial dependerá de acesso autorizado e credenciais protegidas no servidor.</p>
      </div>
    </main>
  );
}

