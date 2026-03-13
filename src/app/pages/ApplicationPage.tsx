import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Camera, Send } from "lucide-react";

export function ApplicationPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    concept: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("촬영 신청이 접수되었습니다! 빠른 시일 내에 연락드리겠습니다.");
    setFormData({
      name: "",
      phone: "",
      email: "",
      date: "",
      concept: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-12">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-accent rounded-full mb-6">
            <Camera className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl mb-4 text-primary">바디프로필 촬영 신청</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            당신의 노력과 성과를 완벽하게 담아드립니다.
            <br />
            아래 양식을 작성하여 촬영을 신청해주세요.
          </p>
        </div>

        {/* 신청 폼 */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8 border-2 border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">성함 *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="홍길동"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phone">연락처 *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="010-1234-5678"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="date">희망 촬영일 *</Label>
                <Input
                  id="date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="concept">희망 컨셉</Label>
                <Input
                  id="concept"
                  type="text"
                  placeholder="예: 클래식, 다크, 내추럴 등"
                  value={formData.concept}
                  onChange={(e) => setFormData({ ...formData, concept: e.target.value })}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="message">추가 요청사항</Label>
                <Textarea
                  id="message"
                  placeholder="특별한 요청사항이나 궁금한 점을 작성해주세요."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-2 min-h-32"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white py-6"
              >
                <Send className="mr-2 h-5 w-5" />
                촬영 신청하기
              </Button>
            </form>
          </div>

          {/* 안내사항 */}
          <div className="mt-8 p-6 bg-primary/5 rounded-lg">
            <h3 className="font-semibold mb-3 text-primary">안내사항</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• 신청 후 24시간 이내에 연락드립니다.</li>
              <li>• 촬영 일정은 상황에 따라 조율 가능합니다.</li>
              <li>• 촬영 비용은 선택하신 컨셉에 따라 달라집니다.</li>
              <li>• 보정 작업 포함 2주 이내 결과물을 받아보실 수 있습니다.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
