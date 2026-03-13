import { createBrowserRouter } from "react-router";
import { IntroPage } from "./pages/IntroPage";
import { Root } from "./pages/Root";
import { HomePage } from "./pages/HomePage";
import { CompetitionSchedulePage } from "./pages/CompetitionSchedulePage";
import { ApplicationPage } from "./pages/ApplicationPage";
import { AboutPage } from "./pages/AboutPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { PricingPage } from "./pages/PricingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <IntroPage />,
  },
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "home",
        element: <HomePage />,
      },
      {
        path: "schedule",
        element: <CompetitionSchedulePage />,
      },
      {
        path: "application",
        element: <ApplicationPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "portfolio",
        element: <PortfolioPage />,
      },
      {
        path: "pricing",
        element: <PricingPage />,
      },
    ],
  },
]);
