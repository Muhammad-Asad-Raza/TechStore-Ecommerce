import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/services/api";
import { toast } from "@/hooks/use-toast";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { Layers, Info, Settings, Save, ImageIcon, Camera, X } from "lucide-react";

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: any; // If provided, we're editing
}

export function CategoryFormDialog({ open, onOpenChange, category }: CategoryFormDialogProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image_url: "",
    type: "catalog",
    parent_id: null as string | null,
    isActive: true
  });
 
  const cleanUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith('blob:') || url.startsWith('data:')) return url;
    if (url.includes('localhost') || url.includes('droptechwebsiteapi.droptech.io')) {
      try {
        const parsed = new URL(url);
        return parsed.pathname.replace(/^\/+/, '');
      } catch {
        const match = url.match(/https?:\/\/[^\/]+\/(.+)/);
        if (match) return match[1];
      }
    }
    if (url.startsWith('/')) return url.substring(1);
    return url;
  };

  const [localFileName, setLocalFileName] = useState("");
  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || "",
        description: category.description || "",
        image_url: cleanUrl(category.image_url || category.imageUrl || ""),
        type: category.type || "catalog",
        parent_id: category.parent_id || category.parent || null,
        isActive: category.isActive ?? category.is_active ?? true
      });
    } else {
      setFormData({
        name: "",
        description: "",
        image_url: "",
        type: "catalog",
        parent_id: null,
        isActive: true
      });
    }
  }, [category, open]);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setLocalFileName(file.name);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setFormData({ ...formData, image_url: url });
    }
  };

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      let finalData: any = { 
        ...data
      };

      // Handle image URLs (Filtering out local blob URLs)
      const currentImageUrl = data.image_url && !data.image_url.startsWith('blob:') ? data.image_url : "";
      finalData.image_url = currentImageUrl;
      finalData.imageUrl = currentImageUrl;
      finalData.imageUrls = currentImageUrl ? [currentImageUrl] : [];
      finalData.images = currentImageUrl ? [currentImageUrl] : [];

      if (selectedFile) {
        try {
          const uploadRes = await api.uploadImages([selectedFile]);
          let paths: string[] = [];
          if (Array.isArray(uploadRes.images)) {
            paths = uploadRes.images.map((img: any) => typeof img === 'string' ? img : (img.path || img.url || img.image_url || img));
          } else if (Array.isArray(uploadRes.paths)) {
            paths = uploadRes.paths;
          } else if (uploadRes.path) {
            paths = [uploadRes.path];
          }

          if (paths.length > 0) {
            const cleanPath = cleanUrl(paths[0]);
            finalData.image_url = cleanPath;
            finalData.imageUrl = cleanPath;
            finalData.imageUrls = [cleanPath];
            finalData.images = [cleanPath];
          } else if (uploadRes.success === false) {
            throw new Error(uploadRes.message || "Upload failed on server");
          }
        } catch (err: any) {
          console.error("Category image upload failed:", err);
          throw new Error(err.message || "Failed to upload category image.");
        }
      }

      if (category?.id || category?._id) {
        return api.updateCategory(category.id || category._id, finalData);
      }
      return api.createCategory(finalData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      toast({
        title: category ? "Category Updated" : "Category Created",
        description: `Successfully ${category ? "updated" : "created"} ${formData.name}.`
      });
      onOpenChange(false);
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Action Failed",
        description: error.message || "An error occurred."
      });
    }
  });

  // Fetch existing categories for parent selection
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.getCategories(),
    enabled: open
  });

  const potentialParents = categories.filter((c: any) => (c.id || c._id) !== (category?.id || category?._id));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    mutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px] p-0 border-border/40 shadow-2xl rounded-[2rem] bg-background/80 backdrop-blur-xl max-h-[96vh] overflow-y-auto custom-scrollbar">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />
        
        <DialogHeader className="p-8 pb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black tracking-tighter">
                {category ? "Update" : "Create"} <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Category</span>
              </DialogTitle>
              <DialogDescription className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                Enter the details for the category. Click save when you're done.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
          <div className="space-y-5">
            {/* Category Name */}
            <div className="space-y-2">
              <Label htmlFor="category-name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category Name</Label>
              <div className="relative group">
                <Settings className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                <Input
                  id="category-name"
                  placeholder="e.g. High-Performance Processors"
                  className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-base font-medium transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Category Type */}
            <div className="space-y-2">
              <Label htmlFor="category-type" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category Type</Label>
              <Select 
                value={formData.type} 
                onValueChange={(val) => setFormData({ ...formData, type: val })}
                required
              >
                <SelectTrigger id="category-type" className="h-14 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl px-5 transition-all">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border/40 shadow-2xl backdrop-blur-xl bg-background/95">
                  <SelectItem value="catalog" className="rounded-xl focus:bg-blue-50 focus:text-blue-600 font-medium">Catalog (Main Categories)</SelectItem>
                  <SelectItem value="component" className="rounded-xl focus:bg-blue-50 focus:text-blue-600 font-medium">Component (PC Builder)</SelectItem>
                  <SelectItem value="both" className="rounded-xl focus:bg-blue-50 focus:text-blue-600 font-medium">Both</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Parent Selection */}
            <div className="space-y-2">
              <Label htmlFor="parent" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Parent Category (Optional)</Label>
              <Select 
                value={formData.parent_id || "none"} 
                onValueChange={(val) => setFormData({ ...formData, parent_id: val === "none" ? null : val })}
              >
                <SelectTrigger id="parent" className="h-14 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl px-5 transition-all">
                  <SelectValue placeholder="Select parent category" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border/40 shadow-2xl backdrop-blur-xl bg-background/95">
                  <SelectItem value="none" className="rounded-xl focus:bg-blue-50 focus:text-blue-600 font-medium">None (Top Level)</SelectItem>
                  {potentialParents.map((p: any) => (
                    <SelectItem key={p.id || p._id} value={p.id || p._id} className="rounded-xl focus:bg-blue-50 focus:text-blue-600 font-medium">
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Description (Optional)</Label>
              <div className="relative group">
                <Info className="absolute left-4 top-4 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                <Textarea
                  id="description"
                  placeholder="Describe the nature of components in this tier..."
                  className="min-h-[120px] pl-11 pt-3.5 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-base font-medium resize-none transition-all"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>

            {/* Image URL & Local Selection */}
            <div className="space-y-4">
              <Label htmlFor="image-url" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Image URL</Label>
              
              {formData.image_url && (
                <div className="relative group rounded-[2rem] overflow-hidden border-2 border-violet-500/10 bg-violet-500/5 p-1.5 transition-all">
                  <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-muted/20">
                    <img src={formData.image_url.startsWith('blob:') ? formData.image_url : api.getImageUrl(formData.image_url)} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="h-10 w-10 rounded-xl"
                        onClick={() => {
                          setFormData({ ...formData, image_url: "" });
                          setLocalFileName("");
                          setSelectedFile(null);
                        }}
                      >
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 flex gap-2 pointer-events-none">
                    <div className="px-2.5 py-1 bg-violet-600/90 backdrop-blur-md rounded-lg text-[8px] font-black text-white uppercase tracking-tighter shadow-lg pointer-events-auto">
                      {localFileName ? `File: ${localFileName}` : 'Remote Link'}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <div className="relative group flex-1">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                  <Input
                    id="image-url"
                    placeholder="https://images.unsplash.com/..."
                    className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-base font-medium transition-all"
                    value={localFileName || formData.image_url}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData({ ...formData, image_url: val });
                      if (val !== localFileName) setLocalFileName("");
                    }}
                  />
                </div>
                <div className="relative">
                  <input
                    type="file"
                    id="cat-local-image"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <Label 
                    htmlFor="cat-local-image"
                    className="h-14 w-14 flex items-center justify-center bg-violet-600 hover:bg-violet-700 text-white rounded-2xl cursor-pointer shadow-lg shadow-violet-500/20 transition-all active:scale-95 group"
                    title="Select from system"
                  >
                    <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </Label>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-3 pt-4 sm:justify-end">
            <Button 
              type="button" 
              variant="ghost" 
              onClick={() => onOpenChange(false)}
              className="h-14 px-8 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-muted/60"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={mutation.isPending}
              className="h-14 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-500/20 group transition-all duration-300 active:scale-95"
            >
              {mutation.isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-slate-300 dark:border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{category ? "Save" : "Create Node"}</span>
                </div>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
