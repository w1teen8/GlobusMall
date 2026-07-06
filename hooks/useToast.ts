import { useToastStore } from "@/store/useToastStore";

export function useToast() {
  const show = useToastStore((s) => s.show);

  return {
    toast: show,
    success: (title: string, description?: string) =>
      show({ title, description, variant: "success" }),
    error: (title: string, description?: string) =>
      show({ title, description, variant: "destructive" }),
  };
}
