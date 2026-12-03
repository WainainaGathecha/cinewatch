import HeroSection from "@/components/ui/movies/HeroSection";
import PopularSection from "@/components/ui/movies/PopularSection";
import TrendingSection from "@/components/ui/movies/TrendingSection";
import NowPlaying from "@/components/ui/movies/NowPlaying";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <TrendingSection />
            <PopularSection />
            <NowPlaying />
        </>
    )
}