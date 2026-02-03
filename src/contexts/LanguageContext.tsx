import { createContext, useContext, useState, useMemo, ReactNode } from 'react';

export type Language = 'en' | 'sv';

interface Translations {
  welcomeMessage: string;
  title: string;
  subtitle: string;
  popularQuestions: string;
  suggestedQuestions: string[];
  inputPlaceholder: string;
  errorNoAnswer: string;
  errorSomethingWentWrong: string;
}

const translations: Record<Language, Translations> = {
  en: {
    welcomeMessage: 'Hello! 👋 I am your health assistant. Feel free to ask questions about symptoms, diseases, or general health, and I will help you find relevant information from our articles.',
    title: 'Health Assistant',
    subtitle: 'Find answers about your health',
    popularQuestions: 'Popular questions',
    suggestedQuestions: [
      'What are the symptoms of a cold?',
      'How do you treat headaches?',
      'When should I seek care?',
    ],
    inputPlaceholder: 'Ask a question about your health...',
    errorNoAnswer: "I couldn't find an answer to your question.",
    errorSomethingWentWrong: 'Something went wrong. Please try again in a moment.',
  },
  sv: {
    welcomeMessage: 'Hej! 👋 Jag är din hälsoassistent. Ställ gärna frågor om symtom, sjukdomar eller allmän hälsa så hjälper jag dig att hitta relevant information från våra artiklar.',
    title: 'Hälsoassistent',
    subtitle: 'Hitta svar om din hälsa',
    popularQuestions: 'Populära frågor',
    suggestedQuestions: [
      'Vad är symtom på förkylning?',
      'Hur behandlar man huvudvärk?',
      'När ska jag söka vård?',
    ],
    inputPlaceholder: 'Ställ en fråga om din hälsa...',
    errorNoAnswer: 'Jag kunde inte hitta ett svar på din fråga.',
    errorSomethingWentWrong: 'Något gick fel. Försök igen om en stund.',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  readonly children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('sv');

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
