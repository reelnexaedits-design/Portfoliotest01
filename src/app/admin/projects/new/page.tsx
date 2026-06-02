"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, Save } from "lucide-react";
import Link from "next/link";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { toast } from "sonner";
import { slugify } from "@/lib/utils";

const CATEGORIES = ["ui-ux", "branding", "fullstack", "mobile", "web-design", "web-development"];

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [form, setForm] = useState({
    title: "", description: "", longDescription: "", category: "ui-ux",
    tags: "", techStack: "", client: "", year: new Date().getFullYear().toString(),
    liveUrl: "", githubUrl: "", featured: false, status: "draft" as "draft" | "published",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value }));
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.description) { toast.error("Title and description are required"); return; }
    setLoading(true);
    try {
      let coverImage = "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80";
      if (imageFile) {
        const storageRef = ref(storage, `projects/${Date.now()}_${imageFile.name}`);
        await uploadBytes(storageRef, imageFile);
        coverImage = await getDownloadURL(storageRef);
      }

      await addDoc(collection(db, "projects"), {
        ...form,
        slug: slugify(form.title),
        coverImage,
        images: [coverImage],
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean),
        year: parseInt(form.year),
        order: Date.now(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      toast.success("Project created!");
      router.push("/admin/projects");
    } catch (err) {
      console.error(err);
      toast.error("Failed to create project.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/projects" className="w-9 h-9 rounded-xl glass border border-white/08 flex items-center justify-center text-white/40 hover:text-white transition-colors">
          <ArrowLeft size={15} />
        </Link>
        <div>
          <h1 className="font-display font-bold text-white text-2xl">New Project</h1>
          <p className="text-white/35 text-sm">Add a new portfolio project</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Cover Image */}
        <div className="glass rounded-2xl p-6 border border-white/07">
          <h2 className="font-display font-semibold text-white text-base mb-4">Cover Image</h2>
          <label className="block cursor-pointer">
            <input type="file" accept="image/*" onChange={handleImage} className="sr-only" />
            {imagePreview ? (
              <div className="relative h-48 rounded-xl overflow-hidden border border-white/08 group">
                <img src={imagePreview} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-medium">Change Image</span>
                </div>
              </div>
            ) : (
              <div className="h-48 rounded-xl border-2 border-dashed border-white/10 hover:border-orange-500/30 flex flex-col items-center justify-center gap-3 transition-colors">
                <Upload size={24} className="text-white/25" />
                <span className="text-white/35 text-sm">Click to upload cover image</span>
                <span className="text-white/20 text-xs">PNG, JPG, WebP up to 10MB</span>
              </div>
            )}
          </label>
        </div>

        {/* Basic Info */}
        <div className="glass rounded-2xl p-6 border border-white/07 space-y-5">
          <h2 className="font-display font-semibold text-white text-base">Project Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="My Awesome Project" className="form-input" required />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="form-input">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c.replace("-", " ")}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-white/40 text-xs font-medium block mb-2">Short Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief project overview for cards..." className="form-input resize-none" required />
          </div>

          <div>
            <label className="text-white/40 text-xs font-medium block mb-2">Full Description</label>
            <textarea name="longDescription" value={form.longDescription} onChange={handleChange} rows={5} placeholder="Detailed project description for the detail page..." className="form-input resize-none" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Client</label>
              <input name="client" value={form.client} onChange={handleChange} placeholder="Client Name" className="form-input" />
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
              <input name="tags" value={form.tags} onChange={handleChange} placeholder="Branding, UI/UX, Figma" className="form-input" />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Tech Stack (comma separated)</label>
              <input name="techStack" value={form.techStack} onChange={handleChange} placeholder="Next.js, TypeScript, Figma" className="form-input" />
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

          <label className="flex items-center gap-3 cursor-pointer">
            <div
              onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
              className={`w-10 h-5 rounded-full transition-colors duration-300 relative ${form.featured ? "bg-orange-500" : "bg-white/10"}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${form.featured ? "translate-x-5" : "translate-x-0.5"}`} />
            </div>
            <span className="text-white/60 text-sm">Featured project</span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Link href="/admin/projects" className="btn-ghost text-sm">Cancel</Link>
          <button type="submit" disabled={loading} className="btn-orange gap-2 disabled:opacity-60">
            {loading ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Save size={14} />}
            {loading ? "Saving…" : "Create Project"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
