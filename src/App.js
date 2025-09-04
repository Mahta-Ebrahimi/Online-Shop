import './App.css';
import Header from './sections/header';
import Products from './sections/ourProduct';
import Services from './sections/Services';



function App() {
  
  return (
    <div className="App">
      <Header></Header>
       
      <Products></Products>
      <Services/> 
      
    </div>
  );
}

export default App;
