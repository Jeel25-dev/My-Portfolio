// FloatingButton.js
import React from 'react';
import styles from './FloatingButton.module.css';


const FloatingButton = () => {
  const buttonStyle = {
    textDecoration: 'none', // Remove underline from the anchor link
    color: '#ffffff', // Set the text color
    // fontSize: '20px',
    // display: 'block', // Make the link a block-level element to fill the container
    // padding: '15px',
    // backgroundColor: '#007bff',
    // border: 'none',
    // borderRadius: '50%',
    // cursor: 'pointer',
  };
  

  return (
    <a href="#nav" style={buttonStyle}><div className={styles.FloatingButton}>
      <center>⇮</center>
    </div></a>
  );
};

export default FloatingButton;
