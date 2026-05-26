import React, { useState, useRef, useEffect } from 'react';
import { 
  Settings2, 
  Layout, 
  ChevronDown, 
  ChevronUp, 
  Image as ImageIcon, 
  Type, 
  Palette, 
  Music,
  Users,
  GripVertical,
  Plus,
  Trash2,
  Layers,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// DnD Kit Imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';

import type {DragEndEvent} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// --- Sortable Item for Layout Tab ---
const SortableLayoutItem = ({ block, index, total, selectedBlockId, onSelect, onReorder }: any) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${selectedBlockId === block.id ? 'bg-indigo-50 border-indigo-200 shadow-sm' : 'bg-white border-slate-100 hover:border-slate-200'}`}
      onClick={() => onSelect(block.id)}
    >
      <div 
        {...attributes} 
        {...listeners}
        className="p-1 bg-slate-50 rounded group-hover:bg-indigo-100 transition-colors cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="w-4 h-4 text-slate-300 group-hover:text-indigo-400" />
      </div>
      <div className="flex-1">
        <p className={`text-[11px] font-black uppercase tracking-tight ${selectedBlockId === block.id ? 'text-indigo-600' : 'text-slate-700'}`}>{block.type}</p>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          disabled={index === 0}
          onClick={(e) => { e.stopPropagation(); onReorder(index, index - 1); }}
          className="p-1 hover:bg-slate-100 rounded text-slate-400 disabled:opacity-20 transition-colors"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        <button 
          disabled={index === total - 1}
          onClick={(e) => { e.stopPropagation(); onReorder(index, index + 1); }}
          className="p-1 hover:bg-slate-100 rounded text-slate-400 disabled:opacity-20 transition-colors"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const BuilderPanel = () => {
  const { 
    config, 
    selectedBlockId, 
    setSelectedBlockId, 
    updateBlockProps, 
    updatePrincipal,
    updateGlobalConfig,
    updateThemeColors,
    resetThemeColors,
    resetBlockProps,
    reorderBlocks,
    setConfig,
    activeEventId
  } = useBuilderStore();
  
  const [activeTab, setActiveTab] = useState<'global' | 'content' | 'layout'>('global');
  const [showResetConfirm, setShowResetConfirm] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // DnD Sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = config.blocks.findIndex((b) => b.id === active.id);
      const newIndex = config.blocks.findIndex((b) => b.id === over.id);

      const newBlocks = arrayMove(config.blocks, oldIndex, newIndex);
      // Use activeEventId to maintain the session
      setConfig({ ...config, blocks: newBlocks }, activeEventId as any);
      
      // Refresh ScrollTrigger in the renderer
      setTimeout(() => ScrollTrigger.refresh(), 100);
    }
  };

  // Sync scroll when selectedBlockId changes
  useEffect(() => {
    if (selectedBlockId && activeTab === 'content') {
      const element = blockRefs.current[selectedBlockId];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [selectedBlockId, activeTab]);

  const setProp = (blockId: string, key: string, value: any) => {
    updateBlockProps(blockId, { [key]: value });
  };

  if (!config) return null;

  return (
    <div className="w-80 h-full bg-white border-r border-slate-200 flex flex-col shadow-2xl relative z-50">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 shrink-0">
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <Settings2 className="w-6 h-6 text-indigo-600" />
          Aamantran Editor
        </h2>
        <div className="flex items-center gap-2 mt-1">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Builder v1.0</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 shrink-0 bg-white">
        <button onClick={() => setActiveTab('global')} className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'global' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/30' : 'text-slate-400 hover:text-slate-600'}`}>Theme</button>
        <button onClick={() => setActiveTab('content')} className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'content' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/30' : 'text-slate-400 hover:text-slate-600'}`}>Content</button>
        <button onClick={() => setActiveTab('layout')} className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'layout' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/30' : 'text-slate-400 hover:text-slate-600'}`}>Layout</button>
      </div>

      {/* Scrollable Area */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 space-y-8 scroll-smooth pb-20">
        
        {activeTab === 'content' && (
          <div className="space-y-4">
            {config.blocks.map((block) => (
              <div 
                key={block.id}
                ref={el => blockRefs.current[block.id] = el}
                className={`rounded-2xl border transition-all duration-300 ${selectedBlockId === block.id ? 'border-indigo-500 shadow-xl shadow-indigo-500/5 ring-1 ring-indigo-500 bg-white' : 'border-slate-100 bg-slate-50/30'}`}
              >
                <button onClick={() => setSelectedBlockId(block.id)} className="w-full p-4 flex items-center justify-between text-left">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${selectedBlockId === block.id ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-100 text-slate-400 shadow-sm'}`}><Layout className="w-4 h-4" /></div>
                    <div>
                      <p className={`text-[11px] font-black uppercase tracking-widest ${selectedBlockId === block.id ? 'text-indigo-600' : 'text-slate-500'}`}>{block.type}</p>
                      <p className="text-[9px] text-slate-400 font-bold font-mono uppercase tracking-tighter">ID: {block.id.split('_')[1]}</p>
                    </div>
                  </div>
                  {selectedBlockId === block.id ? <ChevronUp className="w-4 h-4 text-indigo-600" /> : <ChevronDown className="w-4 h-4 text-slate-300" />}
                </button>
                {selectedBlockId === block.id && (
                  <div className="p-4 pt-0 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-[1px] bg-slate-100 flex-1 mr-4"></div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); resetBlockProps(block.id); }}
                        className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Reset Section
                      </button>
                    </div>
                    {Object.entries(block.props).map(([key, value]) => {
                      if (key.toLowerCase().includes('color')) {
                        return (
                          <div key={key} className="space-y-1.5">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">{key}</label>
                            <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                              <input type="color" value={value as string} onChange={(e) => setProp(block.id, key, e.target.value)} className="w-8 h-8 rounded-md bg-transparent border-none cursor-pointer" />
                              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">{value as string}</span>
                            </div>
                          </div>
                        );
                      }
                      if (key.toLowerCase().includes('url') || key.toLowerCase().includes('image')) {
                        return (
                          <div key={key} className="space-y-1.5">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">{key}</label>
                            <input type="text" value={value as string} onChange={(e) => setProp(block.id, key, e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all" />
                            {value && (value as string).startsWith('http') && (
                              <div className="mt-2 rounded-lg overflow-hidden border border-slate-100 bg-slate-50">
                                {(() => {
                                  try {
                                    const urlStr = value as string;
                                    const isYoutube = urlStr.includes('youtube.com') || urlStr.includes('youtu.be');
                                    if (isYoutube) {
                                      let vId = '';
                                      if (urlStr.includes('youtu.be/')) {
                                        vId = urlStr.split('youtu.be/')[1].split('?')[0];
                                      } else {
                                        vId = new URLSearchParams(new URL(urlStr).search).get('v') || '';
                                      }
                                      return (
                                        <img 
                                          src={`https://img.youtube.com/vi/${vId}/0.jpg`} 
                                          alt="YouTube Preview" 
                                          className="w-full h-24 object-cover opacity-90" 
                                        />
                                      );
                                    }
                                    return <img src={urlStr} alt="preview" className="w-full h-16 object-cover opacity-80" />;
                                  } catch (e) {
                                    return null;
                                  }
                                })()}
                              </div>
                            )}
                          </div>
                        );
                      }
                      if (typeof value === 'string') {
                        return (
                          <div key={key} className="space-y-1.5">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">{key}</label>
                            <textarea value={value} onChange={(e) => setProp(block.id, key, e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none h-20" />
                          </div>
                        );
                      }
                      if (Array.isArray(value)) {
                        return (
                          <div key={key} className="space-y-4">
                            <div className="flex items-center justify-between">
                               <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">{key}</label>
                               <button 
                                 onClick={() => {
                                   const newItem = typeof value[0] === 'object' 
                                     ? { ...value[0], id: `item_${Date.now()}` }
                                     : "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80";
                                   setProp(block.id, key, [...value, newItem]);
                                 }}
                                 className="p-1 hover:bg-indigo-50 rounded-md text-indigo-600 transition-colors"
                               >
                                 <Plus className="w-3 h-3" />
                               </button>
                            </div>
                            <div className="space-y-3">
                              {value.map((item, index) => (
                                <div key={index} className="p-3 bg-white border border-slate-100 rounded-xl space-y-3 shadow-sm group">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-black text-slate-300 uppercase">Item #{index + 1}</span>
                                    <button 
                                      onClick={() => {
                                        const newList = [...value];
                                        newList.splice(index, 1);
                                        setProp(block.id, key, newList);
                                      }}
                                      className="p-1 hover:bg-rose-50 text-slate-300 hover:text-rose-500 transition-colors rounded-md"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                  
                                  {typeof item === 'object' ? (
                                    <div className="grid grid-cols-1 gap-3">
                                      {Object.entries(item).map(([iKey, iValue]) => {
                                        if (iKey === 'id') return null;
                                        return (
                                          <div key={iKey} className="space-y-1">
                                            <label className="text-[8px] font-bold text-slate-400 uppercase">{iKey}</label>
                                            <input 
                                              type="text" 
                                              value={iValue as string} 
                                              placeholder={iKey.toLowerCase().includes('date') ? 'e.g. Oct 24, 2026' : ''}
                                              onChange={(e) => {
                                                const newList = [...value];
                                                newList[index] = { ...newList[index], [iKey]: e.target.value };
                                                setProp(block.id, key, newList);
                                              }}
                                              className="w-full p-2 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-medium"
                                            />
                                          </div>
                                        );
                                      })}
                                    </div>
                                  ) : (
                                    <input 
                                      type="text" 
                                      value={item} 
                                      onChange={(e) => {
                                        const newList = [...value];
                                        newList[index] = e.target.value;
                                        setProp(block.id, key, newList);
                                      }}
                                      className="w-full p-2 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-medium"
                                    />
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'layout' && (
          <div className="space-y-3">
            <h3 className="font-black text-slate-900 uppercase text-[10px] tracking-widest mb-4 flex items-center gap-2">
               <Layers className="w-4 h-4 text-indigo-600" />
               Section Reordering
            </h3>
            
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={config.blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {config.blocks.map((block, index) => (
                    <SortableLayoutItem 
                      key={block.id} 
                      block={block} 
                      index={index} 
                      total={config.blocks.length}
                      selectedBlockId={selectedBlockId}
                      onSelect={setSelectedBlockId}
                      onReorder={reorderBlocks}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        )}

        {activeTab === 'global' && (
          <div className="space-y-8">
            {config.principals && config.principals.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-black text-slate-900 uppercase text-[10px] tracking-widest flex items-center gap-2"><Users className="w-4 h-4 text-indigo-600" />The Happy Couple</h3>
                <div className="space-y-6">
                  {config.principals.map((principal) => (
                    <div key={principal.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-indigo-200"><img src={principal.image} alt={principal.role} className="w-full h-full object-cover" /></div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-slate-900">{principal.role}</p>
                      </div>
                      <div className="space-y-3">
                        <div><label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">First Name</label><input type="text" value={principal.firstName} onChange={(e) => updatePrincipal(principal.id, { firstName: e.target.value })} className="w-full p-2 bg-white border border-slate-100 rounded-lg text-xs font-medium" /></div>
                        <div><label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">Last Name</label><input type="text" value={principal.lastName} onChange={(e) => updatePrincipal(principal.id, { lastName: e.target.value })} className="w-full p-2 bg-white border border-slate-100 rounded-lg text-xs font-medium" /></div>
                        <div><label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">Bio / Parents</label><textarea value={principal.bio} onChange={(e) => updatePrincipal(principal.id, { bio: e.target.value })} className="w-full p-2 bg-white border border-slate-100 rounded-lg text-xs font-medium resize-none h-16" /></div>
                        <div><label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1"><ImageIcon className="w-3 h-3" /> Image URL</label><input type="text" value={principal.image} onChange={(e) => updatePrincipal(principal.id, { image: e.target.value })} className="w-full p-2 bg-white border border-slate-100 rounded-lg text-[10px] font-mono" /></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-6 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-slate-900 uppercase text-[10px] tracking-widest flex items-center gap-2">
                  <Palette className="w-4 h-4 text-indigo-600" />
                  Theme Colors
                </h3>
                <button 
                  onClick={() => resetThemeColors()}
                  className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {Object.entries(config.theme.colors).map(([name, color]) => (
                  <div key={name} className="flex items-center justify-between group">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{name}</label>
                    <div className="flex items-center gap-3 p-1 bg-white rounded-lg border border-slate-100 group-hover:border-indigo-200 transition-all">
                      <input type="color" value={color as string} onChange={(e) => updateThemeColors({ [name]: e.target.value })} className="w-8 h-8 rounded-md overflow-hidden bg-transparent border-none cursor-pointer" />
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase pr-2">{color as string}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 p-4 rounded-2xl border border-slate-100">
              <h3 className="font-black text-slate-900 uppercase text-[10px] tracking-widest flex items-center gap-2"><Music className="w-4 h-4 text-indigo-600" />Audio Settings</h3>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">MP3 Source</label>
                <input type="text" value={config.global.audioUrl || ''} onChange={(e) => updateGlobalConfig({ audioUrl: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="Paste URL" />
              </div>
            </div>

            <div className="space-y-4 p-4 rounded-2xl border border-slate-100">
              <h3 className="font-black text-slate-900 uppercase text-[10px] tracking-widest flex items-center gap-2"><Type className="w-4 h-4 text-indigo-600" />General Settings</h3>
              <div className="space-y-4">
                <div className="space-y-2"><label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">Event Title</label><input type="text" value={config.title} onChange={(e) => updateGlobalConfig({ title: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500/20 outline-none" /></div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">Global Date & Time</label>
                  <input 
                    type="datetime-local" 
                    value={config.global.date ? new Date(config.global.date).toISOString().slice(0, 16) : ''} 
                    onChange={(e) => updateGlobalConfig({ date: new Date(e.target.value).toISOString() })} 
                    className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500/20 outline-none" 
                  />
                  <p className="text-[9px] text-slate-400 italic pl-1">This date controls the main countdown timer.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-100 shrink-0">
        <div className="flex items-center justify-between text-slate-400 px-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[9px] font-bold uppercase tracking-widest">Active Sync</span>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Ready</span>
        </div>
      </div>
    </div>
  );
};
