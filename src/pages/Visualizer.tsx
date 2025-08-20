
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PageLayout from '@/components/PageLayout';
import DiscoveryTab from '@/components/DiscoveryTab';
import SimulationTab from '@/components/SimulationTab';
import { useSequenceAnalysis } from '@/hooks/useSequenceAnalysis';
import { useDockingSimulation } from '@/hooks/useDockingSimulation';

const Visualizer = () => {
  const [activeTab, setActiveTab] = useState<"discovery" | "simulation">("discovery");
  
  // Use our custom hooks for state management
  const {
    isLoading: sequenceLoading,
    sequence,
    pathogenResults,
    pdbRecommendations,
    handleAnalyze,
    handleFileUpload
  } = useSequenceAnalysis();
  
  const {
    isLoading: dockingLoading,
    selectedPdbId,
    setSelectedPdbId,
    selectedPubchemId,
    dockingResults,
    dockingScores,
    handleDockingSubmit
  } = useDockingSimulation();
  
  // Handle selecting a PDB from recommendations
  const handleSelectPdb = (pdbId: string) => {
    setSelectedPdbId(pdbId);
    setActiveTab("simulation");
  };
  
  // Handle file upload that may change tabs
  const handleFileUploadWithTabChange = (file: File) => {
    const result = handleFileUpload(file);
    // Check if result contains a PDB ID string
    if (result && typeof result === 'string') {
      setSelectedPdbId(result);
      setActiveTab("simulation");
    }
  };
  
  return (
    <PageLayout title="Genomics Analysis Platform">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "discovery" | "simulation")} className="w-full">
        <TabsList className="grid grid-cols-2 mb-6">
          <TabsTrigger value="discovery">Discovery</TabsTrigger>
          <TabsTrigger value="simulation">Simulation</TabsTrigger>
        </TabsList>
        
        <TabsContent value="discovery">
          <DiscoveryTab 
            sequence={sequence}
            pathogenResults={pathogenResults}
            pdbRecommendations={pdbRecommendations}
            isLoading={sequenceLoading}
            onAnalyze={handleAnalyze}
            onUpload={handleFileUploadWithTabChange}
            onSelectPdb={handleSelectPdb}
          />
        </TabsContent>
        
        <TabsContent value="simulation">
          <SimulationTab 
            selectedPdbId={selectedPdbId}
            selectedPubchemId={selectedPubchemId}
            dockingResults={dockingResults}
            dockingScores={dockingScores}
            isLoading={dockingLoading}
            onDockingSubmit={handleDockingSubmit}
          />
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
};

export default Visualizer;
