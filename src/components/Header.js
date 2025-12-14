import React from 'react';
import { useVote } from '../context/VoteContext';

const Header = () => {
    const { totalVotes, setIsModalOpen } = useVote();

    return (
        <div className="header">
            <h1>Class Monitor Vote</h1>
            <div className="total-count">Total Votes {totalVotes}</div>
            <button
                className="add-btn"
                onClick={() => setIsModalOpen(true)}
            >
                Add New Vote
            </button>
        </div>
    );
};

export default Header;