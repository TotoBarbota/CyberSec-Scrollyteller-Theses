import { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Heading, Body } from "../../components/ui/Text";
import {
  CreditCard,
  Fingerprint,
  MapPin,
  Share2,
  type LucideIcon,
} from "lucide-react";

type DataCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  collectionMethod: string;
  corporateUsage: string;
  userRisk: string;
};

const DATA_CATEGORIES: DataCategory[] = [
  {
    id: "location",
    title: "Geospatial Telemetry",
    icon: MapPin,
    collectionMethod:
      "GPS, Wi-Fi triangulation, Bluetooth beacons, and IP geolocation. Often collected in the background by weather or flashlight apps.",
    corporateUsage:
      "Footfall analysis for retail, 'Geofencing' ads that trigger when you walk near a store, and predicting your daily routine to serve timely notifications.",
    userRisk:
      "Reveals sensitive visits (clinics, protests, competitors). Can be used to de-anonymize 'anonymous' datasets by correlating home/work locations.",
  },
  {
    id: "biometrics",
    title: "Behavioral Biometrics",
    icon: Fingerprint,
    collectionMethod:
      "Typing cadence, mouse movement patterns, scroll speed, gyroscope data, and touch pressure sensors.",
    corporateUsage:
      "Fraud detection (bot vs. human), but increasingly used to fingerprint users across devices and browsers without cookies.",
    userRisk:
      "Creates a permanent digital fingerprint that you cannot change (unlike a password). If compromised, your physical patterns become a liability.",
  },
  {
    id: "social",
    title: "Social Graphing",
    icon: Share2,
    collectionMethod:
      "Contact list uploads, interaction frequency, tagged photos, and cross-referencing data with 'Shadow Profiles' of non-users.",
    corporateUsage:
      "Viral marketing, creditworthiness assessment based on your peers (network scoring), and political sentiment analysis.",
    userRisk:
      "Guilt by association. Your credit score or job prospects could be influenced by the financial behavior of people you know.",
  },
  {
    id: "financial",
    title: "Financial DNA",
    icon: CreditCard,
    collectionMethod:
      "Credit card transaction data (sold by brokers), loyalty card history, email receipts parsing, and banking app permissions.",
    corporateUsage:
      "Price discrimination (charging you more if you're predicted to pay it), insurance risk adjustment, and loan eligibility.",
    userRisk:
      "Higher insurance premiums based on food purchases. Loan denials based on 'risky' spending habits unrelated to solvency.",
  },
];

export const ShadowProfileAnalysis = () => {
  const [activeId, setActiveId] = useState<string | null>(
    DATA_CATEGORIES[0].id
  );
  const activeCategory = DATA_CATEGORIES.find((cat) => cat.id === activeId);

  return (
    <div className="space-y-[15vh]">
      <div className="text-left space-y-8">
        <Heading className="text-[var(--color-module-5)]">
          The Shadow Profile
        </Heading>
        <Body className="text-lg text-gray-300 max-w-3xl">
          It is not just about what you post. It is about what is inferred.
          Corporations build "Shadow Profiles"—comprehensive dossiers of your
          digital existence, often containing data you never explicitly shared.
        </Body>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Navigation / List */}
        <div className="lg:col-span-4 space-y-2">
          {DATA_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveId(category.id)}
              className={`w-full text-left p-4 rounded-lg border transition-all duration-300 flex items-center gap-4 ${
                activeId === category.id
                  ? "bg-[var(--color-module-5)]/10 border-[var(--color-module-5)] text-white"
                  : "bg-white/5 border-white/10 hover:border-white/30 text-gray-400"
              }`}
            >
              <category.icon
                size={24}
                className="text-[var(--color-module-5)]"
              />
              <span className="font-semibold tracking-wide">
                {category.title}
              </span>
            </button>
          ))}
        </div>

        {/* Detail View */}
        <div className="lg:col-span-8">
          {activeCategory && (
            <Card className="p-8 bg-black/40 border-[var(--color-module-5)]/30 h-full">
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-[var(--color-module-5)] mb-2">
                    Collection Vector
                  </h3>
                  <p className="text-xl text-white leading-relaxed">
                    {activeCategory.collectionMethod}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-4 rounded bg-white/5 border border-white/10">
                    <h4 className="text-xs uppercase tracking-widest text-blue-400 mb-2">
                      Corporate Utility
                    </h4>
                    <p className="text-sm text-gray-300">
                      {activeCategory.corporateUsage}
                    </p>
                  </div>
                  <div className="p-4 rounded bg-white/5 border border-white/10">
                    <h4 className="text-xs uppercase tracking-widest text-red-400 mb-2">
                      User Risk
                    </h4>
                    <p className="text-sm text-gray-300">
                      {activeCategory.userRisk}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
