import React, { useState } from 'react';
import { 
  ShieldCheck, Search, Filter, Copy, Check, Calendar, 
  Trash2, Plus, Star, Link, FileText, Image, ThumbsUp 
} from 'lucide-react';
import { ProofItem } from '../types';

interface ProofVaultProps {
  proofs: ProofItem[];
  onAddProof: (newItem: ProofItem) => void;
  onDeleteProof: (id: string) => void;
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const ProofVault: React.FC<ProofVaultProps> = ({
  proofs,
  onAddProof,
  onDeleteProof,
  logActivity,
  addXP
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New Proof state
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Testimonials' | 'Screenshots' | 'Success Stories' | 'Before and After Results' | 'Student Wins' | 'Client Wins'>('Client Wins');
  const [newCaption, setNewCaption] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleCopyCaption = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    logActivity(`Copied client social proof caption for thread insertion (${id})`);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleCreateProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCaption.trim()) return;

    const newItem: ProofItem = {
      id: "custom_" + Math.random().toString(),
      title: newTitle.trim(),
      category: newCategory,
      caption: newCaption.trim(),
      description: newDesc.trim() || "No additional parameters provided.",
      date: new Date().toISOString().split('T')[0],
      rating: 5,
      isCustom: true
    };

    onAddProof(newItem);
    logActivity(`Registered new custom social proof asset: "${newTitle}"`);
    addXP(30);

    // Reset Form
    setNewTitle('');
    setNewCaption('');
    setNewDesc('');
    setShowForm(false);
  };

  const filteredProofs = proofs.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6" id="proof-tab">
      
      {/* Header Container */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-amber-500" /> DM Social Proof Vault
          </h1>
          <p className="text-sm text-neutral-500">
            Store and search validated results, student wins, and cart conversion proof. Insert these as high-weight trust credentials inside quiet chats.
          </p>
        </div>

        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-neutral-900 hover:bg-black text-white px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4 text-amber-500" /> Submit New Proof Asset
        </button>
      </div>

      {/* FORM OVERLAY TO ADD EVIDENCE */}
      {showForm && (
        <div className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-[6px_6px_0px_0px_rgba(255,215,0,1)] animate-fadeIn space-y-4">
          <div className="flex justify-between items-center pb-2 border-b">
            <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-1">
              Add Evidence Asset
            </h3>
            <button onClick={() => setShowForm(false)} className="text-xs text-neutral-400 hover:text-black">Cancel</button>
          </div>

          <form onSubmit={handleCreateProof} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-neutral-700">Proof Headline</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. +$12.5k Coaching Launch Win"
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-neutral-700">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-none"
              >
                <option value="Client Wins">Client Wins</option>
                <option value="Student Wins">Student Wins</option>
                <option value="Screenshots">Screenshots</option>
                <option value="Success Stories">Success Stories</option>
                <option value="Before and After Results">Before and After Results</option>
                <option value="Testimonials">Testimonials</option>
              </select>
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-bold text-neutral-700">Social Caption Hook (Copy-Paste Trigger)</label>
              <textarea
                rows={2}
                required
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                placeholder="Write the conversion snippet copy you can copy/paste directly to prospects..."
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-bold text-neutral-700">Case Study Details / Context</label>
              <textarea
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Additional details, niche, timescale, specific systems used..."
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 text-right pt-2">
              <button
                type="submit"
                className="bg-amber-400 hover:bg-amber-300 text-neutral-950 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                Register Proof Asset (+30 XP)
              </button>
            </div>
          </form>
        </div>
      )}

      {/* FILTER SEARCH DIRECTORY */}
      <div className="bg-white border border-neutral-100 p-4.5 rounded-2xl shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search keyword, niche, client win..."
            className="w-full text-xs bg-neutral-50 pl-10 pr-4 py-2.5 border border-neutral-200 rounded-xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        {/* Categories selector horizontal scroll */}
        <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {['all', 'Client Wins', 'Student Wins', 'Screenshots', 'Success Stories', 'Before and After Results', 'Testimonials'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                activeCategory === cat 
                  ? "bg-neutral-900 border-neutral-900 text-white shadow-xs" 
                  : "bg-white border-neutral-100 text-neutral-500 hover:border-amber-200"
              }`}
            >
              {cat === 'all' ? 'All Evidence' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* PROOF RESULTS GRID LIST */}
      {filteredProofs.length === 0 ? (
        <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-10 text-center flex flex-col items-center justify-center min-h-[300px]">
          <Search className="w-10 h-10 text-neutral-300 mb-3 animate-bounce" />
          <h3 className="text-sm font-bold text-neutral-800">No social proof found</h3>
          <p className="text-xs text-neutral-500">Try loosening your search term or category options.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProofs.map((item) => (
            <div 
              key={item.id} 
              className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-[6px_6px_0px_0px_rgba(255,215,0,1)] flex flex-col justify-between group"
            >
              <div className="space-y-4">
                
                {/* Header categories */}
                <div className="flex justify-between items-start">
                  <span className="bg-amber-100 text-amber-800 text-[9px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full inline-block leading-none">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-neutral-900 flex items-center justify-between">
                    <span>{item.title}</span>
                    {item.isCustom && (
                      <button 
                        onClick={() => onDeleteProof(item.id)}
                        className="text-neutral-400 hover:text-red-600 transition-colors hidden group-hover:block"
                        title="Delete custom proof asset"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </h3>
                  <p className="text-[10px] text-neutral-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Audited on {item.date}
                  </p>
                </div>

                {/* Proof Description case analysis */}
                <p className="text-xs text-neutral-500 leading-relaxed font-semibold">
                  {item.description}
                </p>

                {/* Social Caption container */}
                <div className="border bg-neutral-50 p-4 rounded-xl relative group">
                  <div className="flex justify-between items-center mb-1 pb-1 border-b">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">DM Copy Caption</span>
                    <button
                      onClick={() => handleCopyCaption(item.caption, item.id)}
                      className="text-[9px] font-bold text-amber-600 hover:text-amber-800 flex items-center gap-0.5 transition-all"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-neutral-400 shrink-0" />
                          Copy Option
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-neutral-900 leading-relaxed font-sans font-bold">
                    "{item.caption}"
                  </p>
                </div>

              </div>
              
              {/* Footer action trigger */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-5">
                <span className="text-[10px] text-neutral-400 font-semibold italic">Insert into active chats.</span>
                <span className="text-[9px] font-bold text-neutral-400 uppercase">Specialist Core</span>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
