import React from "react";
import apple from "../assets/apple.png";
const Footer = () => {
  return (
    <footer className="bg-bg-main text-white py-10 px-5 md:mt-24 mt-10">
      <div className="container mx-auto">

      <div className="flex flex-wrap lg:flex-nowrap w-full gap-20">
      {/* Top Section */}
       {/* Logo + Description */}
          <div className="lg:max-w-[400px] max-w-full">
            {/* <img src={logo} alt="Logo" className="h-12 mb-4" /> */}
            <p>logo</p>

            <p className="text-sm leading-relaxed text-white mt-4">
              We have the products to keep you independent, either up and down
              the stair in your home or transporting your wheelchair or scooter
              on your vehicle.
            </p>

            <p className="mt-4 text-sm text-white">
              <strong>1-800-572-9220</strong> &nbsp; or &nbsp;
              <a href="mailto:sales@independencemobility.com" className="underline">
                sales@independencemobility.com
              </a>
            </p>
          </div>
        
        <div className="grid md:grid-cols-4 grid-cols-1 gap-8 w-full">

         

          {/* My Account */}
          <div>
            <h3 className="font-medium mb-5 text-base ">My Account</h3>
            <ul className="space-y-2 text-sm">
              <li>My Account</li>
              <li>Shopping Cart</li>
              <li>Wishlist</li>
            </ul>
          </div>

          {/* Helps */}
          <div>
            <h3 className="font-medium text-base text-white mb-5">Helps</h3>
            <ul className="space-y-2 text-sm">
              <li>Contact Us</li>
              <li>FAQs</li>
              <li>Terms & Condition</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-medium text-base text-white mb-5">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>Sign In</li>
              <li>Sign Up</li>
              <li>About Us</li>
              <li>Shop</li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-medium text-base text-white mb-3">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>Vehicle Lifts</li>
              <li>Stairlifts</li>
              <li>Parts</li>
              <li>Clearance</li>
            </ul>
          </div>
        </div>
        </div>

        {/* Divider */}
        <div className="my-6 border-b border-border"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm flex-wrap md:flex-nowrap">
          <p>Independence Mobility © 2025. All Rights Reserved</p>

          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <img src={apple} alt="Apple Pay" className="h-6" />
            <img src={apple} alt="Visa" className="h-6" />
            <img src={apple} alt="Discover" className="h-6" />
            <img src={apple} alt="Mastercard" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
