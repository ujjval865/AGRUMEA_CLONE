
import PantryHero from "./PantryHero";
import PantryStory from "./PantryStory";
import JamSection from "./JamSection";
import CreamSection from "./CreamSection";
import SavourySection from "./SavourySection";
import MonoPack from "./MonoPack";

import PantrySectionNav from "../../components/Pantry/PantrySectionNav";

const PantryPage = () => {
  return (
    <>
      <main className="flex min-h-screen w-full flex-col gap-20 overflow-x-clip bg-[#F6EAE2] md:gap-24 lg:gap-28">
        <div>
          <PantryHero />
          <PantryStory />
        </div>

        <div id="pantry-jams">
          <JamSection />
        </div>

        <div id="pantry-creams">
          <CreamSection />
        </div>

        <div id="pantry-savoury">
          <SavourySection />
        </div>

        <div id="pantry-monopack">
          <MonoPack />
        </div>
      </main>

      <PantrySectionNav />
    </>
  );
};

export default PantryPage;
