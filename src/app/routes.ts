import { createBrowserRouter } from "react-router";
import { HeroPage } from "./pages/HeroPage";
import { TimelinePage } from "./pages/TimelinePage";
import { ArtifactPage } from "./pages/ArtifactPage";
import { JournalPage } from "./pages/JournalPage";
import { TechMuseumPage } from "./pages/TechMuseumPage";
import { MapPage } from "./pages/MapPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HeroPage,
  },
  {
    path: "/timeline",
    Component: TimelinePage,
  },
  {
    path: "/artifacts",
    Component: ArtifactPage,
  },
  {
    path: "/journal",
    Component: JournalPage,
  },
  {
    path: "/technology",
    Component: TechMuseumPage,
  },
  {
    path: "/map",
    Component: MapPage,
  },
]);