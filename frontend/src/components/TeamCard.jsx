import React from 'react';

const TeamCard = ({ member }) => {
    return (
        <div className="team-card">
            <img src={member.image} alt={member.name} className="team-member-image" />
            <h3 className="team-member-name">{member.name}</h3>
            <p className="team-member-role">{member.role}</p>
            <p className="team-member-bio">{member.bio}</p>
        </div>
    );
};

export default TeamCard;