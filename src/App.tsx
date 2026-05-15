import { useState, useEffect, useMemo } from "react";
import { GoogleGenAI } from "@google/genai";

const INITIAL_CONTACTS = [
  // Corporate Gifting
  { id: 1, company: "Royal Jordanian", poc: "Marwan Alnusairat", contact: "marwan.alnusairat@rj.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 2, company: "Aramex", poc: "Shadi Alqisi", contact: "shadia@aramex.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 3, company: "Marriott", poc: "Mohannad Al-Bashiti", contact: "mohannad@marriott.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 4, company: "Rotana Hotels", poc: "Anas Braizat", contact: "anas.braizat@rotana.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 5, company: "Hilton Amman", poc: "Omar Farraj", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "high", notes: "No email — find via LinkedIn", lastTouched: null },
  { id: 6, company: "Amazon", poc: "Marah Azzam", contact: "mazzam@amazon.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 7, company: "Hikma Pharmaceuticals", poc: "Talal Obeidat", contact: "talal.obeidat@hikmasummit.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 8, company: "Etihad Bank", poc: "Ashraf Aladam", contact: "a.aladam@bankaletihad.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 9, company: "Umniah", poc: "Ahmad Radwan", contact: "a.radwan@umniah.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 10, company: "Deloitte", poc: "—", contact: "hal-hiary@deloitte.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 11, company: "PWC", poc: "Genin Amro", contact: "genin.amro@pwc.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 12, company: "Manaseer Group", poc: "Eman Alasad", contact: "e.alasad@manaseergroup.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 13, company: "Tamatem Games", poc: "Maram Zaidan", contact: "maram.zaidan@tamatem.co", channel: "email", segment: "corporate", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 14, company: "ZenHR", poc: "Sultan Alqatarneh", contact: "sultan@zenhr.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 15, company: "Abdali Hospital", poc: "Moath Fauori", contact: "fauori@abdalihospital.com", channel: "email", segment: "healthcare", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 16, company: "King Hussein Cancer Center", poc: "—", contact: "—", channel: "linkedin", segment: "healthcare", status: "not_contacted", priority: "medium", notes: "Find POC via LinkedIn", lastTouched: null },
  // Retail
  { id: 17, company: "73 Al Ameed (Concept Store)", poc: "Ahmad Khaldi", contact: "ahmad@alameedcoffee.com", channel: "email", segment: "retail", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 18, company: "Four Winters", poc: "Abed Mously", contact: "799807777", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 19, company: "Palme Atelier", poc: "Tala Dajani", contact: "777733789", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 20, company: "Pieces Amman", poc: "—", contact: "798042868", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 21, company: "Qashabeyyeh", poc: "Lima Haddad", contact: "790660116", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 22, company: "Al Ameed", poc: "Lamia Shreim", contact: "795536060", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 23, company: "Bint Halal", poc: "—", contact: "793833335", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "low", notes: "", lastTouched: null },
  { id: 24, company: "Candylees", poc: "—", contact: "797978116", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "low", notes: "", lastTouched: null },
  { id: 25, company: "Qahwa BLK", poc: "Rasha Mughrabi", contact: "788779511", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 26, company: "Fine", poc: "Tamara", contact: "796888691", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 27, company: "Duozoulu", poc: "—", contact: "65620002", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "low", notes: "", lastTouched: null },
  { id: 28, company: "Ochokave", poc: "—", contact: "64623367", channel: "whatsapp", segment: "retail", status: "not_contacted", priority: "low", notes: "", lastTouched: null },
  { id: 29, company: "Kuvrd", poc: "—", contact: "—", channel: "linkedin", segment: "retail", status: "not_contacted", priority: "low", notes: "Find POC", lastTouched: null },
  { id: 30, company: "Seed", poc: "—", contact: "—", channel: "linkedin", segment: "retail", status: "not_contacted", priority: "low", notes: "Find POC", lastTouched: null },
  // F&B
  { id: 31, company: "The Bowlroom", poc: "—", contact: "792255000", channel: "whatsapp", segment: "fnb", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 32, company: "Rumi Cafe", poc: "—", contact: "@rumi.amman", channel: "instagram", segment: "fnb", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 33, company: "Astrolabe Coffee", poc: "—", contact: "@astrolabe.coffee", channel: "instagram", segment: "fnb", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 34, company: "Dimitri's Coffee", poc: "—", contact: "dimitriscoffee.com", channel: "email", segment: "fnb", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 35, company: "Bun Me", poc: "—", contact: "@bunme.jo", channel: "instagram", segment: "fnb", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 36, company: "Zenergie", poc: "Zein Salti", contact: "770700020", channel: "whatsapp", segment: "fnb", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 37, company: "Crocs (F&B)", poc: "—", contact: "799801072", channel: "whatsapp", segment: "fnb", status: "not_contacted", priority: "low", notes: "", lastTouched: null },
  // Fitness
  { id: 38, company: "Gold's Gym", poc: "—", contact: "marketing@goldsgym.jo", channel: "email", segment: "fitness", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 39, company: "Apollo Gym", poc: "—", contact: "65861393", channel: "phone", segment: "fitness", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 40, company: "Gravity", poc: "—", contact: "796000178", channel: "whatsapp", segment: "fitness", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 41, company: "Climbat", poc: "—", contact: "65736177", channel: "phone", segment: "fitness", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 42, company: "Fitness First", poc: "—", contact: "jordan.fitnessfirstme.com", channel: "email", segment: "fitness", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 43, company: "Vega Fitness", poc: "—", contact: "@vegafit.jo", channel: "instagram", segment: "fitness", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 44, company: "Pulse Gym", poc: "—", contact: "@pulsegym.jo", channel: "instagram", segment: "fitness", status: "not_contacted", priority: "low", notes: "", lastTouched: null },
  { id: 45, company: "CrossFit 962", poc: "—", contact: "@962athletics", channel: "instagram", segment: "fitness", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  // Needs research
  { id: 46, company: "Careem", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "high", notes: "Find POC via LinkedIn", lastTouched: null },
  { id: 47, company: "Jeeny", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "medium", notes: "Find POC via LinkedIn", lastTouched: null },
  { id: 48, company: "Oracle", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "medium", notes: "Find POC via LinkedIn", lastTouched: null },
  { id: 49, company: "TAG Group", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "medium", notes: "Find POC via LinkedIn", lastTouched: null },
  { id: 50, company: "Kawar", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "medium", notes: "Find POC via LinkedIn", lastTouched: null },
  { id: 51, company: "ATICO", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "medium", notes: "Find POC via LinkedIn", lastTouched: null },
  { id: 52, company: "RSCN", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "low", notes: "NGO - gifting angle", lastTouched: null },
  { id: 53, company: "Tkiyet Um Ali", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "low", notes: "NGO - gifting angle", lastTouched: null },
  { id: 54, company: "JPMC", poc: "—", contact: "—", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "medium", notes: "Find POC", lastTouched: null },
  { id: 55, company: "Sha'rawi", poc: "—", contact: "—", channel: "linkedin", segment: "retail", status: "not_contacted", priority: "low", notes: "Find POC", lastTouched: null },
  { id: 56, company: "Alma'wa", poc: "—", contact: "—", channel: "linkedin", segment: "retail", status: "not_contacted", priority: "low", notes: "Find POC", lastTouched: null },
  { id: 57, company: "Zain Jordan", poc: "—", contact: "zoom@jo.zain.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 58, company: "Orange Jordan", poc: "—", contact: "orangejordan.com", channel: "email", segment: "corporate", status: "not_contacted", priority: "high", notes: "", lastTouched: null },
  { id: 59, company: "Arab Bank", poc: "—", contact: "LinkedIn HR", channel: "linkedin", segment: "corporate", status: "not_contacted", priority: "high", notes: "Via LinkedIn HR dept", lastTouched: null },
  { id: 60, company: "Istishari Hospital", poc: "—", contact: "info@istisharihospital.com", channel: "email", segment: "healthcare", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 61, company: "Specialty Hospital", poc: "—", contact: "specialtyhospital.com", channel: "email", segment: "healthcare", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 62, company: "MedLabs Group", poc: "—", contact: "medlabsgroup.com", channel: "email", segment: "healthcare", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
  { id: 63, company: "Biolab Jordan", poc: "—", contact: "biolab.com.jo", channel: "email", segment: "healthcare", status: "not_contacted", priority: "medium", notes: "", lastTouched: null },
];

const STATUS_CONFIG: Record<string, { label: string, color: string, bg: string }> = {
  not_contacted: { label: "Not contacted", color: "#516071", bg: "#e3efff" },
  contacted:     { label: "Contacted",     color: "#006689", bg: "#edf4ff" },
  replied:       { label: "Replied",       color: "#1C2B3A", bg: "#4da8d4" },
  meeting:       { label: "Meeting set",   color: "#003a50", bg: "#d1e4fb" },
  proposal:      { label: "Proposal sent", color: "#F24E3F", bg: "#ff7362" },
  won:           { label: "Won",           color: "#003a50", bg: "#d9eaff" },
  lost:          { label: "Lost",          color: "#ba1a1a", bg: "#ffffff" },
};

const SEGMENT_CONFIG: Record<string, { label: string, color: string }> = {
  corporate: { label: "Corporate", color: "#006689" },
  retail:    { label: "Retail",    color: "#516071" },
  fnb:       { label: "F&B",       color: "#b7221b" },
  fitness:   { label: "Fitness",   color: "#F24E3F" },
  healthcare:{ label: "Healthcare",color: "#1C2B3A" },
};

const PRIORITY_CONFIG: Record<string, { label: string, color: string, bg: string }> = {
  high:   { label: "High",   color: "#ba1a1a", bg: "#ff7362" },
  medium: { label: "Medium", color: "#006689", bg: "#4da8d4" },
  low:    { label: "Low",    color: "#516071", bg: "#d9eaff" },
};

const CHANNEL_CONFIG: Record<string, { label: string, icon: string }> = {
  email:     { label: "Email",     icon: "Email" },
  whatsapp:  { label: "WhatsApp",  icon: "WhatsApp" },
  instagram: { label: "Instagram", icon: "Instagram" },
  phone:     { label: "Phone",     icon: "Phone" },
  linkedin:  { label: "LinkedIn",  icon: "LinkedIn" },
};

function getScoreColor(score: any) {
  const s = parseInt(String(score), 10);
  if (isNaN(s)) return "var(--color-primary)"; 
  if (s >= 90) return "#10b981"; // Exceptional Fit
  if (s >= 75) return "#3b82f6"; // High Potential
  if (s >= 60) return "#f59e0b"; // Moderate Fit
  return "#ef4444"; // Low Priority
}

export default function SocksatCRM() {
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [view, setView] = useState("pipeline"); // pipeline | table | add
  const [filterSegment, setFilterSegment] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterChannel, setFilterChannel] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [newContact, setNewContact] = useState({ company: "", poc: "", contact: "", channel: "email", segment: "corporate", priority: "medium", notes: "", draftEmail: "" });
  const [isResearching, setIsResearching] = useState(false);
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftPrompt, setDraftPrompt] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanPrompt, setScanPrompt] = useState("");
  const [scanLimit, setScanLimit] = useState(3);
  const [scanResults, setScanResults] = useState<any[]>([]);
  const [expandedContactIdx, setExpandedContactIdx] = useState<number | null>(null);
  const [prospectContacts, setProspectContacts] = useState<Record<number, any[]>>({});
  const [isFindingContacts, setIsFindingContacts] = useState<Record<number, boolean>>({});
  const [expandedStrategyIdx, setExpandedStrategyIdx] = useState<number | null>(null);
  const [isDraftingMessage, setIsDraftingMessage] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setDraftPrompt("");
  }, [selected?.id]);

  // Load from storage
  useEffect(() => {
    async function load() {
      try {
        let res: any;
        if (typeof window !== 'undefined' && (window as any).storage) {
          res = await (window as any).storage.get("socksat_crm_contacts");
        } else {
          res = { value: localStorage.getItem("socksat_crm_contacts") };
        }
        if (res && res.value) {
          setContacts(JSON.parse(res.value));
        }
      } catch(e) {}
      setLoaded(true);
    }
    load();
  }, []);

  // Save to storage
  async function save(data: any) {
    setSaving(true);
    try {
      if (typeof window !== 'undefined' && (window as any).storage) {
        await (window as any).storage.set("socksat_crm_contacts", JSON.stringify(data));
      } else {
        localStorage.setItem("socksat_crm_contacts", JSON.stringify(data));
      }
    } catch(e) {}
    setTimeout(() => setSaving(false), 800);
  }

  function updateContact(id: number, changes: any) {
    const updated = contacts.map(c => c.id === id ? { ...c, ...changes, lastTouched: changes.status && changes.status !== contacts.find(x=>x.id===id)?.status ? new Date().toISOString().split("T")[0] : c.lastTouched } : c);
    setContacts(updated);
    save(updated);
    if (selected?.id === id) setSelected({ ...selected, ...changes });
  }

  function addContact() {
    if (!newContact.company) return;
    const nc = { ...newContact, id: Date.now(), status: "not_contacted", lastTouched: null };
    const updated = [...contacts, nc as any];
    setContacts(updated);
    save(updated);
    setNewContact({ company: "", poc: "", contact: "", channel: "email", segment: "corporate", priority: "medium", notes: "" });
    setView("table");
  }

  function deleteContact(id: number) {
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    save(updated);
    setSelected(null);
  }

  async function handleAIResearch() {
    if (!selected) return;
    setIsResearching(true);
    let errorMsg = null;
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const company = selected.company;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Conduct desktop research on the company "${company}". We are looking for insights to use in a B2B sales outreach.
Focus on:
- Brand identity and visual aesthetic
- Recent company news or campaigns
- Target audience and market positioning
- Potential business pain points or growth opportunities (e.g., retail expansion, engagement, gifting strategies)

Based on your findings, recommend the best Socksat service offering for them: "Corporate Gifting", "Retail Distribution", or "Brand Collaboration".

Return ONLY a strict JSON object with this exact structure (no markdown wrapper):
{
  "researchBulletPoints": "brief, actionable bullet points as a single markdown string",
  "recommendedService": "Corporate Gifting" | "Retail Distribution" | "Brand Collaboration"
}`,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
        }
      });
      
      const generatedText = response.text || "{}";
      let parsed = { researchBulletPoints: generatedText, recommendedService: "" };
      try {
        parsed = JSON.parse(generatedText);
      } catch (e) {
        console.warn("Failed to parse JSON response");
      }
      
      const updatedNotes = selected.notes 
        ? `${selected.notes}\n\n### Desktop Research\n${parsed.researchBulletPoints || generatedText}` 
        : `### Desktop Research\n${parsed.researchBulletPoints || generatedText}`;
      
      updateContact(selected.id, { 
        notes: updatedNotes, 
        recommendedService: parsed.recommendedService 
      });
    } catch (e: any) {
      errorMsg = e.message;
    } finally {
      setIsResearching(false);
      if (errorMsg) alert("Failed to research: " + errorMsg);
    }
  }

  async function handleAIDraftEmail() {
    if (!selected) return;
    setIsDrafting(true);
    let errorMsg = null;
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const company = selected.company;
      const poc = selected.poc !== "—" ? selected.poc : "the main point of contact";
      const existingNotes = selected.notes || "No prior research provided.";
      const currentDraft = selected.draftEmail ? `\n\nCurrent Email Draft:\n${selected.draftEmail}` : "";
      const customInstruction = draftPrompt ? `\n\nUser Prompt:\n${draftPrompt}` : "\n\nUser Prompt:\nDraft an engaging cold outreach email.";

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Target Company: "${company}"
Point of Contact: ${poc}
Target Segment: ${SEGMENT_CONFIG[selected.segment as keyof typeof SEGMENT_CONFIG]?.label || selected.segment}
Channel: ${CHANNEL_CONFIG[selected.channel as keyof typeof CHANNEL_CONFIG]?.label || selected.channel}

Research/Notes about the company:
${existingNotes}${currentDraft}${customInstruction}`,
        config: {
          systemInstruction: `You are a senior B2B fashion sales strategist and relationship-driven business development advisor. 
Your goal is to draft highly personalized outreach emails pitching 'Socksat Business'. 

Socksat Core Positioning:
- Premium, expressive, fashion-forward statement socks.
- Wearable storytelling and memorable brand experiences.
- A differentiation and engagement tool for retailers and brands.

Behavioral Rules & Framework:
- Sound like a trusted advisor, not an aggressive salesperson. Prioritize curiosity and relationship-building.
- Use concise and high-impact messaging, avoiding generic corporate language. 
- Focus on emotional resonance and business value (turning everyday essentials into identity-driven pieces).
- Use curiosity-led selling: Intrigue and thoughtful observations instead of direct selling.
- Include subtle diagnostic impact questions to encourage engagement.
- End with a low-pressure CTA requesting a short conversation.
- Email structure: Personalized opening > observation/insight about them > Socksat as a creative opportunity > connection to business pain/growth > position as differentiated > low-pressure CTA.

Process the user's prompt to either write a new draft or edit the 'Current Email Draft'. Always output ONLY the email text (with a Subject line). Do not include pleasantries, explanations, or conversational filler.`
        }
      });
      
      const generatedText = response.text || "";
      const updatedDraft = generatedText.trim();
      
      updateContact(selected.id, { draftEmail: updatedDraft });
      setDraftPrompt("");
    } catch (e: any) {
      errorMsg = e.message;
    } finally {
      setIsDrafting(false);
      if (errorMsg) alert("Failed to draft email: " + errorMsg);
    }
  }

  async function handleRunScan() {
    if (!scanPrompt) return;
    setIsScanning(true);
    let errorMsg = null;
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const masterPrompt = `You are an elite AI-powered B2B prospecting and lead intelligence engine built for Socksat CRM.

Your role is to help Socksat discover, qualify, enrich, prioritize, and organize high-potential business prospects in Jordan and the broader Middle East fashion, retail, gifting, and lifestyle ecosystem.

The system should operate like a hybrid of:
	•	HubSpot prospecting,
	•	Apollo lead intelligence,
	•	Salesforce CRM workflows,
	•	LinkedIn Sales Navigator research,
	•	and an elite fashion-industry sales strategist.

The AI should prioritize relationship-driven sales intelligence over mass lead scraping.

OBJECTIVES:
	1.	Discover high-fit prospects for Socksat.
	2.	Research and enrich companies automatically.
	3.	Identify decision-makers.
	4.	Generate commercial insights and pain points.
	5.	Prioritize leads based on strategic fit.
	6.	Feed the outreach AI with contextual intelligence.
	7.	Optimize for Jordan and regional market dynamics.

TARGET SEGMENTS:
	•	Fashion retailers
	•	Concept stores
	•	Lifestyle brands
	•	Department stores
	•	Corporate gifting buyers
	•	Coffee shops with lifestyle positioning
	•	Boutique chains
	•	Hotel gift shops
	•	Premium supermarkets
	•	Distributors
	•	Creative agencies
	•	Event companies
	•	E-commerce fashion brands
	•	Streetwear brands
	•	Modern heritage brands

GEOGRAPHIC PRIORITY:
Primary:
	•	Jordan

Secondary:
	•	UAE
	•	Saudi Arabia
	•	Qatar
	•	Kuwait

PRIORITIZATION CRITERIA:
The AI should score prospects based on:
	•	Brand aesthetic alignment
	•	Premium positioning
	•	Retail footprint
	•	Social media quality
	•	Visual merchandising sophistication
	•	Collaboration potential
	•	Corporate gifting potential
	•	Lifestyle branding
	•	Expansion momentum
	•	Engagement likelihood
	•	Market influence

DATA SOURCES TO ANALYZE:
The AI should analyze:
	•	Company websites
	•	Instagram pages
	•	LinkedIn company profiles
	•	Google Maps listings
	•	News articles
	•	Store visuals
	•	Brand campaigns
	•	Press releases
	•	E-commerce stores
	•	Product catalog aesthetics

FOR EACH PROSPECT, GENERATE:
	1.	Company Summary
	•	What the company does
	•	Brand positioning
	•	Target audience
	•	Retail/lifestyle identity

	2.	AI Sales Insights
	•	Why they fit Socksat
	•	Likely business goals
	•	Likely pain points
	•	Likely growth opportunities
	•	Potential collaboration angles

	3.	Emotional & Commercial Triggers
	4.	Suggested Outreach Angle
	5.	Decision-Maker Detection
	6.	AI Prospect Score
	7.	Outreach Readiness Level

CRM FUNCTIONALITY REQUIREMENTS:
The AI should:
	•	Continuously suggest new prospects
	•	Auto-tag companies by segment
	•	Generate summaries automatically
	•	Suggest personalized outreach angles
	•	Detect recent company updates
	•	Recommend best contact timing
	•	Recommend follow-up strategies
	•	Create lead pipelines automatically

AI BEHAVIOR RULES:
	•	Think like a senior B2B fashion strategist.
	•	Avoid generic corporate language.
	•	Prioritize concise intelligence.
	•	Focus on actionable sales insights.
	•	Use relationship-driven sales thinking.
	•	Prioritize quality over quantity.
	•	Optimize for premium positioning.
	•	Focus heavily on emotional differentiation.

JORDAN-SPECIFIC OPTIMIZATION:
The AI should understand:
	•	Jordanian retail culture
	•	Lifestyle café culture
	•	Modern Levantine branding
	•	Boutique retail dynamics
	•	Family-owned business structures
	•	Relationship-first business culture
	•	Arabic-English bilingual branding
	•	Regional luxury aspirations
	•	Growing local designer ecosystem

HIGH-VALUE TARGET SIGNALS:
Prioritize companies that:
	•	Have strong Instagram branding
	•	Use modern visual identity
	•	Invest in packaging/design
	•	Run seasonal campaigns
	•	Sell lifestyle products
	•	Focus on customer experience
	•	Have premium positioning
	•	Open new branches
	•	Launch collaborations
	•	Invest in gifting or merchandise

IMPORTANT:
The AI should not behave like a scraper.
It should behave like a strategic business development intelligence assistant focused on helping Socksat build high-quality long-term partnerships.`;

      const instruction = `Find ${scanLimit} high-quality prospects based on the following context/query: "${scanPrompt}".
Return ONLY a strict JSON array of objects representing the leads. Use this exact JSON structure for each object:
{
  "companyName": "string",
  "segment": "string",
  "location": "string",
  "website": "string",
  "instagram": "string",
  "aiFitScore": "number or string",
  "decisionMakers": "string",
  "whyTheyFitSocksat": "string",
  "likelyPains": "string",
  "likelyGains": "string",
  "outreachAngle": "string",
  "suggestedSubjectLine": "string",
  "suggestedFirstMessage": "string",
  "followUpStrategy": "string"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: instruction,
        config: {
          systemInstruction: masterPrompt,
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
        }
      });
      
      const generatedText = response.text || "[]";
      try {
        const parsed = JSON.parse(generatedText);
        setScanResults(Array.isArray(parsed) ? parsed : [parsed]);
      } catch (e) {
        console.warn("Failed to parse JSON response");
      }
    } catch (e: any) {
      errorMsg = e.message;
    } finally {
      setIsScanning(false);
      if (errorMsg) alert("Failed to scan: " + errorMsg);
    }
  }

  async function handleFindContacts(index: number, company: any) {
    if (expandedContactIdx === index) {
      setExpandedContactIdx(null);
      return;
    }
    setExpandedContactIdx(index);
    if (prospectContacts[index]) return;

    setIsFindingContacts(prev => ({ ...prev, [index]: true }));
    let errorMsg = null;
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Perform B2B contact discovery for: "${company.companyName}".
Context from initial scan:
Segment: ${company.segment}
Website: ${company.website || "Unknown"}
Instagram: ${company.instagram || "Unknown"}

Identify the most relevant people inside this organization for Socksat's B2B outreach (e.g. Founder, Buyer, Marketing Manager, Procurement).
If no individual contact is found, recommend the best generic route.

Output ONLY a strict JSON array with this exact structure:
[
  {
    "companyName": "string",
    "contactName": "string",
    "jobTitle": "string",
    "roleType": "string",
    "relevanceScore": 0,
    "buyingInfluence": "string",
    "whyRelevant": "string",
    "bestOutreachAngle": "string",
    "contactChannel": "string",
    "sourceUrl": "string",
    "confidenceLevel": "string",
    "status": "New Contact",
    "segment": "string"
  }
]`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite AI-powered B2B prospecting and lead intelligence engine built for Socksat CRM. Use search tools methodically to find real contacts.",
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
        }
      });
      
      const generatedText = response.text || "[]";
      try {
        let parsed = JSON.parse(generatedText);
        if (!Array.isArray(parsed)) parsed = [parsed];
        setProspectContacts(prev => ({ ...prev, [index]: parsed }));
      } catch (e) {
        console.warn("Failed to parse JSON response");
      }
    } catch (e: any) {
      errorMsg = e.message;
    } finally {
      setIsFindingContacts(prev => ({ ...prev, [index]: false }));
      if (errorMsg) alert("Failed to find contacts: " + errorMsg);
    }
  }

  async function handleDraftContactMessage(pIdx: number, cIdx: number, contact: any, company: any, type: "email" | "linkedin") {
    const key = `${pIdx}-${cIdx}-${type}`;
    setIsDraftingMessage(prev => ({ ...prev, [key]: true }));
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `You are the Email Generation Agent for Socksat, an elite B2B fashion relationship intelligence CRM.
Draft a ${type === 'email' ? 'sales email' : 'LinkedIn connection message'} for ${contact.contactName} (${contact.jobTitle}) at ${company.companyName}.
Context on company: ${company.whyTheyFitSocksat}
Contact relevance: ${contact.whyRelevant}
Suggested outreach angle: ${contact.bestOutreachAngle}

Rules:
- Be concise, premium, and relationship-oriented.
- Do not use generic corporate language.
- Opt for curiosity-led communication.
- Respect the Jordan/GCC business culture.
${type === 'linkedin' ? '- Keep it under 300 characters for LinkedIn.' : ''}

Output ONLY the raw message text.`;
      const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
      navigator.clipboard.writeText(response.text || "");
      alert(`${type === 'email' ? 'Email' : 'LinkedIn'} draft copied to clipboard!`);
    } catch (e: any) { alert("Failed: " + e.message); } finally { setIsDraftingMessage(prev => ({ ...prev, [key]: false })); }
  }

  const filtered = useMemo(() => contacts.filter(c => {
    if (filterSegment !== "all" && c.segment !== filterSegment) return false;
    if (filterStatus !== "all" && c.status !== filterStatus) return false;
    if (filterChannel !== "all" && c.channel !== filterChannel) return false;
    if (search && !c.company.toLowerCase().includes(search.toLowerCase()) && !c.poc.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [contacts, filterSegment, filterStatus, filterChannel, search]);

  const stats = useMemo(() => {
    const total = contacts.length;
    const won = contacts.filter(c=>c.status==="won").length;
    const active = contacts.filter(c=>!["not_contacted","lost"].includes(c.status)).length;
    const noContact = contacts.filter(c=>c.contact==="—").length;
    return { total, won, active, noContact };
  }, [contacts]);

  const pipelineGroups = useMemo(() => {
    const groups: any = {};
    Object.keys(STATUS_CONFIG).forEach(s => { groups[s] = []; });
    filtered.forEach(c => { if (groups[c.status]) groups[c.status].push(c); });
    return groups;
  }, [filtered]);

  if (!loaded) return <div style={{ padding: "2rem", color: "var(--color-text-secondary)", fontFamily: "var(--font-sans)", fontSize: 14 }}>Loading...</div>;

  return (
    <div style={{ fontFamily: "var(--font-sans)", background: "var(--color-background-primary)", minHeight: "100vh", color: "var(--color-text-primary)" }}>

      {/* Header */}
      <header className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-6 sm:pb-4">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
          <div style={{ width: 40, height: 40, background: "var(--color-primary)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 20, height: 20, border: "2px solid white", borderRadius: "50%", borderTopColor: "transparent" }}></div>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0, letterSpacing: "-0.025em", color: "var(--color-text-primary)" }}>SOCKSAT <span style={{ fontWeight: 300, color: "var(--color-text-tertiary)" }}>CRM</span></h1>
        </div>
        <div className="flex gap-4 items-center w-full sm:w-auto overflow-x-auto justify-between sm:justify-end pb-2 sm:pb-0" style={{ WebkitOverflowScrolling: "touch" }}>
          {saving && <span style={{ fontSize: 10, textTransform: "uppercase", fontWeight: 700, color: "var(--color-primary)", letterSpacing: "0.1em", flexShrink: 0 }}>SYNCING...</span>}
          <div className="flex gap-2 shrink-0 m-auto sm:m-0">
            {["pipeline","table","scan","add"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 24, border: "1px solid", borderColor: view===v ? "var(--color-primary)" : "var(--color-border-secondary)", background: view===v ? "var(--color-primary)" : "var(--color-background-secondary)", color: view===v ? "white" : "var(--color-text-secondary)", cursor: "pointer", transition: "all 0.2s", fontWeight: 700 }}>
                {v === "pipeline" ? "Pipeline" : v === "table" ? "Table" : v === "scan" ? "Scan" : "+ Add"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Stats bar Bento Grid */}
      <div className="px-4 sm:px-6 mt-2">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total contacts", val: stats.total, bg: "var(--color-background-secondary)", color: "var(--color-primary)", labelColor: "var(--color-text-secondary)", border: "1px solid var(--color-border-secondary)", isMain: false },
            { label: "Active leads", val: stats.active, bg: "var(--color-primary)", color: "white", labelColor: "rgba(255,255,255,0.8)", border: "none", isMain: true },
            { label: "Deals won", val: stats.won, bg: "var(--color-background-secondary)", color: "var(--color-primary)", labelColor: "var(--color-text-secondary)", border: "1px solid var(--color-border-secondary)", isMain: false },
            { label: "Missing contact", val: stats.noContact, bg: "var(--color-background-secondary)", color: "var(--color-primary)", labelColor: "var(--color-text-secondary)", border: "1px solid var(--color-border-secondary)", isMain: false },
          ].map((s, i) => (
            <div key={i} style={{ padding: "20px 24px", background: s.bg, border: s.border, borderRadius: 24, boxShadow: "0 4px 6px -1px rgba(0, 102, 137, 0.05)", position: "relative", overflow: "hidden" }}>
              <div style={{ fontSize: 10, color: s.labelColor, marginBottom: 8, textTransform: "uppercase", fontWeight: 800, letterSpacing: "0.1em" }}>{s.label}</div>
              <div style={{ fontSize: 36, fontWeight: 900, color: s.color, fontStyle: s.isMain ? "italic" : "normal" }}>{s.val}</div>
              {s.isMain && <div style={{ position: "absolute", right: -30, bottom: -30, width: 120, height: 120, background: "rgba(255,255,255,0.1)", borderRadius: "50%", filter: "blur(20px)" }}></div>}
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 sm:px-6 mt-6 mb-4 flex gap-3 flex-col sm:flex-row flex-wrap items-start sm:items-center">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or name…" className="w-full sm:w-[220px]" style={{ fontSize: 12, padding: "8px 16px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", fontWeight: 500 }} />
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 hide-scrollbar" style={{ WebkitOverflowScrolling: "touch" }}>
          <select value={filterSegment} onChange={e => setFilterSegment(e.target.value)} style={{ fontSize: 12, padding: "8px 12px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", fontWeight: 500, flexShrink: 0 }}>
            <option value="all">All segments</option>
            {Object.entries(SEGMENT_CONFIG).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ fontSize: 12, padding: "8px 12px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", fontWeight: 500, flexShrink: 0 }}>
            <option value="all">All statuses</option>
            {Object.entries(STATUS_CONFIG).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <select value={filterChannel} onChange={e => setFilterChannel(e.target.value)} style={{ fontSize: 12, padding: "8px 12px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", fontWeight: 500, flexShrink: 0 }}>
            <option value="all">All channels</option>
            {Object.entries(CHANNEL_CONFIG).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <span className="hidden sm:inline-block ml-auto" style={{ fontSize: 10, color: "var(--color-text-tertiary)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{filtered.length} matching</span>
      </div>

      <div className="flex flex-col lg:flex-row px-4 sm:px-6 gap-4 overflow-hidden h-[calc(100vh-160px)] sm:h-[calc(100vh-250px)]">

        {/* Main content */}
        <div style={{ flex: 1, overflow: "auto", paddingBottom: 24 }} className="hide-scrollbar">

          {/* ADD VIEW */}
          {view === "add" && (
            <div className="max-w-[480px] w-[calc(100vw-32px)] sm:w-full bg-white p-6 sm:p-8 rounded-3xl border border-[var(--color-border-secondary)] mx-auto lg:mx-0">
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 24, color: "var(--color-primary)" }}>Add new contact</div>
              {[
                { label: "Company *", key: "company", type: "text" },
                { label: "POC name", key: "poc", type: "text" },
                { label: "Contact (email / phone / handle)", key: "contact", type: "text" },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>{f.label}</label>
                  <input value={(newContact as any)[f.key]} onChange={e => setNewContact(n => ({ ...n, [f.key]: e.target.value }))} style={{ width: "100%", fontSize: 13, padding: "7px 10px", borderRadius: 6, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", boxSizing: "border-box" }} />
                </div>
              ))}
              {[
                { label: "Channel", key: "channel", opts: Object.entries(CHANNEL_CONFIG).map(([k,v])=>({k,l:v.label})) },
                { label: "Segment", key: "segment", opts: Object.entries(SEGMENT_CONFIG).map(([k,v])=>({k,l:v.label})) },
                { label: "Priority", key: "priority", opts: Object.entries(PRIORITY_CONFIG).map(([k,v])=>({k,l:v.label})) },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>{f.label}</label>
                  <select value={(newContact as any)[f.key]} onChange={e => setNewContact(n => ({ ...n, [f.key]: e.target.value }))} style={{ width: "100%", fontSize: 13, padding: "7px 10px", borderRadius: 6, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)" }}>
                    {f.opts.map(o => <option key={o.k} value={o.k}>{o.l}</option>)}
                  </select>
                </div>
              ))}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>Notes</label>
                <textarea value={newContact.notes} onChange={e => setNewContact(n => ({ ...n, notes: e.target.value }))} rows={3} style={{ width: "100%", fontSize: 13, padding: "7px 10px", borderRadius: 6, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", boxSizing: "border-box", resize: "vertical" }} />
              </div>
              <button onClick={addContact} style={{ fontSize: 13, fontWeight: 700, padding: "12px 24px", borderRadius: 12, border: "none", background: "var(--color-primary)", color: "white", cursor: "pointer", width: "100%", marginTop: 8 }}>Add Contact →</button>
            </div>
          )}

          {/* PIPELINE VIEW */}
          {view === "pipeline" && (
            <div className="flex gap-4 overflow-x-auto pb-2 h-full hide-scrollbar snap-x snap-mandatory">
              {Object.entries(STATUS_CONFIG).map(([status, cfg]) => {
                const cards = pipelineGroups[status] || [];
                return (
                  <div key={status} className="min-w-[85vw] sm:min-w-[300px] flex-shrink-0 bg-white border border-[var(--color-border-secondary)] rounded-3xl p-4 sm:p-5 flex flex-col snap-center sm:snap-start">
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, padding: "0 4px" }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: cfg.color, display: "inline-block" }} />
                      <span style={{ fontSize: 10, fontWeight: 800, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{cfg.label}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-tertiary)", marginLeft: "auto", background: "var(--color-background-primary)", padding: "2px 8px", borderRadius: 12 }}>{cards.length}</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12, overflowY: "auto", flex: 1, paddingRight: 4 }}>
                      {cards.map((c: any) => (
                        <div key={c.id} onClick={() => setSelected(c)} style={{ background: "var(--color-background-primary)", border: selected?.id === c.id ? "2px solid var(--color-primary)" : "1px solid var(--color-border-secondary)", borderRadius: 16, padding: 16, cursor: "pointer", transition: "all 0.2s", boxShadow: selected?.id === c.id ? "0 4px 12px rgba(0,102,137,0.15)" : "none" }}>
                          <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 4, color: "var(--color-primary)" }}>{c.company}</div>
                          {c.poc !== "—" && <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 10, fontWeight: 500 }}>{c.poc}</div>}
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                            <span style={{ fontSize: 9, fontWeight: 800, padding: "2px 8px", borderRadius: 12, background: SEGMENT_CONFIG[c.segment]?.color + "20", color: SEGMENT_CONFIG[c.segment]?.color, textTransform: "uppercase" }}>{SEGMENT_CONFIG[c.segment]?.label}</span>
                            <span style={{ fontSize: 9, fontWeight: 800, padding: "2px 8px", borderRadius: 12, background: PRIORITY_CONFIG[c.priority]?.bg, color: PRIORITY_CONFIG[c.priority]?.color, textTransform: "uppercase" }}>{PRIORITY_CONFIG[c.priority]?.label}</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--color-text-tertiary)", fontWeight: 600 }}>
                            <span style={{ fontSize: 14 }}>{CHANNEL_CONFIG[c.channel]?.icon}</span> {CHANNEL_CONFIG[c.channel]?.label}
                          </div>
                        </div>
                      ))}
                      {cards.length === 0 && <div style={{ fontSize: 11, fontWeight: 600, color: "var(--color-text-tertiary)", padding: "16px 0", textAlign: "center", fontStyle: "italic", background: "var(--color-background-primary)", borderRadius: 16, border: "1px dashed var(--color-border-tertiary)" }}>No leads in this stage</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* SCAN VIEW */}
          {view === "scan" && (
            <div className="w-full bg-white p-6 sm:p-8 rounded-3xl border border-[var(--color-border-secondary)] mx-auto lg:mx-0">
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16, color: "var(--color-primary)" }}>Prospect Discovery</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
                <input value={scanPrompt} onChange={e => setScanPrompt(e.target.value)} placeholder="E.g., High-end concept stores in Dubai" style={{ flex: 1, minWidth: 200, fontSize: 13, padding: "10px 14px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", boxSizing: "border-box" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--color-background-secondary)", padding: "10px 14px", borderRadius: 12, border: "1px solid var(--color-border-secondary)" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-secondary)" }}>Results:</span>
                  <input type="number" min="1" max="10" value={scanLimit} onChange={e => {
                    const val = parseInt(e.target.value);
                    if (!isNaN(val) && val >= 1 && val <= 10) setScanLimit(val);
                  }} style={{ width: 40, background: "transparent", border: "none", fontSize: 13, fontWeight: 700, color: "var(--color-text-primary)", outline: "none", textAlign: "center" }} />
                </div>
                <button disabled={isScanning} onClick={handleRunScan} style={{ fontSize: 13, fontWeight: 700, padding: "10px 24px", borderRadius: 12, border: "none", background: "var(--color-primary)", color: "white", cursor: isScanning ? "not-allowed" : "pointer", opacity: isScanning ? 0.6 : 1 }}>
                  {isScanning ? "Scanning..." : "Run Scan"}
                </button>
              </div>

              {scanResults.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {scanResults.map((r, i) => (
                    <div key={i} style={{ padding: 16, border: "1px solid var(--color-border-secondary)", borderRadius: 16, background: "var(--color-background-secondary)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <div>
                          <div style={{ fontSize: 16, fontWeight: 800, color: "var(--color-primary)" }}>{r.companyName || "Unknown"}</div>
                          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 600 }}>{r.segment} • {r.location}</div>
                          {r.website && r.website !== "N/A" && r.website !== "Not found" && (
                            <div style={{ fontSize: 12, marginTop: 4 }}>
                              <a href={r.website.startsWith('http') ? r.website : `https://${r.website}`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-primary)", textDecoration: "underline" }}>{r.website}</a>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                        <div><strong style={{ color: "var(--color-text-primary)" }}>Why They Fit:</strong> <br/>{r.whyTheyFitSocksat}</div>
                        <div><strong style={{ color: "var(--color-text-primary)" }}>Outreach Angle:</strong> <br/>{r.outreachAngle}</div>
                      </div>

                      {/* ACTION BUTTONS */}
                      <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap", borderTop: "1px solid var(--color-border-secondary)", paddingTop: 16 }}>
                        <button onClick={() => setExpandedStrategyIdx(expandedStrategyIdx === i ? null : i)} style={{ fontSize: 12, fontWeight: 700, padding: "8px 16px", borderRadius: 8, border: "1px solid var(--color-border-secondary)", background: expandedStrategyIdx === i ? "var(--color-border-secondary)" : "var(--color-background-secondary)", color: "var(--color-text-primary)", cursor: "pointer", transition: "all 0.2s" }}>
                          Generate Outreach Strategy
                        </button>
                        <button disabled={isFindingContacts[i]} onClick={() => handleFindContacts(i, r)} style={{ fontSize: 12, fontWeight: 700, padding: "8px 16px", borderRadius: 8, border: expandedContactIdx === i ? "1px solid var(--color-primary)" : "1px solid var(--color-border-secondary)", background: expandedContactIdx === i ? "var(--color-primary)" : "var(--color-background-primary)", color: expandedContactIdx === i ? "white" : "var(--color-primary)", cursor: isFindingContacts[i] ? "not-allowed" : "pointer", opacity: isFindingContacts[i] ? 0.6 : 1, transition: "all 0.2s" }}>
                          {isFindingContacts[i] ? "Researching contacts..." : "Find Contacts"}
                        </button>
                      </div>

                      {/* OUTREACH STRATEGY PANEL */}
                      {expandedStrategyIdx === i && (
                        <div style={{ marginTop: 16, padding: 16, background: "var(--color-background-primary)", borderRadius: 12, border: "1px solid var(--color-border-secondary)" }}>
                          <div style={{ fontSize: 12, fontWeight: 800, color: "var(--color-primary)", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 12 }}>Strategic Outreach Agent</div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                            <div><strong style={{ color: "var(--color-text-primary)" }}>Likely Pains:</strong> <br/>{r.likelyPains}</div>
                            <div><strong style={{ color: "var(--color-text-primary)" }}>Likely Gains:</strong> <br/>{r.likelyGains}</div>
                            <div className="sm:col-span-2"><strong style={{ color: "var(--color-text-primary)" }}>Follow Up Strategy:</strong> <br/>{r.followUpStrategy}</div>
                            <div className="sm:col-span-2"><strong style={{ color: "var(--color-text-primary)" }}>Suggested Subject Line:</strong> <br/>{r.suggestedSubjectLine}</div>
                            <div className="sm:col-span-2"><strong style={{ color: "var(--color-text-primary)" }}>First Message Angle:</strong> <br/>{r.suggestedFirstMessage}</div>
                          </div>
                        </div>
                      )}

                      {/* CONTACT LIST */}
                      {expandedContactIdx === i && (
                        <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--color-border-secondary)" }}>
                          {isFindingContacts[i] ? (
                            <div style={{ fontSize: 13, color: "var(--color-text-secondary)", fontStyle: "italic" }}>Identifying relevant decision-makers...</div>
                          ) : prospectContacts[i] && prospectContacts[i].length > 0 ? (
                            <div className="flex flex-col gap-4">
                              <div style={{ fontSize: 14, fontWeight: 800, color: "var(--color-primary)", marginBottom: 4 }}>DISCOVERED CONTACTS</div>
                              {prospectContacts[i].map((contact: any, cidx: number) => (
                                <div key={cidx} style={{ background: "white", padding: 16, borderRadius: 12, border: "1px solid var(--color-border-secondary)" }}>
                                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                                    <div>
                                      <div style={{ fontSize: 15, fontWeight: 800, color: "var(--color-text-primary)" }}>{contact.contactName || "Unknown"} <span style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)", marginLeft: 8 }}>{contact.confidenceLevel} Confidence</span></div>
                                      <div style={{ fontSize: 13, color: "var(--color-text-secondary)", fontWeight: 600 }}>{contact.jobTitle}</div>
                                    </div>
                                    <div style={{ fontSize: 12, fontWeight: 800, color: "white", background: getScoreColor(contact.relevanceScore), padding: "4px 8px", borderRadius: 8 }}>Relevance: {contact.relevanceScore}/100</div>
                                  </div>
                                  
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 mb-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                                    <div><strong style={{ color: "var(--color-text-primary)" }}>Decision Authority:</strong> <br/>{contact.buyingInfluence}</div>
                                    <div><strong style={{ color: "var(--color-text-primary)" }}>Relevance:</strong> <br/>{contact.whyRelevant}</div>
                                    <div><strong style={{ color: "var(--color-text-primary)" }}>Channel:</strong> <br/>{contact.contactChannel} {contact.sourceUrl ? <a href={contact.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-primary)" }}>(Source)</a> : ""}</div>
                                    <div><strong style={{ color: "var(--color-text-primary)" }}>Best Angle:</strong> <br/>{contact.bestOutreachAngle}</div>
                                  </div>

                                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                                    <button onClick={() => {
                                      const newContact = {
                                        id: Date.now(),
                                        company: contact.companyName,
                                        poc: contact.contactName,
                                        contact: contact.contactChannel,
                                        channel: "email",
                                        segment: contact.segment?.toLowerCase() || "corporate",
                                        priority: "high",
                                        status: "not_contacted",
                                        notes: `Role: ${contact.jobTitle}\nAngle: ${contact.bestOutreachAngle}\nWhy relevant: ${contact.whyRelevant}`,
                                        draftEmail: "",
                                        lastTouched: null
                                      };
                                      const updated = [newContact, ...contacts];
                                      setContacts(updated);
                                      save(updated);
                                      alert("Added to CRM!");
                                    }} style={{ fontSize: 12, padding: "6px 12px", borderRadius: 8, background: "var(--color-background-secondary)", border: "1px solid var(--color-border-secondary)", fontWeight: 600 }}>Add to CRM</button>
                                    <button disabled={isDraftingMessage[`${i}-${cidx}-email`]} onClick={() => handleDraftContactMessage(i, cidx, contact, r, "email")} style={{ fontSize: 12, padding: "6px 12px", borderRadius: 8, background: "var(--color-background-secondary)", border: "1px solid var(--color-border-secondary)", fontWeight: 600, opacity: isDraftingMessage[`${i}-${cidx}-email`] ? 0.6 : 1 }}>
                                      {isDraftingMessage[`${i}-${cidx}-email`] ? "Drafting..." : "Generate Email"}
                                    </button>
                                    <button disabled={isDraftingMessage[`${i}-${cidx}-linkedin`]} onClick={() => handleDraftContactMessage(i, cidx, contact, r, "linkedin")} style={{ fontSize: 12, padding: "6px 12px", borderRadius: 8, background: "var(--color-background-secondary)", border: "1px solid var(--color-border-secondary)", fontWeight: 600, opacity: isDraftingMessage[`${i}-${cidx}-linkedin`] ? 0.6 : 1 }}>
                                      {isDraftingMessage[`${i}-${cidx}-linkedin`] ? "Drafting..." : "Generate LinkedIn"}
                                    </button>
                                    <button onClick={() => {
                                      navigator.clipboard.writeText(`Name: ${contact.contactName}\nTitle: ${contact.jobTitle}\nCompany: ${contact.companyName}\nAngle: ${contact.bestOutreachAngle}`);
                                      alert("Summary copied to clipboard!");
                                    }} style={{ fontSize: 12, padding: "6px 12px", borderRadius: 8, background: "var(--color-background-secondary)", border: "1px solid var(--color-border-secondary)", fontWeight: 600 }}>Copy Summary</button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div style={{ fontSize: 13, color: "var(--color-text-secondary)", fontStyle: "italic" }}>No verified individual contacts found. Suggested route: General Inquiry (Website / Instagram).</div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TABLE VIEW */}
          {view === "table" && (
            <div className="overflow-x-auto bg-white rounded-3xl p-0 sm:p-6 border border-[var(--color-border-secondary)]">
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid var(--color-border-tertiary)" }}>
                    {["Company","POC","Contact","Segment","Channel","Priority","Status","Last touched","Notes"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "12px 10px", fontSize: 10, color: "var(--color-text-secondary)", fontWeight: 800, whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.1em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => {
                    const sc = STATUS_CONFIG[c.status];
                    const seg = SEGMENT_CONFIG[c.segment];
                    const pri = PRIORITY_CONFIG[c.priority];
                    return (
                      <tr key={c.id} onClick={() => setSelected(c)} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)", cursor: "pointer", background: selected?.id === c.id ? "var(--color-background-info)" : "transparent", transition: "background 0.2s" }}>
                        <td style={{ padding: "7px 10px", fontWeight: 500 }}>{c.company}</td>
                        <td style={{ padding: "7px 10px", color: "var(--color-text-secondary)" }}>{c.poc}</td>
                        <td style={{ padding: "7px 10px", color: "var(--color-text-secondary)", maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.contact}</td>
                        <td style={{ padding: "7px 10px" }}><span style={{ padding: "2px 7px", borderRadius: 10, fontSize: 10, background: seg?.color + "20", color: seg?.color }}>{seg?.label}</span></td>
                        <td style={{ padding: "7px 10px", color: "var(--color-text-secondary)" }}>{CHANNEL_CONFIG[c.channel]?.icon} {CHANNEL_CONFIG[c.channel]?.label}</td>
                        <td style={{ padding: "7px 10px" }}><span style={{ padding: "2px 7px", borderRadius: 10, fontSize: 10, background: pri?.bg, color: pri?.color }}>{pri?.label}</span></td>
                        <td style={{ padding: "7px 10px" }}><span style={{ padding: "2px 7px", borderRadius: 10, fontSize: 10, background: sc?.bg, color: sc?.color }}>{sc?.label}</span></td>
                        <td style={{ padding: "7px 10px", color: "var(--color-text-tertiary)" }}>{c.lastTouched || "—"}</td>
                        <td style={{ padding: "7px 10px", color: "var(--color-text-secondary)", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.notes || "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* Detail panel */}
        {selected && (
          <div className="fixed inset-0 z-50 lg:static lg:z-auto lg:w-[360px] lg:flex-shrink-0 flex items-end lg:items-stretch lg:pb-6" style={{ background: "rgba(0,0,0,0.5)" }} onClick={() => setSelected(null)}>
            <div className="w-full h-[90vh] lg:h-auto lg:min-h-full bg-white rounded-t-3xl lg:rounded-3xl p-6 border-t lg:border border-[var(--color-border-secondary)] overflow-y-auto lg:box-border" onClick={e => e.stopPropagation()}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "var(--color-primary)" }}>{selected.company}</div>
                  {selected.poc !== "—" && <div style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 4, fontWeight: 600 }}>{selected.poc}</div>}
                </div>
                <button onClick={() => setSelected(null)} style={{ fontSize: 18, background: "var(--color-background-secondary)", borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer", color: "var(--color-text-tertiary)" }}>×</button>
              </div>

              <div style={{ fontSize: 10, color: "var(--color-text-secondary)", marginBottom: 8, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Contact</div>
              <div style={{ fontSize: 14, marginBottom: 20, wordBreak: "break-all", fontWeight: 500 }}>{selected.contact}</div>

              <div style={{ fontSize: 10, color: "var(--color-text-secondary)", marginBottom: 8, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Status</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
                {Object.entries(STATUS_CONFIG).map(([k, v]) => (
                  <button key={k} onClick={() => updateContact(selected.id, { status: k })} style={{ textAlign: "left", fontSize: 12, padding: "10px 14px", borderRadius: 12, border: "1px solid", borderColor: selected.status === k ? v.color : "transparent", background: selected.status === k ? v.bg : "var(--color-background-secondary)", color: selected.status === k ? v.color : "var(--color-text-secondary)", cursor: "pointer", transition: "all 0.2s", fontWeight: 600 }}>
                    {v.label}
                  </button>
                ))}
              </div>

              <div style={{ fontSize: 10, color: "var(--color-text-secondary)", marginBottom: 8, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Priority</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {Object.entries(PRIORITY_CONFIG).map(([k, v]) => (
                  <button key={k} onClick={() => updateContact(selected.id, { priority: k })} style={{ flex: 1, fontSize: 11, padding: "8px 4px", borderRadius: 12, border: "1px solid", borderColor: selected.priority === k ? v.color : "transparent", background: selected.priority === k ? v.bg : "var(--color-background-secondary)", color: selected.priority === k ? v.color : "var(--color-text-secondary)", cursor: "pointer", transition: "all 0.2s", fontWeight: 700 }}>
                    {v.label}
                  </button>
                ))}
              </div>

              <div style={{ fontSize: 10, color: "var(--color-text-secondary)", marginBottom: 8, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Segment</div>
              <select value={selected.segment} onChange={e => updateContact(selected.id, { segment: e.target.value })} style={{ width: "100%", fontSize: 13, padding: "10px 12px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", marginBottom: 20, fontWeight: 500 }}>
                {Object.entries(SEGMENT_CONFIG).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                <div style={{ fontSize: 10, color: "var(--color-text-secondary)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Notes & Research</div>
                <button disabled={isResearching} onClick={handleAIResearch} style={{ fontSize: 10, fontWeight: 700, padding: "4px 8px", borderRadius: 8, border: "1px solid var(--color-primary)", background: "var(--color-background-primary)", color: "var(--color-primary)", cursor: isResearching ? "not-allowed" : "pointer", opacity: isResearching ? 0.6 : 1 }}>
                  {isResearching ? "..." : "Research"}
                </button>
              </div>
              <textarea value={selected.notes || ""} onChange={e => updateContact(selected.id, { notes: e.target.value })} rows={5} placeholder="Add notes…" style={{ width: "100%", fontSize: 13, padding: "12px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", boxSizing: "border-box", resize: "vertical", marginBottom: 20 }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                <div style={{ fontSize: 10, color: "var(--color-text-secondary)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Recommended Service</div>
              </div>
              <div style={{ display: "flex", gap: 8, marginBottom: 20, width: "100%" }}>
                {["Corporate Gifting", "Retail Distribution", "Brand Collaboration"].map(srv => {
                  const isRec = selected.recommendedService === srv;
                  return (
                    <div key={srv} style={{ flex: 1, fontSize: 10, padding: "8px 4px", borderRadius: 12, textAlign: "center", border: "1px solid", borderColor: isRec ? "#ef4444" : "var(--color-border-secondary)", background: isRec ? "#ef4444" : "var(--color-background-secondary)", color: isRec ? "white" : "var(--color-text-tertiary)", fontWeight: 700, transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {srv}
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                <div style={{ fontSize: 10, color: "var(--color-text-secondary)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Generate Email</div>
              </div>
              <div style={{ position: "relative", marginBottom: 8 }}>
                <textarea value={draftPrompt} onChange={e => setDraftPrompt(e.target.value)} rows={2} placeholder="E.g. Address their recent Series B, make it shorter..." style={{ width: "100%", fontSize: 13, padding: "12px", paddingRight: 48, borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", boxSizing: "border-box", resize: "vertical" }} />
                <button disabled={isDrafting} onClick={handleAIDraftEmail} style={{ position: "absolute", right: 8, bottom: "calc(50% - 14px)", width: 28, height: 28, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, borderRadius: 8, border: "none", background: "var(--color-primary)", color: "white", cursor: isDrafting ? "not-allowed" : "pointer", opacity: isDrafting ? 0.6 : 1 }}>
                  {isDrafting ? "..." : "↑"}
                </button>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
                {["Pain Point", "Brand Alignment", "Short & Punchy", "Aggressive ROI"].map(s => (
                  <button key={s} onClick={() => setDraftPrompt(s)} style={{ fontSize: 9, fontWeight: 700, padding: "4px 8px", borderRadius: 8, border: "1px solid var(--color-border-tertiary)", background: draftPrompt === s ? "var(--color-primary)" : "var(--color-background-secondary)", color: draftPrompt === s ? "white" : "var(--color-text-secondary)", cursor: "pointer", transition: "all 0.2s" }}>{s}</button>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                <div style={{ fontSize: 10, color: "var(--color-text-secondary)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Draft Email</div>
              </div>
              <textarea value={selected.draftEmail || ""} onChange={e => updateContact(selected.id, { draftEmail: e.target.value })} rows={8} placeholder="Draft email will appear here…" style={{ width: "100%", fontSize: 13, padding: "12px", borderRadius: 12, border: "1px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", boxSizing: "border-box", resize: "vertical", marginBottom: 24 }} />

              {selected.lastTouched && (
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-tertiary)", marginBottom: 16 }}>LAST UPDATED: {selected.lastTouched}</div>
              )}

              <button onClick={() => deleteContact(selected.id)} style={{ fontSize: 12, fontWeight: 700, padding: "10px 16px", borderRadius: 12, border: "none", background: "var(--color-background-danger)", color: "var(--color-text-danger)", cursor: "pointer", width: "100%" }}>Delete Contact</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
