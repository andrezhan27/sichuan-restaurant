import { Navbar } from "@/components/Navbar";
import { restaurantInfo } from "@/data/restaurant";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservas | Sichuan Restaurant",
  description:
    "Reserve a sua mesa online no Sichuan Restaurant 川渝印象 em Lisboa. Book your table online.",
};
export default function ReservationPage() {
  return (
    <div className="reservation-layout">
      <Navbar />
      <main>
        <iframe
          className="block h-full w-full border-0"
          loading="eager"
          src={restaurantInfo.reservationWidgetUrl}
          title="Sichuan Restaurant Reservas"
        />
      </main>
    </div>
  );
}
