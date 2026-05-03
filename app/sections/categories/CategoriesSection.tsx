"use client";

import { useState } from "react";
import { Grid3X3, Pencil, Trash2, Car, CheckCircle2, XCircle, Image as ImageIcon, Upload, Save, X } from "lucide-react";
import PageHeader from "@/app/components/shared/PageHeader";
import SectionLayout from "@/app/components/shared/SectionLayout";
import StatsCard from "@/app/components/shared/StatsCard";

const initialCategoriesData = [
  { id: 1, name: "Sedan", image: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=400&h=300&fit=crop", vehicles: 45, active: true },
  { id: 2, name: "SUV", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop", vehicles: 62, active: true },
  { id: 3, name: "Luxury", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop", vehicles: 28, active: true },
  { id: 4, name: "Sports", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop", vehicles: 15, active: true },
  { id: 5, name: "Van", image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?w=400&h=300&fit=crop", vehicles: 22, active: false },
  { id: 6, name: "Truck", image: "https://images.unsplash.com/photo-1586191582056-a15cd11e29a2?w=400&h=300&fit=crop", vehicles: 12, active: true },
];

export default function CategoriesSection() {
  const [categories, setCategories] = useState(initialCategoriesData);
  const [isEditing, setIsEditing] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<any>({ name: "", active: true, image: null });
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const totalCategories = categories.length;
  const activeCategories = categories.filter(c => c.active).length;
  const totalVehicles = categories.reduce((sum, c) => sum + c.vehicles, 0);

  const handleEdit = (category: any) => {
    setCurrentCategory(category);
    setPreviewImage(category.image);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        setCurrentCategory({ ...currentCategory, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      setCategories(categories.map(c => c.id === currentCategory.id ? { ...currentCategory, image: previewImage } : c));
    } else {
      setCategories([...categories, { ...currentCategory, id: Date.now(), vehicles: 0, image: previewImage }]);
    }
    resetForm();
  };

  const resetForm = () => {
    setCurrentCategory({ name: "", active: true, image: null });
    setPreviewImage(null);
    setIsEditing(false);
  };

  return (
    <SectionLayout>
      <PageHeader title="Categories" description="Manage vehicle categories and classifications" showAction={false} />
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
        <StatsCard label="Total Categories" value={totalCategories} icon={<Grid3X3 size={20} />} color="blue" />
        <StatsCard label="Active" value={activeCategories} icon={<CheckCircle2 size={20} />} color="emerald" />
        <StatsCard label="Inactive" value={totalCategories - activeCategories} icon={<XCircle size={20} />} color="red" />
        <StatsCard label="Total Vehicles" value={totalVehicles} icon={<Car size={20} />} color="purple" />
      </div>

      {/* Category Form */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          {isEditing ? <Pencil size={20} className="text-amber-500" /> : <Upload size={20} className="text-primary-600" />}
          {isEditing ? "Edit Category" : "Add New Category"}
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="md:col-span-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Category Image</label>
            <div className="relative group">
              <div className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all ${previewImage ? 'border-solid border-primary-500' : 'border-gray-300 hover:border-primary-400'}`}>
                {previewImage ? (
                  <>
                    <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => setPreviewImage(null)}
                      className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <ImageIcon size={24} className="text-gray-400 mb-2" />
                    <span className="text-[10px] text-gray-500 font-medium">Upload Image</span>
                  </>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  required={!isEditing}
                />
              </div>
            </div>
          </div>
          <div className="md:col-span-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Category Name</label>
            <input 
              type="text" 
              value={currentCategory.name}
              onChange={(e) => setCurrentCategory({ ...currentCategory, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="e.g. Sedan, SUV, etc."
              required
            />
          </div>
          <div className="flex gap-2">
            <button 
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-primary-100"
            >
              <Save size={18} />
              {isEditing ? "Update" : "Save"}
            </button>
            {isEditing && (
              <button 
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-3 rounded-xl font-bold text-sm transition-all"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="group bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all duration-300">
            <div className="relative h-40 overflow-hidden">
              <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                <button 
                  onClick={() => handleEdit(category)}
                  className="p-2 bg-white/90 backdrop-blur-md text-amber-500 hover:bg-amber-500 hover:text-white rounded-xl shadow-lg transition-all"
                >
                  <Pencil size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(category.id)}
                  className="p-2 bg-white/90 backdrop-blur-md text-red-500 hover:bg-red-500 hover:text-white rounded-xl shadow-lg transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-lg font-bold text-white">{category.name}</h3>
                <p className="text-xs text-white/80 font-medium">{category.vehicles} active vehicles</p>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between bg-gray-50/50">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${category.active ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-600"}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${category.active ? "bg-emerald-500" : "bg-gray-500"}`} />
                {category.active ? "Active" : "Inactive"}
              </span>
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + category.id}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
