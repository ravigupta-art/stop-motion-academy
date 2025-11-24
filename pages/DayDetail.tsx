import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DayModule, Language, Feedback, LearnerStats } from '../types';
import { ChevronLeft, Upload, FileText, Image as ImageIcon, Video, Sparkles, Wand2, Play, CheckSquare, Square, BookOpen } from 'lucide-react';
import { analyzeUpload, generateInspirationImage } from '../services/geminiService';

interface DayDetailProps {
  days: DayModule[];
  setDays: React.Dispatch<React.SetStateAction<DayModule[]>>;
  setStats: React.Dispatch<React.SetStateAction<LearnerStats>>;
  lang: Language;
}

export const DayDetail: React.FC<DayDetailProps> = ({ days, setDays, setStats, lang }) => {
  const { dayId } = useParams<{ dayId: string }>();
  const id = parseInt(dayId || '0');
  const day = days.find(d => d.id === id);
  
  const [activeTab, setActiveTab] = useState<'learn' | 'create' | 'inspire'>('learn');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  
  // Image Generation State
  const [genPrompt, setGenPrompt] = useState('');
  const [genSize, setGenSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [genAspect, setGenAspect] = useState('1:1');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!day) return <div>Day not found</div>;

  const toggleTask = (taskId: string) => {
    setDays(prevDays => prevDays.map(d => {
      if (d.id === id) {
        const updatedTasks = d.tasks.map(t => 
          t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        // Check if all tasks are completed
        const allCompleted = updatedTasks.every(t => t.completed);
        return { ...d, tasks: updatedTasks, isCompleted: allCompleted };
      }
      return d;
    }));
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    setFeedback(null);

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      
      let type: 'image' | 'video' | 'text' = 'image';
      if (file.type.startsWith('text') || file.type.includes('pdf')) type = 'text';
      else if (file.type.startsWith('video')) type = 'video';
      else if (file.type.startsWith('image')) type = 'image';

      const result = await analyzeUpload(base64Data, file.type, type);
      setFeedback(result);
      setIsAnalyzing(false);
      
      // Update XP
      setStats(prev => ({ ...prev, xp: prev.xp + 50 }));
      
      // Mark upload task as done if it exists
      const uploadTask = day.tasks.find(t => t.type === 'upload');
      if (uploadTask) {
         toggleTask(uploadTask.id);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateImage = async () => {
      if (!genPrompt) return;
      setIsGenerating(true);
      const result = await generateInspirationImage(genPrompt, genSize, genAspect);
      setGeneratedImage(result);
      setIsGenerating(false);
  };

  // Calculate day progress
  const completedCount = day.tasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / day.tasks.length) * 100);

  return (
    <div className="space-y-6 pb-20 max-w-2xl mx-auto md:max-w-none">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-black font-bold mb-2 transition-colors">
         <ChevronLeft size={20} />
         {lang === Language.EN ? 'Back to Dashboard' : 'डैशबोर्ड पर वापस'}
      </Link>
      
      <div className="flex flex-col gap-4">
        <div>
           <div className="text-secondary font-bold text-sm tracking-widest uppercase mb-1">
             {lang === Language.EN ? `DAY 0${day.id}` : `दिन 0${day.id}`}
           </div>
           <h1 className="text-3xl font-display font-bold leading-tight">{lang === Language.EN ? day.title : day.titleHi}</h1>
        </div>

        {/* Day Progress Bar */}
        <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
             <div 
               className="bg-success h-full transition-all duration-500 ease-out" 
               style={{ width: `${progressPercent}%` }}
             ></div>
        </div>
        <div className="text-right text-xs font-bold text-gray-500">
          {progressPercent}% Complete
        </div>

        <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
             <button 
                onClick={() => setActiveTab('learn')}
                className={`flex-shrink-0 px-5 py-2 rounded-full font-bold border-2 transition-all ${activeTab === 'learn' ? 'bg-white border-black shadow-pastel-sm translate-y-[-2px]' : 'border-transparent text-gray-500 hover:bg-gray-100'}`}
             >
                Learn & Checklist
             </button>
             <button 
                onClick={() => setActiveTab('create')}
                className={`flex-shrink-0 px-5 py-2 rounded-full font-bold border-2 transition-all ${activeTab === 'create' ? 'bg-white border-black shadow-pastel-sm translate-y-[-2px]' : 'border-transparent text-gray-500 hover:bg-gray-100'}`}
             >
                Create & Upload
             </button>
             <button 
                onClick={() => setActiveTab('inspire')}
                className={`flex-shrink-0 px-5 py-2 rounded-full font-bold border-2 transition-all ${activeTab === 'inspire' ? 'bg-white border-black shadow-pastel-sm translate-y-[-2px]' : 'border-transparent text-gray-500 hover:bg-gray-100'}`}
             >
                AI Inspire
             </button>
        </div>
      </div>

      {activeTab === 'learn' && (
         <div className="grid gap-6 animate-in slide-in-from-right-4 duration-300">
             
             {/* General Day Content */}
             {day.id !== 2 && (
                <div className="bg-black aspect-video rounded-2xl flex items-center justify-center text-white relative overflow-hidden group cursor-pointer shadow-pastel">
                    <div className="absolute inset-0 bg-gray-800 opacity-50 group-hover:opacity-40 transition-opacity"></div>
                    <Play size={48} className="relative z-10 group-hover:scale-110 transition-transform" />
                    <span className="absolute bottom-4 left-4 font-bold">Watch Tutorial</span>
                </div>
             )}

             {/* Day 02 Specific Content: Scripting */}
             {day.id === 2 && (
               <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl border-2 border-outline shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-purple-100 p-2 rounded-full text-purple-600"><BookOpen size={24} /></div>
                      <h3 className="font-display font-bold text-xl">The Story Arc</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Every great stop-motion needs a simple story. Use the 3-Act Structure:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex gap-3 bg-purple-50 p-3 rounded-lg border border-purple-100">
                        <span className="font-bold text-purple-600">1. Setup:</span> 
                        <span className="text-sm">Introduce your character and their goal. (e.g., Robot wants a flower).</span>
                      </li>
                      <li className="flex gap-3 bg-purple-50 p-3 rounded-lg border border-purple-100">
                         <span className="font-bold text-purple-600">2. Conflict:</span> 
                         <span className="text-sm">Something gets in the way! (e.g., A big rock blocks the path).</span>
                      </li>
                      <li className="flex gap-3 bg-purple-50 p-3 rounded-lg border border-purple-100">
                         <span className="font-bold text-purple-600">3. Resolution:</span> 
                         <span className="text-sm">They overcome it (or don't). (e.g., Robot builds a ramp).</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border-2 border-outline shadow-sm">
                     <h3 className="font-display font-bold text-xl mb-4">Storyboard Template</h3>
                     <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                          <div key={i} className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-300 font-bold text-xl">
                            {i}
                          </div>
                        ))}
                     </div>
                     <p className="text-xs text-gray-500 mt-2 text-center">Sketch simple stick figures to plan your shots.</p>
                  </div>
               </div>
             )}

             <div className="bg-surface p-6 rounded-2xl border-2 border-outline">
                 <h3 className="font-display font-bold text-xl mb-4">
                    {day.id === 0 ? "Preparation Checklist" : "Tasks & Checklist"}
                 </h3>
                 <p className="text-gray-600 mb-6">
                    {day.description}
                 </p>
                 
                 <div className="space-y-3">
                    {day.tasks.map((task) => (
                       <button 
                          key={task.id}
                          onClick={() => toggleTask(task.id)}
                          className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                             task.completed 
                               ? 'bg-green-50 border-green-200 text-green-800' 
                               : 'bg-white border-gray-200 hover:border-black text-gray-700'
                          }`}
                       >
                          {task.completed ? <CheckSquare className="flex-shrink-0 text-green-600" /> : <Square className="flex-shrink-0 text-gray-400" />}
                          <span className={`${task.completed ? 'line-through opacity-70' : 'font-medium'}`}>
                             {lang === Language.EN ? task.label : task.labelHi}
                          </span>
                       </button>
                    ))}
                 </div>
             </div>
         </div>
      )}

      {activeTab === 'create' && (
         <div className="animate-in slide-in-from-right-4 duration-300">
             <div className="bg-surface p-8 rounded-2xl border-2 border-outline border-dashed text-center space-y-4">
                 <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                     <Upload size={32} />
                 </div>
                 <h3 className="font-display font-bold text-xl">Upload your Work</h3>
                 <p className="text-gray-500 max-w-sm mx-auto">Upload your script (PDF), storyboard (JPG), or animation video (MP4) to get instant AI feedback.</p>
                 
                 <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*,video/*,application/pdf,text/plain"
                    onChange={handleFileUpload}
                 />
                 
                 <div className="flex justify-center gap-4">
                    <button onClick={() => fileInputRef.current?.click()} className="bg-primary text-white px-6 py-3 rounded-full font-bold border-2 border-black hover:shadow-pastel-sm transition-all flex items-center gap-2">
                        <FileText size={18} /> Select File
                    </button>
                 </div>
             </div>

             {isAnalyzing && (
                 <div className="mt-8 p-6 bg-white rounded-2xl border-2 border-outline flex items-center justify-center gap-3">
                     <Sparkles className="animate-spin text-secondary" />
                     <span className="font-bold">Gemini AI is analyzing your work...</span>
                 </div>
             )}

             {feedback && (
                 <div className="mt-8 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border-2 border-outline shadow-pastel">
                        <div className="flex items-center gap-2 mb-6">
                            <Sparkles className="text-secondary" fill="currentColor" />
                            <h3 className="font-display font-bold text-xl">AI Coach Feedback</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className={`p-4 rounded-xl border-2 ${feedback.clarity === 'Good' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                                <div className="text-xs font-bold uppercase opacity-70 mb-1">Clarity</div>
                                <div className="font-bold text-lg">{feedback.clarity}</div>
                            </div>
                            <div className={`p-4 rounded-xl border-2 ${feedback.timing === 'Smooth' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-orange-50 border-orange-200 text-orange-800'}`}>
                                <div className="text-xs font-bold uppercase opacity-70 mb-1">Timing/Pacing</div>
                                <div className="font-bold text-lg">{feedback.timing}</div>
                            </div>
                            <div className="p-4 rounded-xl border-2 bg-blue-50 border-blue-200 text-blue-800">
                                <div className="text-xs font-bold uppercase opacity-70 mb-1">Lighting/Style</div>
                                <div className="font-bold text-lg">{feedback.lighting}</div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h4 className="font-bold">Coach Notes:</h4>
                            <ul className="list-disc pl-5 space-y-1 text-gray-700">
                                {feedback.notes.map((note, i) => <li key={i}>{note}</li>)}
                            </ul>
                            
                            <div className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl flex items-start gap-3">
                                <div className="bg-yellow-400 text-white rounded-full p-1 mt-1"><Sparkles size={12} /></div>
                                <div>
                                    <span className="font-bold block text-yellow-800 text-sm uppercase mb-1">Action Tip</span>
                                    <p className="text-gray-800 font-medium">{feedback.actionTip}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                 </div>
             )}
         </div>
      )}

      {activeTab === 'inspire' && (
          <div className="animate-in slide-in-from-right-4 duration-300">
             <div className="bg-surface p-6 rounded-2xl border-2 border-outline space-y-6">
                 <div className="flex items-center gap-2">
                     <Wand2 className="text-secondary" />
                     <h3 className="font-display font-bold text-xl">Generate Ideas</h3>
                 </div>
                 <p className="text-sm text-gray-600">Stuck? Ask AI to visualize a character or scene for you!</p>
                 
                 <div className="space-y-4">
                     <textarea 
                        className="w-full p-4 rounded-xl border-2 border-gray-300 focus:border-black outline-none min-h-[100px]"
                        placeholder="Describe a character or scene (e.g., 'A clay robot walking on a cardboard moon')..."
                        value={genPrompt}
                        onChange={(e) => setGenPrompt(e.target.value)}
                     />
                     
                     <div className="flex flex-wrap gap-4">
                        <select 
                            className="p-2 rounded-lg border-2 border-gray-300 font-bold text-sm bg-white"
                            value={genSize}
                            onChange={(e) => setGenSize(e.target.value as any)}
                        >
                            <option value="1K">Size: 1K</option>
                            <option value="2K">Size: 2K</option>
                            <option value="4K">Size: 4K</option>
                        </select>

                        <select 
                            className="p-2 rounded-lg border-2 border-gray-300 font-bold text-sm bg-white"
                            value={genAspect}
                            onChange={(e) => setGenAspect(e.target.value)}
                        >
                            <option value="1:1">Square (1:1)</option>
                            <option value="16:9">Landscape (16:9)</option>
                            <option value="9:16">Portrait (9:16)</option>
                            <option value="4:3">Standard (4:3)</option>
                            <option value="3:4">Vertical (3:4)</option>
                        </select>
                        
                        <button 
                            disabled={isGenerating || !genPrompt}
                            onClick={handleGenerateImage}
                            className="bg-secondary text-white px-6 py-2 rounded-lg font-bold border-2 border-black hover:shadow-pastel-sm transition-all disabled:opacity-50 ml-auto w-full md:w-auto"
                        >
                            {isGenerating ? 'Dreaming...' : 'Generate Image'}
                        </button>
                     </div>
                 </div>

                 {generatedImage && (
                     <div className="mt-6 rounded-xl overflow-hidden border-2 border-outline shadow-pastel">
                         <img src={generatedImage} alt="Generated inspiration" className="w-full h-auto" />
                     </div>
                 )}
             </div>
          </div>
      )}
    </div>
  );
};