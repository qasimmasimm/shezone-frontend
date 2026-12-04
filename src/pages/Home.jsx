import Banners from "../components/Landing/Banners";
import TopPicks from "../components/Landing/toppicks";
import BestSellers from "../components/Landing/BestSellers";
import WhyUS from "../components/Landing/WhyUs";

export default function Home() {
  return (
    <>
      <Banners />
      <TopPicks />
      <BestSellers/>
      <WhyUS/>
    </>
  );
}
