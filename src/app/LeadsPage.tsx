// // // src/app/LeadsPage.tsx
// // import { useEffect, useState } from "react";
// // import { supabase, LeadType } from "@/lib/supabase";
// // import { Header } from "@/components/Header";
// // import { StatsCards } from "@/components/StatsCards";
// // import { LeadCard, Lead } from "@/components/LeadCard";
// // import { AddLeadDialog } from "@/components/AddLeadDialog";
// // import { Loader2, X } from "lucide-react";

// // export default function LeadsPage() {
// //   const [mode, setMode] = useState<LeadType>("ai_business");
// //   const [leads, setLeads] = useState<Lead[]>([]);
// //   const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [dialogOpen, setDialogOpen] = useState(false);
// //   const [editLead, setEditLead] = useState<Lead | null>(null);
// //   const [filter, setFilter] = useState<"all" | "active" | "followup" | "closed">("all");

// //   // Load all leads for current mode
// //   const loadLeads = async () => {
// //     setLoading(true);
// //     const { data } = await supabase
// //       .from("leads")
// //       .select("*")
// //       .eq("lead_type", mode)
// //       .order("created_at", { ascending: false });
// //     setLeads(data ?? []);
// //     setLoading(false);
// //   };

// //   useEffect(() => {
// //     loadLeads();
// //   }, [mode]);

// //   // Apply filter whenever leads or filter change
// //   useEffect(() => {
// //     let result = leads;

// //     if (filter === "active") {
// //       result = leads.filter(l => ["Warm", "Hot"].includes(l.status || ""));
// //     } else if (filter === "followup") {
// //       result = leads.filter(l => l.next_followup && new Date(l.next_followup) <= new Date());
// //     } else if (filter === "closed") {
// //       result = leads.filter(l => l.status === "Closed");
// //     }
// //     // "all" → no change

// //     setFilteredLeads(result);
// //   }, [leads, filter]);

// //   const openAddDialog = () => {
// //     setEditLead(null);
// //     setDialogOpen(true);
// //   };

// //   const openEditDialog = (lead: Lead) => {
// //     setEditLead(lead);
// //     setDialogOpen(true);
// //   };

// //   const closeDialog = (open: boolean) => {
// //     setDialogOpen(open);
// //     if (!open) setEditLead(null);
// //   };

// //   // Stats (based on filtered leads)
// //   const totalLeads = leads.length;
// //   const activeClients = leads.filter(l => ["Warm", "Hot"].includes(l.status || "")).length;
// //   const followupsDue = leads.filter(l => l.next_followup && new Date(l.next_followup) <= new Date()).length;
// //   const closedDeals = leads.filter(l => l.status === "Closed").length;

// //   return (
// //     <div className="min-h-screen bg-background">
// //       <Header
// //         activeMode={mode}
// //         onModeChange={setMode}
// //         onSyncSheets={() => alert("Sync Sheets")}
// //         onAddLead={openAddDialog}
// //       />

// //       <main className="container mx-auto px-6 py-8">
// //         <StatsCards
// //           totalLeads={totalLeads}
// //           activeClients={activeClients}
// //           followupsDue={followupsDue}
// //           closedDeals={closedDeals}
// //           mode={mode}
// //           onFilter={setFilter} // This enables clicking
// //         />

// //         {/* Filter Indicator + Clear */}
// //         {filter !== "all" && (
// //           <div className="mt-4 flex items-center justify-between">
// //             <p className="text-sm text-muted-foreground">
// //               Showing: <span className="font-medium capitalize">{filter}</span> leads
// //             </p>
// //             <button
// //               onClick={() => setFilter("all")}
// //               className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
// //             >
// //               Clear filter <X className="h-3 w-3" />
// //             </button>
// //           </div>
// //         )}

// //         <section className="mt-8">
// //           {loading ? (
// //             <div className="flex justify-center py-12">
// //               <Loader2 className="h-8 w-8 animate-spin" />
// //             </div>
// //           ) : filteredLeads.length === 0 ? (
// //             <p className="text-center text-muted-foreground py-12">
// //               {filter === "all"
// //                 ? "No leads. Click + Add Lead to start."
// //                 : `No ${filter} leads found.`}
// //             </p>
// //           ) : (
// //             <div className="flex flex-col gap-4">
// //               {filteredLeads.map(lead => (
// //                 <LeadCard
// //                   key={lead.id}
// //                   lead={lead}
// //                   onLeadEdited={loadLeads}
// //                   onLeadDeleted={loadLeads}
// //                   onEditOpen={openEditDialog}
// //                 />
// //               ))}
// //             </div>
// //           )}
// //         </section>
// //       </main>

