import React from 'react';
import { VoteProvider } from './context/VoteContext';
import Header from './components/Header';
import CandidateList from './components/CandidateList';
import VoteModal from './components/VoteModal';
import './App.css';

function App() {
  return (
    <VoteProvider>
      <div className="app-container">
        <Header />
        <CandidateList />
        <VoteModal />
      </div>
    </VoteProvider>
  );
}

export default App;