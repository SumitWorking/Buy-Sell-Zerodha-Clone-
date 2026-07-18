import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center mb-5">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms.
        </p>
      </div>
      <div className="row text-center gy-5">
        <div className="col-12 col-md-4 icon">
          <img
            src="media/images/smallcaseLogo.png"
            className="img-fluid"
            style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>

        <div className="col-12 col-md-4 icon">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe_q7TUXGs219RXufSE_xBX-roj5LTLsCQparv66NA5g&s"
            className="img-fluid"
            style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
            alt="Streak"
          />
          <p className="text-small text-muted mt-3">Algo & strategy platform</p>
        </div>

        <div className="col-12 col-md-4 icon">
          <img
            src="https://pbs.twimg.com/media/F0R1dJwWwAIJ0sE.jpg"
            className="img-fluid"
            style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
            alt="Sensibull"
          />
          <p className="text-small text-muted mt-3">Options trading platform</p>
        </div>

        <div className="col-12 col-md-4 icon">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF53-ZY2yTSJoqADASqBxKIhRUloQiHHW2Q2I_EVvhuYe1Qu9-8b01yCk&s=10"
            className="img-fluid"
            style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
            alt="Asset management"
          />
          <p className="text-small text-muted mt-3">Asset management</p>
        </div>

        <div className="col-12 col-md-4 icon">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdaWtowu8F1J4a-A69dCdGIw4scSX-42wEsNhHIUEnuw&s=10"
            className="img-fluid"
            style={{
              maxWidth: "160px",
              height: "50px",
              objectFit: "contain",
              transform: "scale(1.8)",
            }}
            alt="Bonds"
          />
          <p className="text-small text-muted mt-3">Bonds trading platform</p>
        </div>

        <div className="col-12 col-md-4 icon">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvOkJ9s3ea-7QeybFv5aTDunNtN9t_U-a2GGuF94mv9g&s"
            className="img-fluid"
            style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
            alt="Ditto"
          />
          <p className="text-small text-muted mt-3">Insurance</p>
        </div>
      </div>

      <div className="row mt-5 mb-5 text-center">
        <div className="col-12">
          <button className="btn btn-primary fs-5 px-5 py-2">Signup Now</button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
