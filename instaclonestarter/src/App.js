import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import ThemeContext from "./Sections/Section-10/ThemeContext";
import ThemeToggle from "./Sections/Section-10/ThemeToggle";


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

import AddToPlaylist from "./Sections/Section-8/AddToPlaylist";
import FeedbackForm from "./Sections/Section-8/FeedbackForm";
import LoginForm2 from "./Sections/Section-8/LoginForm";
import SearchBar from "./Sections/Section-8/SearchBar";

import Navbar from "./Sections/Section-9/Navbar";
import HomePage from "./Sections/Section-9/HomePage";
import DealsPage from "./Sections/Section-9/DealsPage";
import CartPage from "./Sections/Section-9/CartPage";
import NotFound from "./Sections/Section-9/NotFound";

import {
  NotificationProvider,
} from "./Sections/Section-10/NotificationContext";

import NotificationDemo from "./Sections/Section-10/NotificationDemo";

import TrendingMovies from "./Sections/Section-11/TrendingMovies";
import AddPlaylist from "./Sections/Section-11/AddPlaylist";
import RestaurantSearch from "./Sections/Section-11/RestaurantSearch";
import CommentForm from "./Sections/Section-11/CommentForm";

import TrendingSongs12 from "./Sections/Section-12/TrendingSongs12";
import IPLScores from "./Sections/Section-12/IPLScores";

function App() {
  const [theme, setTheme] = useState("light");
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

      {/* Session 8 */}
      <SearchBar />
      <LoginForm2 />
      <AddToPlaylist />
      <FeedbackForm />

      {/* Session 9 */}
      <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/cart" element={<CartPage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>


      {/* Session 10 */}
      <ThemeContext.Provider value={{ theme, setTheme }}>
      <div
        style={{
          backgroundColor: theme === "light" ? "white" : "#222",
          color: theme === "light" ? "black" : "white",
          minHeight: "100vh",
          padding: "20px",
        }}
      >
        <ThemeToggle />

        {/* Tera existing Router code */}
      </div>
      </ThemeContext.Provider>

      <NotificationProvider>
      <NotificationDemo />
      </NotificationProvider>


      {/* Session 11 */}
      <h1>Session 11 - Axios & API Integration</h1>

      <TrendingMovies />
      <AddPlaylist />
      <RestaurantSearch />
      <CommentForm />

      {/* Session 12 */}
      <TrendingSongs12 />
      <IPLScores />
    </div>
  );
}

export default App;