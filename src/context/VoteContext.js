import React, { createContext, useState, useContext, useEffect } from 'react';

const VoteContext = createContext();

export const useVote = () => useContext(VoteContext);

export const VoteProvider = ({ children }) => {
    // 1. Initialize State from Local Storage
    const [candidates, setCandidates] = useState(() => {
        const savedData = localStorage.getItem('candidates');
        // If data exists in storage, parse and use it. Otherwise, use default list.
        return savedData ? JSON.parse(savedData) : [
            { id: '1', name: 'Suresh', votes: [] },
            { id: '2', name: 'Deepank', votes: [] },
            { id: '3', name: 'Abhik', votes: [] },
        ];
    });

    const [isModalOpen, setIsModalOpen] = useState(false);

    // 2. Save to Local Storage whenever 'candidates' changes
    useEffect(() => {
        localStorage.setItem('candidates', JSON.stringify(candidates));
    }, [candidates]);

    // Calculate total votes
    const totalVotes = candidates.reduce((acc, curr) => acc + curr.votes.length, 0);

    // Action: Add a vote
    const addVote = (candidateName, voterName) => {
        if (!voterName || !candidateName) return;

        setCandidates(prevCandidates =>
            prevCandidates.map(candidate => {
                if (candidate.name === candidateName) {
                    return {
                        ...candidate,
                        votes: [...candidate.votes, { id: Date.now(), voter: voterName }]
                    };
                }
                return candidate;
            })
        );
    };

    // Action: Delete a vote
    const deleteVote = (candidateId, voteId) => {
        setCandidates(prevCandidates =>
            prevCandidates.map(candidate => {
                if (candidate.id === candidateId) {
                    return {
                        ...candidate,
                        votes: candidate.votes.filter(v => v.id !== voteId)
                    };
                }
                return candidate;
            })
        );
    };

    return (
        <VoteContext.Provider value={{
            candidates,
            totalVotes,
            addVote,
            deleteVote,
            isModalOpen,
            setIsModalOpen
        }}>
            {children}
        </VoteContext.Provider>
    );
};