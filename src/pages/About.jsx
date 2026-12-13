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
            I’m Sushant Gautam, a computer engineering student in Lalitpur, Nepal. I’m working toward a career
            in AI engineering.
          </p>
          <p>
            I’m interested in how people decide whether to trust a suggestion. In CineMatch, I combined movie
            descriptions with viewing preferences and showed why a film came up. In LipiAI, I gave writers a
            choice when the same Roman letters could mean several Nepali words.
          </p>
          <p>
            I also build the software around those features, from Python APIs and SQL databases to the React
            screens people use every day.
          </p>
        </div>
      </div>
    </section>
  );
}
