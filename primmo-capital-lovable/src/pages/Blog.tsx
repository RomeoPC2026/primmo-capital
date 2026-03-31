
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-fluid-h2 text-navy font-bold mb-6">Actualités & Conseils Immobiliers</h1>
            <p className="text-lightGray">Restez informé des dernières tendances du marché et optimisez votre patrimoine.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {BLOG_POSTS.map(post => (
              <Link to={`/blog/${post.slug}`} key={post.id} className="group">
                <div className="aspect-[16/10] overflow-hidden rounded-xl mb-6">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-lightGray uppercase mb-4">
                  <span className="text-navy">{post.category}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-2xl font-bold text-navy mb-4 group-hover:text-opacity-70 transition-colors">{post.title}</h2>
                <p className="text-lightGray text-sm line-clamp-3 mb-6">{post.excerpt}</p>
                <div className="text-navy font-bold text-sm inline-flex items-center">
                  Lire la suite <span className="ml-2">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
