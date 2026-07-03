import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { api } from '@/services/api';
import { toast } from '@/hooks/use-toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Cpu, Tag, DollarSign, Layers, Settings, Save } from 'lucide-react';

interface CustomPCOptionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  option?: any;
}

export function CustomPCOptionDialog({ open, onOpenChange, option }: CustomPCOptionDialogProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    brand: '',
    estimatedPrice: 0,
    description: '',
    isActive: true,
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.getCategories()
  });

  useEffect(() => {
    if (option) {
      setFormData({
        title: option.title || '',
        category: typeof option.category === 'object' ? (option.category._id || option.category.id) : (option.category || ''),
        brand: option.brand || '',
        estimatedPrice: option.estimatedPrice || 0,
        description: option.description || '',
        isActive: option.isActive ?? true,
      });
    } else {
      setFormData({ title: '', category: '', brand: '', estimatedPrice: 0, description: '', isActive: true });
    }
  }, [option, open]);

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const payload = { ...data, estimatedPrice: Number(data.estimatedPrice) };
      if (option?._id) return api.updateCustomOption(option._id, payload);
      return api.createCustomOption(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-custom-options'] });
      queryClient.invalidateQueries({ queryKey: ['custom-pc-builder'] });
      toast({
        title: option ? '✅ Option Updated' : '✅ Option Created',
        description: `Custom PC option "${formData.title}" has been ${option ? 'updated' : 'created'}.`
      });
      onOpenChange(false);
    },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Failed', description: err.message })
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.category) {
      toast({ variant: 'destructive', title: 'Missing Fields', description: 'Title and Category are required.' });
      return;
    }
    mutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-0 border-border/40 shadow-2xl rounded-[2.5rem] bg-background/90 backdrop-blur-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 rounded-t-[2.5rem]" />

        <DialogHeader className="p-8 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 border border-cyan-500/10">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black tracking-tighter">
                {option ? 'Edit' : 'Add'} <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">PC Option</span>
              </DialogTitle>
              <DialogDescription className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                Custom PC Builder • Part Configuration
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 pt-0 space-y-5">
          {/* Title */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Part Name / Title *</Label>
            <div className="relative group">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-cyan-500 transition-colors" />
              <Input
                placeholder="e.g. Intel Core i7-14700K"
                className="h-14 pl-11 bg-muted/40 border-border/40 focus:ring-2 focus:ring-cyan-500/20 rounded-2xl text-base font-medium"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Category + Brand */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category *</Label>
              <Select value={formData.category} onValueChange={val => setFormData({ ...formData, category: val })} required>
                <SelectTrigger className="h-14 bg-muted/40 border-border/40 rounded-2xl px-4">
                  <Layers className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="e.g. CPU" />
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
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Brand</Label>
              <Input
                placeholder="e.g. Intel, AMD, NVIDIA"
                className="h-14 bg-muted/40 border-border/40 rounded-2xl font-medium"
                value={formData.brand}
                onChange={e => setFormData({ ...formData, brand: e.target.value })}
              />
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Estimated Price (USD)</Label>
            <div className="relative group">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-cyan-500" />
              <Input
                type="number" min="0"
                className="h-14 pl-11 bg-muted/40 border-border/40 rounded-2xl font-bold text-base"
                value={formData.estimatedPrice || ''}
                onChange={e => setFormData({ ...formData, estimatedPrice: parseFloat(e.target.value) || 0 })}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Description / Specs</Label>
            <Textarea
              placeholder="Describe the part specs (cores, clock speed, etc.)..."
              className="min-h-[90px] bg-muted/40 border-border/40 rounded-2xl text-sm font-medium resize-none"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Active Toggle */}
          <div className="flex items-center justify-between p-4 bg-muted/40 border border-border/40 rounded-2xl">
            <div>
              <div className="font-black text-sm">Active in Builder</div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide mt-0.5">
                Must be active to appear in the Custom PC configurator
              </div>
            </div>
            <Switch
              checked={formData.isActive}
              onCheckedChange={v => setFormData({ ...formData, isActive: v })}
            />
          </div>

          <DialogFooter className="gap-3 pt-4 border-t border-border/40">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="h-14 px-8 rounded-2xl font-black text-xs uppercase tracking-widest">Cancel</Button>
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="flex-1 h-14 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-cyan-500/20 active:scale-95 transition-all"
            >
              {mutation.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-slate-300 dark:border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  {option ? 'Update Option' : 'Create Option'}
                </span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
