import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import Foot from './Foot';
import Article from './Article';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
    <Navbar />
    <Home />
    <Foot />
    <Article />
    <Footer/>
    </div>
  );
}

export default App;
