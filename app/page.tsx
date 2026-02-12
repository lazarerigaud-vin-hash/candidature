"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formSchema, FormData } from "@/lib/schema";
import { useState } from "react";

export default function Home() {
  const [cv, setCv] = useState<File | null>(null);
  const [lettre, setLettre] = useState<File | null>(null);
  const [fileErrors, setFileErrors] = useState<{
    cv?: string;
    lettre?: string;
  }>({});

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      civilite: "",
      nom: "",
      prenom: "",
      codePostal: "",
      ville: "",
      telephone: "",
      email: "",
      situation: "",
      niveauEtudes: "",
      formation: "",
      etablissement: "",
      ancienStagiaire: "",
      anneeStage: "",
      niveauEtudesStage: "",
      info: "",
    },
  });

  const MAX_SIZE = 8 * 1024 * 1024;

  const handleFileChange = (
    file: File | null,
    field: "cv" | "lettre",
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    e.preventDefault();
    if (!file) return;

    if (file.type !== "application/pdf") {
      setFileErrors((prev) => ({
        ...prev,
        [field]: "Le fichier doit être un PDF.",
      }));
      return;
    }
    if (file.size > MAX_SIZE) {
      setFileErrors((prev) => ({
        ...prev,
        [field]: "Le fichier doit faire moins de 8 Mo.",
      }));
      return;
    }

    setFileErrors((prev) => ({ ...prev, [field]: "" }));
    if (field === "cv") setCv(file);
    else setLettre(file);
  };

  /*const onSubmit = (data: FormData) => {
    if (!cv || !lettre) {
      alert("CV et lettre de motivation obligatoires");
      return;
    }
    console.log("✅ Formulaire soumis:", {
      data,
      cv: cv.name,
      lettre: lettre.name,
    });
    alert("Candidature envoyée avec succès !");
    form.reset();
    setCv(null);
    setLettre(null);
    setFileErrors({});
  };*/

  const onSubmit = async (data: FormData) => {
  if (!cv || !lettre) {
    alert("CV et lettre de motivation obligatoires");
    return;
  }

  console.log("✅ Formulaire soumis:", {
    data,
    cv: cv.name,
    lettre: lettre.name,
  });

  // ✅ SIMULER envoi + navigation (2 secondes)
  form.formState.isSubmitting
  
  // Simuler traitement serveur
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // ✅ NAVIGUER vers nouvelle page /success
  window.location.href = '/success?ref=STAGE-' + Date.now();
};





  const situationValue = form.watch("situation");
  const ancienStagiaireValue = form.watch("ancienStagiaire");

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 px-4">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">
              Demande de stage
            </CardTitle>
            <CardDescription>
              Remplissez ce formulaire pour postuler chez B&Informatique
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 p-8">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* ===== CIVILITÉ ===== */}
              <div className="space-y-2">
                <Label>Civilité *</Label>
                <select
                  {...form.register("civilite")}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choisir --</option>
                  <option value="Madame">Madame</option>
                  <option value="Monsieur">Monsieur</option>
                </select>
                {form.formState.errors.civilite && (
                  <p className="text-red-500 text-sm">
                    {form.formState.errors.civilite.message}
                  </p>
                )}
              </div>

              {/* ===== NOM / PRÉNOM ===== */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nom *</Label>
                  <Input {...form.register("nom")} />
                  {form.formState.errors.nom && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.nom.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Prénom *</Label>
                  <Input {...form.register("prenom")} />
                  {form.formState.errors.prenom && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.prenom.message}
                    </p>
                  )}
                </div>
              </div>

              {/* ===== ADRESSE ===== */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Code postal *</Label>
                  <Input {...form.register("codePostal")} />
                  {form.formState.errors.codePostal && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.codePostal.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Ville *</Label>
                  <Input {...form.register("ville")} />
                  {form.formState.errors.ville && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.ville.message}
                    </p>
                  )}
                </div>
              </div>

              {/* ===== CONTACT ===== */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Téléphone *</Label>
                  <Input type="tel" {...form.register("telephone")} />
                  {form.formState.errors.telephone && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.telephone.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Email *</Label>
                  <Input type="email" {...form.register("email")} />
                  {form.formState.errors.email && (
                    <p className="text-red-500 text-sm">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* ===== SITUATION ===== */}
              <div className="space-y-2">
                <Label>Situation *</Label>
                <select
                  {...form.register("situation")}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choisir --</option>
                  <option value="etudiant">Étudiant</option>
                  <option value="autre">Autre</option>
                </select>
                {form.formState.errors.situation && (
                  <p className="text-red-500 text-sm">
                    {form.formState.errors.situation.message}
                  </p>
                )}
              </div>

              {/* ===== CHAMPS ÉTUDIANT (conditionnels) ===== */}
              {situationValue === "etudiant" && (
                <div className="space-y-4 p-6 bg-muted/50 rounded-lg border">
                  <h3 className="font-semibold text-lg">
                    Informations étudiant
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Niveau d'études *</Label>
                      <Input {...form.register("niveauEtudes")} />
                      {form.formState.errors.niveauEtudes && (
                        <p className="text-red-500 text-sm">
                          {form.formState.errors.niveauEtudes.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Formation *</Label>
                      <Input {...form.register("formation")} />
                      {form.formState.errors.formation && (
                        <p className="text-red-500 text-sm">
                          {form.formState.errors.formation.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Établissement *</Label>
                      <Input {...form.register("etablissement")} />
                      {form.formState.errors.etablissement && (
                        <p className="text-red-500 text-sm">
                          {form.formState.errors.etablissement.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ===== ANCIEN STAGIAIRE ===== */}
              <div className="space-y-2">
                <Label>Avez-vous déjà été stagiaire chez nous ? *</Label>
                <select
                  {...form.register("ancienStagiaire")}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choisir --</option>
                  <option value="oui">Oui</option>
                  <option value="non">Non</option>
                </select>
                {form.formState.errors.ancienStagiaire && (
                  <p className="text-red-500 text-sm">
                    {form.formState.errors.ancienStagiaire.message}
                  </p>
                )}
              </div>

              {/* ===== CHAMPS ANCIEN STAGIAIRE (conditionnels) ===== */}
              {ancienStagiaireValue === "oui" && (
                <div className="space-y-4 p-6 bg-muted/50 rounded-lg border">
                  <h3 className="font-semibold text-lg">
                    Expérience précédente
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Année du stage *</Label>
                      <Input {...form.register("anneeStage")} />
                      {form.formState.errors.anneeStage && (
                        <p className="text-red-500 text-sm">
                          {form.formState.errors.anneeStage.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Niveau d'études à l'époque *</Label>
                      <Input {...form.register("niveauEtudesStage")} />
                      {form.formState.errors.niveauEtudesStage && (
                        <p className="text-red-500 text-sm">
                          {form.formState.errors.niveauEtudesStage.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ===== FICHIERS ===== */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Votre CV * (PDF, max 8 Mo)</Label>
                  <Input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) =>
                      handleFileChange(e.target.files?.[0] ?? null, "cv", e)
                    }
                  />
                  {fileErrors.cv && (
                    <p className="text-red-500 text-sm">{fileErrors.cv}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Lettre de motivation * (PDF, max 8 Mo)</Label>
                  <Input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) =>
                      handleFileChange(e.target.files?.[0] ?? null, "lettre", e)
                    }
                  />
                  {fileErrors.lettre && (
                    <p className="text-red-500 text-sm">{fileErrors.lettre}</p>
                  )}
                </div>
              </div>

              {/* ===== INFOS SUPPLÉMENTAIRES ===== */}
              <div className="space-y-2">
                <Label>Informations supplémentaires (optionnel)</Label>
                <textarea
                  {...form.register("info")}
                  rows={4}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 resize-vertical"
                  placeholder="Décrivez vos motivations, compétences spécifiques, disponibilités..."
                />
              </div>

              {/* ===== BOUTON SUBMIT ===== */}
              <Button
                type="submit"
                className="w-full text-lg py-6"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting
                  ? "Envoi en cours..."
                  : "Envoyer ma candidature"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
