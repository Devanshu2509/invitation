import { useEffect, useRef } from 'react';
import { GripVertical, ChevronDown, RotateCcw, Users, Music, CalendarClock, Image as ImageIcon } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { THEME_CATALOG } from '../../core/themeCatalog';
import type { BlockConfig } from '../../types/schema';
import { PropField, TextField, MediaField, ColorField, Toggle } from './fields';
import { sectionMeta, colorLabel } from './labels';
import { SongPicker } from './SongPicker';
import { BUILDER_TABS, scrollPreviewTo, type BuilderTab } from './builderTabs';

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

// datetime-local works in local time; the config stores an ISO (UTC) string
const toLocalInput = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const Section = ({ title, icon: Icon, children, action }: { title: string; icon: typeof Users; children: React.ReactNode; action?: React.ReactNode }) => (
  <section className="space-y-4">
    <div className="flex items-center justify-between gap-3">
      <h3 className="flex items-center gap-2.5 font-display text-xl text-maroon-deep">
        <span className="w-8 h-8 rounded-full bg-parchment flex items-center justify-center text-maroon">
          <Icon className="w-4 h-4" strokeWidth={1.6} />
        </span>
        {title}
      </h3>
      {action}
    </div>
    {children}
  </section>
);

// --- A section card: drag to reorder, tap to edit ---
const SectionCard = ({ block, expanded, onToggle, onShowCouple }: {
  block: BlockConfig; expanded: boolean; onToggle: () => void; onShowCouple: () => void;
}) => {
  const { updateBlockProps, resetBlockProps } = useBuilderStore();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const cardRef = useRef<HTMLDivElement | null>(null);
  const meta = sectionMeta(block.type);
  const Icon = meta.icon;
  const entries = Object.entries(block.props || {});

  // When a section is picked in the preview, bring its card into view
  useEffect(() => {
    if (expanded) cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [expanded]);

  return (
    <div
      ref={(el) => { setNodeRef(el); cardRef.current = el; }}
      style={{ transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 50 : undefined }}
      className={`rounded-[20px] border bg-[#FFFDF8] transition-shadow ${
        expanded ? 'border-gold shadow-[0_12px_30px_-16px_rgba(62,10,18,0.35)]' : 'border-sandal'
      } ${isDragging ? 'shadow-2xl opacity-90' : ''}`}
    >
      <div className="flex items-center gap-1 pr-2">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag to reorder ${meta.label}`}
          className="self-stretch px-2.5 flex items-center text-ink-soft/40 hover:text-gold cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'none' }}
        >
          <GripVertical className="w-4 h-4" />
        </button>
        <button type="button" onClick={onToggle} aria-expanded={expanded} className="flex-1 min-w-0 flex items-center gap-3 py-3.5 text-left cursor-pointer">
          <span className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors ${expanded ? 'bg-maroon text-gold-pale' : 'bg-parchment text-maroon'}`}>
            <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.95rem] text-ink">{meta.label}</span>
            {meta.hint && <span className="block text-xs text-ink-soft truncate">{meta.hint}</span>}
          </span>
          <ChevronDown className={`w-4 h-4 text-ink-soft shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {expanded && (
        <div className="px-4 pb-5 pt-1 space-y-5 border-t border-sandal/70">
          <div className="pt-4 space-y-5">
            {block.type === 'intro' && (
              <button type="button" onClick={onShowCouple} className="w-full text-left rounded-2xl bg-parchment p-4 text-sm text-ink-soft cursor-pointer hover:bg-sandal/50 transition-colors">
                Names, photos and family details are edited in <span className="text-maroon underline underline-offset-4">Details → Couple</span>.
              </button>
            )}
            {entries.length === 0 && block.type !== 'intro' && (
              <p className="rounded-2xl bg-parchment p-4 text-sm text-ink-soft">
                This section is designed by the theme and has nothing to fill in. You can still move it up or down.
              </p>
            )}
            {entries.map(([key, value]) => (
              <PropField key={key} propKey={key} value={value} onChange={(next) => updateBlockProps(block.id, { [key]: next })} />
            ))}
          </div>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={() => resetBlockProps(block.id)}
              className="flex items-center gap-2 text-[0.68rem] tracking-[0.16em] uppercase text-ink-soft hover:text-maroon cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to the theme's original
            </button>
          )}
        </div>
      )}
    </div>
  );
};

interface BuilderPanelProps {
  activeTab: BuilderTab;
  onTabChange: (tab: BuilderTab) => void;
}

/** The editing controls. Shown as a sidebar on large screens and inside a sheet on phones. */
export const BuilderPanel = ({ activeTab, onTabChange }: BuilderPanelProps) => {
  const {
    config,
    selectedBlockId,
    setSelectedBlockId,
    updatePrincipal,
    updateGlobalConfig,
    updateThemeColors,
    resetThemeColors,
    setConfig,
    activeEventId
  } = useBuilderStore();

  // DnD Sensors: a short drag distance keeps taps on the handle from starting a drag
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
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
      setConfig({ ...config, blocks: newBlocks }, activeEventId || undefined);

      // Refresh ScrollTrigger in the renderer
      setTimeout(() => ScrollTrigger.refresh(), 100);
    }
  };

  const toggleSection = (blockId: string) => {
    if (selectedBlockId === blockId) {
      setSelectedBlockId(null);
    } else {
      setSelectedBlockId(blockId);
      scrollPreviewTo(blockId);
    }
  };

  if (!config) return null;

  const theme = THEME_CATALOG.find((t) => t.id === config.theme?.id);

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Tabs */}
      <div className="shrink-0 px-4 pt-3 pb-3">
        <div className="grid grid-cols-3 p-1 rounded-full bg-parchment border border-sandal" role="tablist">
          {BUILDER_TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-2.5 rounded-full text-[0.68rem] tracking-[0.16em] uppercase transition-all cursor-pointer ${
                activeTab === tab.id ? 'bg-maroon text-ivory shadow-md' : 'text-ink-soft hover:text-maroon'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Area */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 pb-10 pt-2">
        {activeTab === 'details' && (
          <div className="space-y-9">
            <Section title="The occasion" icon={CalendarClock}>
              <TextField
                label="Invitation name"
                value={config.title || ''}
                onChange={(title) => setConfig({ ...config, title }, activeEventId || undefined)}
                hint="Shown in your studio and on your QR card."
              />
              <div>
                <label htmlFor="event-date" className="field-label">Date & time</label>
                <input
                  id="event-date"
                  type="datetime-local"
                  value={toLocalInput(config.global.date)}
                  onChange={(e) => {
                    const d = new Date(e.target.value);
                    if (!Number.isNaN(d.getTime())) updateGlobalConfig({ date: d.toISOString() });
                  }}
                  className="field"
                />
                <p className="text-xs text-ink-soft/80 mt-1.5">The countdown on your invitation ticks down to this moment.</p>
              </div>
            </Section>

            {config.principals && config.principals.length > 0 && (
              <Section title="Couple" icon={Users}>
                <div className="space-y-4">
                  {config.principals.map((principal) => (
                    <div key={principal.id} className="rounded-[20px] border border-sandal bg-[#FFFDF8] p-4 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-gold-light ring-offset-2 ring-offset-[#FFFDF8] bg-parchment flex items-center justify-center">
                          {principal.image ? <img src={principal.image} alt="" className="w-full h-full object-cover" /> : <ImageIcon className="w-5 h-5 text-ink-soft/50" />}
                        </div>
                        <div>
                          <p className="font-display text-xl text-ink">{[principal.firstName, principal.lastName].filter(Boolean).join(' ') || 'Name'}</p>
                          <p className="eyebrow !text-[0.6rem]">{principal.role}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <TextField label="First name" value={principal.firstName || ''} onChange={(v) => updatePrincipal(principal.id, { firstName: v })} />
                        <TextField label="Last name" value={principal.lastName || ''} onChange={(v) => updatePrincipal(principal.id, { lastName: v })} />
                      </div>
                      <TextField label="Family line" value={principal.bio || ''} onChange={(v) => updatePrincipal(principal.id, { bio: v })} multiline placeholder="e.g. Daughter of Mr. & Mrs. Sharma" />
                      <MediaField label="Photo" value={principal.image || ''} onChange={(v) => updatePrincipal(principal.id, { image: v })} kind="image" />
                    </div>
                  ))}
                </div>
              </Section>
            )}

            <Section title="Music" icon={Music}>
              <Toggle
                label="Play music"
                hint="Begins softly when guests open the envelope"
                checked={config.global.isMusicEnabled !== false}
                onChange={(on) => updateGlobalConfig({ isMusicEnabled: on })}
              />
              {config.global.isMusicEnabled !== false && (
                <SongPicker value={config.global.audioUrl} onChange={(url) => updateGlobalConfig({ audioUrl: url })} />
              )}
            </Section>
          </div>
        )}

        {activeTab === 'sections' && (
          <div>
            <p className="text-sm text-ink-soft font-light mb-4">
              Tap a section to edit it, or drag <GripVertical className="inline w-3.5 h-3.5 -mt-0.5" /> to change the order.
            </p>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={config.blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2.5">
                  {config.blocks.map((block) => (
                    <SectionCard
                      key={block.id}
                      block={block}
                      expanded={selectedBlockId === block.id}
                      onToggle={() => toggleSection(block.id)}
                      onShowCouple={() => onTabChange('details')}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        )}

        {activeTab === 'style' && (
          <div className="space-y-6">
            {theme && (
              <div className="rounded-[20px] bg-royal-night text-ivory p-5">
                <p className="eyebrow !text-gold-light">Theme</p>
                <p className="font-display text-2xl mt-1">{theme.name}</p>
                <p className="text-sm text-ivory/65 font-light mt-1">{theme.description}</p>
              </div>
            )}
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-maroon-deep">Colours</h3>
              <button
                type="button"
                onClick={() => resetThemeColors()}
                className="flex items-center gap-2 text-[0.68rem] tracking-[0.16em] uppercase text-ink-soft hover:text-maroon cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {Object.entries(config.theme.colors).map(([name, color]) => (
                <ColorField key={name} label={colorLabel(name)} value={color as string} onChange={(v) => updateThemeColors({ [name]: v })} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
