'use client';

import { useI18n } from '@/i18n/context';
import { locales, localeNames } from '@/i18n/config';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';
import { Globe } from 'lucide-react';

export function LanguageSelector() {
  const { locale, setLocale } = useI18n();

  return (
    <Select value={locale} onValueChange={(v) => setLocale(v as typeof locale)}>
      <SelectTrigger className="w-[140px] min-h-[44px] border-0 bg-transparent shadow-none focus:ring-0 dark:text-slate-100" aria-label="Idioma">
        <Globe className="h-4 w-4 shrink-0" aria-hidden />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {locales.map((loc) => (
          <SelectItem key={loc} value={loc}>
            {localeNames[loc]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
