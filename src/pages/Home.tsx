import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dna, FileSearch, Activity, BookOpen } from 'lucide-react';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-8 space-y-10">
      <div className="flex justify-end gap-4">
        <Button>
          <Link to="/login">Login</Link>
        </Button>
        <Button>
          <Link to="/signup">Sign Up</Link>
        </Button>
      </div>
      <section className="text-center space-y-4 py-8 md:py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          DNA Visualizer{" "}
          <span className="text-genomics-secondary">PyMol Fusion</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Advanced DNA sequence visualization and analysis with PyMol
          integration
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button
            size="lg"
            className="bg-genomics-primary hover:bg-genomics-primary/90"
            asChild
          >
            <Link to="/visualizer">Start Visualizing</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/about">Learn More</Link>
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden transition-transform hover:scale-105">
          <CardContent className="p-6">
            <div className="mb-4 rounded-full w-12 h-12 flex items-center justify-center bg-genomics-primary/10">
              <Dna className="h-6 w-6 text-genomics-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Visualize DNA</h3>
            <p className="text-muted-foreground">
              Explore DNA structures in 3D with our powerful PyMol integration.
              View double-helix structures, protein-DNA complexes, and more.
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden transition-transform hover:scale-105">
          <CardContent className="p-6">
            <div className="mb-4 rounded-full w-12 h-12 flex items-center justify-center bg-genomics-secondary/10">
              <FileSearch className="h-6 w-6 text-genomics-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Analyze Sequences</h3>
            <p className="text-muted-foreground">
              Perform comprehensive sequence analysis including GC content,
              restriction sites, motif finding, and sequence alignments.
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden transition-transform hover:scale-105">
          <CardContent className="p-6">
            <div className="mb-4 rounded-full w-12 h-12 flex items-center justify-center bg-genomics-accent/10">
              <Activity className="h-6 w-6 text-genomics-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Research Tools</h3>
            <p className="text-muted-foreground">
              Access powerful genomics tools for research and education.
              Download results, share visualizations, and integrate with other
              platforms.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="py-8">
        <div className="molecular-bg py-12 px-6 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to explore your genomic data?
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Start visualizing and analyzing DNA sequences with our powerful
            tools.
          </p>
          <Button
            size="lg"
            className="bg-genomics-secondary hover:bg-genomics-secondary/90"
            asChild
          >
            <Link to="/visualizer">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
