import { queryStrapi, getStrapiMedia } from "@/lib/strapi";
import { SectionHeader } from "@/components/UI/SectionHeader";
import { AudioCard } from "@/components/UI/AudioCard";
import { StaggeredGrid } from "@/components/UI/MotionWrapper";

async function getPageData() {
  try {
    const fetchSafe = async (endpoint: string, params: any = {}) => {
      try {
        const res = await queryStrapi(endpoint, params);
        return res.data;
      } catch (err) {
        console.warn(`Safe fetch failed for ${endpoint}:`, err);
        return null;
      }
    };

    const [audios, pageSettings] = await Promise.all([
      fetchSafe("audios", { populate: ["category", "Cover"] }),
      fetchSafe("audio-page")
    ]);
    return {
      audios: audios || [],
      pageSettings
    };
  } catch (error) {
    console.error("Failed to fetch audios page data:", error);
    return { audios: [], pageSettings: null };
  }
}

export default async function AudiosPage() {
  const { audios, pageSettings } = await getPageData();

  if (!pageSettings && audios.length === 0) return null;

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <SectionHeader 
        title={pageSettings?.Title || "Sonic Experience"} 
        subtitle={pageSettings?.Subtitle || "Premium audio collection"}
        label={pageSettings?.Discovery_Label}
      />

      {audios.length > 0 && (
        <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audios.map((audio: any) => (
              <AudioCard 
                key={audio.id}
                id={audio.id}
                title={audio.Title}
                author={audio.Author || "Unknown Artist"}
                url={audio.Audio_URL}
                cover={getStrapiMedia(audio.Cover?.url) || undefined}
              />
          ))}
        </StaggeredGrid>
      )}
    </main>
  );
}
