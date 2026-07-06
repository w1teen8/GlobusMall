import { Suspense } from "react";
import { NavigationScreen } from "@/components/navigation/NavigationScreen";
import { LoadingScreen } from "@/components/layout/LoadingScreen";

export default function NavigationPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <NavigationScreen />
    </Suspense>
  );
}
