import React, { useState, useEffect } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, Trash2, ChefHat, Sparkles, RefreshCw, UtensilsCrossed, X, 
  ArrowRight, LayoutDashboard, Package, Truck, Copy, Check, LogOut,
  Sun, Moon, User, DollarSign, Trophy, Zap, ArrowLeft, BarChart3, Activity
} from 'lucide-react';

// --- CONFIGURATION (2026 Standard) ---
const API_KEY = "AIzaSyCY5jtOx4yxiJh-2e6SLp_ykqB9h5x3tSQ"; 
const genAI = new GoogleGenerativeAI(API_KEY);

export default function App() {
  const [view, setView] = useState('home'); // home, inventory, profile
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('factory_inventory');
    return saved ? JSON.parse(saved) : [{ id: 1, name: 'เนื้อวากิว', amount: '200g' }, { id: 2, name: 'ไข่ไก่', amount: '6 ฟอง' }];
  });
  
  const [cookingHistoryCount, setCookingHistoryCount] = useState(12); // ตัวอย่างสถิติ
  const [walletBalance, setWalletBalance] = useState(1500); // ตัวอย่างเงินทุน
  const [newItem, setNewItem] = useState({ name: '', amount: '' });
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem('factory_inventory', JSON.stringify(inventory));
  }, [inventory]);

  // --- AI ENGINE (Gemini 2.5 Flash) ---
  const generateMenu = async () => {
    if (inventory.length === 0) return alert("คลังว่างเปล่า! กรุณาเพิ่มวัตถุดิบก่อนครับ");
    setIsProcessing(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // ใช้รุ่นมาตรฐานปี 2026
      const prompt = `วิเคราะห์วัตถุดิบ: ${inventory.map(i => i.name).join(", ")} คิดเมนูระดับเชฟ 1 เมนู ตอบเป็น JSON เท่านั้น: { "title": "...", "description": "...", "steps": ["..."] }`;
      const result = await model.generateContent(prompt);
      const data = JSON.parse(result.response.text().match(/\{[\s\S]*\}/)[0]);
      setSelectedRecipe(data);
      setShowRecipeModal(true);
      setCookingHistoryCount(prev => prev + 1);
    } catch (e) { alert("AI System Busy: ลองใหม่อีกครั้งครับ"); }
    setIsProcessing(false);
  };

  const addItem = () => {
    if (newItem.name && newItem.amount) {
      setInventory([...inventory, { ...newItem, id: Date.now() }]);
      setNewItem({ name: '', amount: '' });
    }
  };

  const copyToClipboard = () => {
    if (!selectedRecipe) return;
    const text = `🍳 ${selectedRecipe.title}\n"${selectedRecipe.description}"\n\nขั้นตอน:\n${selectedRecipe.steps.map((s, i) => `${i+1}. ${s}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className={`min-h-screen max-w-md mx-auto relative overflow-hidden font-sans transition-all duration-500 ${isDarkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Mesh Gradient BG */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-orange-600 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-blue-600 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Navigation & Header Toggle */}
      <AnimatePresence mode="wait">
        
        {/* VIEW: HOME DASHBOARD */}
        {view === 'home' && (
          <motion.div key="home" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="pb-32">
            <header className="p-8 flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-black uppercase tracking-tighter leading-none mb-1">Factory OS</h1>
                <span className="text-[9px] font-mono opacity-50 uppercase tracking-widest">Master Production v1.0</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 shadow-lg">
                  {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
                </button>
                <button onClick={() => setView('profile')} className="p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 shadow-lg">
                  <User size={20} />
                </button>
              </div>
            </header>

            <main className="p-6 space-y-6">
              <div className="grid grid-cols-6 grid-rows-2 gap-4 h-[280px]">
                <div className="col-span-4 row-span-2 bg-orange-500 rounded-[2.5rem] p-6 text-white shadow-2xl shadow-orange-500/20 relative overflow-hidden">
                  <ChefHat className="mb-4 opacity-40" size={32} />
                  <div className="text-xl font-black leading-tight">AI STRATEGY<br/>CENTER</div>
                  <p className="text-[9px] mt-2 opacity-80 uppercase font-bold tracking-widest">Model: Gemini 2.5 Flash</p>
                </div>
                <div onClick={() => setView('inventory')} className={`col-span-2 row-span-1 rounded-[2rem] border flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-all ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white shadow-sm border-slate-100'}`}>
                  <Package className="text-blue-500 mb-1" size={20} />
                  <div className="text-lg font-black">{inventory.length}</div>
                  <span className="text-[8px] font-black uppercase opacity-40">Stock</span>
                </div>
                <div onClick={() => setView('profile')} className={`col-span-2 row-span-1 rounded-[2rem] border flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-all ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white shadow-sm border-slate-100'}`}>
                  <Trophy className="text-yellow-500 mb-1" size={20} />
                  <div className="text-lg font-black text-yellow-500">฿{walletBalance}</div>
                  <span className="text-[8px] font-black uppercase opacity-40">Capital</span>
                </div>
              </div>

              <motion.button whileTap={{ scale: 0.96 }} onClick={generateMenu} disabled={isProcessing}
                className="w-full py-8 bg-slate-900 border border-white/10 rounded-[3rem] font-black text-lg flex items-center justify-center gap-4 text-white shadow-2xl relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                {isProcessing ? <RefreshCw className="animate-spin text-orange-500" /> : <Sparkles className="text-orange-500 group-hover:scale-125 transition-all" />}
                <span>{isProcessing ? 'SYSTEM ANALYZING...' : 'START AI PRODUCTION'}</span>
              </motion.button>
            </main>
          </motion.div>
        )}

        {/* VIEW: WAREHOUSE (INVENTORY) */}
        {view === 'inventory' && (
          <motion.div key="inventory" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -100, opacity: 0 }} className="pb-32">
            <header className="p-8 flex items-center gap-4">
              <button onClick={() => setView('home')} className="p-3 bg-white/10 rounded-2xl"><ArrowLeft size={20}/></button>
              <h1 className="text-xl font-black uppercase">Warehouse Stock</h1>
            </header>
            <main className="p-6 space-y-6">
              <div className={`p-6 rounded-[2.5rem] border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-100'}`}>
                <h4 className="text-[9px] font-black uppercase mb-4 opacity-40 tracking-widest">Material Entry</h4>
                <div className="space-y-3">
                  <input placeholder="Item Name" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full p-4 bg-transparent border-b border-white/10 outline-none font-bold text-sm" />
                  <input placeholder="Quantity (e.g. 200g)" value={newItem.amount} onChange={e => setNewItem({...newItem, amount: e.target.value})} className="w-full p-4 bg-transparent border-b border-white/10 outline-none font-bold text-sm" />
                  <button onClick={addItem} className="w-full py-4 bg-orange-500 text-white rounded-2xl font-black uppercase text-xs mt-2 shadow-lg shadow-orange-500/20 active:scale-95 transition-all">Register Material</button>
                </div>
              </div>
              <div className="space-y-2 overflow-y-auto max-h-[40vh] pr-2 custom-scrollbar">
                {inventory.map(item => (
                  <div key={item.id} className={`p-5 rounded-3xl border flex justify-between items-center ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-white border-slate-100 shadow-sm'}`}>
                    <div>
                      <div className="font-bold text-sm uppercase">{item.name}</div>
                      <div className="text-[9px] opacity-40 font-black">{item.amount}</div>
                    </div>
                    <button onClick={() => setInventory(inventory.filter(i => i.id !== item.id))} className="text-red-400 p-2 hover:bg-red-500/10 rounded-xl transition-all"><Trash2 size={18}/></button>
                  </div>
                ))}
              </div>
            </main>
          </motion.div>
        )}

        {/* VIEW: FACTORY ANALYTICS (USER PROFILE) */}
        {view === 'profile' && (
          <motion.div key="profile" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.1, opacity: 0 }} className="pb-32">
            <header className="p-8 flex items-center gap-4">
              <button onClick={() => setView('home')} className="p-3 bg-white/10 rounded-2xl"><ArrowLeft size={20}/></button>
              <h1 className="text-xl font-black uppercase tracking-tighter leading-none">Factory Analytics</h1>
            </header>
            <main className="p-6 space-y-6">
              {/* Profile Card */}
              <div className="p-10 bg-slate-900 text-white rounded-[3.5rem] text-center border-8 border-slate-800 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent"></div>
                <div className="w-20 h-20 bg-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-slate-800 shadow-xl relative z-10"><User size={40}/></div>
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-1 relative z-10">CHEF OPERATOR</h3>
                <p className="text-[10px] font-mono opacity-50 uppercase tracking-[0.4em] relative z-10">ID: FACTORY-771</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className={`p-6 rounded-[2.5rem] border text-center ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white shadow-sm border-slate-100'}`}>
                  <BarChart3 className="mx-auto mb-2 text-orange-500" size={24}/>
                  <div className="text-2xl font-black tracking-tighter">{cookingHistoryCount}</div>
                  <span className="text-[8px] font-black uppercase opacity-40">Total Yield</span>
                </div>
                <div className={`p-6 rounded-[2.5rem] border text-center ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white shadow-sm border-slate-100'}`}>
                  <Activity className="mx-auto mb-2 text-blue-500" size={24}/>
                  <div className="text-2xl font-black tracking-tighter">98.2%</div>
                  <span className="text-[8px] font-black uppercase opacity-40">Efficiency</span>
                </div>
              </div>

              {/* Economy Section */}
              <div className="p-8 bg-green-500/10 border border-green-500/20 rounded-[3rem] flex justify-between items-center px-10 shadow-inner shadow-green-500/5">
                <div>
                  <h4 className="text-[9px] font-black text-green-500 uppercase tracking-widest mb-1">Current Capital</h4>
                  <div className="text-3xl font-black text-green-500 tracking-tighter">฿{walletBalance}</div>
                </div>
                <div className="p-4 bg-green-500 text-white rounded-2xl shadow-lg"><DollarSign size={24}/></div>
              </div>

              <button onClick={() => alert("Logout: ปิดโรงงานเรียบร้อย")} className="w-full py-5 bg-red-500/10 text-red-500 border border-red-500/20 rounded-3xl font-black uppercase tracking-[0.3em] text-[10px] active:bg-red-500 active:text-white transition-all">Shut Down System</button>
            </main>
          </motion.div>
        )}

      </AnimatePresence>

      {/* FIXED BOTTOM NAVIGATION DOCK (Bento Style) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-white/10 backdrop-blur-2xl border border-white/20 p-4 rounded-[2.5rem] flex justify-around items-center shadow-2xl z-50">
        <button onClick={() => setView('home')} className={`p-3 transition-all ${view === 'home' ? 'text-orange-500 scale-125' : 'text-white/30'}`}><LayoutDashboard size={24}/></button>
        <button onClick={() => setView('inventory')} className={`p-3 transition-all ${view === 'inventory' ? 'text-orange-500 scale-125' : 'text-white/30'}`}><Package size={24}/></button>
        <div onClick={generateMenu} className="p-4 bg-orange-500 rounded-full -mt-12 border-4 border-slate-950 shadow-xl shadow-orange-500/40 active:scale-90 transition-all cursor-pointer"><ChefHat size={32} className="text-white"/></div>
        <button onClick={() => setView('profile')} className={`p-3 transition-all ${view === 'profile' ? 'text-orange-500 scale-125' : 'text-white/30'}`}><BarChart3 size={24}/></button>
        <button className="p-3 opacity-20"><Truck size={24}/></button>
      </nav>

      {/* RECIPE MODAL OVERLAY */}
      <AnimatePresence>
        {showRecipeModal && selectedRecipe && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-end justify-center p-4">
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25 }}
              className={`w-full rounded-t-[4rem] p-10 border-t relative shadow-2xl max-h-[85vh] overflow-y-auto custom-scrollbar ${isDarkMode ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-100'}`}>
              <button onClick={() => setShowRecipeModal(false)} className="absolute right-8 top-8 p-3 text-slate-500 hover:text-orange-500 transition-colors"><X /></button>
              
              <div className="text-orange-500 font-black text-[9px] uppercase tracking-[0.4em] mb-2">AI Strategy Protocol</div>
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 pr-10 leading-none">{selectedRecipe.title}</h3>
              <p className="text-sm opacity-60 mb-8 italic leading-relaxed">"{selectedRecipe.description}"</p>

              <div className="space-y-3 mb-10">
                {selectedRecipe.steps.map((step, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-[2rem] bg-orange-500/5 border border-orange-500/10 shadow-sm">
                    <span className="text-orange-500 font-black text-lg">{i+1}</span>
                    <p className="text-sm font-medium opacity-80 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 sticky bottom-0 pt-4 bg-inherit border-t border-white/5">
                <button onClick={copyToClipboard} className={`flex-1 py-5 rounded-[1.5rem] font-black uppercase text-[10px] flex items-center justify-center gap-2 transition-all shadow-lg ${isCopied ? 'bg-green-500 text-white' : 'bg-white/10 border border-white/10 text-white'}`}>
                  {isCopied ? <Check size={16} /> : <Copy size={16} />}
                  {isCopied ? 'SYNCHRONIZED!' : 'COPY DATA'}
                </button>
                <button onClick={() => setShowRecipeModal(false)} className="flex-[2] py-5 bg-orange-500 text-white rounded-[1.5rem] font-black uppercase text-[10px] shadow-xl shadow-orange-500/20 tracking-[0.2em]">
                  CLOSE REPORT
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(249, 115, 22, 0.2); border-radius: 10px; }
      ` }} />
    </div>
  );
}