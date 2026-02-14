import { createBrowserRouter } from "react-router";
import Home from "./pages/Home/Home";
import Game from "./pages/Game/Game";
import Scoreboard from "./pages/Scoreboard/Scoreboard";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/game/:themeName',
    element: <Game />,
  },
  {
    path: '/scoreboard',
    element: <Scoreboard />,
  },
]);

export default router;
