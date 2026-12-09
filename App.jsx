
import { useState } from 'react';
import './App.css';

import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Button from './components/Button';
import Form from './components/Form';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="portfolio">
      <Header />

      <section className="hero">
        <h1>Hello, I'm Sreeja 👋</h1>
        <h2>Computer Science Engineering Student</h2>
        <p>
          I am passionate about learning web development
          and building creative projects.
        </p>

        <Button
          text="Click Me"
          onClick={() => setCount(count + 1)}
        />

        <p>Button clicked: {count} times</p>
      </section>

      <section>
        <h2>My Projects</h2>

        <Card
          title="Portfolio Website"
          description="A personal portfolio built using React."
        />

        <Card
          title="Student Management System"
          description="A project to manage student records."
        />
      </section>

      <section>
        <h2>Contact Me</h2>
        <Form />
      </section>

      <Footer />
    </div>
  );
}

export default App;
