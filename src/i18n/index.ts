import type { Locale } from './routes';
import type { Dictionary } from './dictionaries/types';
import { nl } from './dictionaries/nl';
import { en } from './dictionaries/en';

const dictionaries: Record<Locale, Dictionary> = { nl, en };
export const dictionary = (locale: Locale) => dictionaries[locale];
