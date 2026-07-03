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
import { Monitor, Tag, DollarSign, Layers, Cpu, HardDrive, Cpu as Gpu, Layout, Save, X, Plus, Trash2, Camera, Image as ImageIcon, Package } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface PrebuildFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prebuild?: any; // If provided, we're editing
}

export function PrebuildFormDialog({ open, onOpenChange, prebuild }: PrebuildFormDialogProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: 0 as number | string,
    discountPercent: 0 as number | string,
    stock: 5 as number | string,
    category_id: "",
    components: [] as any[],
    listingType: "catalog",
    status: "published",
    is_active: true,
    image_url: ""
  });

  const [newCompData, setNewCompData] = useState({
    category: "",
    label: "",
    product: "",
    quantity: 1,
    unitPrice: 0
  });

  const [localFileName, setLocalFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // Fetch categories for components
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api.getCategories()
  });

  // Fetch products for components selection (optional but helpful)
  const { data: allProducts = [] } = useQuery({
    queryKey: ["all-products-simple"],
    queryFn: async () => {
      const res = await api.getProducts({ limit: 100 });
      return res.products || [];
    }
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

  useEffect(() => {
    if (prebuild) {
      setFormData({
        title: prebuild.title || prebuild.name || "",
        description: prebuild.description || "",
        price: prebuild.price || 0,
        discountPercent: prebuild.discountPercent || 0,
        stock: prebuild.stock || 5,
        category_id: prebuild.category_id || (typeof prebuild.category === 'string' ? prebuild.category : prebuild.category?._id) || "",
        components: Array.isArray(prebuild.components) ? [...prebuild.components] : [],
        listingType: prebuild.listingType || "catalog",
        status: prebuild.status || "published",
        is_active: prebuild.is_active ?? true,
        image_url: cleanUrl(prebuild.image_url || prebuild.imageUrl || (prebuild.imageUrls?.[0]) || "")
      });
    } else {
      setFormData({
        title: "",
        description: "",
        price: 0,
        discountPercent: 0,
        stock: 5,
        category_id: "",
        components: [],
        listingType: "catalog",
        status: "published",
        is_active: true,
        image_url: ""
      });
    }
  }, [prebuild, open]);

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

  const addComponent = () => {
    if (newCompData.label && newCompData.category) {
      setFormData({
        ...formData,
        components: [...formData.components, { ...newCompData }]
      });
      setNewCompData({
        category: "",
        label: "",
        product: "",
        quantity: 1,
        unitPrice: 0
      });
    } else {
      toast({
        variant: "destructive",
        title: "Incomplete Data",
        description: "Please provide at least a label and category for the component."
      });
    }
  };

  const removeComponent = (index: number) => {
    const updated = [...formData.components];
    updated.splice(index, 1);
    setFormData({ ...formData, components: updated });
  };

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      const isEdit = !!(prebuild?.id || prebuild?._id);
      const id = prebuild?.id || prebuild?._id;
      let finalData = {
        ...data,
        name: data.title,
        title: data.title,
        price: Number(data.price) || 0,
        discountPercent: Number(data.discountPercent) || 0,
        stock: Number(data.stock) || 0,
        category: data.category_id || data.category,
        // Map components to ensure IDs are strings if they were objects
        components: data.components.map((c: any) => ({
          ...c,
          category: typeof c.category === 'object' ? c.category._id : c.category,
          product: typeof c.product === 'object' ? c.product._id : (c.product || undefined)
        }))
      };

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
            finalData.images = [cleanPath];
            finalData.imageUrls = [cleanPath];
            finalData.imageUrl = cleanPath;
          }
        } catch (error: any) {
          console.error("Prebuild image upload failed:", error);
        }
      }

      if (isEdit) return api.updatePrebuild(id, finalData);
      return api.createPrebuild(finalData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["prebuilds"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast({
        title: prebuild ? "Pre-build Updated" : "Pre-build Created",
        description: `Successfully ${prebuild ? "updated" : "created"} ${formData.title}.`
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    mutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] p-0 border-border/40 shadow-2xl rounded-[2.5rem] bg-background/80 backdrop-blur-2xl max-h-[96vh] overflow-y-auto custom-scrollbar">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600" />
        
        <DialogHeader className="p-8 pb-4">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600/10 to-teal-600/10 flex items-center justify-center text-emerald-600 border border-emerald-500/10">
              <Monitor className="w-6 h-6" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black tracking-tighter">
                {prebuild ? "Modify" : "Add"} <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">Pre-build</span>
              </DialogTitle>
              <DialogDescription className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                Configure professional gaming rigs and workstations.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Basic Info Column */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Pre-build Title</Label>
                <div className="relative group">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-emerald-500 transition-colors" />
                  <Input
                    className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl text-base font-medium transition-all"
                    placeholder="e.g. TechStore Gaming Beast v2"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
              </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Base Price</Label>
                    <div className="relative group">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-emerald-500 transition-colors" />
                      <Input
                        type="number"
                        className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl text-base font-medium transition-all"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value === "" ? "" : parseFloat(e.target.value) })}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Discount (%)</Label>
                    <div className="relative group">
                      <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-emerald-500 transition-colors" />
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl text-base font-medium transition-all"
                        placeholder="0"
                        value={formData.discountPercent}
                        onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value === "" ? "" : parseFloat(e.target.value) })}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Stock Level</Label>
                    <div className="relative group">
                      <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-emerald-500 transition-colors" />
                      <Input
                        type="number"
                        className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl text-base font-medium transition-all"
                        placeholder="5"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: e.target.value === "" ? "" : parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Status</Label>
                    <div className="flex items-center justify-between p-4 bg-muted/40 border border-border/40 rounded-2xl h-14">
                      <span className="text-sm font-bold uppercase tracking-tighter text-muted-foreground">Active</span>
                      <Switch 
                        checked={formData.is_active} 
                        onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                      />
                    </div>
                  </div>
                </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category</Label>
                <Select 
                  value={formData.category_id} 
                  onValueChange={(val) => setFormData({ ...formData, category_id: val })}
                  required
                >
                  <SelectTrigger className="h-14 bg-muted/40 border-border/40 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl px-5 transition-all">
                    <SelectValue placeholder="Select segment" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-border/40 shadow-2xl backdrop-blur-xl bg-background/95">
                    {categories.map((c: any) => (
                      <SelectItem key={c.id || c._id} value={c.id || c._id} className="rounded-xl focus:bg-emerald-50 focus:text-emerald-600 font-medium my-1">
                        <div className="flex items-center gap-2">
                          <Layers className="w-3.5 h-3.5 opacity-50" />
                          {c.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Description</Label>
                <Textarea
                  className="min-h-[120px] bg-muted/40 border-border/40 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl text-base font-medium resize-none transition-all"
                  placeholder="Enter the description for this pre-build..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>

            {/* Technical Specs Column */}
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border border-emerald-500/10 rounded-[2rem] space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 flex items-center gap-2">
                  <Layout className="w-3 h-3" /> Pre-build Components
                </h3>
                
                {/* Component Adder */}
                <div className="space-y-3 p-4 bg-background/50 rounded-2xl border border-emerald-500/10">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-[9px] font-black uppercase opacity-50 ml-1">Label</Label>
                      <Input 
                        placeholder="e.g. CPU" 
                        value={newCompData.label}
                        onChange={(e) => setNewCompData({...newCompData, label: e.target.value})}
                        className="h-9 text-xs rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[9px] font-black uppercase opacity-50 ml-1">Category</Label>
                      <Select 
                        value={newCompData.category}
                        onValueChange={(val) => setNewCompData({...newCompData, category: val})}
                      >
                        <SelectTrigger className="h-9 text-xs rounded-xl">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((c: any) => (
                            <SelectItem key={c.id || c._id} value={c.id || c._id}>{c.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-[9px] font-black uppercase opacity-50 ml-1">Linked Product</Label>
                      <Select 
                        value={newCompData.product}
                        onValueChange={(val) => {
                          const p = allProducts.find((item: any) => (item.id || item._id) === val);
                          setNewCompData({
                            ...newCompData, 
                            product: val,
                            unitPrice: p?.price || 0
                          });
                        }}
                      >
                        <SelectTrigger className="h-9 text-xs rounded-xl">
                          <SelectValue placeholder="Optional" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None (Custom)</SelectItem>
                          {allProducts.map((p: any) => (
                            <SelectItem key={p.id || p._id} value={p.id || p._id}>{p.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[9px] font-black uppercase opacity-50 ml-1">Price / Qty</Label>
                      <div className="flex gap-2">
                        <Input 
                          type="number"
                          placeholder="$"
                          value={newCompData.unitPrice}
                          onChange={(e) => setNewCompData({...newCompData, unitPrice: parseFloat(e.target.value)})}
                          className="h-9 text-xs rounded-xl"
                        />
                        <Button 
                          type="button"
                          onClick={addComponent}
                          className="h-9 w-9 p-0 rounded-xl bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-500/20"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                  {formData.components.map((comp, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center justify-between p-3 bg-emerald-500/5 text-emerald-700 rounded-xl text-[10px] font-bold border border-emerald-500/10 group"
                    >
                      <div className="flex flex-col">
                        <span className="text-emerald-600 uppercase tracking-tighter">{comp.label}</span>
                        <span className="text-[9px] opacity-60">
                          {comp.unitPrice ? `$${comp.unitPrice} × ${comp.quantity || 1}` : 'No price set'}
                        </span>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => removeComponent(idx)}
                        className="p-1 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-emerald-400 group-hover:text-red-500" />
                      </button>
                    </div>
                  ))}
                  {formData.components.length === 0 && (
                    <div className="text-center py-6 border-2 border-dashed border-emerald-500/10 rounded-2xl">
                      <p className="text-[10px] text-muted-foreground italic font-medium">No components added yet.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Image Visualizer */}
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Product Visual</Label>
                
                {formData.image_url && (
                  <div className="relative group rounded-[2rem] overflow-hidden border-2 border-emerald-500/10 bg-emerald-500/5 p-1.5 transition-all mb-4">
                    <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-muted/20">
                      <img src={formData.image_url.startsWith('blob:') ? formData.image_url : api.getImageUrl(formData.image_url)} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="h-10 w-10 rounded-xl shadow-2xl"
                          onClick={() => {
                            setFormData({ ...formData, image_url: "" });
                            setLocalFileName("");
                            setSelectedFile(null);
                          }}
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 flex gap-2 pointer-events-none">
                      <div className="px-2.5 py-1 bg-emerald-600/90 backdrop-blur-md rounded-lg text-[8px] font-black text-white uppercase tracking-tighter shadow-lg pointer-events-auto">
                        {localFileName ? `System File: ${localFileName}` : 'Remote Link'}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <div className="relative group flex-1">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-emerald-500 transition-colors" />
                    <Input
                      placeholder="Paste image link..."
                      className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl text-base font-medium transition-all"
                      value={localFileName || formData.image_url}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, image_url: val });
                        if (val !== localFileName) setLocalFileName("");
                      }}
                    />
                  </div>
                  <div className="relative">
                    <input type="file" id="prebuild-image" accept="image/*" className="hidden" onChange={handleFileChange} />
                    <Label 
                      htmlFor="prebuild-image"
                      className="h-14 w-14 flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl cursor-pointer shadow-lg shadow-emerald-500/20 transition-all active:scale-95 group"
                    >
                      <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-3 pt-6 sm:justify-end border-t border-border/40">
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
              className="h-14 px-10 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-500/20 group transition-all duration-300 active:scale-95"
            >
              {mutation.isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-slate-300 dark:border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Saving...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{prebuild ? "Update Pre-build" : "Save Pre-build"}</span>
                </div>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
