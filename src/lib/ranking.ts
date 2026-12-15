
export type RadarProduct = {
  name: string;
  category?: string;
  orders: number;
  clicks: number;
  commission: number;
  conversion: number;
  rating: number;
  source?: string;
};

export function calculateRadarScore(p: RadarProduct): number {
  return Math.round(
    Math.min(p.orders / 100, 1) * 35 +
    Math.min(p.clicks / 1000, 1) * 15 +
    Math.min(p.commission / 50, 1) * 25 +
    Math.min(p.conversion / 10, 1) * 20 +
    Math.min(p.rating / 5, 1) * 5
  );
}

function normalize(v: string) {
  return v.trim().toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function splitCsvLine(line: string, delimiter: string): string[] {
  const out: string[] = [];
  let value = "";
  let quoted = false;

  for (let i = 0; i < line.length; i++) {
    const c = line[i];

    if (c === '"') {
      if (quoted && line[i + 1] === '"') {
        value += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (c === delimiter && !quoted) {
      out.push(value.trim());
      value = "";
    } else {
      value += c;
    }
  }

  out.push(value.trim());
  return out;
}

export function parseCsv(input: string): RadarProduct[] {
  const lines = input.replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter(x => x.trim());

  if (lines.length < 2) return [];

  const delimiter =
    (lines[0].match(/;/g) || []).length >
    (lines[0].match(/,/g) || []).length ? ";" : ",";

  const h = splitCsvLine(lines[0], delimiter).map(normalize);
  const idx = (names: string[]) => h.findIndex(x => names.includes(x));

  const ix = {
    name: idx(["produto", "nome", "product", "item"]),
    category: idx(["categoria", "category"]),
    orders: idx(["pedidos", "vendas", "orders", "sales"]),
    clicks: idx(["cliques", "clicks", "visitas"]),
    commission: idx(["comissao", "commission"]),
    conversion: idx(["conversao", "conversion"]),
    rating: idx(["avaliacao", "rating", "nota"])
  };

  if (ix.name < 0) return [];

  const num = (s: string) => {
    if (!s) return 0;
    const n = Number(
      s.replace(/%/g, "")
        .replace(/\.(?=\d{3}(\D|$))/g, "")
        .replace(",", ".")
        .replace(/[^\d.-]/g, "")
    );
    return Number.isFinite(n) ? n : 0;
  };

  return lines.slice(1).map(line => {
    const c = splitCsvLine(line, delimiter);
    const get = (i: number) => i >= 0 ? c[i] || "" : "";

    return {
      name: get(ix.name),
      category: get(ix.category) || "Sem categoria",
      orders: num(get(ix.orders)),
      clicks: num(get(ix.clicks)),
      commission: num(get(ix.commission)),
      conversion: num(get(ix.conversion)),
      rating: num(get(ix.rating)),
      source: "CSV importado"
    };
  }).filter(p => p.name);
}

