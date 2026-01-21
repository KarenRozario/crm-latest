// // // components/ImportLeadsButton.tsx
// // import { useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { useToast } from "@/hooks/use-toast";
// // import { supabase } from "@/lib/supabase";
// // import { Upload, FileSpreadsheet } from "lucide-react";

// // interface ImportLeadsButtonProps {
// //   leadType: "ai_business" | "real_estate";
// //   onImported: () => void;
// // }

// // export const ImportLeadsButton = ({ leadType, onImported }: ImportLeadsButtonProps) => {
// //   const { toast } = useToast();
// //   const [uploading, setUploading] = useState(false);
// //   const [file, setFile] = useState<File | null>(null);

// //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const selected = e.target.files?.[0];
// //     if (selected && selected.type === "text/csv") {
// //       setFile(selected);
// //     } else {
// //       toast({ title: "Invalid file", description: "Please upload a CSV file", variant: "destructive" });
// //     }
// //   };

// //   const handleUpload = async () => {
// //     if (!file) return;
// //     setUploading(true);

// //     try {
// //       const text = await file.text();
// //       const rows = text.trim().split("\n").map(row => row.split(",").map(cell => cell.trim().replace(/^"|"$/g, "")));

// //       if (rows.length < 2) throw new Error("CSV must have headers and at least one row");

// //       const headers = rows[0].map(h => h.toLowerCase().replace(/\s+/g, "_"));
// //       const data = rows.slice(1).map(row => {
// //         const obj: any = { lead_type: leadType };
// //         headers.forEach((h, i) => {
// //           if (row[i] !== undefined) obj[h] = row[i] || null;
// //         });
// //         return obj;
// //       });

// //       const { error } = await supabase.from("leads").upsert(data, { onConflict: "id" });
// //       if (error) throw error;

// //       toast({ title: "Success", description: `Imported ${data.length} leads` });
// //       onImported();
// //       setFile(null);
// //       // Reset input
// //       const input = document.getElementById("csv-upload") as HTMLInputElement;
// //       if (input) input.value = "";
// //     } catch (err: any) {
// //       toast({ title: "Import Failed", description: err.message, variant: "destructive" });
// //     } finally {
// //       setUploading(false);
// //     }
// //   };

// //   return (
// //     <div className="flex items-center gap-2">
// //       <Input
// //         id="csv-upload"
// //         type="file"
// //         accept=".csv"
// //         onChange={handleFileChange}
// //         disabled={uploading}
// //         className="hidden"
// //       />
// //       <Button
// //         variant="outline"
// //         size="sm"
// //         onClick={() => document.getElementById("csv-upload")?.click()}
// //         disabled={uploading}
// //       >
// //         <FileSpreadsheet className="h-4 w-4 mr-1" />
// //         Import CSV
// //       </Button>
// //       {file && (
// //         <Button
// //           onClick={handleUpload}
// //           disabled={uploading}
// //           className="gap-2"
// //         >
// //           {uploading ? (
// //             <Upload className="h-4 w-4 animate-spin" />
// //           ) : (
// //             <Upload className="h-4 w-4" />
// //           )}
// //           Upload {file.name}
// //         </Button>
// //       )}
// //     </div>
// //   );
// // };

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { useToast } from "@/hooks/use-toast";
// import { supabase } from "@/lib/supabase";
// import { Upload, FileSpreadsheet } from "lucide-react";

// interface ImportLeadsButtonProps {
//   leadType: "ai_business" | "real_estate";  // Passed in to distinguish lead types
//   onImported: () => void;
// }

// export const ImportLeadsButton = ({ leadType, onImported }: ImportLeadsButtonProps) => {
//   const { toast } = useToast();
//   const [uploading, setUploading] = useState(false);
//   const [file, setFile] = useState<File | null>(null);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selected = e.target.files?.[0];
//     if (selected && selected.type === "text/csv") {
//       setFile(selected);
//     } else {
//       toast({ title: "Invalid file", description: "Please upload a CSV file", variant: "destructive" });
//     }
//   };

//   const handleUpload = async () => {
//     if (!file) return;
//     setUploading(true);

//     try {
//       const text = await file.text();
//       const rows = text.trim().split("\n").map(row =>
//         row.split(",").map(cell => cell.trim().replace(/^"|"$/g, ""))
//       );

