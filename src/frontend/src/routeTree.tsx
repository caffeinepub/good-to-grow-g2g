import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const coconutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/coconut",
  component: () => <ProductPage product="coconut" />,
});

const lemonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lemon",
  component: () => <ProductPage product="lemon" />,
});

const honeyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/honey",
  component: () => <ProductPage product="honey" />,
});

const gingerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ginger",
  component: () => <ProductPage product="ginger" />,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  coconutRoute,
  lemonRoute,
  honeyRoute,
  gingerRoute,
]);
