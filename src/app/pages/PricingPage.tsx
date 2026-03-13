import { Check, DollarSign } from "lucide-react";
import { Button } from "../components/ui/button";

const pricingPlans = [
  {
    id: 1,
    name: "베이직",
    price: "300,000",
    description: "기본적인 바디프로필 촬영",
    features: [
      "촬영 시간 1시간",
      "의상 1벌",
      "배경 1가지",
      "원본 사진 30장",
      "보정 사진 10장",
      "온라인 전달",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "스탠다드",
    price: "500,000",
    description: "가장 인기있는 패키지",
    features: [
      "촬영 시간 2시간",
      "의상 2벌",
      "배경 2가지",
      "원본 사진 50장",
      "보정 사진 20장",
      "온라인 전달",
      "인화본 10장 제공",
      "메이크업 컨설팅",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "프리미엄",
    price: "800,000",
    description: "최고급 퀄리티 촬영",
    features: [
      "촬영 시간 3시간",
      "의상 무제한",
      "배경 3가지 이상",
      "원본 사진 80장",
      "보정 사진 30장",
      "온라인 전달",
      "인화본 20장 제공",
      "전문 메이크업 포함",
      "앨범 제작",
      "동영상 촬영 포함",
    ],
    popular: false,
  },
  {
    id: 4,
    name: "대회 촬영",
    price: "200,000",
    description: "바디빌딩 대회 현장 촬영",
    features: [
      "대회 현장 촬영",
      "무대 위 모든 순간 포착",
      "원본 사진 40장",
      "보정 사진 15장",
      "당일 현장 전달",
      "SNS용 빠른 보정",
    ],
    popular: false,
  },
];

export function PricingPage() {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-12">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-accent rounded-full mb-6">
            <DollarSign className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl mb-4 text-primary">촬영 비용</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            컨셉에 맞는 최적의 패키지를 선택하세요
          </p>
        </div>

        {/* 가격 카드 그리드 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-lg shadow-lg p-8 border-2 transition-all hover:shadow-2xl hover:-translate-y-2 ${
                plan.popular
                  ? "border-accent scale-105"
                  : "border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-accent text-white px-4 py-1 rounded-bl-lg rounded-tr-lg text-sm">
                  인기
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl mb-2 text-primary">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl text-primary">{plan.price}</span>
                  <span className="text-muted-foreground">원</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-accent hover:bg-accent/90 text-white"
                    : "bg-primary hover:bg-primary/90 text-white"
                }`}
                onClick={() => window.location.href = "/application"}
              >
                신청하기
              </Button>
            </div>
          ))}
        </div>

        {/* 추가 정보 */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* 할인 정보 */}
          <div className="bg-accent/10 border-2 border-accent rounded-lg p-8">
            <h2 className="text-2xl mb-4 text-primary">특별 할인 안내</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>대회 출전 선수 10% 할인</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>재촬영 고객 15% 할인</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>단체 촬영(3인 이상) 20% 할인</span>
              </li>
            </ul>
          </div>

          {/* 결제 및 환불 */}
          <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl mb-4 text-primary">결제 및 환불 안내</h2>
            <div className="space-y-3 text-muted-foreground">
              <p>• 촬영 7일 전 예약금 30% 입금</p>
              <p>• 촬영 당일 잔금 결제</p>
              <p>• 촬영 3일 전까지 취소 시 예약금 100% 환불</p>
              <p>• 촬영 3일 이내 취소 시 예약금 환불 불가</p>
              <p>• 결제 수단: 계좌이체, 카드결제 가능</p>
            </div>
          </div>

          {/* 추가 옵션 */}
          <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl mb-4 text-primary">추가 옵션</h2>
            <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
              <div>
                <p className="font-semibold text-primary mb-2">보정 사진 추가</p>
                <p className="text-sm">장당 20,000원</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-2">인화본 추가</p>
                <p className="text-sm">A4 사이즈 장당 15,000원</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-2">촬영 시간 연장</p>
                <p className="text-sm">30분당 50,000원</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-2">앨범 제작</p>
                <p className="text-sm">150,000원부터</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-primary/5 rounded-lg p-12">
            <h2 className="text-3xl mb-4 text-primary">
              궁금한 점이 있으신가요?
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              촬영 신청 시 상세한 상담을 통해 최적의 패키지를 추천해드립니다
            </p>
            <Button
              className="bg-accent hover:bg-accent/90 text-white px-8 py-4"
              onClick={() => window.location.href = "/application"}
            >
              지금 신청하기
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
