import React from 'react'
import { Bookmark } from 'lucide-react';

function Card({ article }) {
  return (
    <div className="bg-white rounded-2xl shadow-md relative  sm:w-[90%] md:w-[50%] lg:w-[90%] left-6 overflow-hidden hover:shadow-lg transition hover:scale-105 ">
      <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />

      <div className="p-4">
        <span className="text-sm font-semibold absolute top-3 px-3 py-1 rounded-full bg-blue-800 text-white">   <Bookmark className='absolute  left-90' />{article.category}</span>
        <span>
  <img className="rounded-full" src={article.pic} alt={article.author} />
  {article.author}
</span>
        <span className='flex md-3  text-light'> {article.time}.{article.readTime}</span>
        <h2 className="text-lg font-bold text-gray-900 mt-2">{article.title}</h2>
        <p className="text-gray-600 text-sm mt-1 mb-3 line-clamp-2">{article.description}</p>

        <div className="flex justify-between text-sm text-gray-500">
          <span>⏱ {article.readTime}</span>
          < button className='text-blue-400'>readmore</button>
        </div>
      </div>
    </div>
  );
}

export default Card
