import React from 'react';
import SimpleCard from './component/SimpleCard';
// import SimpleCard from '../Component/SimpleCard';
// import SimpleCard from './Component/SimpleCard';  


const  App= () =>{
  return (
    <div 
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f9fafb',
        padding: '2rem',
      }}
    >

      <header className="App-header">
        <SimpleCard
          title="Beautiful Sunset"
          description="A breathtaking view of the sun setting over the ocean horizon. Nature's daily masterpiece."
          imageUrl="https://images.unsplash.com/photo-1716387424074-e25efe9fc85d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dW5zcGxhc2guY29tJTJGcmFuZG9tJTJGNjAweDQwMCUyRiUzRnN1bnNldCUyMnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
        />
      
      </header>
    </div>
  );
}

export default App;