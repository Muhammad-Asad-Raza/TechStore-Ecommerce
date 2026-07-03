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
import { Package, Tag, DollarSign, Database, Image as ImageIcon, Camera, Info, Save, Layers, X } from "lucide-react";

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: any; // If provided, we're editing
  type?: 'regular' | 'custom-build' | 'prebuild';
}

export function ProductFormDialog({ open, onOpenChange, product, type = 'regular' }: ProductFormDialogProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    category_id: "",
    image_url: "",
    condition: "new",
    listingType: "catalog",
    status: "published",
    discountPercent: 0
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [localFileName, setLocalFileName] = useState("");

  // Fetch categories for the select field
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api.getCategories()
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
    if (product) {
      setFormData({
        name: product.name || "",
        description: product.description || "",
        price: product.price || 0,
        stock: product.stock ?? product.stock_quantity ?? 0,
        category_id: product.category_id || (product.category?._id || product.category?.id || ""),
        image_url: cleanUrl(product.image_url || product.imageUrl || (product.image_urls?.[0] || "")),
        condition: product.condition || "new",
        listingType: product.listingType || "catalog",
        status: product.status || "published",
        discountPercent: product.discountPercent || 0
      });
    } else {
      setFormData({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        category_id: "",
        image_url: "",
        condition: "new",
        listingType: "catalog",
        status: "published",
        discountPercent: 0
      });
    }
  }, [product, open]);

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
      const isEdit = !!(product?.id || product?._id);
      const id = product?.id || product?._id;
      
      // Map fields to match API expectations (both snake_case and camelCase for safety)
      let finalData: any = { 
        ...data,
        category: data.category_id,
        stock: data.stock,
        stock_quantity: data.stock,
        discountPercent: data.discountPercent || 0
      };

      // Handle image URLs (Filtering out local blob URLs)
      const currentImageUrl = data.image_url && !data.image_url.startsWith('blob:') ? data.image_url : "";
      finalData.imageUrl = currentImageUrl;
      finalData.image_url = currentImageUrl;
      finalData.imageUrls = currentImageUrl ? [currentImageUrl] : [];
      finalData.image_urls = currentImageUrl ? [currentImageUrl] : [];
      finalData.images = currentImageUrl ? [currentImageUrl] : [];

      // Upload image if selected
      if (selectedFile) {
        try {
          const uploadRes = await api.uploadImages([selectedFile]);
          // Backend returns { success: true, images: [{ path: "..." }] }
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
            finalData.image_urls = [cleanPath];
            finalData.imageUrls = [cleanPath];
            finalData.images = [cleanPath];
          } else if (uploadRes.success === false) {
            throw new Error(uploadRes.message || "Upload failed on server");
          }
        } catch (error: any) {
          console.error("Image upload failed:", error);
          throw new Error(error.message || "Failed to upload product image.");
        }
      }

      if (type === 'custom-build' || type === 'prebuild') {
        // Prebuilds often use a separate endpoint or structure
        // but for components in simple products, we use custom-build
      }

      if (type === 'custom-build') {
        if (isEdit) return api.updateCustomBuildProduct(id, finalData);
        return api.createCustomBuildProduct(finalData);
      }
      
      if (isEdit) return api.updateProduct(id, finalData);
      return api.createProduct(finalData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["customBuildProducts"] });
      toast({
        title: product ? "Product Updated" : "Product Created",
        description: `Successfully ${product ? "updated" : "created"} ${formData.name}.`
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    mutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px] p-0 border-border/40 shadow-2xl rounded-[2.5rem] bg-background/80 backdrop-blur-2xl max-h-[96vh] overflow-y-auto custom-scrollbar">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />
        
        <DialogHeader className="p-8 pb-4">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 flex items-center justify-center text-blue-600 border border-blue-500/10">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black tracking-tighter">
                {product ? "Edit" : "Add"} <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Product</span>
              </DialogTitle>
              <DialogDescription className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                Enter the details for the product. Click save when you're done.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
          <div className="grid grid-cols-1 gap-5">
            {/* Product Name */}
            <div className="space-y-2">
              <Label htmlFor="product-name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Product Name</Label>
              <div className="relative group">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                <Input
                  id="product-name"
                  placeholder="e.g. NVIDIA GeForce RTX 5090 Ti"
                  className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-base font-medium transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Price, Stock & Discount Row */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Price ($)</Label>
                <div className="relative group">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="1999.99"
                    className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-xs font-bold transition-all"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Inventory</Label>
                <div className="relative group">
                  <Database className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                  <Input
                    id="stock"
                    type="number"
                    placeholder="15"
                    className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-xs font-bold transition-all"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="discount" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Discount %</Label>
                <div className="relative group">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                  <Input
                    id="discount"
                    type="number"
                    placeholder="10"
                    className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-xs font-bold transition-all"
                    value={formData.discountPercent}
                    onChange={(e) => setFormData({ ...formData, discountPercent: parseInt(e.target.value) })}
                  />
                </div>
              </div>
            </div>

            {/* Enumerations Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Condition</Label>
                <Select value={formData.condition} onValueChange={(val) => setFormData({...formData, condition: val})}>
                  <SelectTrigger className="h-14 bg-muted/40 border-border/40 rounded-2xl px-5">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="used">Used</SelectItem>
                    <SelectItem value="refurbished">Refurbished</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Listing Area</Label>
                <Select value={formData.listingType} onValueChange={(val) => setFormData({...formData, listingType: val})}>
                  <SelectTrigger className="h-14 bg-muted/40 border-border/40 rounded-2xl px-5">
                    <SelectValue placeholder="Select area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="catalog">Official Catalog</SelectItem>
                    <SelectItem value="marketplace">Marketplace Feed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
               <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Publication Status</Label>
                <Select value={formData.status} onValueChange={(val) => setFormData({...formData, status: val})}>
                  <SelectTrigger className="h-14 bg-muted/40 border-border/40 rounded-2xl px-5">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="published">Published (Live)</SelectItem>
                    <SelectItem value="draft">Draft (Hidden)</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Category Selection */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category</Label>
              <Select 
                value={formData.category_id} 
                onValueChange={(val) => setFormData({ ...formData, category_id: val })}
                required
              >
                <SelectTrigger id="category" className="h-14 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl px-5 transition-all">
                  <SelectValue placeholder="Select target category" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border/40 shadow-2xl backdrop-blur-xl bg-background/95">
                  {categories.map((c: any) => (
                    <SelectItem key={c.id || c._id} value={c.id || c._id} className="rounded-xl focus:bg-blue-50 focus:text-blue-600 font-medium my-1">
                      <div className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 opacity-50" />
                        {c.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="product-description" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Description (Optional)</Label>
              <div className="relative group">
                <Info className="absolute left-4 top-4 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                <Textarea
                  id="product-description"
                  placeholder="Technical specs, performance details, and features..."
                  className="min-h-[100px] pl-11 pt-3.5 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-base font-medium resize-none transition-all"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>

            {/* Image URL & Preview Section */}
            <div className="space-y-4">
              <Label htmlFor="image-url" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Product Visual</Label>
              
              {/* Real-time Preview Card */}
              {formData.image_url && (
                <div className="relative group rounded-[2rem] overflow-hidden border-2 border-blue-500/10 bg-blue-500/5 p-1.5 transition-all animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-muted/20">
                    <img 
                      src={formData.image_url.startsWith('blob:') ? formData.image_url : api.getImageUrl(formData.image_url)} 
                      alt="Preview" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.opacity = '0.3';
                      }}
                    />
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
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 flex gap-2 pointer-events-none">
                    <div className="px-2.5 py-1 bg-blue-600/90 backdrop-blur-md rounded-lg text-[8px] font-black text-white uppercase tracking-tighter shadow-lg pointer-events-auto">
                      {localFileName ? `System File: ${localFileName}` : 'Remote Link'}
                    </div>
                  </div>
                </div>
              )}

              {/* Input Controls - Always Visible */}
              <div className="flex gap-3">
                <div className="relative group flex-1">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                  <Input
                    id="image-url"
                    placeholder="Paste image URL or upload below..."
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
                    id="local-image"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <Label 
                    htmlFor="local-image"
                    className="h-14 w-14 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-2xl cursor-pointer shadow-lg shadow-blue-500/20 transition-all active:scale-95 group"
                    title="Upload from computer"
                  >
                    <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </Label>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-3 pt-6 sm:justify-end">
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
                  <span>Saving...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{product ? "Update Product" : "Add Product"}</span>
                </div>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
