import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* 히어로 섹션 */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1623092350739-4635ce84d47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5YnVpbGRpbmclMjBjb21wZXRpdGlvbiUyMHN0YWdlfGVufDF8fHx8MTc3MzM3ODMzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Bodybuilding Competition"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-6xl md:text-8xl mb-6 tracking-tight">
            당신의 최고의 순간을
            <br />
            <span className="text-accent">영원히 담습니다</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-white/90">
            바디프로필 전문 작가 MONSTER HOUSE
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/application"
              className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg transition-all hover:scale-105"
            >
              촬영 신청하기
            </a>
            <a
              href="/portfolio"
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg transition-all"
            >
              작품 보기
            </a>
          </div>
        </div>
      </section>

      {/* 소개 섹션 */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl mb-8">
              완벽한 순간을 포착하는 전문가
            </h2>
            <p className="text-lg text-white/80 leading-relaxed">
              MONSTER HOUSE는 바디빌딩 대회 현장에서 선수들의 최고의 순간을 포착하고,
              개인 바디프로필 촬영을 통해 여러분의 노력과 성과를 예술적으로 담아냅니다.
              수년간의 경험과 전문성으로 최상의 결과물을 약속드립니다.
            </p>
          </div>
        </div>
      </section>

      {/* 특징 섹션 */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl text-center mb-16 text-primary">
            왜 MONSTER HOUSE인가?
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl mb-4 text-primary">전문 장비</h3>
              <p className="text-muted-foreground">
                최신 전문 카메라와 조명 장비로 최고 품질의 사진을 제공합니다
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl mb-4 text-primary">대회 현장 촬영</h3>
              <p className="text-muted-foreground">
                주요 바디빌딩 대회 현장에서 선수들의 완벽한 순간을 포착합니다
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-2xl mb-4 text-primary">전문 보정</h3>
              <p className="text-muted-foreground">
                세심한 후보정 작업으로 완벽한 결과물을 만들어드립니다
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
