import { queryStrapi, getStrapiMedia } from "@/lib/strapi";
import { SectionHeader } from "@/components/UI/SectionHeader";
import { BookCard } from "@/components/UI/BookCard";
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

    const [books, pageSettings] = await Promise.all([
      fetchSafe("books", { populate: ["category", "Cover"] }),
      fetchSafe("book-page")
    ]);
    return {
      books: books || [],
      pageSettings
    };
  } catch (error) {
    console.error("Failed to fetch books page data:", error);
    return { books: [], pageSettings: null };
  }
}

export default async function BooksPage() {
  const { books, pageSettings } = await getPageData();

  if (!pageSettings && books.length === 0) return null;

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <SectionHeader 
        title={pageSettings?.Title || "Knowledge Archive"} 
        subtitle={pageSettings?.Subtitle || "Premium digital publications"}
        label={pageSettings?.Discovery_Label}
      />

      {books.length > 0 && (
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
      )}
    </main>
  );
}
