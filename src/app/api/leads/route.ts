import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

/* ======================================================================
   LEAD CLASSIFICATION ENGINE v2
   Scoring: urgencia(40) + presupuesto(25) + financiacion(15) + especificidad(20) + mensaje(10)
   ====================================================================== */

interface LeadData {
  id: string;
  nombre: string;
  whatsapp: string;
  presupuesto: string;
  tipoCoche: string;
  combustible: string;
  transmision: string;
  financiacion: string;
  urgencia: string;
  cuando: string;
  mensaje: string;
  timestamp: string;
  clasificacion: "caliente" | "medio" | "frio";
  puntuacion: number;
  resumen: string;
}

function classifyLead(data: Omit<LeadData, "id" | "timestamp" | "clasificacion" | "puntuacion" | "resumen">): Pick<LeadData, "clasificacion" | "puntuacion" | "resumen"> {
  let score = 0;
  let signals: string[] = [];

  // URGENCY (0-40)
  switch (data.urgencia) {
    case "quiero-comprar-ya": score += 40; signals.push("compra inmediata"); break;
    case "esta-semana": score += 30; signals.push("compra esta semana"); break;
    case "este-mes": score += 20; signals.push("compra este mes"); break;
    case "no-tengo-prisa": score += 5; signals.push("sin prisa"); break;
    default: score += 10;
  }

  // BUDGET (0-25) — higher budget = more serious
  const budgetMap: Record<string, number> = { "hasta-5k": 10, "5k-10k": 15, "10k-15k": 25, "15k-20k": 22, "20k-30k": 20, "mas-30k": 18 };
  score += budgetMap[data.presupuesto] || 12;

  // FINANCIATION (0-15)
  if (data.financiacion === "si") { score += 15; signals.push("quiere financiacion — LEAD PRIORITARIO"); }
  else if (data.financiacion === "no-se") { score += 8; signals.push("valorando financiacion"); }

  // SPECIFICITY (0-10)
  if (data.tipoCoche !== "no-se") { score += 10; signals.push(`busca ${data.tipoCoche}`); }
  if (data.combustible !== "no-se") { score += 5; }
  if (data.transmision !== "no-se") { score += 5; signals.push(`prefiere ${data.transmision}`); }

  // MESSAGE (0-10) — a message shows real intent
  if (data.mensaje && data.mensaje.trim().length > 5) {
    score += 10;
    signals.push("mensaje detallado — interes alto");
  }

  // CLASSIFICATION
  let clasificacion: "caliente" | "medio" | "frio";
  if (score >= 55) clasificacion = "caliente";
  else if (score >= 30) clasificacion = "medio";
  else clasificacion = "frio";

  const emoji = clasificacion === "caliente" ? "🟢" : clasificacion === "medio" ? "🟡" : "🔴";
  const label = clasificacion === "caliente" ? "LEAD CALIENTE" : clasificacion === "medio" ? "LEAD MEDIO" : "LEAD FRIO";
  const msgPart = data.mensaje ? ` | Mensaje: "${data.mensaje}"` : "";
  const resumen = `${emoji} ${label} (${score}/100) — ${data.nombre} | ${data.whatsapp} | ${data.presupuesto} | ${data.combustible} | ${signals.join(", ")}${msgPart}`;

  return { clasificacion, puntuacion: score, resumen };
}

/* ======================================================================
   STORAGE
   ====================================================================== */

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

async function readLeads(): Promise<LeadData[]> {
  try { return JSON.parse(await fs.readFile(LEADS_FILE, "utf-8")); }
  catch { return []; }
}

async function writeLeads(leads: LeadData[]): Promise<void> {
  await fs.mkdir(path.dirname(LEADS_FILE), { recursive: true });
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

/* ======================================================================
   POST /api/leads
   ====================================================================== */

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { clasificacion, puntuacion, resumen } = classifyLead(data);

    const lead: LeadData = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      nombre: data.nombre || "Anonimo",
      whatsapp: data.whatsapp || "",
      presupuesto: data.presupuesto || "no-se",
      tipoCoche: data.tipoCoche || "no-se",
      combustible: data.combustible || "no-se",
      transmision: data.transmision || "no-se",
      financiacion: data.financiacion || "no-se",
      urgencia: data.urgencia || "no-se",
      cuando: data.cuando || "no-se",
      mensaje: data.mensaje || "",
      timestamp: new Date().toISOString(),
      clasificacion, puntuacion, resumen,
    };

    const leads = await readLeads();
    leads.unshift(lead);
    await writeLeads(leads);

    return NextResponse.json({ success: true, lead: { id: lead.id, clasificacion, puntuacion, resumen }, message: "Lead guardado correctamente" });
  } catch (error) {
    console.error("Error saving lead:", error);
    return NextResponse.json({ success: false, message: "Error al guardar el lead" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const leads = await readLeads();
    return NextResponse.json({ success: true, total: leads.length, leads });
  } catch (error) {
    console.error("Error reading leads:", error);
    return NextResponse.json({ success: false, message: "Error al leer leads" }, { status: 500 });
  }
}
