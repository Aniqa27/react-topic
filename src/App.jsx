import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Nav from "./Nav.jsx";

import Button from './btn.jsx';
import Card from './card.jsx';
import { Container } from 'react-bootstrap';
import Card2 from './card2.jsx';


function App() {
  return (
    <>

    <div className="cont">
      <Nav />

      <div className="Home">
       <img src={reactLogo} className="logo react" alt="React logo" />
       <h1>My Learning Journey in React.js</h1>
       <h4>This documentation highlights the key concepts, features, and practical knowledge I have gained while learning React.js.</h4>
      </div>
      <div className='My-btn'>
       <Button text="Get Started" />
        <Button text="Learn More " />
        </div>


<div className="My-card">

        <Card title="Introduction to React"
         content="React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage the state of their applications efficiently."
         />


 <Card title="Setting Up the React Environment"
         content= <ul>
         <li>Node.js and npm</li>
         <li>Installed Vite</li>
         <li>Project Folder Structure</li>
         <li>Installed react icons</li>
         <li>Installed react bootstrap</li>
         </ul>
         />

         <div/>

<Card2 title="Topics Covered"
          content= <ul>
           <li>Components</li>
         <li>JSX</li>
         <li>State</li>
         <li>Props</li>
         <li>Reconcilation</li>
         <li>Single page Application</li>
       </ul>
         />
         

         <div className="My-card">  
          <Card title=" Component"
         content="React components are reusable, self-contained building blocks of a React application.
Each component defines what should be displayed on the screen and how it behaves. Components can contain HTML (JSX), CSS, and JavaScript logic."
         />


           <Card title=" JSX"
         content="JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code within your JavaScript files. It makes it easier to create and visualize the structure of your UI components."
         />

            <Card title=" State"
         content="State in React is an object that holds data or information that a component can remember and manage over time.
When the state changes, React automatically re-renders the component to reflect the updated data in the UI."
         />


           <Card title=" Props"
         content="Props (short for properties) are a way to pass data from a parent component to a child component in React.
They allow components to be dynamic and reusable, as the child component can display different content based on the props it receives."
         />

           <Card title=" Reconcilation"
         content="Reconciliation in React is the process by which React updates the DOM efficiently whenever the state or props of a component change.
React compares the new virtual DOM with the previous virtual DOM to determine what has changed and updates only the parts of the real DOM that need to change."
         />


           <Card title="Single page Application"
         content="A Single Page Application (SPA) is a web application that loads a single HTML page and dynamically updates the content as the user interacts with the app, without reloading the entire page.

In React, SPAs are built using components and client-side routing, making the app faster and more responsive."
         />

          
 

</div>
    </div>
    </div>
    </>


  );

}


export default App;