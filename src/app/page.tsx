import { SsHero } from "@/components/sixsenses/SsHero";
import { SsAvailability } from "@/components/sixsenses/SsAvailability";
import { SsStatement } from "@/components/sixsenses/SsStatement";
import { SsStays } from "@/components/sixsenses/SsStays";
import { SsChapters } from "@/components/sixsenses/SsChapters";
import { SsOffers } from "@/components/sixsenses/SsOffers";
import { SsNewsletter } from "@/components/sixsenses/SsNewsletter";
import { AreaMap } from "@/components/home/AreaMap";
import { GuestReviews } from "@/components/home/GuestReviews";
import { TonightAtGhion } from "@/components/home/TonightAtGhion";

const TITLE = "Ghion Hotel — The Garden Palace of Addis Ababa";
const DESCRIPTION =
  "Opened in 1951 beside the Jubilee Palace, Ghion Hotel is the garden palace of Addis Ababa — imperial heritage, gardens, coffee ceremony and rooms from $95 a night.";
const URL = "https://royal-ghion-chronicles.vercel.app/";

function Index() {
  return (
    <div className="overflow-x-hidden bg-paper">
      <SsHero />
      <SsAvailability />
      <SsStatement />
      <SsStays />
      <SsChapters />
      <SsOffers />
      <TonightAtGhion />
      <div id="location">
        <AreaMap />
      </div>
      <GuestReviews />
      <SsNewsletter />
    </div>
  );
}

export default Index;
