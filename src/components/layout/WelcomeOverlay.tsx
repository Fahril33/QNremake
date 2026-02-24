import "./welcomeOverlay.css";

type Props = {
  visible: boolean;
};

const WelcomeOverlay = ({ visible }: Props) => {
  if (!visible) return null;

  return (
    <div className="welcome-overlay">
      <h1>Welcome</h1>
      <span>Loading your workspace...</span>
    </div>
  );
};

export default WelcomeOverlay;
