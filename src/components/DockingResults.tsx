
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FileText, Database, Loader } from 'lucide-react';

interface DockingResultsProps {
  dockingResults: {
    position: number;
    energy: string;
    rmsd: string;
    cluster: string;
  }[];
  isLoading: boolean;
  pdbId: string;
  pubchemId: string;
}

const DockingResults: React.FC<DockingResultsProps> = ({ 
  dockingResults, 
  isLoading,
  pdbId,
  pubchemId
}) => {
  return (
    <div className="space-y-4">
      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <Loader className="h-8 w-8 text-genomics-secondary animate-spin" />
          <p className="ml-2 text-muted-foreground">Running docking simulation...</p>
        </div>
      ) : dockingResults.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12">
          <Database className="h-10 w-10 text-muted-foreground mb-2" />
          <p className="text-center text-muted-foreground">
            Enter PDB ID and PubChem ID to run docking simulation
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="flex items-center">
              <FileText className="h-4 w-4 text-genomics-secondary mr-1" />
              <span className="text-sm font-medium mr-1">PDB:</span>
              <Badge variant="outline">{pdbId}</Badge>
            </div>
            <div className="flex items-center">
              <Database className="h-4 w-4 text-genomics-secondary mr-1" />
              <span className="text-sm font-medium mr-1">PubChem:</span>
              <Badge variant="outline">{pubchemId}</Badge>
            </div>
          </div>
          
          <div className="border rounded-md overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Position</TableHead>
                  <TableHead>Binding Energy (kcal/mol)</TableHead>
                  <TableHead>RMSD</TableHead>
                  <TableHead>Cluster</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dockingResults.map((result) => (
                  <TableRow key={result.position}>
                    <TableCell>{result.position}</TableCell>
                    <TableCell className="font-medium">{result.energy}</TableCell>
                    <TableCell>{result.rmsd}</TableCell>
                    <TableCell>{result.cluster}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <p className="text-sm text-muted-foreground mt-2">
            Lower binding energy values indicate stronger binding interactions
          </p>
        </>
      )}
    </div>
  );
};

export default DockingResults;
