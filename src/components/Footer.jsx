import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-4">
        <div className="text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Manage Money. Built with Passion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;