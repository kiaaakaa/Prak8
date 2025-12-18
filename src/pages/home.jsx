function Home() {
  return (
    <>
      <img 
        src="foto.jpg" 
        alt="Profile" 
        style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          border: '4px solid #FFC0CB',
          objectFit: 'cover',
          justifySelf: 'center'
        }}
      />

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
        }}>ABOUT ME</h2>
        <p>
          Hai! saya seorang mahasiswa sistem informasi angkatan 2024 yang sedang 
          belajar praktikum teknologi web.
        </p>
      </div>
    </>
  );
}

export default Home;
