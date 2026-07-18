import React from "react";

function Hero() {
  return (
    <section className="container-fluid support-hero p-5">
      {/* Top Header Section */}
      <div className="container d-flex justify-content-between align-items-center mb-5 support-hero__header">
        <h4 className="m-0">Support Portal</h4>
        <a href="#track-tickets" className="support-hero__link">
          Track Tickets
        </a>
      </div>

      {/* Main Content Area */}
      <div className="container support-hero__wrapper">
        <div className="row">
          {/* Left Column: Search & Quick Links */}
          <div className="col-12 col-md-6 mb-5 pe-md-4">
            <h1 className="fs-3 mb-4">
              Search for an answer or browse help topics to create a ticket
            </h1>

            <div className="mb-4">
              <input
                type="text"
                className="form-control form-control-lg support-hero__input"
                placeholder="Eg. how do I activate F&O"
                aria-label="Search help topics"
              />
            </div>

            {/* Flexbox for neat, wrapping links */}
            <div className="d-flex flex-wrap gap-3">
              <a href="#track-account" className="support-hero__link">
                Track account opening
              </a>
              <a href="#track-segment" className="support-hero__link">
                Track segment activation
              </a>
              <a href="#intraday-margins" className="support-hero__link">
                Intraday margins
              </a>
              <a href="#kite-manual" className="support-hero__link">
                Kite user manual
              </a>
            </div>
          </div>

          {/* Right Column: Featured Topics */}
          <div className="col-12 col-md-6 mb-5 ps-md-4">
            <h1 className="fs-3 mb-4">Featured</h1>

            {/* Margin utilities used on list items instead of <br> */}
            <ol className="support-hero__featured-list ps-3">
              <li className="mb-3">
                <a href="#takeovers" className="support-hero__link">
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>
              <li>
                <a href="#leverages" className="support-hero__link">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
