import React from 'react';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap split">
        <div>
          <h2>About me<span>.</span></h2>
          <p className="education">B.E. in Computer Engineering<br />Himalaya Engineering College<br />Lalitpur, Nepal · Class of 2027 (expected)</p>
        </div>
        <div className="story">
          <p>I’m Sushant Gautam, a computer engineering student in Lalitpur, Nepal. I build web applications with React, Python, and SQL.</p>
          <p>I like working on both sides of an interface. In Campus Service Hub, I built the editor administrators use to preview menus before publishing them. In CineMatch, I worked on how movie descriptions and viewer preferences shape recommendations.</p>
          <p>I also build tools for writing in Nepali. With LipiAI, I wanted people to choose a spelling without leaving their spreadsheet.</p>
        </div>
      </div>
    </section>
  );
}
