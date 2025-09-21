import React from 'react'
import { articles } from "./Data";
import Card from './Components/Card';
import Navbar from './Navbar';
import { Bookmark } from 'lucide-react';

function Home() {
  return (

    <div >
      <Navbar/>
      <h1 className="text-2xl font-bold text-center mb-4">Welcome to Blogverse</h1>
      < p className=' text-center mb-4  justify-center  '> Discover amazing stories, insights, and ideas from our community of writers <span className='max-w-xl text-blue-500'> sign in</span><p className='text-center'> to create to own post and save your favorities</p> </p>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <Card key={article.id} article={article} />
      ))}
    </div>
    </div>
  
  )
}

export default Home
