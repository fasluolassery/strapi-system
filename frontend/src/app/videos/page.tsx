import { queryStrapi, getStrapiMedia } from "@/lib/strapi";
import { SectionHeader } from "@/components/UI/SectionHeader";
import { VideoCard } from "@/components/UI/VideoCard";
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

    const [videos, pageSettings] = await Promise.all([
      fetchSafe("videos", { populate: ["category", "Thumbnail"] }),
      fetchSafe("video-page")
    ]);
    return {
      videos: videos || [],
      pageSettings
    };
  } catch (error) {
    console.error("Failed to fetch videos page data:", error);
    return { videos: [], pageSettings: null };
  }
}

export default async function VideosPage() {
  const { videos, pageSettings } = await getPageData();

  if (!pageSettings && videos.length === 0) return null;

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <SectionHeader 
        title={pageSettings?.Title || "Cinematic Library"} 
        subtitle={pageSettings?.Subtitle || "Premium video collection"}
        label={pageSettings?.Discovery_Label}
      />

      {videos.length > 0 && (
        <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video: any) => (
              <VideoCard 
                key={video.id}
                title={video.Title}
                category={video.category?.Name || "Video"}
                thumbnail={getStrapiMedia(video.Thumbnail?.url) || "/placeholder-video.jpg"}
              />
          ))}
        </StaggeredGrid>
      )}
    </main>
  );
}
