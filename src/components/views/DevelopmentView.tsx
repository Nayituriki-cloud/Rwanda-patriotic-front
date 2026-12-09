import { useState } from 'react';
import type { DevelopmentProject, LanguageCode } from '../../types/platform.ts';
import { UI_COPY } from '../../i18n/translations.ts';
import { ResilientImage } from '../ResilientImage.tsx';

interface DevelopmentViewProps {
  lang: LanguageCode;
  projects: DevelopmentProject[];
}

const SECTORS = [
  'all',
  'infrastructure',
  'education',
  'healthcare',
  'technology',
  'agriculture',
  'economy',
  'youth',
] as const;

export function DevelopmentView({ lang, projects }: DevelopmentViewProps) {
  const copy = UI_COPY[lang];
  const [selectedSector, setSelectedSector] = useState<string>('all');

  const filtered = projects.filter((p) =>
    selectedSector === 'all' ? true : p.sector === selectedSector,
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <header className="space-y-4 border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#15803D]">
          Vision 2050 & NST2
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900">
          {copy.development.title}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
          {copy.development.subtitle}
        </p>

        <div className="pt-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {SECTORS.map((sector) => (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedSector === sector
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sector === 'all'
                  ? copy.development.allSectors
                  : copy.development.sectorLabels[sector]}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
          >
            <div className="h-48 bg-slate-100 overflow-hidden">
              <ResilientImage
                src={project.imageUrl}
                alt={project.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold uppercase tracking-wider text-[#15803D]">
                    {copy.development.sectorLabels[project.sector] || project.sector}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.timeframe}</span>
                </div>
                <h2 className="text-xl font-serif font-semibold text-slate-900 leading-snug">
                  {project.title[lang]}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="space-y-2">
                  {project.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="text-slate-600">{metric.label[lang]}</span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                        {metric.value} {metric.unit}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{copy.development.progressLabel}</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {project.progressPercent}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#15803D] rounded-full transition-all"
                      style={{ width: `${project.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
