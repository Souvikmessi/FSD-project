import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/Home';
import Tour from '../pages/Tour';
import Tourdetails from '../pages/Tourdetails';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Searchresult from '../pages/Searchresult';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/home" element={<Home />} />
      <Route path="/tours" element={<Tour />} />
      <Route path="/tours/:id" element={<Tourdetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/tours/search" element={<Searchresult />} />
    </Routes>
  );
};

export default Router;
