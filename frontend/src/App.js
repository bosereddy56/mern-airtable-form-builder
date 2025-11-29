import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import FormBuilder from './pages/FormBuilder';
import FormViewer from './pages/FormViewer';
import ResponsesList from './pages/ResponsesList';

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/builder' element={<FormBuilder/>} />
        <Route path='/form/:formId' element={<FormViewer/>} />
        <Route path='/forms/:formId/responses' element={<ResponsesList/>} />
      </Routes>
    </BrowserRouter>
  );
}
