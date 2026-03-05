import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// App.jsx
import FeatureToggle from "./FeatureToggle";

function App() {
  return (
    <div>
      <h1>Feature Toggle Demo</h1>

       <FeatureToggle
        isEnabled={true}
        featureName="User Profile"
      />


      <FeatureToggle
        isEnabled={false}
        featureName="Dark Mode"
      />

 
      <FeatureToggle
        isEnabled={true}
        featureName="Notifications"
      />

   
      <FeatureToggle
        isEnabled={true}
        featureName=""
      />

      <FeatureToggle
        isEnabled={"true"}   
        featureName="Beta Dashboard"
      />

      
      <FeatureToggle
        isEnabled={false}
        featureName="Experimental AI-Powered Predictive Analytics Module"
      />

    </div>
  );
}

export default App;