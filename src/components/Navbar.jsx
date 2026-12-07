import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import { Link, useNavigate } from "react-router-dom";
import Button from "./Button";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
  const { t } = useLanguage();
  const { isActive, requireAccess } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navContainerRef = useRef(null);
  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navItems = [
    { name: t.home, path: "/" },
    { name: t.games, path: "/games" },
    { name: t.categories, path: "/categories" },
    ...(isActive ? [{ name: "My Account", path: "/account" }] : []),
  ];

  const playWhoosh = () => new Audio("/audio/Whoosh.mp3").play();

  const handlePlayNow = (e) => {
    e.preventDefault();
    playWhoosh();
    requireAccess(() => {
      navigate("/games");
      setTimeout(() => window.scrollTo(0, 0), 100);
    });
  };

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }
    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7">
            <Link to="/">
              <img src="/logo/GameRushlogo.png" alt="Game Rush" className="h-16 w-auto md:h-20" />
            </Link>
            <div className="hidden md:block" onClick={handlePlayNow}>
              <Button
                id="play-now-button"
                title={t.playNow}
                rightIcon={<TiLocationArrow />}
                containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
              />
            </div>
          </div>

          <div className="flex h-full items-center gap-4">
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => (
                <Link key={index} to={item.path} onClick={playWhoosh} className="nav-hover-btn">
                  {item.name}
                </Link>
              ))}
              {!isActive && (
                <button
                  type="button"
                  onClick={() => {
                    playWhoosh();
                    requireAccess();
                  }}
                  className="nav-hover-btn"
                >
                  Login
                </button>
              )}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex md:hidden flex-col gap-1.5 ml-2"
            >
              <span className={`h-0.5 w-6 bg-white transition-all ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`h-0.5 w-6 bg-white transition-all ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-6 bg-white transition-all ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md p-4 mt-2">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                onClick={() => { playWhoosh(); setIsMobileMenuOpen(false); }}
                className="block py-3 text-white font-general text-sm uppercase hover:text-blue-75 transition-colors"
              >
                {item.name}
              </Link>
            ))}
            {!isActive && (
              <button
                type="button"
                onClick={() => {
                  playWhoosh();
                  setIsMobileMenuOpen(false);
                  requireAccess();
                }}
                className="block w-full py-3 text-left text-white font-general text-sm uppercase hover:text-blue-75 transition-colors"
              >
                Login
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                handlePlayNow({ preventDefault() {} });
              }}
              className="mt-2 flex w-full items-center justify-center gap-1 rounded-full bg-violet-300 px-4 py-3 font-general text-sm font-bold uppercase text-black"
            >
              {t.playNow}
              <TiLocationArrow />
            </button>
          </div>
        )}
      </header>
    </div>
  );
};

export default NavBar;
