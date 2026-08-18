
import './App.css';
import Trendingsong from './Sections/Section-1/TrendingSong';
import UserGeeting from './Sections/Section-2/UserGreeting';
import UserGreetingClass from './Sections/Section-2/UserGreetingClass';
import MiniProfile from './Sections/Section-2/MiniProfile';
import ProductCard from './Sections/Section-3/ProductCard';
import UserProfile from './Sections/Section-3/UserProfile';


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
    </div>
  );
}

export default App;
