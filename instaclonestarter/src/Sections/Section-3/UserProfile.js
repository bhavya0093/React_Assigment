import PropTypes from "prop-types";

function UserProfile({username , followers = 0 , profilepic = "https://i.pravatar.cc/150"}){
    return (
        <div style={{
            border: "1px solid #ccc",
            padding: "20px",
            width: "300px",
            margin: "20px",
        }}>
            <h1>UserName : {username}</h1>
            <p>Followers : {followers}</p>
            <img src={profilepic} alt="Profile"
                                        width="100"
                                        height="100" />
        </div>
       
    );
}



export default UserProfile;