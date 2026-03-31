
import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import Button from '../components/Button';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = post.metaTitle || `${post.title} | Primmo Capital`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', post.metaDescription || post.excerpt);
      }
    }
  }, [post]);

  if (!post) {
    return <Navigate to="/blog" />;
  }

  const relatedPosts = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 3);

  return (
    <div className="pt-20">
      <article className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Link to="/blog" className="text-sm font-bold text-navy mb-8 inline-block hover:underline">← Retour aux articles</Link>
            
            <div className="text-xs font-bold text-lightGray uppercase tracking-widest mb-4">
              {post.category} • {post.date} • {post.readTime}
            </div>
            <h1 className="text-fluid-h2 text-navy font-bold mb-12 leading-tight">{post.title}</h1>
            
            <div className="aspect-[21/9] rounded-xl overflow-hidden mb-12 shadow-lg">
               <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose prose-navy max-w-none text-textGray leading-relaxed space-y-6 blog-content">
              <p className="text-xl font-medium text-navy/80 mb-10">{post.excerpt}</p>
              
              <div 
                dangerouslySetInnerHTML={{ __html: post.content }} 
                className="dynamic-html-content"
              />
            </div>

            <div className="mt-20 p-10 bg-beige/30 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border border-beige">
              <div>
                <div className="font-bold text-2xl text-navy mb-2">Votre projet immobilier sur mesure</div>
                <div className="text-lightGray">Nos experts vous accompagnent gratuitement pour sécuriser votre achat.</div>
              </div>
              <Button to="/contact" className="!rounded-full px-10">Prendre rendez-vous</Button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-navy mb-12 text-center">Continuer la lecture</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map(p => (
              <Link to={`/blog/${p.slug}`} key={p.id} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-50">
                <div className="text-[10px] font-bold text-navy uppercase tracking-widest mb-3">{p.category}</div>
                <h3 className="font-bold text-navy mb-4 leading-snug group-hover:text-navy/60 transition-colors">{p.title}</h3>
                <div className="text-navy font-bold text-xs uppercase inline-flex items-center gap-2">Lire l'article <span>→</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Global Style Injector for Dynamic HTML Content */}
      <style>{`
        .dynamic-html-content h2 {
          font-size: 1.875rem;
          font-weight: 700;
          color: #000C65;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }
        .dynamic-html-content p {
          margin-bottom: 1.5rem;
        }
        .dynamic-html-content ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin-bottom: 2rem;
        }
        .dynamic-html-content li {
          margin-bottom: 0.5rem;
        }
        .dynamic-html-content strong {
          color: #000C65;
        }
      `}</style>
    </div>
  );
};

export default BlogPost;
