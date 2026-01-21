// import { Card } from "@/components/ui/card";

// interface StatsCardsProps {
//   totalLeads: number;
//   activeClients: number;
//   followupsDue: number;
//   closedDeals: number;
//   mode: 'ai_business' | 'real_estate';
// }

// export const StatsCards = ({ totalLeads, activeClients, followupsDue, closedDeals, mode }: StatsCardsProps) => {
//   const activeLabel = mode === 'ai_business' ? 'Active Clients' : 'Offers Sent';
//   const closedLabel = mode === 'ai_business' ? 'Closed Clients' : 'Closed Deals';
  
//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//       <Card className="p-6">
//         <div className="text-sm text-muted-foreground mb-2">Total Leads</div>
//         <div className="text-3xl font-bold">{totalLeads}</div>
//       </Card>
      
//       <Card className="p-6">
//         <div className="text-sm text-muted-foreground mb-2">{activeLabel}</div>
//         <div className="text-3xl font-bold">{activeClients}</div>
//       </Card>
      
//       <Card className="p-6">
//         <div className="text-sm text-muted-foreground mb-2">Follow-ups Due</div>
//         <div className="text-3xl font-bold">{followupsDue}</div>
//       </Card>
      
//       <Card className="p-6">
//         <div className="text-sm text-muted-foreground mb-2">{closedLabel}</div>
//         <div className="text-3xl font-bold">{closedDeals}</div>
//       </Card>
//     </div>
//   );
// };

// src/components/StatsCards.tsx
import { Card } from "@/components/ui/card";
import { MouseEvent } from "react";

interface StatsCardsProps {
  totalLeads: number;
  activeClients: number;
  followupsDue: number;
  closedDeals: number;
  mode: "ai_business" | "real_estate";
  onFilter: (filter: "all" | "active" | "followup" | "closed") => void;
}

export const StatsCards = ({
  totalLeads,
  activeClients,
  followupsDue,
  closedDeals,
  mode,
  onFilter,
}: StatsCardsProps) => {
  const activeLabel = mode === "ai_business" ? "Active Clients" : "Offers Sent";
  const closedLabel = mode === "ai_business" ? "Closed Clients" : "Closed Deals";

  const handleClick = (e: MouseEvent<HTMLDivElement>, filter: "all" | "active" | "followup" | "closed") => {
    e.stopPropagation();
    onFilter(filter);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Leads */}
      <Card
        className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200"
        onClick={(e) => handleClick(e, "all")}
      >
        <div className="text-sm text-muted-foreground mb-2">Total Leads</div>
        <div className="text-3xl font-bold text-blue-700">{totalLeads}</div>
      </Card>

      {/* Active */}
      <Card
        className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-br from-green-50 to-green-100 border-green-200"
        onClick={(e) => handleClick(e, "active")}
      >
        <div className="text-sm text-muted-foreground mb-2">{activeLabel}</div>
        <div className="text-3xl font-bold text-green-700">{activeClients}</div>
      </Card>

      {/* Follow-ups Due */}
      <Card
        className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200"
        onClick={(e) => handleClick(e, "followup")}
      >
        <div className="text-sm text-muted-foreground mb-2">Follow-ups Due</div>
        <div className="text-3xl font-bold text-orange-700">{followupsDue}</div>
      </Card>

      {/* Closed */}
      <Card
        className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200"
        onClick={(e) => handleClick(e, "closed")}
      >
        <div className="text-3xl font-bold text-purple-700">{closedDeals}</div>
        <div className="text-sm text-muted-foreground mt-2">{closedLabel}</div>
      </Card>
    </div>
  );
};