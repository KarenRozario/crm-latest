// components/LeadCard.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Pencil, Save, Trash2, X, Phone, Mail, MapPin, Globe, Building
} from "lucide-react";
import { LeadType, supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

// ────────────────────────
// Lead Type (shared)
// ────────────────────────
export interface Lead {
  id: string;
  lead_type: LeadType;
  owner_name?: string;
  property_owner_name?: string;
  phone: string;
  email: string;
  address: string;
  city?: string;
  state?: string;
  title_position?: string;
  company_name?: string;
  website?: string;
  category?: string;
  status?: string;
  lead_type_re?: string;
  property_type?: string;
  offer_amount?: number;
  next_followup?: string;
  notes?: string;
}

// ────────────────────────
// Props
// ────────────────────────
interface LeadCardProps {
  lead: Lead;
  onLeadEdited: () => void;
  onLeadDeleted: () => void;
  onEditOpen: (lead: Lead) => void;
}

export const LeadCard = ({
  lead,
  onLeadEdited,
  onLeadDeleted,
  onEditOpen,
}: LeadCardProps) => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<Lead>(lead);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [calling, setCalling] = useState(false);

  // ───── Inline edit ─────
  const startEdit = () => {
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setForm(lead);
    setIsEditing(false);
  };

  const saveEdit = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from("leads")
        .update(form)
        .eq("id", lead.id);
      if (error) throw error;

      toast({ title: "Success", description: "Lead updated" });
      setIsEditing(false);
      onLeadEdited();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  // ───── Delete ─────
  const deleteLead = async () => {
    if (!confirm("Delete this lead?")) return;
    setDeleting(true);
    try {
      const { error } = await supabase.from("leads").delete().eq("id", lead.id);
      if (error) throw error;

      toast({ title: "Deleted", description: "Lead removed" });
      onLeadDeleted();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  };

  // ───── OpenPhone Dialer ─────
  const dialOpenPhone = (e164: string) => {
    setCalling(true);
    const protocol = `openphone://dial?number=${e164}`;
    const webUrl = `https://app.openphone.com/dial/${encodeURIComponent(e164)}`;

    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.src = protocol;
    document.body.appendChild(iframe);

    let launched = false;
    const onBlur = () => {
      launched = true;
      window.removeEventListener("blur", onBlur);
    };
    window.addEventListener("blur", onBlur);

    const fallbackTimer = setTimeout(() => {
      if (!launched) {
        const win = window.open(
          webUrl,
          "_blank",
          "noopener,noreferrer,width=1,height=1,left=-9999,top=-9999"
        );
        setTimeout(() => win?.close(), 500);
      }
      window.removeEventListener("blur", onBlur);
      document.body.removeChild(iframe);
      setCalling(false);
    }, 1300);

    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 2000);
  };

  // ───── Helpers ─────
  const ownerName = form.owner_name ?? form.property_owner_name ?? "";
  const cleanPhone = form.phone.replace(/[^\d+]/g, "");
  const formatDate = (iso?: string) => iso ? format(new Date(iso), "MMM d, yyyy") : "-";

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isEditing) return; // Don't trigger modal when inline editing
    if ((e.target as HTMLElement).closest("button") || (e.target as HTMLElement).closest("input") || (e.target as HTMLElement).closest("textarea")) return;
    onEditOpen(lead);
  };

  // ───── Category Colors ─────
  const getCategoryColor = (l: Lead) => {
    // If Real Estate mode, color by ReType
    if (l.lead_type === "real_estate") {
      switch (l.lead_type_re) {
        case "Buyer": return "border-l-emerald-300";      // Soft Mint
        case "Seller": return "border-l-sky-300";         // Baby Blue
        case "Investor": return "border-l-violet-300";    // Lavender
        case "RealEstateAgent": return "border-l-orange-300"; // Peach
        case "Wholesaler": return "border-l-amber-300";   // Soft Amber
        case "Developer": return "border-l-indigo-300";   // Periwinkle
        case "Lender": return "border-l-green-300";       // Pale Green
        case "TitleCompany": return "border-l-slate-300"; // Light Gray
        case "Contractor": return "border-l-yellow-400";  // Butter
        default: return "border-l-gray-300";
      }
    }

    // AI Business mode -> Categories
    // Normalize logic just in case: remove spaces, lowercase for matching
    const cat = (l.category || "").toLowerCase().replace(/\s+/g, "");

    if (cat.includes("financial")) return "border-l-emerald-300";     // Mint
    if (cat.includes("account")) return "border-l-teal-300";        // Aqua
    if (cat.includes("realestate")) return "border-l-orange-300";   // Peach
    if (cat.includes("insurance")) return "border-l-rose-300";      // Soft Red
    if (cat.includes("legal") || cat.includes("attorney")) return "border-l-sky-300"; // Sky Blue
    if (cat.includes("psych") || cat.includes("therapist")) return "border-l-purple-300"; // Lavender
    if (cat.includes("chiro")) return "border-l-cyan-300";          // Light Cyan
    if (cat.includes("audio")) return "border-l-indigo-300";        // Periwinkle
    if (cat.includes("dentist")) return "border-l-sky-200";         // Baby Blue
    if (cat.includes("health")) return "border-l-lime-300";         // Pale Lime
    if (cat.includes("life")) return "border-l-amber-200";         // Butter

    return "border-l-gray-300"; // Fallback
  };

  // ───── Render ─────
  return (
    <Card
      className={`relative hover:shadow-md transition-shadow cursor-default select-none border-l-4 ${getCategoryColor(lead)}`}
      onClick={handleCardClick}
    >
      <CardContent className="p-4">
        {/* Header Row: Name | Company | Buttons */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1 min-w-0 flex flex-wrap items-center gap-x-4 gap-y-1">
            {isEditing ? (
              <div className="flex flex-col gap-2 w-full max-w-md">
                <input
                  className="font-bold text-lg border-b outline-none placeholder:font-normal"
                  placeholder="Owner Name"
                  value={ownerName}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      owner_name: e.target.value,
                      property_owner_name: e.target.value,
                    })
                  }
                />
                <input
                  className="text-sm text-muted-foreground border-b outline-none"
                  placeholder="Company Name"
                  value={form.company_name || ""}
                  onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                />
              </div>
            ) : (
              <>
                <h3 className="font-bold text-lg leading-tight truncate text-foreground">
                  {ownerName || "Unnamed Lead"}
                </h3>
                {form.company_name && (
                  <div className="flex items-center gap-1 text-muted-foreground text-sm truncate">
                    <Building className="h-3 w-3" />
                    <span>{form.company_name}</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
            {isEditing ? (
              <>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50" onClick={saveEdit} disabled={saving} title="Save">
                  {saving ? "…" : <Save className="h-4 w-4" />}
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50" onClick={cancelEdit} title="Cancel">
                  <X className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={startEdit} title="Quick Edit">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={deleteLead} disabled={deleting} title="Delete">
                  {deleting ? "…" : <Trash2 className="h-4 w-4" />}
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Contact info row: Phone | Email | Website | Location */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-700 mb-3">
          {/* Phone */}
          {form.phone && (
            <div className="flex items-center gap-1.5 min-w-0">
              <Phone className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              {isEditing ? (
                <input className="border-b outline-none w-32" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              ) : (
                <span
                  className="hover:underline cursor-pointer flex items-center gap-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (calling) return;
                    dialOpenPhone(cleanPhone.startsWith("+") ? cleanPhone : `+1${cleanPhone}`);
                  }}
                  title="Click to dial"
                >
                  {form.phone}
                </span>
              )}
            </div>
          )}

          {/* Email */}
          {form.email && (
            <div className="flex items-center gap-1.5 min-w-0">
              <Mail className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              {isEditing ? (
                <input className="border-b outline-none w-48" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              ) : (
                <a href={`mailto:${form.email}`} className="hover:underline truncate max-w-[200px]" onClick={(e) => e.stopPropagation()}>
                  {form.email}
                </a>
              )}
            </div>
          )}

          {/* Website */}
          {form.website && (
            <div className="flex items-center gap-1.5 min-w-0">
              <Globe className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <a href={form.website.startsWith('http') ? form.website : `https://${form.website}`} target="_blank" rel="noreferrer" className="hover:underline truncate max-w-[150px]" onClick={(e) => e.stopPropagation()}>
                {form.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}

          {/* Location */}
          {(form.city || form.state) && (
            <div className="flex items-center gap-1.5 min-w-0 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>
                {[form.city, form.state].filter(Boolean).join(", ")}
              </span>
            </div>
          )}
        </div>

        {/* Footer: Followup + Note */}
        <div className="flex flex-col gap-2 pt-2 border-t border-dashed mt-2">
          {/* Followup Date */}
          {(form.next_followup || isEditing) && (
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600">
              <span className="text-muted-foreground">Next Follow-up:</span>
              {isEditing ? (
                <input type="date" className="border rounded px-1" value={form.next_followup?.slice(0, 10) ?? ""} onChange={(e) => setForm({ ...form, next_followup: e.target.value ? `${e.target.value}T00:00:00.000Z` : undefined })} />
              ) : (
                <span>{formatDate(form.next_followup)}</span>
              )}
            </div>
          )}

          {/* Note Preview */}
          {(form.notes || isEditing) && (
            <div className="bg-muted/30 p-2 rounded text-sm text-muted-foreground italic">
              {isEditing ? (
                <textarea
                  className="w-full bg-transparent border-none outline-none resize-none"
                  placeholder="Add notes..."
                  value={form.notes || ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              ) : (
                <p className="max-h-24 overflow-y-auto whitespace-pre-wrap text-sm scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent pr-1">
                  {form.notes}
                </p>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};