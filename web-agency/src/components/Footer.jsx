import React from 'react'

const Footer = () => {
  return (
    <footer style={{padding: '1rem', textAlign: 'center'}}>
      © {new Date().getFullYear()} Web Agency. All rights reserved.
    </footer>
  );
}

export default Footer