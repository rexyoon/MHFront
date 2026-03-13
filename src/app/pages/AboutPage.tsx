import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Award, Camera, Users, TrendingUp } from "lucide-react";

export function AboutPage() {
  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* 메인 소개 섹션 */}
      <section className="py-20 bg-gradient-to-b from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl mb-6">작가 소개</h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              완벽한 순간을 포착하는 바디프로필 전문 작가
            </p>
          </div>
        </div>
      </section>

      {/* 작가 프로필 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl mb-6 text-primary">MONSTER HOUSE</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  안녕하세요, 바디프로필 전문 작가 MONSTER HOUSE입니다.
                </p>
                <p>
                  7년간 바디빌딩 대회 현장에서 수백 명의 선수들을 촬영하며
                  근육의 라인, 조명, 포즈의 완벽한 조화를 담아내는 노하우를 축적했습니다.
                </p>
                <p>
                  여러분이 땀 흘려 만든 몸매를 가장 아름답고 강렬하게 표현하는 것,
                  그것이 저의 사명입니다.
                </p>
                <p className="text-accent font-semibold">
                  "당신의 노력을 예술로 승화시킵니다"
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1713201679128-38da5657f611?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwcGhvdG9ncmFwaHklMjBzdHVkaW98ZW58MXx8fHwxNzczMzc4MzMzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Studio"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 경력 및 특징 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl text-center mb-16 text-primary">전문성과 경험</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl mb-2 text-primary">7년+</h3>
              <p className="text-muted-foreground">전문 촬영 경력</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl mb-2 text-primary">500+</h3>
              <p className="text-muted-foreground">촬영 고객</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl mb-2 text-primary">50+</h3>
              <p className="text-muted-foreground">대회 현장 촬영</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl mb-2 text-primary">98%</h3>
              <p className="text-muted-foreground">고객 만족도</p>
            </div>
          </div>
        </div>
      </section>

      {/* 철학 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl text-center mb-12 text-primary">촬영 철학</h2>
            <div className="space-y-8">
              <div className="p-6 border-l-4 border-accent bg-gray-50">
                <h3 className="text-xl mb-3 text-primary">1. 완벽한 순간 포착</h3>
                <p className="text-muted-foreground">
                  근육의 라인, 조명, 포즈가 완벽하게 조화를 이루는 그 순간을 놓치지 않습니다.
                </p>
              </div>

              <div className="p-6 border-l-4 border-accent bg-gray-50">
                <h3 className="text-xl mb-3 text-primary">2. 개인 맞춤 연출</h3>
                <p className="text-muted-foreground">
                  각자의 체형과 특징에 맞는 최적의 포즈와 앵글을 제안합니다.
                </p>
              </div>

              <div className="p-6 border-l-4 border-accent bg-gray-50">
                <h3 className="text-xl mb-3 text-primary">3. 세심한 후보정</h3>
                <p className="text-muted-foreground">
                  자연스러우면서도 강렬한 느낌을 살리는 전문적인 보정 작업을 진행합니다.
                </p>
              </div>

              <div className="p-6 border-l-4 border-accent bg-gray-50">
                <h3 className="text-xl mb-3 text-primary">4. 신뢰와 소통</h3>
                <p className="text-muted-foreground">
                  촬영 전 충분한 상담을 통해 원하는 컨셉과 스타일을 완벽히 구현합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