//       if (rows.length < 2) throw new Error("CSV must have headers and at least one row");

//       // Normalize headers (lowercase, underscores)
//       const headers = rows[0].map(h => h.toLowerCase().replace(/\s+/g, "_"));

//       const data = rows.slice(1).map(row => {
//         // Assign lead_type from prop to distinguish lead category
//         const obj: any = { lead_type: leadType };
//         headers.forEach((h, i) => {
//           if (row[i] !== undefined) obj[h] = row[i] || null;
//         });
//         return obj;
//       });

//       // Upsert data with conflict on 'id' so emails must be unique already enforced by DB
//       const { error } = await supabase.from("leads").upsert(data, { onConflict: "id" });
//       if (error) throw error;

//       toast({ title: "Success", description: `Imported ${data.length} leads` });
//       onImported();

//       setFile(null);
//       const input = document.getElementById("csv-upload") as HTMLInputElement;
//       if (input) input.value = "";
//     } catch (err: any) {
//       toast({ title: "Import Failed", description: err.message, variant: "destructive" });
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="flex items-center gap-2">
//       <Input
//         id="csv-upload"
//         type="file"
//         accept=".csv"
//         onChange={handleFileChange}
//         disabled={uploading}
//         className="hidden"
//       />
//       <Button
//         variant="outline"
//         size="sm"
//         onClick={() => document.getElementById("csv-upload")?.click()}
//         disabled={uploading}
//       >
//         <FileSpreadsheet className="h-4 w-4 mr-1" />
//         Import CSV
//       </Button>
//       {file && (
//         <Button onClick={handleUpload} disabled={uploading} className="gap-2">
//           {uploading ? (
//             <Upload className="h-4 w-4 animate-spin" />
//           ) : (
//             <Upload className="h-4 w-4" />
//           )}
//           Upload {file.name}
//         </Button>
//       )}
//     </div>
//   );
// };


import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { Upload, FileSpreadsheet } from "lucide-react";

interface ImportLeadsButtonProps {
  leadType: "ai_business" | "real_estate";
  onImported: () => void;
}

export const ImportLeadsButton = ({ leadType, onImported }: ImportLeadsButtonProps) => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  // React ref for file input instead of getElementById
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    console.log("ImportLeadsButton rendered");
    // Test toast on mount to verify toast system works
    toast({ title: "ImportLeadsButton mounted", description: "Toast system active" });
  }, [toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    console.log("File selected:", selected);
    if (selected && selected.type === "text/csv") {
      setFile(selected);
    } else {
      toast({ title: "Invalid file", description: "Please upload a CSV file", variant: "destructive" });
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      console.log("Uploading file:", file.name);
      const text = await file.text();
      console.log("File text read, length:", text.length);

      const rows = text.trim().split("\n").map(row =>
        row.split(",").map(cell => cell.trim().replace(/^"|"$/g, ""))
      );

      if (rows.length < 2) throw new Error("CSV must have headers and at least one row");

      const headers = rows[0].map(h => h.toLowerCase().replace(/\s+/g, "_"));
      const data = rows.slice(1).map(row => {
        const obj: any = { lead_type: leadType };
        headers.forEach((h, i) => {
          if (row[i] !== undefined) obj[h] = row[i] || null;
        });
        return obj;
      });

      console.log("Prepared data for upload:", data);

      const { error } = await supabase.from("leads").upsert(data, { onConflict: "id" });
      if (error) {
        console.error("Supabase upsert error:", error);
        throw error;
      }

      toast({ title: "Success", description: `Imported ${data.length} leads` });
      onImported();

      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
    } catch (err: any) {
      console.error("Upload failed:", err);
      toast({ title: "Import Failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Input
        ref={inputRef}
        id="csv-upload"
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        disabled={uploading}
        className="hidden"
      />
      <Button
        variant="outline"
        size="sm"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
      >
        <FileSpreadsheet className="h-4 w-4 mr-1" />
        Import CSV
      </Button>
      {file && (
        <Button onClick={handleUpload} disabled={uploading} className="gap-2">
          {uploading ? (
            <Upload className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          Upload {file.name}
        </Button>
      )}
    </div>
  );
};
