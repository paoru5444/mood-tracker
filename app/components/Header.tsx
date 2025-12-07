import logo from "../assets/logo.svg";
import profile from "../assets/profile.svg";
import angleDown from "../assets/angle-down.svg";

export function Header() {
  return (
    <div className="flex w-full items-center justify-between">
      <img src={logo} />

      <div className="flex items-center justify-between gap-2">
        <img src={profile} width={40} />
        <img src={angleDown} width={15} />
      </div>
    </div>
  );
}

export default Header;
