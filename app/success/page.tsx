// app/success/page.tsx
"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { useSearchParams } from 'next/navigation';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const ref = searchParams.get('ref') || 'STAGE-12345';

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center space-y-6">
          <div className="w-28 h-28 bg-green-100 rounded-3xl flex items-center justify-center mx-auto">
            <CheckCircle className="w-16 h-16 text-green-600 animate-pulse" />
          </div>
          <div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Candidature envoyée !
            </CardTitle>
            <CardDescription className="text-xl mt-2">
              Votre candidature a été enregistrée avec succès.
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
           <div className="text-sm text-muted-foreground space-y-2 text-center">
            <p><strong>Date :</strong> {new Date().toLocaleDateString('fr-FR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</p>
            <p><strong>Prochaines étapes :</strong></p>
            <ul className="text-xs space-y-1 mt-2">
              <li>• Étude de votre candidature</li>
              <li>• Contact par email si pré-sélection</li>
              <li>• Entretien technique (si retenu)</li>
            </ul>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button 
              variant="outline" 
              className="flex-1 gap-2"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4" />
              Modifier candidature
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
