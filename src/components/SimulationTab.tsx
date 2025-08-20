
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DockingInput from '@/components/DockingInput';
import DockingResults from '@/components/DockingResults';
import DockingVisualizer from '@/components/DockingVisualizer';
import SimularityScores from '@/components/SimularityScores';
import DockingComparison from '@/components/DockingComparison';

interface SimulationTabProps {
  selectedPdbId: string;
  selectedPubchemId: string;
  dockingResults: any[];
  dockingScores: any[];
  isLoading: boolean;
  onDockingSubmit: (pdbId: string, pubchemId: string) => void;
}

const SimulationTab: React.FC<SimulationTabProps> = ({
  selectedPdbId,
  selectedPubchemId,
  dockingResults,
  dockingScores,
  isLoading,
  onDockingSubmit
}) => {
  // Track when to show the comparison view
  const [showComparison, setShowComparison] = useState(false);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Docking Input */}
      <div className="lg:col-span-1 space-y-6">
        <DockingInput 
          onSubmit={onDockingSubmit} 
          preselectedPdbId={selectedPdbId}
          isLoading={isLoading}
        />
      </div>
      
      {/* Right Column - Docking Results */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Docking Results</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <Tabs defaultValue="scores" className="w-full">
              <TabsList className="grid grid-cols-4 mb-4">
                <TabsTrigger value="scores">Docking Scores</TabsTrigger>
                <TabsTrigger value="visualization">Visualization</TabsTrigger>
                <TabsTrigger value="comparison">Similarity</TabsTrigger>
                <TabsTrigger value="compare-dock">Compare Dockings</TabsTrigger>
              </TabsList>
              
              <TabsContent value="scores">
                <DockingResults 
                  dockingResults={dockingResults} 
                  isLoading={isLoading}
                  pdbId={selectedPdbId}
                  pubchemId={selectedPubchemId}
                />
              </TabsContent>
              
              <TabsContent value="visualization">
                <DockingVisualizer 
                  pdbId={selectedPdbId}
                  pubchemId={selectedPubchemId}
                  isLoading={isLoading}
                  onCompareClick={() => setShowComparison(true)}
                />
              </TabsContent>
              
              <TabsContent value="comparison">
                <SimularityScores 
                  dockingScores={dockingScores} 
                  isLoading={isLoading}
                />
              </TabsContent>
              
              <TabsContent value="compare-dock">
                <DockingComparison
                  primaryPdbId={selectedPdbId}
                  primaryPubchemId={selectedPubchemId}
                  dockingResults={dockingResults}
                  dockingScores={dockingScores}
                  isLoading={isLoading}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SimulationTab;
