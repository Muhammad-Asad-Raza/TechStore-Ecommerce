import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { api } from '@/services/api';
import { toast } from '@/hooks/use-toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { 
  Store, Tag, DollarSign, Package, Camera, 
  Info, Clock, CheckCircle2, ImageIcon, Layers,
  Save, X
} from 'lucide-react';

interface SellProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SellProductDialog({ open, onOpenChange }: SellProductDialogProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    stock: 1,
    category: '',
    condition: 'used',
    brand: '',
    modelNumber: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [localFileName, setLocalFileName] = useState('');

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.getCategories()
  });

  const handleReset = () => {
    setFormData({ name: '', description: '', price: 0, stock: 1, category: '', condition: 'used', brand: '', modelNumber: '' });
    setSelectedFile(null);
    setPreviewUrl('');
    setLocalFileName('');
  };

  useEffect(() => {
    if (!open) handleReset();
  }, [open]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setLocalFileName(file.name);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      // Step 1: Upload image if selected
      let imageUrls: string[] = [];
      if (selectedFile) {
        try {
          const uploadRes = await api.uploadImages([selectedFile]);
          if (Array.isArray(uploadRes.images)) {
            imageUrls = uploadRes.images.map((img: any) => img.url || img.path || img);
          }
        } catch (err) {
          console.error('Image upload failed, continuing without image:', err);
        }
      }

      // Step 2: Create product — backend forces listingType=marketplace + status=pending for users
      const payload: any = {
        ...data,
        price: Number(data.price),
        stock: Number(data.stock) || 1,
        // Backend overrides listingType to marketplace for user posts
        listingType: 'marketplace',
      };

      if (imageUrls.length > 0) {
        payload.imageUrls = imageUrls;
        payload.imageUrl = imageUrls[0];
      }

      const response = await fetch('https://droptechwebsiteapi.droptech.io/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(() => {
            const user = localStorage.getItem('droptech_user');
            if (user) {
              const parsed = JSON.parse(user);
              if (parsed.token) return { 'Authorization': `Bearer ${parsed.token}` };
            }
            return {};
          })()
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Failed to create listing');
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketplace-feed'] });
      queryClient.invalidateQueries({ queryKey: ['user-inventory'] });
      queryClient.invalidateQueries({ queryKey: ['user-dashboard'] });
      toast({
        title: '🎉 Listing Submitted!',
        description: 'Your item has been submitted for admin review. You\'ll see it in your inventory once approved.',
      });
      onOpenChange(false);
    },
    onError: (err: any) => {
      toast({ variant: 'destructive', title: 'Submission Failed', description: err.message });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.price) {
      toast({ variant: 'destructive', title: 'Missing Fields', description: 'Name, Category, and Price are required.' });
      return;
    }
    mutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[640px] p-0 border-border/40 shadow-2xl rounded-[2.5rem] bg-background/90 backdrop-blur-2xl max-h-[92vh] overflow-y-auto custom-scrollbar">
        {/* Gradient top bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-t-[2.5rem]" />

        <DialogHeader className="p-8 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 border border-blue-500/10">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black tracking-tighter">
                List <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Your Item</span>
              </DialogTitle>
              <DialogDescription className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                Marketplace • Peer-to-Peer
              </DialogDescription>
            </div>
          </div>

          {/* Status Notice */}
          <div className="mt-4 flex items-start gap-3 p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
            <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Pending Admin Review</p>
              <p className="text-[11px] text-muted-foreground font-medium leading-relaxed">
                Your listing will be reviewed by our team before going live. Approved items appear in the public marketplace. 
                Track status in your <strong>Profile → My Listings</strong>.
              </p>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-6">
          {/* Product Name */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Product Name *</Label>
            <div className="relative group">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
              <Input
                placeholder="e.g. NVIDIA RTX 3080 10GB - Used, Great Condition"
                className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-blue-500/20 rounded-2xl text-base font-medium transition-all"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Category + Condition */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category *</Label>
              <Select value={formData.category} onValueChange={val => setFormData({ ...formData, category: val })} required>
                <SelectTrigger className="h-14 bg-muted/40 border-border/40 rounded-2xl px-4">
                  <Layers className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border/40">
                  {categories.map((c: any) => (
                    <SelectItem key={c.id || c._id} value={c.id || c._id} className="rounded-xl font-medium">
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Condition *</Label>
              <Select value={formData.condition} onValueChange={val => setFormData({ ...formData, condition: val })}>
                <SelectTrigger className="h-14 bg-muted/40 border-border/40 rounded-2xl px-4">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border/40">
                  <SelectItem value="used" className="rounded-xl font-medium">Used</SelectItem>
                  <SelectItem value="refurbished" className="rounded-xl font-medium">Refurbished</SelectItem>
                  <SelectItem value="new" className="rounded-xl font-medium">Like New</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Price + Stock + Brand */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Price (USD) *</Label>
              <div className="relative group">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500" />
                <Input
                  type="number" min="1"
                  placeholder="0.00"
                  className="h-14 pl-10 bg-muted/40 border-border/40 rounded-2xl font-bold"
                  value={formData.price || ''}
                  onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Qty / Stock</Label>
              <div className="relative group">
                <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number" min="1"
                  className="h-14 pl-10 bg-muted/40 border-border/40 rounded-2xl font-bold"
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) || 1 })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Brand</Label>
              <Input
                placeholder="e.g. NVIDIA"
                className="h-14 bg-muted/40 border-border/40 rounded-2xl font-medium"
                value={formData.brand}
                onChange={e => setFormData({ ...formData, brand: e.target.value })}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Description *</Label>
            <Textarea
              placeholder="Describe the condition, specs, reason for selling, and any issues..."
              className="min-h-[110px] bg-muted/40 border-border/40 rounded-2xl text-sm font-medium resize-none focus:ring-2 focus:ring-blue-500/20"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Product Image</Label>
            {previewUrl && (
              <div className="relative rounded-2xl overflow-hidden border border-border/40 bg-muted/20 mb-3">
                <img src={previewUrl} alt="Preview" className="w-full h-48 object-cover" />
                <button
                  type="button"
                  onClick={() => { setPreviewUrl(''); setSelectedFile(null); setLocalFileName(''); }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-500/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-3">
                  <Badge className="bg-blue-600/90 text-white border-0 text-[9px] font-black">
                    {localFileName}
                  </Badge>
                </div>
              </div>
            )}
            <div className="flex gap-3 items-center">
              <div className="relative flex-1">
                <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  readOnly
                  placeholder={localFileName || "Click camera to upload..."}
                  className="h-12 pl-11 bg-muted/40 border-border/40 rounded-2xl text-sm cursor-pointer"
                  onClick={() => document.getElementById('sell-product-image')?.click()}
                />
              </div>
              <input type="file" id="sell-product-image" accept="image/*" className="hidden" onChange={handleFileChange} />
              <Label
                htmlFor="sell-product-image"
                className="h-12 w-12 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-2xl cursor-pointer shadow-lg shadow-blue-500/20 transition-all active:scale-95"
              >
                <Camera className="w-5 h-5" />
              </Label>
            </div>
          </div>

          <DialogFooter className="gap-3 pt-4 border-t border-border/40">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="h-14 px-8 rounded-2xl font-black text-xs uppercase tracking-widest">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
            >
              {mutation.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-slate-300 dark:border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Submit for Review
                </span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
