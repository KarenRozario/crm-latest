// components/Dashboard.tsx
import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Users, TrendingUp, Clock, AlertCircle, Calendar, CheckCircle,
    BarChart3, PieChart
} from "lucide-react";

interface Lead {
    id: string;
    lead_type: "ai_business" | "real_estate";
    category?: string;
    lead_type_re?: string;
    status?: string;
    next_followup?: string;
}

interface DashboardProps {
    leads: Lead[];
    mode: "ai_business" | "real_estate";
    onStatusFilter?: (status: string) => void;
}

// Category color mapping (pastel)
const categoryColors: Record<string, string> = {
    // AI Business
    "financial": "bg-emerald-100 text-emerald-700 border-emerald-300",
    "account": "bg-teal-100 text-teal-700 border-teal-300",
    "realestate": "bg-orange-100 text-orange-700 border-orange-300",
    "insurance": "bg-rose-100 text-rose-700 border-rose-300",
    "attorney": "bg-sky-100 text-sky-700 border-sky-300",
    "legal": "bg-sky-100 text-sky-700 border-sky-300",
    "psych": "bg-purple-100 text-purple-700 border-purple-300",
    "therapist": "bg-purple-100 text-purple-700 border-purple-300",
    "chiro": "bg-cyan-100 text-cyan-700 border-cyan-300",
    "audio": "bg-indigo-100 text-indigo-700 border-indigo-300",
    "dentist": "bg-sky-100 text-sky-700 border-sky-300",
    "health": "bg-lime-100 text-lime-700 border-lime-300",
    "life": "bg-amber-100 text-amber-700 border-amber-300",
    // Real Estate
    "buyer": "bg-green-100 text-green-700 border-green-300",
    "seller": "bg-blue-100 text-blue-700 border-blue-300",
    "investor": "bg-violet-100 text-violet-700 border-violet-300",
    "agent": "bg-orange-100 text-orange-700 border-orange-300",
    // Default
    "default": "bg-gray-100 text-gray-700 border-gray-300",
};

const getCategoryColor = (category: string) => {
    const lower = category.toLowerCase().replace(/\s+/g, "");
    for (const key of Object.keys(categoryColors)) {
        if (lower.includes(key)) return categoryColors[key];
    }
    return categoryColors.default;
};

// Status colors
const statusColors: Record<string, string> = {
    "cold": "bg-blue-500",
    "warm": "bg-amber-500",
    "hot": "bg-red-500",
    "closed": "bg-green-500",
    "lost": "bg-gray-400",
};

// Predefined category lists (matching LeadsPage.tsx filters)
const aiCategories = [
    "Psychologists & Therapists",
    "Audiologists",
    "Chiropractors",
    "Attorneys",
    "Real Estate Professionals",
    "Insurance Agents",
    "Financial Planners",
    "Accountants",
    "Dentists",
    "Marriage & Family Therapists",
    "Health Coaches",
    "Life Coaches",
    "Other Business"
];

const realEstateTypes = [
    "Buyer",
    "Seller",
    "Investor",
    "RealEstateAgent",
    "Wholesaler",
    "Developer",
    "Lender",
    "TitleCompany",
    "Contractor"
];

// Normalize for matching
const normalize = (str: string) => (str || "").toLowerCase().replace(/\s+/g, "");

