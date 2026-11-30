import PantryHero from "./PantryHero";
import PantryStory from "./PantryStory";
import JamSection from "./JamSection";
import CreamSection from "./CreamSection";
import SavourySection from "./SavourySection";
import MonoPack from "./MonoPack";

const PantryPage = () => {
  return (
    <main className="flex min-h-screen w-full flex-col overflow-hidden bg-[#F6EAE2] gap-20 md:gap-24 lg:gap-28">
      <div>
        {" "}
        <PantryHero />
        <PantryStory />
      </div>

      <JamSection />
      <CreamSection />
      <SavourySection />
      <MonoPack />
    </main>
  );
};

export default PantryPage;
