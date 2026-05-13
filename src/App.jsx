//1.Import statement (If needed) 
import './App.css';
import './WelcomeMessage';
import PortfolioCard from './components/PortfolioCard';
import WelcomeMessage from './WelcomeMessage';


//2. Create component function (Always start with capital letter )
function App() {

  //3. JavaScript Logic gose here.

  const message = "Hello from component!";

  // 4. Return JSX (the UI)
  return (
    <div className="App" id='center'>
      <PortfolioCard />
    </div>
  )
}
// 5. Export so other files can use it.
export default App;