import { ThreeScene } from '@/app/_shared/components';
import { PageWrapper } from '@/app/_layout/page-wrapper/page-wrapper';
import { getPages } from '@/api/pages/_getPages';
import { Page } from '@/api/pages/_type';

const Home = async () => {
  const pages = await getPages();

  return (
    <PageWrapper title="Mattia Filosa Portfolio">
      <div className="w-full mb-12">
        <h2 className="text-2xl font-semibold mb-4">3D Animation (Three.js + GSAP)</h2>
        <ThreeScene />
      </div>

      <div className="w-full">
        <h2 className="text-2xl font-semibold mb-4">Content from Headless WordPress (GraphQL)</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pages.map((page: Page) => (
            <li key={page.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <h3 className="text-xl font-medium">{page.title}</h3>
              <p className="text-gray-500">Slug: {page.slug}</p>
            </li>
          ))}
        </ul>
      </div>
    </PageWrapper>
  );
};

export default Home;
