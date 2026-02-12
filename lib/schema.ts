import { z } from "zod";

export const formSchema = z.object({
  civilite: z.enum(["Madame", "Monsieur"]).optional().or(z.literal("")),
  nom: z.string().min(1, "Nom obligatoire."),
  prenom: z.string().min(1, "Prénom obligatoire."),
  codePostal: z.string().regex(/^\d{5}$/, "Code postal = 5 chiffres"),
  ville: z.string().min(1, "Ville obligatoire."),
  telephone: z.string().min(10, "Téléphone obligatoire."),
  email: z.string().email("Email invalide."),
  situation: z.enum(["etudiant", "autre"]).optional().or(z.literal("")),
  niveauEtudes: z.string().optional(),
  formation: z.string().optional(),
  etablissement: z.string().optional(),
  ancienStagiaire: z.enum(["oui", "non"]).optional().or(z.literal("")),
  anneeStage: z.string().optional(),
  niveauEtudesStage: z.string().optional(),
  info: z.string().optional()
});

export type FormData = z.infer<typeof formSchema>;
