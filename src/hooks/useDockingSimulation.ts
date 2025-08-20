
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export const useDockingSimulation = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPdbId, setSelectedPdbId] = useState<string>("");
  const [selectedPubchemId, setSelectedPubchemId] = useState<string>("");
  const [dockingResults, setDockingResults] = useState<any[]>([]);
  const [dockingScores, setDockingScores] = useState<any[]>([]);
  
  const { toast } = useToast();
  
  // Handle docking simulation
  const handleDockingSubmit = (pdbId: string, pubchemId: string) => {
    setIsLoading(true);
    setSelectedPdbId(pdbId);
    setSelectedPubchemId(pubchemId);
    
    // Simulate processing delay
    setTimeout(() => {
      try {
        // Mock docking results
        setDockingResults([
          { position: 1, energy: "-9.8", rmsd: "0.0", cluster: "1" },
          { position: 2, energy: "-9.2", rmsd: "1.2", cluster: "1" },
          { position: 3, energy: "-8.7", rmsd: "1.8", cluster: "2" },
          { position: 4, energy: "-8.5", rmsd: "2.3", cluster: "2" },
          { position: 5, energy: "-7.9", rmsd: "2.8", cluster: "3" }
        ]);
        
        // Enhanced mock similarity scores for different ligands and proteins
        setDockingScores([
          { ligandId: "DB01234", pdbId: "6VXX", dockingScore: "-9.8", interactions: "5", bindingAffinity: "High" },
          { ligandId: "DB05678", pdbId: "6VXX", dockingScore: "-8.5", interactions: "4", bindingAffinity: "Medium" },
          { ligandId: "DB09012", pdbId: "6VXX", dockingScore: "-7.2", interactions: "3", bindingAffinity: "Low" },
          { ligandId: "DB01234", pdbId: "7BZ5", dockingScore: "-8.9", interactions: "4", bindingAffinity: "Medium" },
          { ligandId: "DB05678", pdbId: "7BZ5", dockingScore: "-9.6", interactions: "5", bindingAffinity: "High" },
          { ligandId: "DB09012", pdbId: "7BZ5", dockingScore: "-7.8", interactions: "3", bindingAffinity: "Medium" },
          { ligandId: "DB01234", pdbId: "6LZG", dockingScore: "-8.2", interactions: "4", bindingAffinity: "Medium" },
          { ligandId: "DB05678", pdbId: "6LZG", dockingScore: "-7.7", interactions: "4", bindingAffinity: "Medium" },
          { ligandId: "DB09012", pdbId: "6LZG", dockingScore: "-9.1", interactions: "5", bindingAffinity: "High" }
        ]);
        
        toast({
          title: "Docking Simulation Complete",
          description: `Successfully performed docking for PDB:${pdbId} with PubChem:${pubchemId}`
        });
      } catch (error) {
        toast({
          title: "Simulation Error",
          description: "An error occurred during docking simulation.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    }, 2000);
  };
  
  return {
    isLoading,
    selectedPdbId,
    setSelectedPdbId,
    selectedPubchemId,
    dockingResults,
    dockingScores,
    handleDockingSubmit
  };
};
