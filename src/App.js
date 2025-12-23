import { getPosts, getRandomUser } from './api';
import { useState, useEffect } from 'react';
import PostCard from './components/PostCard';
import UserCard from './components/UserCard';
import './App.css';

function App() {   

    const [data, setData] = useState(null);           // Used to store posts data
    const [userData, setUserData] = useState(null);   // Used to store random user data

    useEffect(() => {
      getPosts().then((posts) => setData(posts));         // Used to fetch data from posts which is comming from an api
    }, [])

    useEffect(() =>{
      getRandomUser().then((user)=> setUserData(user.results?.[0] ?? null));   // Used to fetch data from random user which is comming from an api
    }, [])

    const refresh = () => {
      getRandomUser().then((user)=> setUserData(user.results?.[0] ?? null));    // Used to recall random user data api so that no need to refresh the page again and again
    }

    return (
      <div className="App">

        {userData && <UserCard data={userData} />}    {/* Here rendering UserCard component and passing userData as props */}
        <button className='refresh-button' onClick={refresh}>Refresh User</button>  {/* Button to refresh random user data */}
        {/* <h1>The Data is fetched from the API successfully and being displayed below.</h1> */}
        {data ? ( data.map((e) => (   
            <li key={e.id}>
              <PostCard title={e.title} body={e.body} />       
            </li>
          ))
        ) : (
          <p>No data</p>
          
        )}
      </div>
    );
}

export default App;
