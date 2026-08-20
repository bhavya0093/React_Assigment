import "./App.css";

import Trendingsong from "./Sections/Section-1/TrendingSong";

import UserGeeting from "./Sections/Section-2/UserGreeting";
import UserGreetingClass from "./Sections/Section-2/UserGreetingClass";
import MiniProfile from "./Sections/Section-2/MiniProfile";

import ProductCard from "./Sections/Section-3/ProductCard";
import UserProfile from "./Sections/Section-3/UserProfile";

import LikeButton from "./Sections/Section-4/LikeButton";
import CartItem from "./Sections/Section-4/CartItem";
import SongVote from "./Sections/Section-4/SongVote";
import RatingSection from "./Sections/Section-4/RatingSelector";

import LikeButtons from "./Sections/Section-5/LikeButton";
import SearchButton from "./Sections/Section-5/SearchBar";
import LoginForm from "./Sections/Section-5/LoginForm";
import PlayList from "./Sections/Section-5/PlaylistAdder";

import PlayLists from "./Sections/Section-6/Playlist";
import OrderStatus from "./Sections/Section-6/OrderStatus";
import FollowerList from "./Sections/Section-6/FollowerList";
import CartSummary from "./Sections/Section-6/CartSummary";

import TrendingSongs from "./Sections/Section-7/TrendingSongs";
import IPLScoreFetch from "./Sections/Section-7/IPLScoreFetcher";
import MovieSuggestions from "./Sections/Section-7/MovieSuggestions";
import DataFetcher from "./Sections/Section-7/DataFetcher";

function App() {
  return (
    <div>
      <h1>Welcome To My React Zomato App</h1>

      <Trendingsong />

      <UserGeeting username="Bhavya" />
      <UserGreetingClass username="Bhavya" />
      <MiniProfile />

      <ProductCard productName="Pizza" price={300} />

      <UserProfile
        username="Bhavya"
        followers={10}
        profilePic="working-image-url"
      />

      <UserProfile username="Bhavya" followers={10} />

      {/* Session 4 */}
      <LikeButton />
      <CartItem itemname="iPhone 13" />
      <SongVote />
      <RatingSection />

      {/* Session 5 */}
      <LikeButtons />
      <SearchButton />
      <LoginForm />
      <PlayList />

      {/* Session 6 */}
      <PlayLists
        songs={[
          { title: "Calm Down", artist: "Rema" },
          { title: "Perfect", artist: "Ed Sheeran" },
          { title: "Believer", artist: "Imagine Dragons" },
        ]}
      />

      <OrderStatus isDelivered={true} />

      <FollowerList
        followers={["Bhavya", "Rahul", "Jeel"]}
      />

      <CartSummary
        item={[
          { name: "Pizza", price: 299 },
          { name: "Burger", price: 199 },
          { name: "Pasta", price: 249 },
        ]}
      />

      {/* Session 7 */}

      <TrendingSongs />
      <IPLScoreFetch />
      <MovieSuggestions />
      <DataFetcher />


    </div>
  );
}

export default App;