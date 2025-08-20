
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SplitSquareVertical, BarChart2, ArrowLeftRight } from 'lucide-react';
import DockingVisualizer from './DockingVisualizer';

interface DockingResultItem {
  position: number;
  energy: string;
  rmsd: string;
  cluster: string;
}

interface DockingScoreItem {
  ligandId: string;
  pdbId: string;
  dockingScore: string;
  interactions: string;
  bindingAffinity: string;
}

interface DockingComparisonProps {
  primaryPdbId: string;
  primaryPubchemId: string;
  dockingResults: DockingResultItem[];
  dockingScores: DockingScoreItem[];
  isLoading: boolean;
}

const DockingComparison: React.FC<DockingComparisonProps> = ({
  primaryPdbId,
  primaryPubchemId,
  dockingResults,
  dockingScores,
  isLoading
}) => {
  const [secondaryPdbId, setSecondaryPdbId] = useState<string>("");
  const [secondaryPubchemId, setSecondaryPubchemId] = useState<string>("");
  const [showComparison, setShowComparison] = useState(false);
  
  // Get unique PDB IDs from the docking scores for selection
  const availablePdbIds = Array.from(new Set(dockingScores.map(score => score.pdbId)));
  
  // Get unique ligand IDs from the docking scores for selection
  const availableLigandIds = Array.from(new Set(dockingScores.map(score => score.ligandId)));
  
  const handleCompare = () => {
    if (secondaryPdbId && secondaryPubchemId) {
      setShowComparison(true);
    }
  };
  
  const resetComparison = () => {
    setShowComparison(false);
  };
  
  // Generate a differential table showing differences between the two selected dockings
  const comparisonData = dockingScores.filter(
    score => (score.pdbId === primaryPdbId || score.pdbId === secondaryPdbId) &&
            (score.ligandId === primaryPubchemId || score.ligandId === secondaryPubchemId)
  );
  
  return (
    <div className="space-y-6">
      {!showComparison ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <SplitSquareVertical className="h-5 w-5 mr-2" />
              Docking Comparison Setup
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Current</Badge>
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-1">PDB:</span>
                  <Badge variant="outline">{primaryPdbId}</Badge>
                </div>
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-1">PubChem:</span>
                  <Badge variant="outline">{primaryPubchemId}</Badge>
                </div>
              </div>
              
              <div className="flex flex-col gap-4 md:flex-row md:items-end">
                <div className="space-y-2 flex-1">
                  <label className="text-sm font-medium">Select Second PDB ID</label>
                  <Select
                    value={secondaryPdbId}
                    onValueChange={setSecondaryPdbId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select PDB ID" />
                    </SelectTrigger>
                    <SelectContent>
                      {availablePdbIds.map(id => (
                        <SelectItem key={id} value={id}>
                          {id}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2 flex-1">
                  <label className="text-sm font-medium">Select Second PubChem ID</label>
                  <Select
                    value={secondaryPubchemId}
                    onValueChange={setSecondaryPubchemId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Ligand ID" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableLigandIds.map(id => (
                        <SelectItem key={id} value={id}>
                          {id}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button
                  onClick={handleCompare}
                  disabled={!secondaryPdbId || !secondaryPubchemId || isLoading}
                >
                  <SplitSquareVertical className="h-4 w-4 mr-2" />
                  Compare Dockings
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center">
              <BarChart2 className="h-5 w-5 mr-2" />
              Docking Comparison
            </h2>
            <Button variant="outline" onClick={resetComparison}>
              <ArrowLeftRight className="h-4 w-4 mr-2" />
              Select Different Comparison
            </Button>
          </div>
          
          <DockingVisualizer
            pdbId={primaryPdbId}
            pubchemId={primaryPubchemId}
            isLoading={isLoading}
            comparisonMode={true}
            secondaryPdbId={secondaryPdbId}
            secondaryPubchemId={secondaryPubchemId}
          />
          
          <Card>
            <CardHeader>
              <CardTitle>Comparison Results</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Combination</TableHead>
                    <TableHead>Docking Score</TableHead>
                    <TableHead>Interactions</TableHead>
                    <TableHead>Binding Affinity</TableHead>
                    <TableHead>Difference</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonData.map((item, index) => {
                    const isPrimary = item.pdbId === primaryPdbId && item.ligandId === primaryPubchemId;
                    const scoreValue = parseFloat(item.dockingScore);
                    const otherScore = comparisonData.find(s => 
                      (isPrimary ? (s.pdbId === secondaryPdbId && s.ligandId === secondaryPubchemId) :
                                  (s.pdbId === primaryPdbId && s.ligandId === primaryPubchemId))
                    );
                    const difference = otherScore ? 
                      (scoreValue - parseFloat(otherScore.dockingScore)).toFixed(1) : "N/A";
                    
                    return (
                      <TableRow key={`${item.pdbId}-${item.ligandId}`}>
                        <TableCell>
                          <Badge variant={isPrimary ? "default" : "secondary"}>
                            {isPrimary ? "Primary" : "Secondary"}
                          </Badge>
                          <div className="mt-1">
                            PDB: {item.pdbId}, Ligand: {item.ligandId}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{item.dockingScore}</TableCell>
                        <TableCell>{item.interactions}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              item.bindingAffinity === "High" ? "default" : 
                              item.bindingAffinity === "Medium" ? "secondary" : 
                              "outline"
                            }
                          >
                            {item.bindingAffinity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {difference !== "N/A" && parseFloat(difference) !== 0 && (
                            <Badge variant={parseFloat(difference) < 0 ? "default" : "destructive"}>
                              {parseFloat(difference) < 0 ? "↑ " : "↓ "}
                              {Math.abs(parseFloat(difference)).toFixed(1)}
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
              <p className="text-sm text-muted-foreground mt-4">
                Lower docking score (more negative) indicates stronger binding. Differences show how much better/worse the secondary docking is compared to the primary.
              </p>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default DockingComparison;
