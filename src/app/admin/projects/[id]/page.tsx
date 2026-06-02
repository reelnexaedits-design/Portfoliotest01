"use client";
export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { doc, getDoc, updateDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { toast } from "sonner";
import { slugify, cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/data";
import type { Project } from "@/types";

const CATEGORIES = ["ui-ux", "branding", "fullstack", "mobile", "web-design", "web-development"];

export default function EditProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [form, setForm] = useState({
    title: "", description: "", longDescription: "", category: "ui-ux",
    tags: "", techStack: "", client: "", year: new Date().getFullYear().toString(),
    liveUrl: "", githubUrl: "", featured: false, status: "draft" as "draft" | "published",
    coverImage: "",
  });

  // Load project — try Firestore first, fallback to static data
  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const snap = await getDoc(doc(db, "projects", id));
        if (snap.exists()) {
          const data = snap.data() as Project;
          setForm({
            title: data.title || "",
            description: data.description || "",
            longDescription: data.longDescription || "",
            category: data.category || "ui-ux",
            tags: (data.tags || []).join(", "),
            techStack: (data.techStack || []).join(", "),
            client: data.client || "",
            year: String(data.year || new Date().getFullYear()),
            liveUrl: data.liveUrl || "",
            githubUrl: data.githubUrl || "",
            featured: data.featured || false,
            status: data.status || "draft",
            coverImage: data.coverImage || "",
          });
          setImagePreview(data.coverImage || "");
          return;
        }
      } catch { /* Firestore unavailable */ }

      // Fallback: static PROJECTS array
      const staticProject = PROJECTS.find((p) => p.id === id);
      if (staticProject) {
        setForm({
          title: staticProject.title,
          description: staticProject.description,
          longDescription: staticProject.longDescription || "",
          category: staticProject.category,
          tags: staticProject.tags.join(", "),
          techStack: (staticProject.techStack || []).join(", "),
          client: staticProject.client || "",
          year: String(staticProject.year || new Date().getFullYear()),
          liveUrl: staticProject.liveUrl || "",
          githubUrl: staticProject.githubUrl || "",
          featured: staticProject.featured,
          status: staticProject.status,
          coverImage: staticProject.coverImage,
        });
        setImagePreview(staticProject.coverImage);
      }
    };
    load();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setLoading(true);
    try {
      let coverImage = form.coverImage;
      if (imageFile) {
        const storageRef = ref(storage, `projects/${Date.now()}_${imageFile.name}`);
        await uploadBytes(storageRef, imageFile);
        coverImage = await getDownloadURL(storageRef);
      }

      await updateDoc(doc(db, "projects", id), {
        ...form,
        slug: slugify(form.title),
        coverImage,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean),
        year: parseInt(form.year),
        updatedAt: serverTimestamp(),
      });

      toast.success("Project updated!");
      router.push("/admin/projects");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update project.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !confirm("Permanently delete this project? This cannot be undone.")) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, "projects", id));
      toast.success("Project deleted");
      router.push("/admin/projects");
    } catch {
      toast.error("Failed to delete project");
      setDeleting(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/projects"
            className="w-9 h-9 rounded-xl glass border border-white/08 flex items-center justify-center text-white/40 hover:text-white transition-colors"
          >
            <ArrowLeft size={15} />
          </Link>
          <div>
            <h1 className="font-display font-bold text-white text-2xl">Edit Project</h1>
            <p className="text-white/35 text-sm">ID: {id}</p>
          </div>
        </div>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex items-center gap-2 text-red-400/70 hover:text-red-400 border border-red-500/15 hover:border-red-500/30 rounded-xl px-4 py-2 text-sm transition-all duration-200 disabled:opacity-40"
        >
          {deleting
            ? <span className="w-3.5 h-3.5 rounded-full border border-red-400 border-t-transparent animate-spin" />
            : <Trash2 size={14} />}
          Delete
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Cover Image */}
        <div className="glass rounded-2xl p-6 border border-white/07">
          <h2 className="font-display font-semibold text-white text-base mb-4">Cover Image</h2>
          <label className="block cursor-pointer">
            <input type="file" accept="image/*" onChange={handleImage} className="sr-only" />
            {imagePreview ? (
              <div className="relative h-52 rounded-xl overflow-hidden border border-white/08 group">
                <img src={imagePreview} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Upload size={16} className="text-white" />
                  <span className="text-white text-sm font-medium">Change Image</span>
                </div>
              </div>
            ) : (
              <div className="h-52 rounded-xl border-2 border-dashed border-white/10 hover:border-orange-500/30 flex flex-col items-center justify-center gap-3 transition-colors">
                <Upload size={24} className="text-white/25" />
                <span className="text-white/35 text-sm">Click to upload cover image</span>
              </div>
            )}
          </label>
        </div>

        {/* Details */}
        <div className="glass rounded-2xl p-6 border border-white/07 space-y-5">
          <h2 className="font-display font-semibold text-white text-base">Project Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Title *</label>
              <input name="title" value={form.title} onChange={handleChange} className="form-input" required />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="form-input">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.replace("-", " ")}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-white/40 text-xs font-medium block mb-2">Short Description *</label>
            <textarea
              name="description" value={form.description} onChange={handleChange}
              rows={3} className="form-input resize-none" required
            />
          </div>

          <div>
            <label className="text-white/40 text-xs font-medium block mb-2">Full Description</label>
            <textarea
              name="longDescription" value={form.longDescription} onChange={handleChange}
              rows={5} className="form-input resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Client</label>
              <input name="client" value={form.client} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Year</label>
              <input name="year" type="number" value={form.year} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Status</label>
              <select name="status" value={form.status} onChange={handleChange} className="form-input">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Tags (comma separated)</label>
              <input name="tags" value={form.tags} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Tech Stack (comma separated)</label>
              <input name="techStack" value={form.techStack} onChange={handleChange} className="form-input" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Live URL</label>
              <input name="liveUrl" value={form.liveUrl} onChange={handleChange} placeholder="https://..." className="form-input" />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">GitHub URL</label>
              <input name="githubUrl" value={form.githubUrl} onChange={handleChange} placeholder="https://github.com/..." className="form-input" />
            </div>
          </div>

          {/* Featured toggle */}
          <div
            className="flex items-center gap-3 cursor-pointer w-fit"
            onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
          >
            <div className={cn(
              "w-10 h-5 rounded-full transition-colors duration-300 relative",
              form.featured ? "bg-orange-500" : "bg-white/10"
            )}>
              <div className={cn(
                "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300",
                form.featured ? "translate-x-5" : "translate-x-0.5"
              )} />
            </div>
            <span className="text-white/60 text-sm select-none">Featured project</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Link href="/admin/projects" className="btn-ghost text-sm">Cancel</Link>
          <button type="submit" disabled={loading} className="btn-orange gap-2 disabled:opacity-60">
            {loading
              ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
              : <Save size={14} />}
            {loading ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
