import { Container } from "~/components";
import Button from "~/components/Button";
import Typography from "~/components/Typography";
import { colors } from "~/theme";

interface GreetingsHeaderProps {
  handleClickLogMood: () => void;
  userName: string;
  date: string;
}

export function GreetingsHeader({
  handleClickLogMood,
  userName,
  date,
}: GreetingsHeaderProps) {
  return (
    <Container className="gap-[64px]">
      <Container className="gap-[10px]">
        <Typography className={`text-[${colors.blue[600]}] font-xl`}>
          Hello, {userName}!
        </Typography>

        <Container>
          <Typography>How are you feeling today?</Typography>
          <Typography>{date}</Typography>
        </Container>
      </Container>

      <Button onClick={handleClickLogMood}>Log today's mood</Button>
    </Container>
  );
}
