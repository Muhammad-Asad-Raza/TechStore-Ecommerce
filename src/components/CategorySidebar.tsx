import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Cpu, HardDrive, Monitor, CircuitBoard,
  ChevronRight, ChevronDown, Zap, Box, Fan, Layers,
  Wifi, Keyboard, MemoryStick, LayoutGrid, Trash2, Edit3, Plus, AlertCircle
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { CategoryFormDialog } from './admin/CategoryFormDialog';
import { toast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface CategorySidebarProps {
  selectedCategory: string | null;
  onCategorySelect: (categoryId: string | null) => void;
}

const CategorySidebar = ({ selectedCategory, onCategorySelect }: CategorySidebarProps) => {
  const { isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [selectedCategoryForDelete, setSelectedCategoryForDelete] = useState<any>(null);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.getCategories()
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast({ title: "Category Deleted", description: "Successfully removed category." });
    },
    onError: (err: any) => {
      toast({ variant: "destructive", title: "Action Failed", description: err.message });
    }
  });

  const parentIdsWithChildren = new Set<string>(
    categories.filter((c: any) => c.parent_id).map((c: any) => String(c.parent_id))
  );
  const [expandedParents, setExpandedParents] = useState<Set<string>>(parentIdsWithChildren);

  const getIconForCategory = (categoryName: string) => {
    const name = categoryName.toLowerCase();
    if (name.includes('processor') || name.includes('cpu')) return <Cpu className="w-4 h-4" />;
    if (name.includes('graphics') || name.includes('gpu')) return <Monitor className="w-4 h-4" />;
    if (name.includes('motherboard')) return <CircuitBoard className="w-4 h-4" />;
    if (name.includes('ram') || name.includes('memory')) return <MemoryStick className="w-4 h-4" />;
    if (name.includes('storage') || name.includes('ssd') || name.includes('hdd')) return <HardDrive className="w-4 h-4" />;
    if (name.includes('power') || name.includes('psu')) return <Zap className="w-4 h-4" />;
    if (name.includes('case')) return <Box className="w-4 h-4" />;
    if (name.includes('cooling') || name.includes('fan')) return <Fan className="w-4 h-4" />;
    if (name.includes('build') || name.includes('computer')) return <Layers className="w-4 h-4" />;
    if (name.includes('monitor') || name.includes('display')) return <Monitor className="w-4 h-4" />;
    if (name.includes('peripheral') || name.includes('keyboard') || name.includes('mouse')) return <Keyboard className="w-4 h-4" />;
    if (name.includes('network') || name.includes('wifi') || name.includes('router')) return <Wifi className="w-4 h-4" />;
    return <Cpu className="w-4 h-4" />;
  };

  const parentCategories = categories.filter((c: any) => !c.parent_id);
  const getChildren = (parentId: string): any[] =>
    categories.filter((c: any) => c.parent_id === parentId);

  const toggleExpand = (parentId: string) => {
    setExpandedParents(prev => {
      const next = new Set(prev);
      if (next.has(parentId)) next.delete(parentId);
      else next.add(parentId);
      return next;
    });
  };

  const isChildSelected = (parentId: string): boolean =>
    categories.some(c => c.parent_id === parentId && c.id === selectedCategory);

  return (
    <Card className="overflow-hidden border-slate-200 dark:border-white/10 bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl shadow-2xl rounded-[2.5rem]">
      <CardHeader className="pb-4 bg-gradient-to-r from-violet-600/10 to-indigo-600/10 border-b border-slate-200 dark:border-white/5">
        <CardTitle className="text-[10px] font-black flex items-center justify-between tracking-[0.2em] uppercase text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span>Categories</span>
            <Badge variant="secondary" className="font-medium text-xs rounded-md">
              {categories.length}
            </Badge>
          </div>
          {isAdmin && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 bg-violet-600/10 text-violet-400 hover:bg-violet-600/20 rounded-xl shadow-inner transition-all"
              onClick={() => {
                setEditingCategory(null);
                setIsDialogOpen(true);
              }}
            >
              <Plus className="w-4 h-4" />
            </Button>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-2">
        <div className="space-y-0.5">
          {/* All Categories */}
          <Button
            variant={selectedCategory === null ? 'default' : 'ghost'}
            size="sm"
            className={`w-full justify-start h-11 text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all duration-500 ${
              selectedCategory === null
                ? 'bg-violet-600 text-white shadow-[0_5px_15px_rgba(139,92,246,0.3)] hover:bg-violet-700'
                : 'text-slate-600 dark:text-slate-500 hover:text-violet-600 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/5'
            }`}
            onClick={() => onCategorySelect(null)}
          >
            <LayoutGrid className="w-4 h-4 mr-3 flex-shrink-0" />
            All Categories
          </Button>

          {/* Divider */}
          <div className="h-px bg-border/50 my-2" />

          {/* Category List */}
          {parentCategories.map((parent) => {
            const children = getChildren(parent.id);
            const isParent = children.length > 0;
            const isExpanded = expandedParents.has(parent.id);
            const childIsActive = isChildSelected(parent.id);

            if (isParent) {
              return (
                <div key={parent.id} className="space-y-0.5">
                  <Button
                    variant={childIsActive ? 'secondary' : 'ghost'}
                    size="sm"
                    className="w-full justify-between h-11 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-slate-100/80 dark:bg-white/5 transition-all duration-300"
                    onClick={() => toggleExpand(parent.id)}
                  >
                    <span className="flex items-center min-w-0 flex-1">
                      <span className="text-violet-500 flex-shrink-0">{getIconForCategory(parent.name)}</span>
                      <span className="ml-3 truncate text-slate-800 dark:text-white group-hover:text-violet-600 dark:group-hover:text-white transition-colors">{parent.name}</span>
                    </span>
                    <span className="flex items-center gap-1 flex-shrink-0 ml-2">
                      <Badge variant="outline" className="h-5 px-1.5 text-[10px] font-medium rounded-md border-border/50 bg-background/50">
                        {children.length}
                      </Badge>
                        <div className="flex gap-0.5" onClick={(e) => e.stopPropagation()}>
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8 border-violet-500/20 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:text-white transition-all shadow-inner rounded-xl"
                            onClick={() => {
                              setEditingCategory(parent);
                              setIsDialogOpen(true);
                            }}
                          >
                            <Edit3 className="w-4 h-4" />
                          </Button>
                        </div>
                      {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground transition-transform duration-200" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground transition-transform duration-200" />
                      )}
                    </span>
                  </Button>

                  {/* Children */}
                  <div
                    className={`ml-3 pl-3 border-l-2 space-y-0.5 overflow-hidden transition-all duration-300 ${
                      isExpanded
                        ? 'max-h-[500px] opacity-100 border-blue-500/30'
                        : 'max-h-0 opacity-0 border-transparent'
                    }`}
                  >
                    {children.map((child: any) => (
                      <div key={child.id} className="flex items-center group/item gap-1">
                        <Button
                          variant={selectedCategory === child.id ? 'default' : 'ghost'}
                          size="sm"
                          className={`flex-1 justify-start h-10 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all duration-500 pl-4 ${
                            selectedCategory === child.id
                              ? 'bg-violet-600/20 text-violet-400 border border-violet-500/30'
                              : 'text-slate-500 dark:text-slate-300 hover:text-violet-600 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/5'
                          }`}
                          onClick={() => onCategorySelect(child.id)}
                        >
                          <span className={selectedCategory === child.id ? 'text-violet-400' : 'text-violet-500/50'}>{getIconForCategory(child.name)}</span>
                          <span className="ml-3 truncate text-slate-600 dark:text-slate-300 group-hover:text-violet-600 dark:group-hover:text-white transition-colors">{child.name}</span>
                        </Button>
                        {isAdmin && (
                          <div className="flex gap-0.5 opacity-0 group-hover/item:opacity-100 transition-all">
                            <Button 
                              variant="outline" 
                              size="icon" 
                              className="h-8 w-8 border-violet-500/20 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:text-white transition-all rounded-xl"
                              onClick={() => {
                                setEditingCategory(child);
                                setIsDialogOpen(true);
                              }}
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-all rounded-xl"
                              onClick={() => {
                                setSelectedCategoryForDelete(child);
                                setIsDeleteAlertOpen(true);
                              }}
                              disabled={deleteMutation.isPending}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            } else {
              return (
                <div key={parent.id} className="flex items-center group/item gap-1">
                  <Button
                    variant={selectedCategory === parent.id ? 'default' : 'ghost'}
                    size="sm"
                    className={`flex-1 justify-start h-11 text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all duration-500 px-4 ${
                      selectedCategory === parent.id
                        ? 'bg-violet-600 text-white shadow-[0_5px_15px_rgba(139,92,246,0.2)] hover:bg-violet-700'
                        : 'text-slate-600 dark:text-slate-500 hover:text-violet-600 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/5'
                    }`}
                    onClick={() => onCategorySelect(parent.id)}
                  >
                    <span className={`${selectedCategory === parent.id ? 'text-white' : 'text-violet-500'} flex-shrink-0`}>{getIconForCategory(parent.name)}</span>
                    <span className="ml-3 truncate">{parent.name}</span>
                  </Button>
                  {isAdmin && (
                    <div className="flex gap-1 opacity-0 group-hover/item:opacity-100 transition-all">
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-8 w-8 border-violet-500/20 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:text-white transition-all rounded-xl"
                        onClick={() => {
                          setEditingCategory(parent);
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-all rounded-xl"
                        onClick={() => {
                          setSelectedCategoryForDelete(parent);
                          setIsDeleteAlertOpen(true);
                        }}
                        disabled={deleteMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              );
            }
          })}
        </div>
      </CardContent>
      <CategoryFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        category={editingCategory}
      />
      {/* VIP Delete Confirmation */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent className="rounded-[2.5rem] border-border/40 bg-background/80 backdrop-blur-2xl shadow-2xl p-0 overflow-hidden">
          <div className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div>
                <AlertDialogTitle className="text-2xl font-black tracking-tighter">Delete <span className="text-red-500">Category</span></AlertDialogTitle>
                <AlertDialogDescription className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                  This action cannot be undone
                </AlertDialogDescription>
              </div>
            </div>
            
            <p className="text-muted-foreground font-medium mb-2">
              Confirm delete of <span className="text-foreground font-black">"{selectedCategoryForDelete?.name}"</span> and all items inside it?
            </p>
            <p className="text-xs text-red-500/60 font-medium">
              This will permanently remove this category. All associated items may lose their category reference.
            </p>
          </div>
          
          <AlertDialogFooter className="bg-muted/30 p-6 flex items-center gap-3">
            <AlertDialogCancel className="h-12 px-6 rounded-xl border-border/60 font-bold bg-transparent text-xs uppercase tracking-widest">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => {
                if (selectedCategoryForDelete) {
                  deleteMutation.mutate(selectedCategoryForDelete.id || selectedCategoryForDelete._id);
                }
              }}
              className="h-12 px-8 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-red-500/20"
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};

export default CategorySidebar;