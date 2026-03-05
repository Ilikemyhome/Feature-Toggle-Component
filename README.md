# Feature-Toggle-Component

A simple React application demonstrating conditional rendering using props instead of state. This project introduces a reusable FeatureToggle component that enables or disables UI features based on values passed from the parent component.

## Setup
Create and run the project using Vite:

npm create vite@latest feature-toggle-demo -- --template react
cd feature-toggle-demo
npm install
npm run dev


The development server will start and provide a local URL where you can view the app.

## Project Structure

src/
  FeatureToggle.jsx
  App.jsx
  main.jsx
  App.css

- 	FeatureToggle.jsx contains the reusable toggle component.
- 	App.jsx demonstrates multiple enabled/disabled features.
-	App.css holds optional styling.

## FeatureToggle Component
The component accepts two props:
- 	isEnabled — boolean that determines whether the feature is active
- 	featureName — string describing the feature
When enabled, the component displays the feature name. When disabled, it displays a fallback message.

## Using the Component in App.jsx
Render the component multiple times with different props to simulate various feature states.

Each instance behaves independently because the parent controls the props.



## Test Cases

### Normal Cases
- 	Enabled feature renders correctly
Passing  displays the feature name.
- 	Disabled feature renders fallback message
Passing  displays .
- 	Multiple toggles render independently
Each instance reflects its own props without affecting others.

### Edge Cases
- 	Missing featureName
Passing an empty string still renders without crashing.
- 	Non-boolean isEnabled
Values like 0, 1, "true" follow JavaScript truthiness rules.
- 	Long featureName
Layout remains stable with long strings.