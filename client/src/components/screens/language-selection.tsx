import { Shield, ChevronRight } from 'lucide-react';
import { VoiceButton } from '@/components/ui/voice-button';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Language } from '@/types/kyc';

interface LanguageSelectionProps {
  languages: Language[];
  onSelectLanguage: (language: Language) => void;
}

export const LanguageSelection = ({ languages, onSelectLanguage }: LanguageSelectionProps) => {
  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4 pt-8">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto">
          <Shield className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold text-primary" data-testid="text-app-title">
          Sugam KYC
        </h1>
        <p className="text-lg text-muted-foreground" data-testid="text-app-subtitle">
          डिजिटल पहचान सत्यापन • Digital Identity Verification
        </p>
      </div>

      {/* Voice instruction button */}
      <VoiceButton 
        section="language-selection"
        text="भाषा चुनने के लिए सुनें / Listen for Language Selection"
        size="lg"
        className="w-full"
      />

      {/* Language selection */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-center" data-testid="text-choose-language">
          भाषा चुनें / Choose Language
        </h2>
        <div className="grid gap-4">
          {languages.map((language) => (
            <Button
              key={language.code}
              variant="outline"
              onClick={() => onSelectLanguage(language)}
              className="h-auto p-4 justify-start hover:border-primary hover:bg-muted transition-all"
              data-testid={`button-language-${language.code}`}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-green-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">{language.flag}</span>
              </div>
              <div className="flex-1 text-left ml-4">
                <div className="font-semibold text-lg">{language.nativeName}</div>
                <div className="text-muted-foreground">{language.name}</div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Button>
          ))}
        </div>
      </div>

      {/* Bottom info */}
      <Card className="bg-muted">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-primary" />
            <div className="text-sm text-muted-foreground">
              <strong>सुरक्षित और तेज़ • Safe and Fast</strong><br />
              आपकी व्यक्तिगत जानकारी सुरक्षित है • Your personal information is secure
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
