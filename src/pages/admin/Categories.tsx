import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import toast from "react-hot-toast";
import {
  createCategory,
  deleteCategory,
  getCategories,
  type Category,
  updateCategory,
} from "../../api/categories";
import CategoryGrid from "../../components/categories/CategoryGrid";
import CategoryFormModal from "../../components/categories/CategoryFormModal";
import DeleteConfirmModal from "../../components/categories/DeleteConfirmModal";
import { Plus, Search } from "lucide-react";
import Loader from "../../components/ui/Loader";

export default function Categories() {
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selected, setSelected] = useState<Category | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [categories, query]);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setModalMode("create");
    setSelected(null);
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setModalMode("edit");
    setSelected(cat);
    setModalOpen(true);
  };

  const openDelete = (cat: Category) => {
    setSelected(cat);
    setDeleteOpen(true);
  };

  const handleSubmit = async (fd: FormData) => {
    try {
      setActionLoading(true);
      if (modalMode === "create") {
        await createCategory(fd);
        toast.success("Category created ✅");
      } else if (selected) {
        await updateCategory(selected._id, fd);
        toast.success("Category updated ✅");
      }
      setModalOpen(false);
      await load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Action failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggle = async (cat: Category, next: boolean) => {
    try {
      setActionLoading(true);
      const fd = new FormData();
      fd.append("isActive", String(next));
      await updateCategory(cat._id, fd);
      toast.success(next ? "Enabled ✅" : "Disabled ✅");
      await load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update status");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    try {
      setActionLoading(true);
      await deleteCategory(selected._id);
      toast.success("Category deleted 🗑️");
      setDeleteOpen(false);
      await load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <AdminLayout>
      {loading ? (
        <Loader />
      ) : (
        <div className="space-y-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                Gaming Categories
              </h2>
              <p className="text-sm md:text-base text-slate-600 mt-1">
                Create and manage device categories displayed on the user booking page
              </p>
            </div>

            <button
              onClick={openCreate}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus size={20} />
              Add Category
            </button>
          </div>

          {/* Search */}
          <div className="bg-white border-2 border-slate-200 rounded-xl p-4 shadow-md">
            <div className="flex items-center gap-3">
              <Search className="text-slate-400" size={20} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search categories by name or description..."
                className="w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-400 font-medium"
              />
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center p-12 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-200 rounded-2xl">
              <div className="w-16 h-16 rounded-full bg-slate-100 mx-auto flex items-center justify-center mb-4">
                <Search className="text-slate-400" size={32} />
              </div>
              <p className="text-slate-900 font-bold text-lg">No categories found</p>
              <p className="text-sm text-slate-600 mt-2">
                {query ? "Try adjusting your search terms" : "Create a category like 'Gaming PCs' or 'PS5' to get started"}
              </p>
            </div>
          ) : (
            <CategoryGrid
              categories={filtered}
              onEdit={openEdit}
              onDelete={openDelete}
              onToggleActive={handleToggle}
            />
          )}

          {/* Modals */}
          <CategoryFormModal
            open={modalOpen}
            mode={modalMode}
            initial={selected}
            loading={actionLoading}
            onClose={() => setModalOpen(false)}
            onSubmit={handleSubmit}
          />

          <DeleteConfirmModal
            open={deleteOpen}
            title={selected?.name || ""}
            loading={actionLoading}
            onClose={() => setDeleteOpen(false)}
            onConfirm={handleDelete}
          />
        </div>
      )}
    </AdminLayout>
  );
}