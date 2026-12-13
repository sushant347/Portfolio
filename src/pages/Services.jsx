import React from 'react';

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap split">
        <div>
          <h2>
            Collaboration<span>.</span>
          </h2>
          <p className="education">
            Campus Service Hub
            <br />
            Crimson College CMS · Team project
          </p>
        </div>
        <div className="story">
          <p>
            Our team built a portal for students, faculty, and campus administrators. I worked on the admin
            editor and dashboard.
          </p>
          <p>
            I connected the React menu preview to the same role checks the server uses for published menus.
            That lets an administrator see what a student will see before a change goes live.
          </p>
          <p>
            I also made dashboard panels load independently. If one request fails, staff can still use the
            other reports.
          </p>
          <div className="inline-links">
            <a href="/?project=campus-service-hub">Read the case study →</a>
            <a href="https://github.com/sushant347/Crimson-College-CMS/tree/main/frontend">
              Frontend code ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
