import React, { useState } from 'react';
import { 
  Users, MessageSquare, Plus, ThumbsUp, Heart, Share2, 
  Send, Sparkles, Star, Award, Shield, User, HelpCircle 
} from 'lucide-react';
import { CommunityPost } from '../types';

interface CommunitySectionProps {
  posts: CommunityPost[];
  onAddPost: (newPost: CommunityPost) => void;
  onLikePost: (id: string) => void;
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({
  posts,
  onAddPost,
  onLikePost,
  logActivity,
  addXP
}) => {
  const [showComposeForm, setShowComposeForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTopic, setNewTopic] = useState('Win / Success Screenshot');
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost: CommunityPost = {
      id: "post_" + Math.random().toString(),
      author: "Sarah (You)",
      authorRole: "Specialist Closer",
      title: newTitle.trim(),
      content: newContent.trim(),
      likes: 1,
      topic: newTopic,
      comments: [
        { author: "Coach John", text: "Exceptional closing syntax Sarah! You matched their timing concern perfectly and transferred risk cleanly." }
      ],
      timestamp: "Just now"
    };

    onAddPost(newPost);
    logActivity(`Posted new discussion topic inside Conversion Corner: "${newTitle}"`);
    addXP(30);

    // Reset Form
    setNewTitle('');
    setNewContent('');
    setShowComposeForm(false);
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    // Clear comment input
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));

    // Update posts locally
    const post = posts.find(p => p.id === postId);
    if (post) {
      post.comments.push({
        author: "Sarah (You)",
        text: text
      });
      logActivity(`Added community response comment to Closer thread`);
      addXP(10);
    }
  };

  return (
    <div className="space-y-6" id="community-tab">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Users className="w-8 h-8 text-amber-500" /> Conversion Corner
          </h1>
          <p className="text-sm text-neutral-500">
            Learn from global high-ROI specialist closers. Share screens of closed gold receipts, swap objections scripts, and review team audits.
          </p>
        </div>

        <button 
          onClick={() => setShowComposeForm(!showComposeForm)}
          className="bg-neutral-900 hover:bg-black text-white px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4 text-amber-500" /> Share Winning Screenshot / Context
        </button>
      </div>

      {/* COMPOSE DIALOG FOR WINS */}
      {showComposeForm && (
        <div className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] animate-fadeIn">
          <div className="flex justify-between items-center pb-2 border-b mb-4">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              Compose Conversion Post
            </h3>
            <button onClick={() => setShowComposeForm(false)} className="text-xs text-neutral-400 hover:text-black">Cancel</button>
          </div>

          <form onSubmit={handleComposeSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-neutral-700">Thread Context Headline</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Broke a 3-week ghosting streak with Day 3 value drop"
                  className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-[#121212]">Category / Tag</label>
                <select
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-none"
                >
                  <option value="Win / Success Screenshot">Win / Success Screenshot</option>
                  <option value="Objection Breakdown">Objection Breakdown</option>
                  <option value="Dialogue Audit Request">Dialogue Audit Request</option>
                  <option value="Cold Outreach Script Options">Cold Outreach Script Options</option>
                  <option value="Academics Masterclass">Academics Masterclass</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-neutral-700">Detailed Context / Conversation transcripts / Captions used</label>
              <textarea
                rows={4}
                required
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Share the exact words that closed the deal, explaining what objections were raised and how you navigated them..."
                className="w-full text-xs p-3.5 bg-neutral-50 border border-neutral-200 rounded-2xl focus:border-amber-400 focus:outline-none leading-relaxed"
              />
            </div>

            <div className="text-right border-t pt-3">
              <button
                type="submit"
                className="bg-neutral-900 hover:bg-black text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                Broadcast to Corner (+30 XP)
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PEER THREADS FEEDSTREAM */}
      <div className="max-w-3xl mx-auto space-y-6">
        
        {posts.map((post) => (
          <div 
            key={post.id} 
            className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-4">
              
              {/* Header metadata */}
              <div className="flex justify-between items-center border-b pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center font-bold text-neutral-700 font-sans border text-sm">
                    {post.author[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-neutral-900 flex items-center gap-1">
                      {post.author}
                      {post.authorRole === "Specialist Closer" && <Shield className="w-3.5 h-3.5 text-amber-500" />}
                    </h4>
                    <p className="text-[9px] text-neutral-400 font-semibold">{post.authorRole} • {post.timestamp}</p>
                  </div>
                </div>

                <span className="bg-neutral-100 text-neutral-700 text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full inline-block leading-none border">
                  {post.topic}
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-2">
                <h3 className="text-sm font-extrabold text-neutral-950 font-sans">{post.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed font-semibold whitespace-pre-line">
                  {post.content}
                </p>
              </div>

              {/* Like / comments metadata bar */}
              <div className="flex items-center gap-4 text-xs font-bold text-neutral-400 border-t border-b border-neutral-100 py-2 mt-4 select-none">
                <button 
                  onClick={() => onLikePost(post.id)}
                  className="hover:text-amber-600 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> {post.likes} Strategic Agreements
                </button>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4 text-neutral-400" /> {post.comments.length} Coaching reviews
                </div>
              </div>

              {/* Comments stream list */}
              {post.comments.length > 0 && (
                <div className="space-y-2 pt-2">
                  {post.comments.map((comm, idx) => (
                    <div key={idx} className="bg-neutral-50 p-3 rounded-xl border flex gap-2">
                      <div className="w-5.5 h-5.5 rounded-full bg-neutral-200 flex items-center justify-center font-bold text-[10px] shrink-0 text-neutral-600 mt-0.5">
                        {comm.author[0]}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-extrabold text-neutral-900 leading-none">{comm.author}</p>
                        <p className="text-xs text-neutral-600 leading-normal font-medium mt-1">"{comm.text}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Direct Comment addition */}
              <div className="pt-2 flex gap-2">
                <input
                  type="text"
                  placeholder="Drop comments or ask diagnostic strategy details..."
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  className="flex-1 text-xs px-3 py-2 bg-neutral-50 border rounded-xl focus:border-amber-400 focus:outline-none transition-all font-medium"
                />
                <button
                  onClick={() => handleAddComment(post.id)}
                  disabled={!(commentInputs[post.id]?.trim())}
                  className="bg-neutral-900 hover:bg-black text-white px-3 rounded-xl text-xs font-extrabold disabled:bg-neutral-100 disabled:text-neutral-400 transition-all cursor-pointer flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
};
