
import React, { useState } from 'react';

function ProjectCard({ title, description }) {
  return (
    <div style={{
      backgroundColor: '#f9f9f9',
      padding: '10px',
      marginBottom: '10px',
      borderLeft: '4px solid #FFC0CB'
    }}>
      <a style={{
        color: '#FFC0CB',
        fontWeight: 'bold',
        textDecoration: 'none',
        cursor: 'pointer'
      }}>
        {title}
      </a> - {description}
    </div>
  );
}

export default ProjectCard;