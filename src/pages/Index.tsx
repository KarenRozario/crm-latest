import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { StatsCards } from "@/components/StatsCards";
import { AddLeadDialog } from "@/components/AddLeadDialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase, Lead, LeadType } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { Search } from "lucide-react";

const Index = () => {
  const { toast } = useToast();
  const [mode, setMode] = useState<LeadType>('ai_business');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    fetchLeads();
  }, [mode]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .eq('lead_type', mode)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLeads(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSyncSheets = async () => {
    setSyncing(true);
    
    const sheetConfig = mode === 'ai_business' 
      ? { sheetId: '12TXzioqcLRn1CvDlBPpAFoyQZbTsXVEwKas_1YI8i30', sheetName: 'Sheet1' }
      : { sheetId: '1A8QgRYD--hdAJOWid70p5ZqdO0UYK6N-qkaT96clsuM', sheetName: 'Sheet1' };

    try {
      const { data, error } = await supabase.functions.invoke('sync-google-sheets', {
        body: {
          sheetId: sheetConfig.sheetId,
          sheetName: sheetConfig.sheetName,
          leadType: mode,
        },
      });

      if (error) throw error;

      toast({
        title: "Sync Complete",
        description: `Successfully synced ${data?.synced || 0} leads from Google Sheets`,
      });

      fetchLeads();
    } catch (error: any) {
      toast({
        title: "Sync Failed",
        description: error.message || "Failed to sync data from Google Sheets",
        variant: "destructive",
      });
    } finally {
      setSyncing(false);
    }
  };


  const filteredLeads = leads.filter(lead => {
  const matchesSearch = searchQuery === '' || 
    lead.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.phone?.includes(searchQuery) ||
    (mode === 'ai_business' ? lead.owner_name : lead.property_owner_name)?.toLowerCase().includes(searchQuery.toLowerCase());
  
  const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;

  // Special: "Follow-ups Due" filter from StatsCards
  const isFollowupFilterActive = statusFilter === 'all' && stats.followupsDue > 0;

  const matchesFollowup = !isFollowupFilterActive || 
    (lead.next_followup && new Date(lead.next_followup) <= new Date());

  return matchesSearch && matchesStatus && matchesFollowup;
});

  const stats = {
    totalLeads: leads.length,
    activeClients: leads.filter(l => l.status !== 'Closed').length,
    followupsDue: leads.filter(l => l.next_followup && new Date(l.next_followup) <= new Date()).length,
    closedDeals: leads.filter(l => l.status === 'Closed').length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        activeMode={mode}
        onModeChange={setMode}
        onSyncSheets={handleSyncSheets}
        onAddLead={() => setShowAddDialog(true)}
      />

      <main className="container mx-auto px-6 py-8">
        {/* <StatsCards {...stats} mode={mode} /> */}

        <StatsCards
  totalLeads={stats.totalLeads}
  activeClients={stats.activeClients}
  followupsDue={stats.followupsDue}
  closedDeals={stats.closedDeals}
  mode={mode}
  onFilter={(filter) => {
    if (filter === 'all') {
      setStatusFilter('all');
      setSearchQuery('');
    } else if (filter === 'active') {
      setStatusFilter(mode === 'ai_business' ? 'Warm' : 'Contacted');
    } else if (filter === 'followup') {
      setStatusFilter('all'); // ← This triggers the follow-up filter
    } else if (filter === 'closed') {
      setStatusFilter('Closed');
    }
  }}
/>

        <div className="mt-8 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {mode === 'ai_business' ? (
                <>
                  <SelectItem value="Cold">Cold</SelectItem>
                  <SelectItem value="Warm">Warm</SelectItem>
                  <SelectItem value="Hot">Hot</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </>
              ) : (
                <>
                  <SelectItem value="New">New</SelectItem>
                  <SelectItem value="Contacted">Contacted</SelectItem>
                  <SelectItem value="Negotiating">Negotiating</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </>
              )}
            </SelectContent>
          </Select>
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="text-center py-12 text-muted-foreground">Loading leads...</div>
          ) : filteredLeads.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold text-muted-foreground mb-2">No leads</h2>
              <p className="text-muted-foreground">Add your first lead</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredLeads.map((lead) => (
                <div key={lead.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">
                        {mode === 'ai_business' ? lead.owner_name : lead.property_owner_name}
                      </h3>
                      <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                        <p>{lead.email}</p>
                        <p>{lead.phone}</p>
                        {lead.address && <p>{lead.address}</p>}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        {lead.status}
                      </span>
                      {lead.next_followup && (
                        <p className="mt-2 text-sm text-muted-foreground">
                          Follow-up: {new Date(lead.next_followup).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <AddLeadDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        mode={mode}
        onLeadAdded={fetchLeads}
      />

      {syncing && (
        <div className="fixed top-4 right-4 bg-card border border-border rounded-lg p-4 shadow-lg">
          <p className="text-sm font-medium">Syncing...</p>
        </div>
      )}
    </div>
  );
};

export default Index;
