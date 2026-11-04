import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { ArchFrame } from '../../ui/Ornaments';
import { ThemePreview } from '../../ui/ThemePreview';
import { THEME_CATALOG } from '../../../core/themeCatalog';

interface DemosTabProps {
  onUseTemplate?: (themeId: string) => void;
}

export default function DemosTab({ onUseTemplate }: DemosTabProps) {
  return (
    <div className="animate-rise">
      <p className="eyebrow">The collection</p>
      <h2 className="display-md text-maroon-deep mt-2">Themes</h2>
      <p className="text-ink-soft font-light mt-2 max-w-lg">Each design is a complete invitation. Open one to see it exactly as your guests will.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-10 mt-10">
        {THEME_CATALOG.map((theme) => (
          <article key={theme.id} className="flex flex-col">
            <Link to={`/demo/${theme.id}`} className="block px-1.5 pt-1.5 sm:px-2.5 sm:pt-2.5" aria-label={`Preview ${theme.name}`}>
              <ArchFrame className="aspect-[3/4]">
                <ThemePreview themeId={theme.id} title={`${theme.name} invitation preview`} className="w-full h-full" />
              </ArchFrame>
            </Link>
            <div className="mt-5 flex-1 flex flex-col">
              <p className="eyebrow !text-[0.56rem] !tracking-[0.2em]">{theme.mood}</p>
              <h3 className="font-display text-xl sm:text-2xl leading-tight text-maroon-deep mt-1">{theme.name}</h3>
              <p className="hidden sm:block text-sm text-ink-soft font-light leading-relaxed mt-2 flex-1">{theme.description}</p>
              <div className="mt-4 flex flex-col gap-2">
                <button onClick={() => onUseTemplate?.(theme.id)} className="btn-royal w-full !min-h-[2.75rem] !px-3 !text-[0.66rem]">
                  Use design
                </button>
                <Link to={`/demo/${theme.id}`} className="btn-outline w-full !min-h-[2.75rem] !px-3 !text-[0.66rem]">
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
