
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export const useSequenceAnalysis = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [sequence, setSequence] = useState<string>("");
  const [sequenceType, setSequenceType] = useState<string>("dna");
  const [pathogenResults, setPathogenResults] = useState<any>(null);
  const [pdbRecommendations, setPdbRecommendations] = useState<any[]>([]);
  
  const { toast } = useToast();
  
  // Handle sequence analysis
  const handleAnalyze = (seq: string, type: string) => {
    setIsLoading(true);
    setSequence(seq);
    setSequenceType(type);
    
    // Simulate processing delay
    setTimeout(() => {
      try {
        // Mock pathogen similarity results
        setPathogenResults({
          pathogenClass: "Beta coronavirus",
          similarity: "87.5%",
          structure: "SARS-CoV-2 spike protein",
          details: "The sequence shows significant similarity to SARS-CoV-2 spike protein regions."
        });
        
        // Mock PDB recommendations
        setPdbRecommendations([
          { id: "6VXX", description: "SARS-CoV-2 spike glycoprotein", similarity: "92.3%" },
          { id: "7BZ5", description: "SARS-CoV-2 receptor binding domain", similarity: "88.7%" },
          { id: "6LZG", description: "SARS-CoV-2 main protease", similarity: "85.1%" },
          { id: "6YLA", description: "SARS-CoV-2 RNA polymerase", similarity: "83.9%" }
        ]);
        
        toast({
          title: "Analysis Complete",
          description: `Successfully analyzed ${seq.length} base pairs.`
        });
      } catch (error) {
        toast({
          title: "Analysis Error",
          description: "An error occurred during sequence analysis.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    }, 1500);
  };
  
  // Handle file upload
  const handleFileUpload = (file: File): string | null => {
    setIsLoading(true);
    
    // Read and process the file
    const reader = new FileReader();
    let pdbIdResult: string | null = null;
    
    reader.onload = (e) => {
      try {
        const fileContent = e.target?.result as string;
        // Process the file content based on file type
        if (file.name.endsWith('.fasta')) {
          // Simple FASTA parsing - extract sequence data
          const lines = fileContent.split('\n');
          const sequence = lines.filter(line => !line.startsWith('>')).join('').trim();
          setSequence(sequence);
          handleAnalyze(sequence, 'dna'); // Assuming DNA by default, can be refined
        } else if (file.name.endsWith('.pdb') || file.name.endsWith('.cif')) {
          // For PDB/CIF files, we'd normally process differently
          // Here we'll just extract the first PDB ID-like string as an example
          const pdbIdMatch = file.name.match(/(\d\w{3})/);
          if (pdbIdMatch) {
            setSequence(""); // Clear sequence when switching to PDB
            setPathogenResults(null); // Clear pathogen results
            setPdbRecommendations([]); // Clear PDB recommendations
            pdbIdResult = pdbIdMatch[0].toUpperCase();
          }
          
          toast({
            title: "PDB File Loaded",
            description: `Loaded structure from ${file.name}`
          });
        }
      } catch (error) {
        toast({
          title: "File Processing Error",
          description: "Could not process the uploaded file.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    reader.onerror = () => {
      toast({
        title: "File Reading Error",
        description: "Could not read the uploaded file.",
        variant: "destructive"
      });
      setIsLoading(false);
    };
    
    // Read the file as text
    if (file.name.endsWith('.pdb') || file.name.endsWith('.cif') || file.name.endsWith('.fasta')) {
      reader.readAsText(file);
    } else {
      toast({
        title: "Unsupported File Format",
        description: "Please upload a PDB, CIF, or FASTA file.",
        variant: "destructive"
      });
      setIsLoading(false);
    }
    
    return pdbIdResult;
  };
  
  return {
    isLoading,
    sequence,
    sequenceType,
    pathogenResults,
    pdbRecommendations,
    handleAnalyze,
    handleFileUpload
  };
};
