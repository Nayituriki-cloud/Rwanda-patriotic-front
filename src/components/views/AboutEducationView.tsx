import { useState } from 'react';
import { BookOpen, Download } from 'lucide-react';
import type { EducationalModule, LanguageCode } from '../../types/platform.ts';
import {
  HISTORICAL_MILESTONES,
  ORGANIZATIONAL_TIERS,
  UI_COPY,
} from '../../i18n/translations.ts';
import { ResilientImage } from '../ResilientImage.tsx';

export type AboutTab = 'overview' | 'milestones' | 'structure' | 'education';

interface AboutEducationViewProps {
  lang: LanguageCode;
  modules: EducationalModule[];
  initialTab?: AboutTab;
}

export function AboutEducationView({
  lang,
  modules,
  initialTab = 'overview',
}: AboutEducationViewProps) {
  const copy = UI_COPY[lang];
  const [activeTab, setActiveTab] = useState<AboutTab>(initialTab);
  const [topicFilter, setTopicFilter] = useState<string>('all');

  const filteredModules = modules.filter((m) =>
    topicFilter === 'all' ? true : m.topic === topicFilter,
  );

  const handleDownloadGuide = (mod: EducationalModule) => {
    const content = mod.resourceContent[lang] || mod.resourceContent.en;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = mod.resourceFileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <header className="space-y-4 border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#0A4D8C]">
          {copy.slogan}
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900">
          {copy.about.title}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
          {copy.about.lead}
        </p>

        {/* Sub-navigation segmented tabs */}
        <div className="pt-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {(
              [
                ['overview', copy.about.tabOverview],
                ['milestones', copy.about.tabMilestones],
                ['structure', copy.about.tabStructure],
                ['education', copy.about.tabEducation],
              ] as [AboutTab, string][]
            ).map(([tabKey, label]) => (
              <button
                key={tabKey}
                type="button"
                onClick={() => setActiveTab(tabKey)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tabKey
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {activeTab === 'overview' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 h-72 lg:h-auto rounded-xl overflow-hidden border border-slate-200">
              <ResilientImage
                src="/src/assets/images/history_liberation_memorial_1796851656262.jpg"
                alt="Memorial architecture and serene gardens of remembrance in Kigali"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <h2 className="text-xl font-serif font-semibold text-slate-900">
                  {copy.about.missionTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {copy.about.missionBody}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <h2 className="text-xl font-serif font-semibold text-slate-900">
                  {copy.about.visionTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {copy.about.visionBody}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <h2 className="text-xl font-serif font-semibold text-slate-900">
                  {copy.about.valuesTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {copy.about.valuesBody}
                </p>
              </div>
            </div>
          </div>

          <section className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
            <h2 className="text-2xl font-serif font-semibold text-slate-900">
              {copy.about.leadershipTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
              {copy.about.leadershipIntro}
            </p>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              {copy.independenceNotice}
            </p>
          </section>
        </div>
      )}

      {activeTab === 'milestones' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HISTORICAL_MILESTONES.map((item) => (
            <div
              key={item.year}
              className="bg-white border border-slate-200 rounded-xl p-7 space-y-3"
            >
              <span className="text-sm font-mono font-semibold text-[#0072CE] tabular-nums">
                {item.year}
              </span>
              <h2 className="text-xl font-serif font-semibold text-slate-900">
                {item.title[lang]}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description[lang]}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'structure' && (
        <div className="space-y-8">
          <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
            {copy.about.structureIntro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORGANIZATIONAL_TIERS.map((tier) => (
              <div
                key={tier.tier}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <span className="text-xs font-mono font-semibold tracking-widest text-[#15803D]">
                  TIER {tier.tier}
                </span>
                <h3 className="text-lg font-serif font-semibold text-slate-900">
                  {tier.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {tier.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'education' && (
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-serif font-semibold text-slate-900">
                {copy.education.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                {copy.education.subtitle}
              </p>
            </div>
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {(['all', 'history', 'civic_education', 'national_values', 'governance'] as const).map(
                (topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setTopicFilter(topic)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      topicFilter === topic
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {topic === 'all'
                      ? copy.education.allTopics
                      : copy.education.topicLabels[topic]}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredModules.map((mod) => (
              <article
                key={mod.id}
                className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold uppercase tracking-wider text-[#0A4D8C]">
                      {copy.education.topicLabels[mod.topic]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {mod.readTimeMinutes} {copy.education.readMinutes}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-slate-900 leading-snug">
                    {mod.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.summary[lang]}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {mod.keyPoints[lang].map((point, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-700 leading-relaxed flex items-start gap-2.5"
                      >
                        <BookOpen
                          className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-slate-400 truncate">
                    {mod.resourceFileName}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDownloadGuide(mod)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.education.downloadGuide}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
