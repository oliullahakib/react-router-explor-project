import React from 'react';
import { useLoaderData } from 'react-router';
import PlantCard from '../PlantCard';

const Home = () => {
    const data = useLoaderData()
    const plantsData =data.data.plants
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-5'>
           {
            plantsData.map(plant=><PlantCard key={plant.id} plant={plant}/>)
           }
        </div>
    );
};

export default Home;