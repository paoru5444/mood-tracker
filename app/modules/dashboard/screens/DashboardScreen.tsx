import { Header, Container } from "~/components";
import { GreetingsHeader } from "../components/greetings-header";

function DashboardScreen() {
  const handleClickLogMood = () => {};
  return (
    <>
      <GreetingsHeader
        handleClickLogMood={handleClickLogMood}
        userName={"Lisa"}
        date={"Wednesday, April 16th, 2025"}
      />
    </>
  );
}

export default DashboardScreen;
