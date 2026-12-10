import type { Metadata } from "next";
import CarRoutePage from "@/components/car-route/CarRoutePage";

export const metadata: Metadata = {
  title: "Rentcars | Rent a BMW M4 CSL",
  description:
    "Browse the BMW M4 CSL in 3D, follow its details as you scroll, and find your next rental car.",
};

export default function Page() {
  return <CarRoutePage />;
}
