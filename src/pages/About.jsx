import React from 'react';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap split">
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          <p className="education">
            B.E. in Computer Engineering
            <br />
            Himalaya Engineering College
            <br />
            Lalitpur, Nepal · Class of 2027 (expected)
          </p>
        </div>
        <div className="story">
          <p>
            I’m Sushant Gautam, a computer engineering student in Nepal focused on applied AI and full-stack
            development.
          </p>
          <p>
            I’m drawn to the decisions behind a prediction. What patterns did the model learn? Where does it
            make mistakes? How can someone check the result? Those questions guide how I prepare data, compare
            models, and design interfaces.
          </p>
          <p>
            I work across the full application, from SQL databases and Python services to the React interface.
            I’m especially interested in language processing, recommendation systems, and tools that make
            everyday work easier.
          </p>
        </div>
      </div>
    </section>
  );
}
