import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Image as ImageIcon } from "lucide-react";

const portfolioImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1603792582751-c73976204e1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5YnVpbGRlciUyMHBvc2luZyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzMzNzgzMzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "클래식 바디빌딩",
    category: "대회",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1740896601023-d5dec9ab491b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5YnVpbGRpbmclMjBwaG90b2dyYXBoeSUyMHBvcnRmb2xpb3xlbnwxfHx8fDE3NzMzNzg0NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "피지크 촬영",
    category: "바디프로필",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1619005695625-e8027b61c670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwbW9kZWwlMjBwaG90b3Nob290fGVufDF8fHx8MTc3MzM3ODQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "여성 피트니스",
    category: "바디프로필",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1749499324396-3f5e5ae86a91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMGJvZHklMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzMzNzg0NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "애슬레틱 바디",
    category: "바디프로필",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1600803925467-9f03ef5bae46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNjdWxhciUyMHBoeXNpcXVlJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3NzMzNzg0NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "다크 컨셉",
    category: "바디프로필",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1623092350739-4635ce84d47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5YnVpbGRpbmclMjBjb21wZXRpdGlvbiUyMHN0YWdlfGVufDF8fHx8MTc3MzM3ODMzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "대회 무대",
    category: "대회",
  },
];

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");
  const categories = ["전체", "바디프로필", "대회"];

  const filteredImages = selectedCategory === "전체"
    ? portfolioImages
    : portfolioImages.filter((img) => img.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-12">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-accent rounded-full mb-6">
            <ImageIcon className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl mb-4 text-primary">작가 작품</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            MONSTER HOUSE가 담아낸 완벽한 순간들
          </p>
        </div>

        {/* 카테고리 필터 */}
        <div className="flex justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg transition-all ${
                selectedCategory === category
                  ? "bg-accent text-white shadow-lg scale-105"
                  : "bg-white text-primary border-2 border-gray-200 hover:border-accent"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 포트폴리오 그리드 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <ImageWithFallback
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl mb-2">{image.title}</h3>
                  <p className="text-sm text-white/80">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-primary/5 rounded-lg p-12 max-w-3xl mx-auto">
            <h2 className="text-3xl mb-4 text-primary">
              당신도 이런 작품의 주인공이 될 수 있습니다
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              지금 바로 촬영을 신청하고 당신의 노력을 영원히 담아보세요
            </p>
            <a
              href="/application"
              className="inline-block bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg transition-all hover:scale-105"
            >
              촬영 신청하기
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
