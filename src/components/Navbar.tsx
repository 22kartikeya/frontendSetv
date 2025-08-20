
import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Dna } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="bg-genomics-primary text-white py-4 px-4 md:px-8">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Dna className="h-8 w-8 text-genomics-accent" />
          <span className="text-xl font-bold">DNA Visualizer</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-genomics-accent transition-colors">
            Home
          </Link>
          <Link to="/visualizer" className="hover:text-genomics-accent transition-colors">
            Visualizer
          </Link>
          <Link to="/analysis" className="hover:text-genomics-accent transition-colors">
            Analysis
          </Link>
          <Link to="/about" className="hover:text-genomics-accent transition-colors">
            About
          </Link>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white hover:bg-genomics-primary hover:text-genomics-accent"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden pt-4 pb-2 bg-genomics-primary border-t border-genomics-secondary/20">
          <div className="container mx-auto flex flex-col space-y-3">
            <Link 
              to="/" 
              className="px-4 py-2 hover:bg-genomics-secondary/20 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/visualizer" 
              className="px-4 py-2 hover:bg-genomics-secondary/20 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Visualizer
            </Link>
            <Link 
              to="/analysis" 
              className="px-4 py-2 hover:bg-genomics-secondary/20 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Analysis
            </Link>
            <Link 
              to="/about" 
              className="px-4 py-2 hover:bg-genomics-secondary/20 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
