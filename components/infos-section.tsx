"use client";

import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormInput } from "@/components/form-input";
import { FormData } from "@/lib/schema";

interface InfosSectionProps {
  form: any; // À typer correctement après shadcn
}

export function InfosSection({ form }: InfosSectionProps) {
  const situationValue = form.watch("situation") as string;
  const ancienStagiaireValue = form.watch("ancienStagiaire") as string;

  return (
    <>
      <FormField
        control={form.control}
        name="situation"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Situation</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="-- Choisir --" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="etudiant">Étudiant</SelectItem>
                <SelectItem value="autre">Autre</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {situationValue === "etudiant" && (
        <div className="space-y-4 p-4 bg-muted rounded-md">
          <FormField control={form.control} name="niveauEtudes" render={({ field }) => (
            <FormInput label="Niveau d'études" {...field} />
          )} />
          <FormField control={form.control} name="formation" render={({ field }) => (
            <FormInput label="Formation" {...field} />
          )} />
          <FormField control={form.control} name="etablissement" render={({ field }) => (
            <FormInput label="Établissement" {...field} />
          )} />
        </div>
      )}

      <FormField
        control={form.control}
        name="ancienStagiaire"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Avez-vous déjà été stagiaire chez nous ?</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="-- Choisir --" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="oui">Oui</SelectItem>
                <SelectItem value="non">Non</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {ancienStagiaireValue === "oui" && (
        <div className="space-y-4 p-4 bg-muted rounded-md">
          <FormField control={form.control} name="anneeStage" render={({ field }) => (
            <FormInput label="Année du stage" {...field} />
          )} />
          <FormField control={form.control} name="niveauEtudesStage" render={({ field }) => (
            <FormInput label="Niveau d'études lors du stage" {...field} />
          )} />
        </div>
      )}
    </>
  );
}
