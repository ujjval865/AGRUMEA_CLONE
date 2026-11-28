import PantryHero from "./PantryHero";
import PantryStory from "./PantryStory";

const PantryPage = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F6EAE2]">
      <PantryHero />
      <PantryStory />
    </main>
  );
};

export default PantryPage;