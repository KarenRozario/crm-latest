// components/Header.tsx
import { useState } from "react"; // ← THIS WAS MISSING
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { LogOut, RefreshCw } from "lucide-react";
import { ImportLeadsButton } from "./ImportLeadsButton";

interface HeaderProps {
  activeMode: 'ai_business' | 'real_estate';
  onModeChange: (mode: 'ai_business' | 'real_estate') => void;
  onSyncSheets: () => void;
  onAddLead: () => void;
}

export const Header = ({ activeMode, onModeChange, onSyncSheets, onAddLead }: HeaderProps) => {
  const { toast } = useToast();
  const [syncing, setSyncing] = useState(false); // ← NOW WORKS

  const handleSync = async () => {
    if (syncing) return;
    setSyncing(true);

    try {
      const { data, error } = await supabase.functions.invoke('sync-google-sheets', {
        body: { leadType: activeMode },
      });

      if (error) throw error;

      toast({
        title: "Sync Complete",
        description: `Synced ${data.synced ?? 0} leads from Google Sheets`,
      });

      onSyncSheets(); // Refresh leads in parent
    } catch (err: any) {
      toast({
        title: "Sync Failed",
        description: err.message || "Could not sync with Google Sheets",
        variant: "destructive",
      });
    } finally {
      setSyncing(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Venture Dynamics CRM</h1>

          <div className="flex items-center gap-3">
            {/* Mode Toggle */}
            <div className="flex items-center gap-2 mr-2">
              <Label
                htmlFor="mode-toggle"
                className={`text-sm cursor-pointer ${activeMode === 'ai_business' ? 'text-primary font-bold' : 'text-muted-foreground'}`}
                onClick={() => onModeChange('ai_business')}
              >
                AI Automation
              </Label>
              <Switch
                id="mode-toggle"
                checked={activeMode === 'real_estate'}
                onCheckedChange={(checked) => onModeChange(checked ? 'real_estate' : 'ai_business')}
              />
              <Label
                htmlFor="mode-toggle"
                className={`text-sm cursor-pointer ${activeMode === 'real_estate' ? 'text-primary font-bold' : 'text-muted-foreground'}`}
                onClick={() => onModeChange('real_estate')}
              >
                Real Estate
              </Label>
            </div>

            {/* <Button
              variant="outline"
              onClick={handleSync}
              disabled={syncing}
              className="gap-2"
            >
              {syncing ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              Sync Sheets
            </Button> */}
            <ImportLeadsButton
              leadType={activeMode}
              onImported={onSyncSheets} // Reuse your refresh
            />

            <Button onClick={onAddLead}>
              + Add Lead
            </Button>

            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};