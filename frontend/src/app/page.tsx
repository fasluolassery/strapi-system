import { queryStrapi, getStrapiMedia } from "@/lib/strapi";
import { MotionProvider, StaggeredGrid } from "@/components/UI/MotionWrapper";
import { VideoCard } from "@/components/UI/VideoCard";
import { AudioCard } from "@/components/UI/AudioCard";
import { BookCard } from "@/components/UI/BookCard";

async function getHomeData() {
  try {
    // Helper to fetch safely without throwing on 403/404
    const fetchSafe = async (endpoint: string, params: any = {}) => {
      try {
        const res = await queryStrapi(endpoint, params);
        return res.data;
      } catch (err) {
        console.warn(`Safe fetch failed for ${endpoint}:`, err);
        return null;
      }
    };

    const [home, videos, audios, books, global] = await Promise.all([
      fetchSafe("home", { populate: "Hero_Media" }),
      fetchSafe("videos", { populate: ["category", "Thumbnail"], pagination: { limit: 3 } }),
      fetchSafe("audios", { populate: ["category", "Cover"], pagination: { limit: 3 } }),
      fetchSafe("books", { populate: ["category", "Cover"], pagination: { limit: 4 } }),
      fetchSafe("global"),
    ]);

    return { 
      home, 
      videos: videos || [], 
      audios: audios || [], 
      books: books || [],
      global
    };
  } catch (error) {
    console.error("Home Page critical data fetch failed:", error);
    return null;
  }
}

export default async function Home() {
  const data = await getHomeData();

  if (!data || !data.home) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 bg-[#fafaf9]">
        <div className="max-w-2xl text-center space-y-8">
          <h1 className="text-6xl font-bold tracking-tight text-stone-900 leading-none">
            Welcome to <span className="text-accent italic">Portal</span>.
          </h1>
          <p className="text-xl text-stone-500 max-w-md mx-auto leading-relaxed">
            Your portal is ready, but your <b>Home</b> content hasn't been initialized yet.
          </p>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-stone-200 text-left space-y-4">
            <h2 className="font-bold text-stone-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Next Steps:
            </h2>
            <ul className="space-y-2 text-stone-600 text-sm">
              <li>1. Go to your <b>Strapi Admin Panel</b>.</li>
              <li>2. Open the <b>Home</b> Single Type under Content Manager.</li>
              <li>3. Enter your Hero details and click <b>Save & Publish</b>.</li>
              <li>4. Repeat for the <b>Global</b> settings to setup your site name.</li>
            </ul>
          </div>
        </div>
      </main>
    );
  }

  const { home, videos, audios, books, global } = data;

  return (
    <main className="min-h-screen bg-[#fafaf9] dark:bg-[#0c0a09] selection:bg-accent/30 overflow-hidden">
      
      {/* 1. AETHER HERO (Text-Focused) */}
      <section className="relative h-screen flex items-center px-6 max-w-7xl mx-auto pt-20">
        <div className="max-w-4xl space-y-12">
            <MotionProvider delay={0.1} initial={false}>
                <span className="inline-block text-xs font-bold tracking-[0.4em] uppercase text-accent mb-4">
                  {home.Hero_Label || "Premium Digital Archive"}
                </span>
            </MotionProvider>
            
            <MotionProvider delay={0.2} initial={false}>
                <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-foreground leading-[0.85] mb-8">
                  {home.Hero_Title}
                </h1>
            </MotionProvider>

            <MotionProvider delay={0.3} initial={false}>
                <p className="text-2xl md:text-3xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
                  {home.Hero_Subtitle}
                </p>
            </MotionProvider>

            {home.Hero_CTA_Text && (
              <MotionProvider delay={0.4} initial={false} className="flex flex-wrap gap-4 pt-4">
                  <button className="px-12 py-5 rounded-full bg-foreground text-background font-bold hover:scale-[1.02] transition-transform active:scale-95 shadow-xl">
                    {home.Hero_CTA_Text}
                  </button>
              </MotionProvider>
            )}
        </div>

        {/* 🖼️ Hero Media Display */}
        {home.Hero_Media && (
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 hidden lg:block pr-6">
                <MotionProvider delay={0.5} initial={false} className="w-full h-full">
                    <div className="relative w-full h-full rounded-3xl overflow-hidden glass p-2 shadow-2xl">
                        <img 
                            src={getStrapiMedia(home.Hero_Media.url) || ""} 
                            alt={home.Hero_Title}
                            className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-[filter] duration-700"
                        />
                    </div>
                </MotionProvider>
            </div>
        )}

        <div className="absolute top-1/2 -right-32 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full -z-10 animate-pulse" />
      </section>

      {/* 2. FEATURED VIDEOS (Bento Hybrid) */}
      {videos.length > 0 && (
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="space-y-4">
                  <h2 className="text-5xl font-bold tracking-tight">{home.Featured_Videos_Title}</h2>
                  <p className="text-lg text-muted-foreground max-w-md">{home.Videos_Subtitle}</p>
              </div>
              <a href="/videos" className="text-sm font-bold tracking-widest uppercase hover:text-accent transition-colors border-b-2 border-accent pb-1">
                  {home.Videos_ViewAll_Label}
              </a>
          </div>

          <StaggeredGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {videos.map((video: any) => (
                      <VideoCard 
                        key={video.id}
                        title={video.Title}
                        category={video.category?.Name || "Video"}
                        thumbnail={getStrapiMedia(video.Thumbnail?.url) || ""}
                      />
              ))}
          </StaggeredGrid>
        </section>
      )}

      {/* 3. AUDIO SPOTLIGHT (Horizontal Focus) */}
      {audios.length > 0 && (
        <section className="py-32 bg-stone-100 dark:bg-stone-900/50 relative overflow-hidden">
          <div className="px-6 max-w-7xl mx-auto">
              <div className="mb-16 space-y-4 text-center">
                  <h2 className="text-5xl font-bold tracking-tight">{home.Featured_Audios_Title}</h2>
                  <p className="text-lg text-muted-foreground">{home.Audios_Subtitle}</p>
              </div>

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

              <div className="mt-16 text-center">
                  <a href="/audios" className="px-8 py-3 rounded-full glass border-stone-300 dark:border-stone-700 font-bold hover:bg-white transition-colors">
                      {home.Audios_ViewAll_Label}
                  </a>
              </div>
          </div>
        </section>
      )}

      {/* 4. LIBRARY FEAST (Books) */}
      {books.length > 0 && (
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
              <h2 className="text-5xl font-bold tracking-tight mb-4">{home.Featured_Books_Title}</h2>
              <p className="text-lg text-muted-foreground">{home.Books_Subtitle}</p>
          </div>

          <StaggeredGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {books.map((book: any) => (
                      <BookCard 
                        key={book.id}
                        title={book.Title}
                        author={book.Author || "Archive Publication"}
                        cover={getStrapiMedia(book.Cover?.url) || ""}
                        fileUrl={book.File_URL}
                      />
              ))}
          </StaggeredGrid>
        </section>
      )}

      {/* FOOTER */}
      <footer className="py-20 px-6 border-t border-stone-200 dark:border-stone-800 text-center">
        <p className="text-sm text-stone-400 font-medium tracking-tighter">
          &copy; {new Date().getFullYear()} {global?.Footer_Copyright || "Digital Media Portal"}
        </p>
      </footer>
    </main>
  );
}
