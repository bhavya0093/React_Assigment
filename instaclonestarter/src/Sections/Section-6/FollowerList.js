function FollowerList({ followers }) {
  return (
    <div>
      <h2>Followers</h2>

      {followers.length === 0 ? (
        <p>No followers yet</p>
      ) : (
        <ul>
          {followers.map((follower, index) => (
            <li key={index}>{follower}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FollowerList;