export const Dashboard = ({ leads, mode, onStatusFilter }: DashboardProps) => {
    const analytics = useMemo(() => {
        const total = leads.length;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(today);
        endOfWeek.setDate(today.getDate() + 7);

        // Category breakdown using predefined lists
        const categoryList = mode === "ai_business" ? aiCategories : realEstateTypes;
        const categories = categoryList.map(catName => {
            const count = leads.filter(lead => {
                const leadValue = mode === "ai_business" ? lead.category : lead.lead_type_re;
                return normalize(leadValue) === normalize(catName);
            }).length;
            return {
                name: catName,
                count,
                percentage: total > 0 ? ((count / total) * 100).toFixed(1) : "0",
            };
        }).filter(cat => cat.count > 0) // Only show categories with leads
            .sort((a, b) => b.count - a.count);

        // Status breakdown using predefined statuses (different for each mode)
        const validStatuses = mode === "ai_business"
            ? ["Cold", "Warm", "Hot", "Closed", "Lost"]
            : ["Contacted", "Negotiating", "Closed"];
        const statuses = validStatuses.map(statusName => {
            const count = leads.filter(lead => {
                const leadStatus = (lead.status || (mode === "ai_business" ? "Cold" : "Contacted")).toLowerCase();
                return leadStatus === statusName.toLowerCase();
            }).length;
            return {
                name: statusName.toLowerCase(),
                count,
                percentage: total > 0 ? ((count / total) * 100).toFixed(1) : "0",
            };
        }).filter(s => s.count > 0)
            .sort((a, b) => b.count - a.count);

        // Follow-up tracking
        let overdue = 0;
        let todayCount = 0;
        let thisWeek = 0;
        let noFollowup = 0;

        leads.forEach(lead => {
            if (!lead.next_followup) {
                noFollowup++;
                return;
            }
            const followupDate = new Date(lead.next_followup);
            followupDate.setHours(0, 0, 0, 0);

            if (followupDate < today) {
                overdue++;
            } else if (followupDate.getTime() === today.getTime()) {
                todayCount++;
            } else if (followupDate <= endOfWeek) {
                thisWeek++;
            }
        });

        return { total, categories, statuses, overdue, todayCount, thisWeek, noFollowup };
    }, [leads, mode]);

    return (
        <div className="space-y-6 mb-6">
            {/* Summary Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="border-l-4 border-l-primary">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Users className="h-8 w-8 text-primary" />
                            <div>
                                <p className="text-2xl font-bold">{analytics.total}</p>
                                <p className="text-xs text-muted-foreground">Total Leads</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-red-400">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <AlertCircle className="h-8 w-8 text-red-500" />
                            <div>
                                <p className="text-2xl font-bold">{analytics.overdue}</p>
                                <p className="text-xs text-muted-foreground">Overdue Follow-ups</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-amber-400">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Clock className="h-8 w-8 text-amber-500" />
                            <div>
                                <p className="text-2xl font-bold">{analytics.todayCount}</p>
                                <p className="text-xs text-muted-foreground">Follow-ups Today</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-400">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Calendar className="h-8 w-8 text-blue-500" />
                            <div>
                                <p className="text-2xl font-bold">{analytics.thisWeek}</p>
                                <p className="text-xs text-muted-foreground">This Week</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Category Breakdown */}
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <PieChart className="h-4 w-4" />
                        {mode === "ai_business" ? "Category" : "Lead Type"} Breakdown
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        {analytics.categories.map(cat => (
                            <div
                                key={cat.name}
                                className={`p-3 rounded-lg border ${getCategoryColor(cat.name)} flex flex-col`}
                            >
                                <span className="font-medium text-sm truncate" title={cat.name}>
                                    {cat.name}
                                </span>
                                <div className="flex items-baseline gap-2 mt-1">
                                    <span className="text-2xl font-bold">{cat.count}</span>
                                    <span className="text-xs opacity-75">({cat.percentage}%)</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Status Distribution */}
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Status Distribution
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {analytics.statuses.map(status => (
                            <div
                                key={status.name}
                                className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded-lg transition-colors"
                                onClick={() => onStatusFilter?.(status.name)}
                                title={`Click to filter by ${status.name}`}
                            >
                                <span className="w-20 text-sm capitalize font-medium">{status.name}</span>
                                <div className="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
                                    <div
                                        className={`h-full ${statusColors[status.name] || "bg-gray-400"} transition-all`}
                                        style={{ width: `${status.percentage}%` }}
                                    />
                                </div>
                                <span className="text-sm text-muted-foreground w-16 text-right">
                                    {status.count} ({status.percentage}%)
                                </span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Action Items */}
            {(analytics.overdue > 0 || analytics.noFollowup > 0) && (
                <Card className="bg-amber-50 border-amber-200">
                    <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                            <TrendingUp className="h-5 w-5 text-amber-600 mt-0.5" />
                            <div className="text-sm">
                                <p className="font-medium text-amber-800">Attention Needed</p>
                                <ul className="mt-1 space-y-1 text-amber-700">
                                    {analytics.overdue > 0 && (
                                        <li>• {analytics.overdue} lead(s) have overdue follow-ups</li>
                                    )}
                                    {analytics.noFollowup > 0 && (
                                        <li>• {analytics.noFollowup} lead(s) have no follow-up scheduled</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default Dashboard;
