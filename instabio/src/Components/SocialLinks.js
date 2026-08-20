function SocialLinks({ links, theme = "light" }) {
  const styles = {
    backgroundColor: theme === "dark" ? "#222" : "#f5f5f5",
    padding: "20px",
  };

  return (
    <div style={styles}>
      {links.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          style={{
            margin: "10px",
            color: theme === "dark" ? "white" : "black",
          }}
        >
          {link.name}
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;