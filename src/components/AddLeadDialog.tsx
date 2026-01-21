// components/AddLeadDialog.tsx
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase, LeadType } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { X } from "lucide-react";
import { Lead } from "./LeadCard";

interface AddLeadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: LeadType;
  onLeadAdded: () => void;
  editLead?: Lead | null;           // NEW: if provided → edit mode
  onLeadEdited?: () => void;        // NEW: callback after edit
}

export const AddLeadDialog = ({
  open,
  onOpenChange,
  mode,
  onLeadAdded,
  editLead,
  onLeadEdited,
}: AddLeadDialogProps) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Lead>>({});

  const isEdit = !!editLead;

  // Reset form when dialog opens
  useEffect(() => {
    if (open) {
      setFormData(isEdit ? editLead! : {});
    }
  }, [open, editLead, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        const { error } = await supabase
          .from("leads")
          .update({ lead_type: mode, ...formData })
          .eq("id", editLead!.id);

        if (error) throw error;

        toast({ title: "Updated", description: "Lead saved successfully" });
        onLeadEdited?.();
      } else {
        const { error } = await supabase
          .from("leads")
          .insert([{ lead_type: mode, ...formData }]);

        if (error) throw error;

        toast({ title: "Success", description: "Lead added successfully" });
        onLeadAdded();
      }

      setFormData({});
      onOpenChange(false);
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

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>{isEdit ? "Edit Lead" : "Add New Lead"}</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              className="h-6 w-6"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader> */}
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Lead" : "Add New Lead"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "ai_business" ? (
            <>
              <div>
                <Label htmlFor="owner_name">Owner Name *</Label>
                <Input
                  id="owner_name"
                  required={!isEdit}
                  value={formData.owner_name || ""}
                  onChange={(e) => updateField("owner_name", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  required
                  value={formData.phone || ""}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email || ""}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="address">Address (full) *</Label>
                <Textarea
                  id="address"
                  required
                  value={formData.address || ""}
                  onChange={(e) => updateField("address", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city || ""}
                    onChange={(e) => updateField("city", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={formData.state || ""}
                    onChange={(e) => updateField("state", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="title_position">Title/Position</Label>
                <Input
                  id="title_position"
                  value={formData.title_position || ""}
                  onChange={(e) => updateField("title_position", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="company_name">Company Name</Label>
                <Input
                  id="company_name"
                  value={formData.company_name || ""}
                  onChange={(e) => updateField("company_name", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website || ""}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>

              {/* <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category || "Business"}
                  onValueChange={(v) => updateField("category", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Business">Business</SelectItem>
                     <SelectItem value="Psychologists">Psychologists & Therapists</SelectItem>
                      <SelectItem value="Audiologists">Audiologists</SelectItem>
                       <SelectItem value="Chiropractors">Chiropractors</SelectItem>
                        <SelectItem value="Attorneys">Attorneys</SelectItem>
                         <SelectItem value="Real Estate">Real Estate Professionals</SelectItem>
                          <SelectItem value="Insurance">Insurance Agents</SelectItem>
                           <SelectItem value="Financial">Financial Planners</SelectItem>
                            <SelectItem value="Accountants">Accountants</SelectItem>
                             <SelectItem value="Dentists">Dentists</SelectItem>
                             <SelectItem value="Doctors">Doctors</SelectItem>
                              <SelectItem value="Family Therapists">Marriage & Family Therapists</SelectItem>
                               <SelectItem value="Health Coaches">Health Coaches</SelectItem>
                                <SelectItem value="Business">Doctors</SelectItem>
                                <SelectItem value="Life Coaches">Life Coaches</SelectItem>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Consulting">Consulting</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div> */}

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category || "Business"}
                  onValueChange={(v) => updateField("category", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a business category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Psychologists & Therapists">Psychologists & Therapists</SelectItem>
                    <SelectItem value="Audiologists">Audiologists</SelectItem>
                    <SelectItem value="Chiropractors">Chiropractors</SelectItem>
                    <SelectItem value="Attorneys">Attorneys</SelectItem>
                    <SelectItem value="Real Estate Professionals">Real Estate Professionals</SelectItem>
                    <SelectItem value="Insurance Agents">Insurance Agents</SelectItem>
                    <SelectItem value="Financial Planners">Financial Planners</SelectItem>
                    <SelectItem value="Accountants">Accountants</SelectItem>
                    <SelectItem value="Dentists">Dentists</SelectItem>
                    <SelectItem value="Marriage & Family Therapists">Marriage & Family Therapists</SelectItem>
                    <SelectItem value="Health Coaches">Health Coaches</SelectItem>
                    <SelectItem value="Life Coaches">Life Coaches</SelectItem>
                    <SelectItem value="Other Business">Other Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status || "Cold"}
                  onValueChange={(v) => updateField("status", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cold">Cold</SelectItem>
                    <SelectItem value="Warm">Warm</SelectItem>
                    <SelectItem value="Hot">Hot</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          ) : (
            <>
              <div>
                <Label htmlFor="property_owner_name">Property Owner Name *</Label>
                <Input
                  id="property_owner_name"
                  required={!isEdit}
                  value={formData.property_owner_name || ""}
                  onChange={(e) => updateField("property_owner_name", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  required
                  value={formData.phone || ""}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email || ""}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="address">Address (full) *</Label>
                <Textarea
                  id="address"
                  required
                  value={formData.address || ""}
                  onChange={(e) => updateField("address", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city || ""}
                    onChange={(e) => updateField("city", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={formData.state || ""}
                    onChange={(e) => updateField("state", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="lead_type_re">Lead Type *</Label>
                <Select
                  value={formData.lead_type_re || "Buyer"}
                  onValueChange={(v) => updateField("lead_type_re", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select lead type" />
                  </SelectTrigger>
                  <SelectContent>
                    {/* <SelectItem value="Buyer">Buyer</SelectItem>
                    <SelectItem value="Seller">Seller</SelectItem>
                     <SelectItem value="Seller">Investors</SelectItem>
                      <SelectItem value="Seller">Real estate agents</SelectItem>
                       <SelectItem value="Seller">Wholesalers</SelectItem>
                        <SelectItem value="Seller">Developers</SelectItem>
                         <SelectItem value="Seller">Lenders</SelectItem>
                          <SelectItem value="Seller">Title</SelectItem>
                           <SelectItem value="Seller">Contractors</SelectItem> */}
                    <SelectItem value="Buyer">Buyer</SelectItem>
                    <SelectItem value="Seller">Seller</SelectItem>
                    <SelectItem value="Investor">Investors</SelectItem>
                    <SelectItem value="RealEstateAgent">Real estate agents</SelectItem>
                    <SelectItem value="Wholesaler">Wholesalers</SelectItem>
                    <SelectItem value="Developer">Developers</SelectItem>
                    <SelectItem value="Lender">Lenders</SelectItem>
                    <SelectItem value="TitleCompany">Title</SelectItem>
                    <SelectItem value="Contractor">Contractors</SelectItem>

                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="property_type">Property Type</Label>
                <Select
                  value={formData.property_type || "Other"}
                  onValueChange={(v) => updateField("property_type", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Single Family">Single Family</SelectItem>
                    <SelectItem value="Multi Family">Multi Family</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Land">Land</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* <div>
                <Label htmlFor="offer_amount">Offer Amount</Label>
                <Input
                  id="offer_amount"
                  type="number"
                  step="0.01"
                  value={formData.offer_amount ?? ""}
                  onChange={(e) =>
                    updateField(".offer_amount", e.target.value ? parseFloat(e.target.value) : null)
                  }
                />
              </div> */}

              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status || "New"}
                  onValueChange={(v) => updateField("status", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Contacted">Contacted</SelectItem>
                    <SelectItem value="Negotiating">Negotiating</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          <div>
            <Label htmlFor="next_followup">Next Follow-up</Label>
            <Input
              id="next_followup"
              type="date"
              value={formData.next_followup || ""}
              onChange={(e) => updateField("next_followup", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              rows={4}
              value={formData.notes || ""}
              onChange={(e) => updateField("notes", e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : isEdit ? "Update Lead" : "Save Lead"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};