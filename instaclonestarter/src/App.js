
import './App.css';
import Trendingsong from './Sections/Section-1/TrendingSong';
import UserGeeting from './Sections/Section-2/UserGreeting';
import UserGreetingClass from './Sections/Section-2/UserGreetingClass';
import MiniProfile from './Sections/Section-2/MiniProfile';
function App() {
  return (
    <div>
      <h1>Welcome To My React Zomato App</h1>
      <Trendingsong />
      <UserGeeting  username={"Bhavya"}/>
      <UserGreetingClass username={"Bhavya"}/>
      <MiniProfile />
    </div>
  );
}

export default App;
