
import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Dna, ChevronRight, Github, Code, BookOpen, HeartPulse } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-genomics-light flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-4">
            <Dna className="h-12 w-12 text-genomics-secondary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">About DNA Visualizer</h1>
          <p className="text-xl text-muted-foreground mt-2 max-w-2xl mx-auto">
            Advanced DNA visualization with PyMol integration for genomics research and education
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <Card className="helix-card">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground mb-4">
                DNA Visualizer PyMol Fusion aims to provide researchers, educators, and students with powerful tools for DNA sequence visualization and analysis. By integrating PyMol's advanced 3D rendering capabilities with comprehensive sequence analysis tools, we enable users to explore and understand genomic data in new ways.
              </p>
              <p className="text-muted-foreground">
                Our platform bridges the gap between sequence information and structural visualization, making complex genomic data more accessible and easier to interpret.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Key Features</h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-genomics-secondary mr-2 mt-0.5" />
                  <span>
                    <strong>3D DNA Visualization</strong> - View DNA sequences as 3D structures using PyMol integration
                  </span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-genomics-secondary mr-2 mt-0.5" />
                  <span>
                    <strong>Sequence Analysis</strong> - Analyze composition, find motifs, and identify features
                  </span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-genomics-secondary mr-2 mt-0.5" />
                  <span>
                    <strong>Restriction Mapping</strong> - Identify restriction enzyme cutting sites
                  </span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-genomics-secondary mr-2 mt-0.5" />
                  <span>
                    <strong>Sequence Alignment</strong> - Compare multiple sequences
                  </span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-genomics-secondary mr-2 mt-0.5" />
                  <span>
                    <strong>Export & Share</strong> - Save and share your visualizations and analyses
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Technologies</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="bg-white p-6 rounded-lg shadow-sm border flex flex-col items-center text-center">
              <Code className="h-10 w-10 text-genomics-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">MERN Stack</h3>
              <p className="text-muted-foreground">
                Built with MongoDB, Express, React, and Node.js for a robust and responsive experience
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border flex flex-col items-center text-center">
              <Dna className="h-10 w-10 text-genomics-secondary mb-4" />
              <h3 className="text-xl font-semibold mb-2">PyMol Integration</h3>
              <p className="text-muted-foreground">
                Leveraging PyMol's powerful 3D molecular visualization capabilities for DNA structures
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border flex flex-col items-center text-center">
              <BookOpen className="h-10 w-10 text-genomics-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">Genomics Libraries</h3>
              <p className="text-muted-foreground">
                Using specialized bioinformatics libraries for accurate sequence analysis
              </p>
            </div>
          </div>
        </section>
        
        <Separator className="my-10" />
        
        <section className="text-center mb-10">
          <h2 className="text-2xl font-bold mb-4">Contact & Resources</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Have questions or suggestions? Want to contribute to the project? Get in touch with us or check out our resources.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#" 
              className="inline-flex items-center px-4 py-2 rounded-md bg-genomics-primary text-white hover:bg-genomics-primary/90 transition-colors"
            >
              <Github className="h-4 w-4 mr-2" />
              GitHub
            </a>
            <a 
              href="#" 
              className="inline-flex items-center px-4 py-2 rounded-md bg-genomics-secondary text-white hover:bg-genomics-secondary/90 transition-colors"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Documentation
            </a>
            <a 
              href="#" 
              className="inline-flex items-center px-4 py-2 rounded-md bg-genomics-accent text-white hover:bg-genomics-accent/90 transition-colors"
            >
              <HeartPulse className="h-4 w-4 mr-2" />
              Support
            </a>
          </div>
        </section>
      </main>
      
      <footer className="bg-genomics-primary text-white py-4 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p>DNA Visualizer PyMol Fusion &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
