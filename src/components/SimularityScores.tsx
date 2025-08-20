
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader, BarChart } from 'lucide-react';

interface SimularityScoresProps {
  dockingScores: {
    ligandId: string;
    pdbId: string;
    dockingScore: string;
    interactions: string;
    bindingAffinity: string;
  }[];
  isLoading: boolean;
}

const SimularityScores: React.FC<SimularityScoresProps> = ({ 
  dockingScores, 
  isLoading 
}) => {
  return (
    <div className="space-y-4">
      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <Loader className="h-8 w-8 text-genomics-secondary animate-spin" />
          <p className="ml-2 text-muted-foreground">Comparing docking results...</p>
        </div>
      ) : dockingScores.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12">
          <BarChart className="h-10 w-10 text-muted-foreground mb-2" />
          <p className="text-center text-muted-foreground">
            Run docking simulation to compare results
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center space-x-2 mb-4">
            <BarChart className="h-5 w-5 text-genomics-secondary" />
            <h3 className="text-lg font-medium">Ligand Comparison</h3>
          </div>
          
          <div className="border rounded-md overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ligand ID</TableHead>
                  <TableHead>PDB ID</TableHead>
                  <TableHead>Docking Score</TableHead>
                  <TableHead>Interactions</TableHead>
                  <TableHead>Binding Affinity</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dockingScores.map((score) => (
                  <TableRow key={score.ligandId}>
                    <TableCell>{score.ligandId}</TableCell>
                    <TableCell>{score.pdbId}</TableCell>
                    <TableCell className="font-medium">{score.dockingScore}</TableCell>
                    <TableCell>{score.interactions}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          score.bindingAffinity === "High" ? "default" : 
                          score.bindingAffinity === "Medium" ? "secondary" : 
                          "outline"
                        }
                      >
                        {score.bindingAffinity}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <p className="text-sm text-muted-foreground mt-2">
            This table compares the docking performance of different ligands against the same protein target
          </p>
        </>
      )}
    </div>
  );
};

export default SimularityScores;
