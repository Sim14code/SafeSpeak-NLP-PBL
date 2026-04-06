"use client";

import { useState, useEffect } from "react";
import { UploadBox } from "@/components/UploadBox";
import { ResultCard, AnalysisResult } from "@/components/ResultCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, ShieldAlert, RefreshCcw, ArrowLeft, History, AlertTriangle, ShieldCheck, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { v4 as uuidv4 } from "uuid";

interface HistoryItem {
  id: string;
  date: string;
  result: AnalysisResult;
}

export default function AnalyzePage() {
  const [activeTab, setActiveTab] = useState("images");
  const [images, setImages] = useState<File[]>([]);
  const [text, setText] = useState("");
  const [role, setRole] = useState("unsure");
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isViewingHistory, setIsViewingHistory] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("safespeakHistory");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveHistory = (newHistory: HistoryItem[]) => {
    setHistory(newHistory);
    localStorage.setItem("safespeakHistory", JSON.stringify(newHistory));
  };

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    setCurrentResult(null);
    setIsViewingHistory(false);

    try {
      const formData = new FormData();
      if (activeTab === "images" && images.length > 0) {
        images.forEach((img) => formData.append("images", img));
      } else if (activeTab === "text" && text.trim()) {
        formData.append("text", text);
      } else {
        throw new Error("Please provide either images or text to analyze.");
      }

      formData.append("role", role);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze chat.");
      }

      setCurrentResult(data);
      
      const newHistoryItem: HistoryItem = {
        id: uuidv4(),
        date: new Date().toISOString(),
        result: data,
      };

      saveHistory([newHistoryItem, ...history]);
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setCurrentResult(null);
    setImages([]);
    setText("");
    setRole("unsure");
    setIsViewingHistory(false);
  };

  const renderRiskBadge = (risk: string) => {
    if (risk === "high") return <BadgeIcon icon={<AlertCircle className="w-3 h-3 text-red-500" />} text="High" color="text-red-500" bg="bg-red-500/10" />;
    if (risk === "medium") return <BadgeIcon icon={<AlertTriangle className="w-3 h-3 text-amber-500" />} text="Medium" color="text-amber-500" bg="bg-amber-500/10" />;
    return <BadgeIcon icon={<ShieldCheck className="w-3 h-3 text-emerald-500" />} text="Low" color="text-emerald-500" bg="bg-emerald-500/10" />;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#1c1b18] text-[#d4d4d4] selection:bg-[#343331]">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-[#2d2c2a] bg-[#1c1b18] sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 group hover:text-[#ececec] transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium tracking-wide">Back to Home</span>
        </Link>
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`text-xs gap-2 ${isViewingHistory ? 'text-[#ececec] bg-[#343331]' : 'text-[#a09f9d] hover:bg-[#343331] hover:text-[#ececec]'}`}
            onClick={() => setIsViewingHistory(!isViewingHistory)}
          >
            <History className="w-4 h-4" />
            History ({history.length})
          </Button>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 h-full">
          
          <section className="flex flex-col">
            <motion.div 
              className="flex flex-col items-start mb-8"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h1 className="text-3xl font-['var(--font-playfair)'] tracking-tight text-[#ececec] mb-2">
                Analyze Conversation
              </h1>
              <p className="text-sm text-[#a09f9d] font-light">
                Upload context below. Data is processed ephemerally.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-xl border border-[#2d2c2a] bg-[#242321] overflow-hidden shadow-sm"
            >
              <div className="p-6 md:p-8 space-y-8">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 p-1 mb-6 bg-[#1c1b18] border border-[#2d2c2a] rounded-lg">
                    <TabsTrigger value="images" className="rounded-md text-sm transition-all data-[state=active]:bg-[#343331] data-[state=active]:text-[#ececec] text-[#a09f9d]">
                      Screenshots
                    </TabsTrigger>
                    <TabsTrigger value="text" className="rounded-md text-sm transition-all data-[state=active]:bg-[#343331] data-[state=active]:text-[#ececec] text-[#a09f9d]">
                      Paste Text
                    </TabsTrigger>
                  </TabsList>
                  
                  <div className="mt-4">
                    <AnimatePresence mode="wait">
                      {activeTab === "images" && (
                        <motion.div key="images" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <UploadBox onFilesSelected={setImages} />
                        </motion.div>
                      )}
                      
                      {activeTab === "text" && (
                        <motion.div key="text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <div className="space-y-3">
                            <Label htmlFor="chat-text" className="text-sm font-medium text-[#d4d4d4] ml-1">Raw Transcript</Label>
                            <Textarea 
                              id="chat-text" 
                              placeholder="Paste the chat messages here..." 
                              className="min-h-[220px] resize-y rounded-lg p-4 text-sm bg-[#1c1b18] border-[#2d2c2a] text-[#ececec] focus-visible:ring-1 focus-visible:ring-[#6e6d6c] placeholder:text-[#6e6d6c]"
                              value={text}
                              onChange={(e) => setText(e.target.value)}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Tabs>

                <div className="space-y-4 pt-6 border-t border-[#2d2c2a]">
                  <Label htmlFor="role-select" className="text-sm font-medium text-[#d4d4d4]">Context: Your Role</Label>
                  <select 
                    id="role-select" 
                    className="flex h-11 w-full rounded-lg border border-[#2d2c2a] bg-[#1c1b18] hover:bg-[#343331] px-3 py-2 text-sm text-[#ececec] transition-colors focus-visible:outline-none focus-visible:ring-1 appearance-none"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="unsure">Unsure / Prefer not to say</option>
                    <option value="victim">I am the victim</option>
                    <option value="sender">I am the sender</option>
                  </select>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="mt-4 p-4 text-sm bg-red-950/20 border border-red-900/30 text-red-200/80 rounded-lg flex items-start space-x-3">
                        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 opacity-80" />
                        <div>
                          <span className="font-medium block mb-1">Analysis Error</span>
                          {error}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Button 
                  size="lg"
                  onClick={handleAnalyze} 
                  disabled={isLoading || (activeTab === 'images' && images.length === 0) || (activeTab === 'text' && !text.trim())} 
                  className="w-full h-12 text-sm font-medium rounded-lg bg-[#d4d4d4] text-[#1c1b18] hover:bg-white transition-colors border-0 disabled:bg-[#343331] disabled:text-[#6e6d6c]"
                >
                  {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing Context...</>
                  ) : "Analyze"}
                </Button>
              </div>
            </motion.div>
          </section>

          <section className="flex flex-col lg:border-l border-[#2d2c2a] lg:pl-12 lg:-ml-6 min-h-[500px]">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center h-full space-y-4 text-[#a09f9d] opacity-50 py-20">
                  <Loader2 className="h-8 w-8 animate-spin" />
                  <p className="text-sm tracking-wide">Processing your input securely...</p>
                </motion.div>
              ) : isViewingHistory ? (
                <motion.div key="history" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-['var(--font-playfair)'] tracking-tight text-[#ececec]">Analysis History</h2>
                    {history.length > 0 && (
                      <Button variant="ghost" size="sm" onClick={() => saveHistory([])} className="text-xs text-red-400 hover:text-red-300 hover:bg-red-950/20 h-8">Clear</Button>
                    )}
                  </div>
                  
                  {history.length === 0 ? (
                    <div className="text-center py-20 border border-dashed border-[#454441] rounded-xl bg-[#242321]/50">
                      <p className="text-[#a09f9d] text-sm">No analysis history yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                      {history.map((item) => (
                        <div key={item.id} className="p-4 rounded-xl border border-[#2d2c2a] bg-[#242321] hover:border-[#454441] transition-colors cursor-pointer" onClick={() => { setCurrentResult(item.result); setIsViewingHistory(false); }}>
                          <div className="flex justify-between items-start mb-2">
                            <div className="text-xs text-[#a09f9d]">
                              {new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            {renderRiskBadge(item.result.risk)}
                          </div>
                          <p className="text-sm text-[#d4d4d4] line-clamp-2">{item.result.summary}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : currentResult ? (
                <motion.div key="results" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-2xl font-['var(--font-playfair)'] tracking-tight text-[#ececec]">Analysis Complete</h2>
                    <div className="flex items-center gap-2">
                      <Button onClick={() => setIsViewingHistory(true)} variant="outline" className="rounded-md h-8 text-xs border border-[#454441] bg-[#242321] hover:bg-[#343331] hover:text-[#ececec] text-[#a09f9d]">
                        Back to History
                      </Button>
                      <Button onClick={resetForm} variant="outline" className="rounded-md h-8 text-xs border border-[#454441] bg-[#242321] hover:bg-[#343331] hover:text-[#ececec] text-[#a09f9d]">
                        <RefreshCcw className="w-3 h-3 mr-2" />
                        Clear Form
                      </Button>
                    </div>
                  </div>
                  <ResultCard result={currentResult} />
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full text-center py-20 px-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#242321] border border-[#2d2c2a] flex items-center justify-center mb-6">
                    <ShieldCheck className="w-8 h-8 text-[#454441]" />
                  </div>
                  <h3 className="text-lg text-[#ececec] mb-2 font-medium">Ready for Analysis</h3>
                  <p className="text-sm text-[#a09f9d] max-w-[250px] leading-relaxed">
                    Submit a screenshot or text log on the left. The result will appear here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
}

function BadgeIcon({ icon, text, color, bg }: { icon: React.ReactNode, text: string, color: string, bg: string }) {
  return (
    <div className={`flex items-center space-x-1.5 px-2 py-1 rounded-md ${bg} ${color}`}>
      {icon}
      <span className="text-[10px] uppercase tracking-wider font-bold">{text}</span>
    </div>
  );
}