// //       <AddLeadDialog
// //         open={dialogOpen}
// //         onOpenChange={closeDialog}
// //         mode={mode}
// //         onLeadAdded={loadLeads}
// //         editLead={editLead}
// //         onLeadEdited={loadLeads}
// //       />
// //     </div>
// //   );
// // }  

// import { useEffect, useState } from "react";
// import { supabase, LeadType } from "@/lib/supabase";
// import { Header } from "@/components/Header";
// import { StatsCards } from "@/components/StatsCards";
// import { LeadCard, Lead } from "@/components/LeadCard";
// import { AddLeadDialog } from "@/components/AddLeadDialog";
// import { Loader2, X } from "lucide-react";

// export default function LeadsPage() {
//   const [mode, setMode] = useState<LeadType>("ai_business");
//   const [leads, setLeads] = useState<Lead[]>([]);
//   const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [editLead, setEditLead] = useState<Lead | null>(null);
//   const [filter, setFilter] = useState<"all" | "active" | "followup" | "closed">("all");

//   // New states for filters/search
//   const [categorySearch, setCategorySearch] = useState("");
//   const [leadTypeReFilter, setLeadTypeReFilter] = useState("");

//   // Load all leads for current mode
//   const loadLeads = async () => {
//     setLoading(true);
//     const { data } = await supabase
//       .from("leads")
//       .select("*")
//       .eq("lead_type", mode)
//       .order("created_at", { ascending: false });
//     setLeads(data ?? []);
//     setLoading(false);
//   };

//   useEffect(() => {
//     loadLeads();
//   }, [mode]);

//   // Apply filters/search whenever leads or filter criteria change
//   useEffect(() => {
//     let result = leads;

//     // Filter by mode-specific search/filter
//     if (mode === "ai_business" && categorySearch.trim()) {
//       result = result.filter(l =>
//         (l.category || "").toLowerCase().includes(categorySearch.toLowerCase())
//       );
//     }

//     if (mode === "real_estate" && leadTypeReFilter) {
//       result = result.filter(l =>
//         (l.lead_type_re || "").toLowerCase() === leadTypeReFilter.toLowerCase()
//       );
//     }

//     // Apply status filters
//     if (filter === "active") {
//       result = result.filter(l => ["Warm", "Hot"].includes(l.status || ""));
//     } else if (filter === "followup") {
//       result = result.filter(l => l.next_followup && new Date(l.next_followup) <= new Date());
//     } else if (filter === "closed") {
//       result = result.filter(l => l.status === "Closed");
//     }
//     // "all" → no change

//     setFilteredLeads(result);
//   }, [leads, filter, categorySearch, leadTypeReFilter, mode]);

//   const openAddDialog = () => {
//     setEditLead(null);
//     setDialogOpen(true);
//   };

//   const openEditDialog = (lead: Lead) => {
//     setEditLead(lead);
//     setDialogOpen(true);
//   };

//   const closeDialog = (open: boolean) => {
//     setDialogOpen(open);
//     if (!open) setEditLead(null);
//   };

//   // Stats (based on filtered leads)
//   const totalLeads = leads.length;
//   const activeClients = leads.filter(l => ["Warm", "Hot"].includes(l.status || "")).length;
//   const followupsDue = leads.filter(l => l.next_followup && new Date(l.next_followup) <= new Date()).length;
//   const closedDeals = leads.filter(l => l.status === "Closed").length;

//   return (
//     <div className="min-h-screen bg-background">
//       <Header
//         activeMode={mode}
//         onModeChange={setMode}
//         onSyncSheets={() => alert("Sync Sheets")}
//         onAddLead={openAddDialog}
//       />

//       <main className="container mx-auto px-6 py-8">
//         <StatsCards
//           totalLeads={totalLeads}
//           activeClients={activeClients}
//           followupsDue={followupsDue}
//           closedDeals={closedDeals}
//           mode={mode}
//           onFilter={setFilter} // This enables clicking
//         />

//         {/* Mode-specific filters/search */}
//         {mode === "ai_business" && (
//           <input
//             type="search"
//             placeholder="Search by category..."
//             className="border border-gray-300 rounded px-3 py-2 mt-4 w-full max-w-md"
//             value={categorySearch}
//             onChange={e => setCategorySearch(e.target.value)}
//           />
//         )}

