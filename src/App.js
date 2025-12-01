import React, { useState, useEffect } from 'react';
import './App.css';
import AppTitle from './Components/AppTitle';
import AppForm from './Components/Form';
import AppTable from './Components/Table';
import axios from 'axios';

function App() {

  return (
    <div className="App">
      <AppTitle></AppTitle>
      <AppForm />
      <AppTable></AppTable>
    </div>
  );
}

export default App;
