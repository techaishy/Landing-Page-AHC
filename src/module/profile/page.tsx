import Gallery from "./components/galery";
import AboutProfile from "./components/about";
import VisiMisi from "./components/visimisi";
import QualityCommitment from "./components/QualityCommiitment";

export default function ProfilePage() {
  return (

    <main className="relative overflow-hidden bg-[#070b16] ">
      <div className="absolute inset-0 bg-linear-to-br from-indigo-900/10 via-slate-900 to-black" />
  <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full" />

      <AboutProfile/>
      <VisiMisi />
      <QualityCommitment />
      <Gallery />
    </main>
  );
}