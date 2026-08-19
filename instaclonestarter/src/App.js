
import './App.css';
import Trendingsong from './Sections/Section-1/TrendingSong';
import UserGeeting from './Sections/Section-2/UserGreeting';
import UserGreetingClass from './Sections/Section-2/UserGreetingClass';
import MiniProfile from './Sections/Section-2/MiniProfile';
import ProductCard from './Sections/Section-3/ProductCard';
import UserProfile from './Sections/Section-3/UserProfile';
import LikeButton from './Sections/Section-4/LikeButton';
import CartItem from './Sections/Section-4/CartItem';
import SongVote from './Sections/Section-4/SongVote';
import ratingSection from './Sections/Section-4/RatingSelector';
import LikeButtons from './Sections/Section-5/LikeButton';
import SearchButton from './Sections/Section-5/SearchBar';
import LoginForm from './Sections/Section-5/LoginForm';
import PlayList from './Sections/Section-5/PlaylistAdder';

function App() {
  return (
    <div>
      <h1>Welcome To My React Zomato App</h1>
      <Trendingsong />
      <UserGeeting  username={"Bhavya"}/>
      <UserGreetingClass username={"Bhavya"}/>
      <MiniProfile />

      <ProductCard productname="Pizza" price={300}  />

      <UserProfile
    username="Bhavya"
    followers={10}
    profilePic="working-image-url"
    />
      <UserProfile username="Bhavya" followers={10} />

    {/*---------- Session - 4 ----------*/}
        <LikeButton />  
        <CartItem itemname = "iPhone 13" />
        <SongVote />
        <ratingSection />

      {/*---------- Session - 5 ----------*/}
        <LikeButtons />
        <SearchButton />
        <LoginForm />
        <PlayList />
    </div>

  );
}

export default App;
