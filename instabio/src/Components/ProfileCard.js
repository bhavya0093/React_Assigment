function ProfileCard({ name, profilePic, bio }) {
  return (
    <div>
      <img
        src={profilePic}
        alt={name}
        width="150"
      />

      <h2>{name}</h2>

      <p>{bio}</p>
    </div>
  );
}

export default ProfileCard;