//         {mode === "real_estate" && (
//           <select
//             className="border border-gray-300 rounded px-3 py-2 mt-4 w-full max-w-xs"
//             value={leadTypeReFilter}
//             onChange={e => setLeadTypeReFilter(e.target.value)}
//           >
//             <option value="">All lead types</option>
//             {[...new Set(leads.map(l => l.lead_type_re).filter(Boolean))].map(type => (
//               <option key={type} value={type}>{type}</option>
//             ))}
//           </select>
//         )}

//         {/* Filter Indicator + Clear */}
//         {filter !== "all" && (
//           <div className="mt-4 flex items-center justify-between">
//             <p className="text-sm text-muted-foreground">
//               Showing: <span className="font-medium capitalize">{filter}</span> leads
//             </p>
//             <button
//               onClick={() => setFilter("all")}
//               className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
//             >
//               Clear filter <X className="h-3 w-3" />
//             </button>
//           </div>
//         )}

//         <section className="mt-8">
//           {loading ? (
//             <div className="flex justify-center py-12">
//               <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//           ) : filteredLeads.length === 0 ? (
//             <p className="text-center text-muted-foreground py-12">
//               {filter === "all"
//                 ? "No leads. Click + Add Lead to start."
//                 : `No ${filter} leads found.`}
//             </p>
//           ) : (
//             <div className="flex flex-col gap-4">
//               {filteredLeads.map(lead => (
//                 <LeadCard
//                   key={lead.id}
//                   lead={lead}
//                   onLeadEdited={loadLeads}
//                   onLeadDeleted={loadLeads}
//                   onEditOpen={openEditDialog}
//                 />
//               ))}
//             </div>
//           )}
//         </section>
//       </main>

//       <AddLeadDialog
//         open={dialogOpen}
//         onOpenChange={closeDialog}
//         mode={mode}
//         onLeadAdded={loadLeads}
//         editLead={editLead}
//         onLeadEdited={loadLeads}
//       />
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { supabase, LeadType } from "@/lib/supabase";
import { Header } from "@/components/Header";
import { StatsCards } from "@/components/StatsCards";
import { LeadCard, Lead } from "@/components/LeadCard";
import { AddLeadDialog } from "@/components/AddLeadDialog";
import { Dashboard } from "@/components/Dashboard";
import { Loader2, X, BarChart3, ChevronDown, ChevronUp } from "lucide-react";

// Hardcoded dropdown options
// Hardcoded dropdown options
const aiCategories = [
  { value: "Psychologists & Therapists", label: "Psychologists & Therapists" },
  { value: "Audiologists", label: "Audiologists" },
  { value: "Chiropractors", label: "Chiropractors" },
  { value: "Attorneys", label: "Attorneys" },
  { value: "Real Estate Professionals", label: "Real Estate Professionals" },
  { value: "Insurance Agents", label: "Insurance Agents" },
  { value: "Financial Planners", label: "Financial Planners" },
  { value: "Accountants", label: "Accountants" },
  { value: "Dentists", label: "Dentists" },
  { value: "Marriage & Family Therapists", label: "Marriage & Family Therapists" },
  { value: "Health Coaches", label: "Health Coaches" },
  { value: "Life Coaches", label: "Life Coaches" },
  { value: "Other Business", label: "Other Business" }
];

const realEstateTypes = [
  { value: "Buyer", label: "Buyer" },
  { value: "Seller", label: "Seller" },
  { value: "Investor", label: "Investor" },
  { value: "RealEstateAgent", label: "Real Estate Agent" },
  { value: "Wholesaler", label: "Wholesaler" },
  { value: "Developer", label: "Developer" },
  { value: "Lender", label: "Lender" },
  { value: "TitleCompany", label: "Title Company" },
  { value: "Contractor", label: "Contractor" }
];

