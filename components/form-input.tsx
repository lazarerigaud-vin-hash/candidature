"use client";

import { useFormField } from "@/components/ui/form";
import { Input } from "@/components/ui/input"; // Après installation shadcn
import { FormControl, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface FormInputProps {
  label?: string;
  className?: string;
}

export function FormInput({ label, className, ...props }: React.InputHTMLAttributes<HTMLInputElement> & FormInputProps) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

  return (
    <FormItem>
      {label && <FormLabel htmlFor={formItemId}>{label}</FormLabel>}
      <FormControl>
        <Input
          id={formItemId}
          className={className}
          aria-invalid={!!error}
          aria-describedby={error ? `${formMessageId}` : undefined}
          {...props}
        />
      </FormControl>
      <FormMessage>{error?.message}</FormMessage>
    </FormItem>
  );
}
