import ProjectCard from "../components/ProjectCard";

function Projects() {
  const hobbies = [
    { title: 'Hobi 1', description: 'Menonton drama korea' },
    { title: 'Hobi 2', description: 'Membaca novel' }
  ];

  return (
    <div style={{
      backgroundColor: '#fff',
      width: '400px',
      maxWidth: '100%',
      borderRadius: '8px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      padding: '20px'
    }}>
      <h2 style={{
        color: '#FFC0CB',
        marginTop: 0,
        textAlign: 'center'
      }}>Hobi</h2>
      {hobbies.map((hobby, index) => (
        <ProjectCard
          key={index}
          title={hobby.title}
          description={hobby.description}
        />
      ))}
    </div>
  );
}

export default Projects;