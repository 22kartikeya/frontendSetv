
import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  FileSearch, 
  AlignLeft, 
  Scissors, 
  Database, 
  Dna as DnaIcon 
} from 'lucide-react';

const Analysis = () => {
  return (
    <div className="min-h-screen bg-genomics-light flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Sequence Analysis</h1>
        
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-6">
            <TabsTrigger value="basic">Basic Analysis</TabsTrigger>
            <TabsTrigger value="restriction">Restriction</TabsTrigger>
            <TabsTrigger value="alignment">Alignment</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Sequence Analysis</CardTitle>
                <CardDescription>
                  Analyze sequence composition, GC content, and other basic properties
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                  <BarChart className="h-6 w-6 mb-2 text-genomics-secondary" />
                  <span>Nucleotide Composition</span>
                </Button>
                
                <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                  <DnaIcon className="h-6 w-6 mb-2 text-genomics-secondary" />
                  <span>GC Content</span>
                </Button>
                
                <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                  <FileSearch className="h-6 w-6 mb-2 text-genomics-secondary" />
                  <span>Motif Search</span>
                </Button>
              </CardContent>
            </Card>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recently Analyzed</CardTitle>
                  <CardDescription>Your recently analyzed sequences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="p-2 bg-muted rounded flex justify-between items-center">
                      <span className="font-mono text-sm">ATCGGCTAGA...</span>
                      <Button variant="ghost" size="sm">View</Button>
                    </div>
                    <div className="p-2 bg-muted rounded flex justify-between items-center">
                      <span className="font-mono text-sm">GCTAGGCTAT...</span>
                      <Button variant="ghost" size="sm">View</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Tools</CardTitle>
                  <CardDescription>Additional analysis features</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline">Primer Design</Button>
                    <Button variant="outline">ORF Finder</Button>
                    <Button variant="outline">Protein Translation</Button>
                    <Button variant="outline">Reverse Complement</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="restriction" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Restriction Analysis</CardTitle>
                <CardDescription>
                  Find restriction enzyme sites in your DNA sequence
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Select a sequence and enzyme database to analyze restriction sites.</p>
                <Button className="bg-genomics-secondary hover:bg-genomics-secondary/90">
                  <Scissors className="mr-2 h-4 w-4" />
                  Run Restriction Analysis
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="alignment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Sequence Alignment</CardTitle>
                <CardDescription>
                  Align multiple sequences to identify similarities and differences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Upload multiple sequences for alignment analysis.</p>
                <Button className="bg-genomics-secondary hover:bg-genomics-secondary/90">
                  <AlignLeft className="mr-2 h-4 w-4" />
                  Start Alignment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="database" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Database Search</CardTitle>
                <CardDescription>
                  Search genomic databases for similar sequences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Connect to genomic databases to search for homologous sequences.</p>
                <Button className="bg-genomics-secondary hover:bg-genomics-secondary/90">
                  <Database className="mr-2 h-4 w-4" />
                  Search Databases
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      
      <footer className="bg-genomics-primary text-white py-4 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p>DNA Visualizer PyMol Fusion &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};

export default Analysis;
