'use client';
import React from 'react';
import { Menu, Home, User, Search, X, MessageCircle, MapPin, PackageSearch, RefreshCcw, FolderOpen, LayoutGrid } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { POLICY_CONTENT, POLICY_TITLES } from '@/lib/policies';

const WHATSAPP_URL = 'https://wa.me/919332376959';

export function BottomNav({
  onMenu,
  onHome,
  onAccount,
  onSearch,
}: {
  onMenu: () => void;
  onHome: () => void;
  onAccount: () => void;
  onSearch: () => void;
}) {
  const { t } = useLang();
  const items = [
    { icon: Menu, label: t('navMenu'), action: onMenu },
    { icon: Home, label: t('navHome'), action: onHome },
    { icon: User, label: t('navAccount'), action: onAccount },
    { icon: Search, label: t('navSearch'), action: onSearch },
  ];
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-4">
        {items.map(({ icon: Icon, label, action }) => (
          <button
            key={label}
            onClick={action}
            className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-gray-600 hover:text-emerald-800 active:bg-emerald-50 active:text-emerald-900 transition"
          >
            <Icon size={20} strokeWidth={1.9} />
            <span className="text-[10px] font-bold leading-none">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

export function InfoDrawer({
  open,
  onClose,
  categories,
  onSelectCategory,
  onTrack,
  onReturns,
  onPolicies,
}: {
  open: boolean;
  onClose: () => void;
  categories: string[];
  onSelectCategory: (category: string) => void;
  onTrack: () => void;
  onReturns: () => void;
  onPolicies: () => void;
}) {
  const { t, lang } = useLang();
  if (!open) return null;

  const quickLinks = [
    { icon: PackageSearch, label: t('trackBtn'), action: onTrack },
    { icon: RefreshCcw, label: t('returnsBtn'), action: onReturns },
    { icon: FolderOpen, label: t('policiesTitle'), action: onPolicies },
  ];

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute left-0 top-0 bottom-0 w-80 max-w-[85%] bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
        <div className="bg-gradient-to-r from-[#0d0d0d] to-[#1a1608] text-white px-4 py-4 flex items-center justify-between border-b-2 border-[#D4AF37]/60">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/1796572452911.jpg"
              alt="ARSIAN SMART AGRO"
              className="h-11 w-16 rounded-lg bg-white object-cover object-[center_35%] shadow-sm flex-shrink-0"
            />
            <span className="text-sm font-extrabold tracking-wide text-[#F3E7BE] truncate">ARSIAN SMART AGRO</span>
          </div>
          <button
            onClick={onClose}
            className="text-[#D4AF37]/80 hover:text-[#FFE066] transition p-1 rounded-full"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          <section>
            <h4 className="text-xs font-extrabold uppercase tracking-wide text-emerald-900 mb-1.5">
              {POLICY_TITLES.about[lang]}
            </h4>
            <p dir={lang === 'ur' ? 'rtl' : undefined} className="text-xs text-gray-600 leading-relaxed">
              {POLICY_CONTENT.about[lang]}
            </p>
          </section>

          <section>
            <h4 className="text-xs font-extrabold uppercase tracking-wide text-emerald-900 mb-1.5">
              {t('footerContact')}
            </h4>
            <div className="space-y-1.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-gray-700 hover:text-green-700 transition"
              >
                <MessageCircle size={14} className="text-green-600 flex-shrink-0" />
                <span>{t('footerWhatsApp')}</span>
              </a>
              <p className="flex items-center gap-2 text-xs text-gray-700">
                <MapPin size={14} className="text-emerald-700 flex-shrink-0" />
                <span>{t('footerLocation')}</span>
              </p>
            </div>
          </section>

          <section>
            <h4 className="text-xs font-extrabold uppercase tracking-wide text-emerald-900 mb-1.5">
              {t('drawerQuickLinks')}
            </h4>
            <div className="space-y-1">
              {quickLinks.map(({ icon: Icon, label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-gray-700 bg-gray-50 hover:bg-emerald-50 hover:text-emerald-900 transition"
                >
                  <Icon size={14} className="text-emerald-700 flex-shrink-0" />
                  <span className="text-left">{label}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-xs font-extrabold uppercase tracking-wide text-emerald-900 mb-1.5">
              {t('drawerCategories')}
            </h4>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => onSelectCategory('all')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-gray-700 bg-gray-50 hover:bg-emerald-50 hover:text-emerald-900 transition"
              >
                <LayoutGrid size={13} className="text-emerald-700 flex-shrink-0" />
                <span>{t('catAll')}</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-gray-700 bg-gray-50 hover:bg-emerald-50 hover:text-emerald-900 transition"
                >
                  <LayoutGrid size={13} className="text-emerald-700 flex-shrink-0" />
                  <span className="truncate">{cat}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