export default function LeadsPage() {
  const [mode, setMode] = useState<LeadType>("ai_business");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editLead, setEditLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "followup" | "closed">("all");
  // Global search & hardcoded dropdown filter
  const [search, setSearch] = useState("");
  const [dropdown, setDropdown] = useState(""); // "" = all
  const [showDashboard, setShowDashboard] = useState(true);

  // Load all leads for current mode
  const loadLeads = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("leads")
      .select("*")
      .eq("lead_type", mode)
      .order("created_at", { ascending: false });
    setLeads(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    // Reset filters when mode changes
    setDropdown("");
    setSearch("");
    loadLeads();
  }, [mode]);

  useEffect(() => {
    let result = leads;

    // Dropdown category/lead_type filter
    if (dropdown) {
      const normalize = (str: string | undefined | null) =>
        (str || "").toLowerCase().replace(/\s+/g, "");

      const target = normalize(dropdown);

      result = result.filter(l => {
        const valueToCheck = mode === "ai_business" ? l.category : l.lead_type_re;
        return normalize(valueToCheck) === target;
      });
    }

    // Universal search filter
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(l =>
        [
          l.owner_name,
          l.company_name,
          l.title_position,
          l.category,
          l.website,
          l.notes,
          l.lead_type_re,
          l.property_type,
          l.email,
          l.phone,
          l.address,
          l.city,
          l.state,
          l.status,
        ]
          .filter(Boolean)
          .map(v => v.toLowerCase())
          .some(v => v.includes(q))
      );
    }

    // Status filters as before
    if (filter === "active") {
      result = result.filter(l => ["Warm", "Hot"].includes(l.status || ""));
    } else if (filter === "followup") {
      result = result.filter(l => l.next_followup && new Date(l.next_followup) <= new Date());
    } else if (filter === "closed") {
      result = result.filter(l => l.status === "Closed");
    }

    setFilteredLeads(result);
  }, [leads, filter, search, dropdown, mode]);

  // Dialog handlers unchanged
  const openAddDialog = () => {
    setEditLead(null);
    setDialogOpen(true);
  };
  const openEditDialog = (lead: Lead) => {
    setEditLead(lead);
    setDialogOpen(true);
  };
  const closeDialog = (open: boolean) => {
    setDialogOpen(open);
    if (!open) setEditLead(null);
  };

  // Stats (from filteredLeads for UI)
  const totalLeads = leads.length;
  const activeClients = leads.filter(l => ["Warm", "Hot"].includes(l.status || "")).length;
  const followupsDue = leads.filter(l => l.next_followup && new Date(l.next_followup) <= new Date()).length;
  const closedDeals = leads.filter(l => l.status === "Closed").length;

  return (
    <div className="min-h-screen bg-background">
      <Header
        activeMode={mode}
        onModeChange={setMode}
        onSyncSheets={loadLeads}
        onAddLead={openAddDialog}
      />

      <main className="container mx-auto px-6 py-8">
        <StatsCards
          totalLeads={totalLeads}
          activeClients={activeClients}
          followupsDue={followupsDue}
          closedDeals={closedDeals}
          mode={mode}
          onFilter={setFilter}
        />

        {/* Dashboard Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowDashboard(!showDashboard)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50"
          >
            <BarChart3 className="h-4 w-4" />
            {showDashboard ? "Hide Analytics" : "Show Analytics"}
            {showDashboard ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Dashboard Analytics */}
        {showDashboard && <Dashboard leads={leads} mode={mode} />}

        {/* Search and category/type dropdown */}
        <div className="flex gap-3 items-center mb-4 mt-4">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search any keyword (name, type, category, etc)..."
            className="border border-gray-300 rounded px-3 py-2 w-full max-w-md"
          />
          <select
            value={dropdown}
            onChange={e => setDropdown(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 max-w-xs"
          >
            <option value="">
              All {mode === "ai_business" ? "categories" : "lead types"}
            </option>
            {(mode === "ai_business" ? aiCategories : realEstateTypes).map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Filter Indicator + Clear */}
        {filter !== "all" && (
          <div className="mt-2 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing: <span className="font-medium capitalize">{filter}</span> leads
            </p>
            <button
              onClick={() => setFilter("all")}
              className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              Clear filter <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <section className="mt-8">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : filteredLeads.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">
              {filter === "all"
                ? "No leads. Click + Add Lead to start."
                : `No ${filter} leads found.`}
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredLeads.map(lead => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onLeadEdited={loadLeads}
                  onLeadDeleted={loadLeads}
                  onEditOpen={openEditDialog}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <AddLeadDialog
        open={dialogOpen}
        onOpenChange={closeDialog}
        mode={mode}
        onLeadAdded={loadLeads}
        editLead={editLead}
        onLeadEdited={loadLeads}
      />
    </div>
  );
}
