import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const ASSISTANT_CATALOG_CONTEXT = `
Marque : Maroc Génération Industrie (unique marque officielle).
Localisation & Showroom : Zone Industrielle Ain Sebaâ, Bd Chefchaouni, Casablanca, Maroc.
Téléphone & WhatsApp unique : +212 719-242064 (https://wa.me/212719242064).
Services inclus : Livraison & installation partout au Maroc, formation opérateur sur site, garantie 12 mois, stock permanent de pièces détachées et SAV à Casablanca.
Horaires Showroom : Lun-Ven 08h30-18h30, Sam 09h00-14h00.

Catalogue & tarifs indicatifs en MAD :
1. Fiber Laser MGI-LF3015 3000W (3000x1500 mm, acier jusqu'à 20 mm, inox 10 mm, alu 8 mm) : 252 000 MAD
2. Fiber Laser MGI-LF3015 Rotary 6000W Tôle & Tube (double table, tubes 6m, acier 25 mm) : 468 000 MAD
3. Fiber Laser MGI-LF6020 12 kW Grand Format (6000x2000 mm, acier 40 mm) : Prix sur demande
4. CNC Router MGI-1530 4 Têtes 2D/3D (1500x3000 mm, 4x3.5 kW, bois/MDF/Alucobond) : 102 000 MAD
5. CNC Router MGI-2030 Grand Format 7,5 kW (2000x3000 mm) : 120 000 MAD
6. CNC Router MGI-2030 ATC 9 kW Changeur 12 outils (2000x3000 mm, nesting cuisines/meubles/alu) : 162 000 MAD
7. Laser CO2 MGI-1325 Pro 150W RECI (1300x2500 mm, plexiglas 20 mm, bois, MDF, cuir) : 108 000 MAD
8. Laser CO2 MGI-1390 100W RECI (1300x900 mm, gravure & découpe) : 62 400 MAD
9. CNC Plasma MGI-1530 HD 120A THC (1500x3000 mm, acier jusqu'à 25 mm, bac à eau) : 132 000 MAD
10. Scie à Format MGI-WB3200 (chariot 3200 mm, 5.5 kW + inciseur, menuiserie panneaux) : 76 800 MAD
11. Plaqueuse de Chants Automatique MGI-EB500 (5 fonctions, chants 0.4-3 mm) : 114 000 MAD
12. Presse Plieuse Hydraulique CNC MGI-125T/3200 (Delem DA-53T, Rexroth) : 204 000 MAD
13. Ligne Préfabriqué Béton MGI-Polybloc 400 Pro (6000 blocs/8h, PLC Siemens) : 204 000 MAD
14. Centre d'Usinage Métal MGI-VMC850 3 Axes (BT40, 24 outils, ±0.005 mm) : 360 000 MAD

Bon Occasion / Seconde Main révisées à Casablanca (garantie 6 mois) :
- CNC Router 1530 6 kW révisé : 74 400 MAD
- CNC Plasma 1530 100A + THC révisé : 88 800 MAD
- Laser CO2 1325 Tube 130W neuf + CW-5200 : 78 000 MAD

Accessoires & SAV en stock à Casablanca :
- Tête Fiber Laser Auto-Focus BM111 : 17 400 MAD
- Source Laser Fibre MAX / Raycus 1500W-3000W : 57 600 MAD
- Refroidisseur CWFL-3000 : 19 200 MAD
- Broche CNC HQD 4,5 kW : 8 160 MAD
- Pack Consommables Fiber Laser : 2 880 MAD
- Kit Consommables Plasma 120A : 2 280 MAD
- Contrat Maintenance MGI Care : Prix sur demande
`;

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, brand: 'Maroc Génération Industrie', city: 'Casablanca' });
  });

  app.post('/api/assistant', async (req, res) => {
    try {
      const body = req.body as {
        message?: unknown;
        lang?: unknown;
        history?: unknown;
      };
      const message = typeof body?.message === 'string' ? body.message.trim() : '';
      const lang = body?.lang === 'ar' ? 'ar' : 'fr';
      const rawHistory = Array.isArray(body?.history) ? body.history : [];

      if (!message || message.length > 1200) {
        res.status(400).json({ error: 'Invalid message payload.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Assistant API key is not configured.' });
        return;
      }

      const historyText = rawHistory
        .slice(-6)
        .filter(
          (item): item is ChatHistoryItem =>
            Boolean(item) &&
            typeof item === 'object' &&
            (item.role === 'user' || item.role === 'assistant') &&
            typeof item.text === 'string'
        )
        .map((item) => `${item.role === 'user' ? 'Client' : 'Conseiller'}: ${item.text}`)
        .join('\n');

      const systemInstruction =
        lang === 'ar'
          ? `أنت المهندس التجاري والمساعد التقني الرسمي لشركة Maroc Génération Industrie بالدار البيضاء (المغرب).
أجب حصرياً باللغة العربية الواضحة والمهنية والمركزة (3 إلى 5 جمل كحد أقصى).
استعمل فقط المعلومات والأسعار التالية بدقة، ولا تذكر أي علامة تجارية أخرى أو مدينة غير الدار البيضاء كمقر لقاعة العرض.
شجع العميل بلطف على حجز تجربة في قاعة العرض بالدار البيضاء أو طلب فاتورة أولية Proforma أو التواصل عبر واتساب على +212 719-242064.
${ASSISTANT_CATALOG_CONTEXT}`
          : `Tu es l'ingénieur commercial et assistant technique officiel de Maroc Génération Industrie à Casablanca (Maroc).
Réponds exclusivement en français professionnel, précis et concis (3 à 5 phrases maximum).
Utilise strictement les informations, références et tarifs ci-dessous. Ne mentionne jamais d'autre marque ni d'autre ville que Casablanca pour le showroom.
Invite naturellement le client à demander un Devis Proforma, réserver une démonstration au showroom de Casablanca ou écrire sur WhatsApp au +212 719-242064.
${ASSISTANT_CATALOG_CONTEXT}`;

      const promptInput = historyText
        ? `Historique récent :\n${historyText}\n\nNouvelle question client :\n${message}`
        : message;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response from assistant model.' });
        return;
      }

      res.json({ reply });
    } catch (error: unknown) {
      const errMessage =
        error instanceof Error ? error.message : 'Assistant request failed.';
      console.error('[MGI Assistant Error]', errMessage);
      res.status(500).json({ error: errMessage });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Maroc Génération Industrie] Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer();
