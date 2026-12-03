import './App.css';
function App() {

  const favoriteColor = "bronze";

  const yourName = "Machai Birks";

  const currentYear = 2026;


  return (

    <div>
    <img src="lambo3.jpg"/> 
    
      <h1>Hello, React!</h1>

      <p>My favorite color is {favoriteColor}.</p>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>
<ul>
  <li>a detailed navigation bar</li>
  <li>a header</li>
  <li>a main section</li>
</ul>
    
    </div>


  );

}


export default App;
