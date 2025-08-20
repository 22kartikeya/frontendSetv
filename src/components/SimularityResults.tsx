
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { FileSearch, Loader } from 'lucide-react';

interface SimularityResultsProps {
  pdbRecommendations: {
    id: string;
    description: string;
    similarity: string;
  }[];
  isLoading: boolean;
  onSelectPdb: (pdbId: string) => void;
}

const SimularityResults: React.FC<SimularityResultsProps> = ({ 
  pdbRecommendations, 
  isLoading,
  onSelectPdb
}) => {
  return (
    <div className="space-y-4">
      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <Loader className="h-8 w-8 text-genomics-secondary animate-spin" />
          <p className="ml-2 text-muted-foreground">Finding similar structures...</p>
        </div>
      ) : pdbRecommendations.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12">
          <FileSearch className="h-10 w-10 text-muted-foreground mb-2" />
          <p className="text-center text-muted-foreground">
            Enter a sequence to find similar PDB structures
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center space-x-2 mb-4">
            <FileSearch className="h-5 w-5 text-genomics-secondary" />
            <h3 className="text-lg font-medium">Recommended PDB Structures</h3>
          </div>
          
          <div className="border rounded-md overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PDB ID</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Similarity</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pdbRecommendations.map((pdb) => (
                  <TableRow key={pdb.id}>
                    <TableCell className="font-medium">{pdb.id}</TableCell>
                    <TableCell>{pdb.description}</TableCell>
                    <TableCell>{pdb.similarity}</TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => onSelectPdb(pdb.id)}
                      >
                        Select
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <p className="text-sm text-muted-foreground mt-2">
            Select a PDB structure to proceed to molecular docking simulation
          </p>
        </>
      )}
    </div>
  );
};

export default SimularityResults;
