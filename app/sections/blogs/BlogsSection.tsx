"use client";

import { useState, useMemo } from "react";
import {
  FileText, CheckCircle2, Clock, FolderOpen, Calendar,
  Eye, Pencil, Trash2, ArrowUpRight, CalendarClock,
} from "lucide-react";
import SectionLayout from "@/app/components/shared/SectionLayout";
import PageHeader from "@/app/components/shared/PageHeader";
import StatsCard from "@/app/components/shared/StatsCard";
import FilterBar from "@/app/components/shared/FilterBar";
import Pagination from "@/app/components/shared/Pagination";
import StatusBadge from "@/app/components/shared/StatusBadge";
import EmptyState from "@/app/components/shared/EmptyState";
import BlogDetails from "./BlogDetails";
import EditBlog from "./EditBlog";
import { useBlogs, Blog } from "@/app/hooks/useBlogs";

const categories = ["All Categories", "Money Saving Tips", "Best Agencies", "Country Travel Guides"];
const statuses = ["All", "published", "draft", "scheduled"];

const categoryColors: Record<string, string> = {
  "Money Saving Tips": "bg-blue-50 text-blue-700 border-blue-200",
  "Best Agencies": "bg-purple-50 text-purple-700 border-purple-200",
  "Country Travel Guides": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function BlogsSection() {
  const { blogs, loading, saveBlog, deleteBlog } = useBlogs();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState<"list" | "details" | "edit">("list");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const itemsPerPage = 8;

  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      const matchSearch = !searchQuery ||
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCat = selectedCategory === "All Categories" || b.category === selectedCategory;
      const matchStatus = selectedStatus === "All" || b.status === selectedStatus;
      return matchSearch && matchCat && matchStatus;
    });
  }, [blogs, searchQuery, selectedCategory, selectedStatus]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const clearFilters = () => {
    setSearchQuery(""); setSelectedCategory("All Categories");
    setSelectedStatus("All"); setCurrentPage(1);
  };

  const handleEdit = (blog: Blog) => { setSelectedBlog(blog); setView("edit"); };
  const handleView = (blog: Blog) => { setSelectedBlog(blog); setView("details"); };
  const handleAddNew = () => { setSelectedBlog(null); setView("edit"); };
  const handleBack = () => { setSelectedBlog(null); setView("list"); };
  const handleDelete = (id: number) => {
    if (confirm("Delete this article?")) deleteBlog(id);
  };

  if (view === "details" && selectedBlog) return <BlogDetails blog={selectedBlog} onBack={handleBack} onEdit={() => handleEdit(selectedBlog)} />;
  if (view === "edit") return <EditBlog blog={selectedBlog} onBack={handleBack} onSave={saveBlog} />;

  const counts = {
    published: blogs.filter((b) => b.status === "published").length,
    draft: blogs.filter((b) => b.status === "draft").length,
    scheduled: blogs.filter((b) => b.status === "scheduled").length,
  };

  return (
    <SectionLayout>
      <PageHeader
        title="Blog Articles"
        description="Manage and schedule your blog articles"
        actionLabel="Add New Article"
        onAction={handleAddNew}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard label="Total Articles" value={blogs.length} icon={<FileText size={20} />} color="blue" />
        <StatsCard label="Published" value={counts.published} icon={<CheckCircle2 size={20} />} color="emerald" />
        <StatsCard label="Drafts" value={counts.draft} icon={<Clock size={20} />} color="amber" />
        <StatsCard label="Scheduled" value={counts.scheduled} icon={<CalendarClock size={20} />} color="purple" />
      </div>

      {/* Status quick-filter tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => { setSelectedStatus(s); setCurrentPage(1); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
              selectedStatus === s
                ? "bg-primary-600 text-white shadow-lg shadow-primary-100"
                : "bg-white border border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-600"
            }`}
          >
            {s === "All" ? "All Articles" : s}
            <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] ${
              selectedStatus === s ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
            }`}>
              {s === "All" ? blogs.length : blogs.filter(b => b.status === s).length}
            </span>
          </button>
        ))}
      </div>

      {/* Filter bar */}
      <FilterBar
        searchPlaceholder="Search by title or author..."
        searchValue={searchQuery}
        onSearchChange={(v) => { setSearchQuery(v); setCurrentPage(1); }}
        filters={[
          {
            label: "Category", value: selectedCategory,
            options: categories.map((c) => ({ value: c, label: c })),
            onChange: (v) => { setSelectedCategory(v); setCurrentPage(1); },
          },
        ]}
        onClearFilters={clearFilters}
      />

      <p className="text-sm text-gray-500">
        Showing <span className="font-semibold text-gray-900">{paginated.length}</span> of{" "}
        <span className="font-semibold text-gray-900">{filtered.length}</span> articles
      </p>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <span className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      )}

      {!loading && filtered.length === 0 ? (
        <EmptyState onAction={clearFilters} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {paginated.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onView={() => handleView(blog)}
              onEdit={() => handleEdit(blog)}
              onDelete={() => handleDelete(blog.id)}
            />
          ))}
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </SectionLayout>
  );
}

// ---- Blog Card Sub-component ----
function BlogCard({ blog, onView, onEdit, onDelete }: {
  blog: Blog; onView: () => void; onEdit: () => void; onDelete: () => void;
}) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative h-44 overflow-hidden">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 left-3">
          <StatusBadge status={blog.status} />
        </div>
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border backdrop-blur-sm bg-white/90 ${categoryColors[blog.category] || "bg-gray-50 text-gray-700 border-gray-200"}`}>
            <FolderOpen size={10} />{blog.category}
          </span>
        </div>
        {blog.status === "scheduled" && blog.publishDate && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-purple-600/90 backdrop-blur-sm text-white text-[10px] font-bold rounded-lg">
            <CalendarClock size={11} />
            Scheduled: {blog.publishDate} {blog.publishTime && `@ ${blog.publishTime}`}
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {blog.title}
        </h3>
        <p className="text-xs text-gray-500 mt-2 line-clamp-2 flex-1">{blog.excerpt}</p>

        <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-primary-700">{blog.authorAvatar}</span>
            </div>
            <span className="text-xs text-gray-600 truncate">{blog.author}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Calendar size={12} />
            <span className="text-xs">{blog.date} · {blog.time}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
          <button onClick={onView} className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg transition-colors">
            Read <ArrowUpRight size={12} />
          </button>
          <div className="flex items-center gap-1">
            <button onClick={onView} className="p-1.5 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"><Eye size={14} /></button>
            <button onClick={onEdit} className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg transition-colors"><Pencil size={14} /></button>
            <button onClick={onDelete} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}