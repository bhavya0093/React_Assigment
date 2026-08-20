import "./App.css";
import ProfileCard from "./Components/ProfileCard";
import SocialLinks from "./Components/SocialLinks";

function App() {
  const socialLinks = [
    {
      name: "Instagram",
      url: "https://instagram.com"
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com"
    },
    {
      name: "GitHub",
      url: "https://github.com"
    }
  ];

  return (
    <div>
      <h1>InstaBio</h1>

      <ProfileCard
        name="Bhavya"
        profilePic="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
        bio="React Developer | Full Stack Developer"
      />

      <SocialLinks
  links={socialLinks}
  theme="dark"
/>
    </div>
  );
}

export default App;