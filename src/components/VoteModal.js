import React, { useState } from 'react';
import { useVote } from '../context/VoteContext';

const VoteModal = () => {
    const { isModalOpen, setIsModalOpen, candidates, addVote } = useVote();
    const [voterName, setVoterName] = useState('');
    const [selectedCandidate, setSelectedCandidate] = useState(candidates[0].name);

    if (!isModalOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        addVote(selectedCandidate, voterName);
        // Reset and close
        setVoterName('');
        setIsModalOpen(false);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <form onSubmit={handleSubmit} className="vote-form">
                    <div className="input-group">
                        <label>Student Name:</label>
                        <input
                            type="text"
                            value={voterName}
                            onChange={(e) => setVoterName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Choose Monitor:</label>
                        <select
                            value={selectedCandidate}
                            onChange={(e) => setSelectedCandidate(e.target.value)}
                        >
                            {candidates.map(c => (
                                <option key={c.id} value={c.name}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <button type="submit">Vote</button>
                    <button type="button" onClick={() => setIsModalOpen(false)}>X</button>
                </form>
            </div>
        </div>
    );
};

export default VoteModal;