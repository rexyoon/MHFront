import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import logoImage from "figma:asset/f1a4b7fddb45fe050492c48fc0eeab652f084429.png";

export function IntroPage() {
  const navigate = useNavigate();
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // 로고를 2초 후에 표시
    const logoTimer = setTimeout(() => {
      setShowLogo(true);
    }, 1000);

    // 5초 후에 홈 페이지로 이동
    const navigationTimer = setTimeout(() => {
      navigate("/home");
    }, 5000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(navigationTimer);
    };
  }, [navigate]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* 비디오 배경 */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-70"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-athlete-exercising-with-dumbbells-in-a-gym-44444-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 오버레이 */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/50 to-black/70" />

      {/* 로고 */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div
          className={`transition-all duration-1000 ${
            showLogo
              ? "opacity-100 scale-100"
              : "opacity-0 scale-90"
          }`}
        >
          <img
            src={logoImage}
            alt="Monster House"
            className="w-64 h-auto drop-shadow-2xl"
          />
        </div>
      </div>

      {/* 클릭하여 건너뛰기 안내 */}
      <div
        className="absolute bottom-10 left-0 right-0 text-center cursor-pointer"
        onClick={() => navigate("/home")}
      >
        <p className="text-white/70 text-sm">클릭하여 건너뛰기</p>
      </div>
    </div>
  );
}
