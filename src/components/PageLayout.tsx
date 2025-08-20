
import React from 'react';
import Navbar from '@/components/Navbar';

interface PageLayoutProps {
  title: string;
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, children }) => {
  return (
    <div className="min-h-screen bg-genomics-light flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">{title}</h1>
        
        {children}
      </main>
      
      <footer className="bg-genomics-primary text-white py-4 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p>Genomics Analysis Platform &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};

export default PageLayout;
