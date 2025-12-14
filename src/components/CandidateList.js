import React from 'react';
import { useVote } from '../context/VoteContext';

const CandidateList = () => {
    const { candidates, deleteVote } = useVote();

    return (
        <div className="candidate-list">
            {candidates.map(candidate => (
                <div key={candidate.id} className="candidate-card">
                    <h2>{candidate.name}</h2>
                    <div className="candidate-meta">Total {candidate.votes.length}</div>

                    <div className="voters-list">
                        {candidate.votes.map(vote => (
                            <div key={vote.id} className="voter-item">
                                <span>{vote.voter}</span>
                                <button
                                    className="delete-btn"
                                    onClick={() => deleteVote(candidate.id, vote.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CandidateList;