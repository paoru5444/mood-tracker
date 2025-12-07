import type { Route } from "./+types/home";
import DashboardScreen from "../modules/dashboard/screens/DashboardScreen";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Home Screen" }];
}

export default function Home() {
  return <DashboardScreen />;
}
