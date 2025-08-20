
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { FileText, Database, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface DockingInputProps {
  onSubmit: (pdbId: string, pubchemId: string) => void;
  preselectedPdbId?: string;
  isLoading: boolean;
}

const DockingInput: React.FC<DockingInputProps> = ({ 
  onSubmit, 
  preselectedPdbId = "", 
  isLoading 
}) => {
  const [pdbId, setPdbId] = useState<string>(preselectedPdbId);
  const [pubchemId, setPubchemId] = useState<string>("");
  const [inputError, setInputError] = useState<string | null>(null);
  const { toast } = useToast();
  
  // Update pdbId when preselectedPdbId changes
  useEffect(() => {
    if (preselectedPdbId) {
      setPdbId(preselectedPdbId);
    }
  }, [preselectedPdbId]);
  
  const validateInputs = () => {
    if (!pdbId.trim()) {
      setInputError("Please enter a PDB ID");
      return false;
    }
    
    if (!pubchemId.trim()) {
      setInputError("Please enter a PubChem ID");
      return false;
    }
    
    return true;
  };
  
  const handleSubmit = () => {
    if (validateInputs()) {
      onSubmit(pdbId, pubchemId);
      setInputError(null);
    }
  };
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Molecular Docking</CardTitle>
        <CardDescription>
          Enter PDB ID and PubChem ID for docking simulation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="pdb-id">PDB ID</Label>
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
              <FileText className="h-4 w-4" />
            </span>
            <Input 
              id="pdb-id"
              value={pdbId}
              onChange={(e) => {
                setPdbId(e.target.value.toUpperCase());
                if (inputError) setInputError(null);
              }}
              placeholder="e.g., 6VXX"
              className="rounded-l-none"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="pubchem-id">PubChem ID</Label>
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
              <Database className="h-4 w-4" />
            </span>
            <Input 
              id="pubchem-id"
              value={pubchemId}
              onChange={(e) => {
                setPubchemId(e.target.value);
                if (inputError) setInputError(null);
              }}
              placeholder="e.g., 121304016"
              className="rounded-l-none"
            />
          </div>
        </div>
        
        {inputError && (
          <div className="text-destructive text-sm">
            {inputError}
          </div>
        )}
        
        <div className="bg-muted p-4 rounded-md mt-4">
          <h4 className="text-sm font-medium mb-2">Common PubChem IDs</h4>
          <ul className="text-sm space-y-1">
            <li>
              <Button 
                variant="link" 
                className="p-0 h-auto text-genomics-accent"
                onClick={() => setPubchemId("121304016")}
              >
                121304016
              </Button> - Remdesivir
            </li>
            <li>
              <Button 
                variant="link" 
                className="p-0 h-auto text-genomics-accent"
                onClick={() => setPubchemId("492405")}
              >
                492405
              </Button> - Chloroquine
            </li>
            <li>
              <Button 
                variant="link" 
                className="p-0 h-auto text-genomics-accent"
                onClick={() => setPubchemId("6321424")}
              >
                6321424
              </Button> - Hydroxychloroquine
            </li>
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={() => {
            setPdbId("");
            setPubchemId("");
            setInputError(null);
          }}
        >
          Clear
        </Button>
        <Button 
          onClick={handleSubmit} 
          disabled={isLoading}
          className="bg-genomics-secondary hover:bg-genomics-secondary/90"
        >
          {isLoading ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>Run Docking</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DockingInput;
