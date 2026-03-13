import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import logoImage from "figma:asset/f1a4b7fddb45fe050492c48fc0eeab652f084429.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomePage = location.pathname === "/home";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomePage && !isScrolled
          ? "bg-transparent"
          : "bg-primary shadow-lg"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/home" className="flex items-center">
            <img src={logoImage} alt="Monster House" className="h-12 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/schedule"
              className="text-white hover:text-accent transition-colors"
            >
              대회 일정
            </Link>
            <Link
              to="/application"
              className="text-white hover:text-accent transition-colors"
            >
              바프 신청
            </Link>
            <Link
              to="/about"
              className="text-white hover:text-accent transition-colors"
            >
              작가 소개
            </Link>
            <Link
              to="/portfolio"
              className="text-white hover:text-accent transition-colors"
            >
              작가 작품
            </Link>
            <Link
              to="/pricing"
              className="text-white hover:text-accent transition-colors"
            >
              작가 비용
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
