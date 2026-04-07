import React from "react";
function Newsletter() {
    return (
        <section className="newsletter section-p1 section-m1">
        <div className="newstext">
          <h4>Sign Up For Newsletters</h4>
          <p>Get E-Mail updates about our latest shop and <span>special offers</span></p>
        </div>
        <div className="from">
          <input type="text" placeholder="Your email address" />
          <button className="normal">Sign Up</button>
        </div>
      </section>
      

    );
}
export default Newsletter;
