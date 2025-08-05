import React from 'react';
// import { BrowserRouter as Router } from 'react-router-dom';
import Header from './layout/Header';
import Footer from './layout/Footer';
import MainLayout from './layout/MainLayout';

const App = () => {
  return (
    <>
      <Header />
      <MainLayout />
      <Footer />
    </>
  );
};

export default App;
