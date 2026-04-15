
import './App.css';
import React, { useState } from 'react';
import Navbar from './Components/Navbar';
import News from './Components/News';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar'
const App = () => {
  const [progress, setProgress] = useState(10)

  return (
    <>
      <Router>
        <div>
          <Navbar />
          <LoadingBar
            height={3}
            color='#f11946'
            progress={progress}
          // onLoaderFinished={() => setProgress(0)}
          />
          <Switch>
            <Route exact path="/"><News setProgress={setProgress} key="general" pageSize={5} country="in" category="general" /></Route>
            <Route exact path="/business"><News setProgress={setProgress} key="business" pageSize={5} country="in" category="business" /></Route>
            <Route exact path="/entertainment"><News setProgress={setProgress} key="entertainment" pageSize={5} country="in" category="entertainment" /></Route>
            <Route exact path="/general"><News setProgress={setProgress} key="general" pageSize={5} country="in" category="general" /></Route>
            <Route exact path="/health"><News setProgress={setProgress} key="health" pageSize={5} country="in" category="health" /></Route>
            <Route exact path="/science"><News setProgress={setProgress} key="science" pageSize={5} country="in" category="science" /></Route>
            <Route exact path="/sports"><News setProgress={setProgress} key="sports" pageSize={5} country="in" category="sports" /></Route>
            <Route exact path="/technology"><News setProgress={setProgress} key="technology" pageSize={5} country="in" category="technology" /></Route>
          </Switch>
        </div>
      </Router>
    </>
  )
}
export default App