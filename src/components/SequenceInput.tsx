
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, File, FileUp, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SequenceInputProps {
  onAnalyze: (sequence: string, type: string) => void;
  onUpload: (file: File) => void;
  isLoading?: boolean;
}

const SequenceInput: React.FC<SequenceInputProps> = ({ 
  onAnalyze, 
  onUpload,
  isLoading = false 
}) => {
  const [sequence, setSequence] = useState<string>("");
  const [sequenceType, setSequenceType] = useState<string>("dna");
  const [inputError, setInputError] = useState<string | null>(null);
  const { toast } = useToast();
  
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setSequence(value);
    
    // Reset error when user is typing
    if (inputError) setInputError(null);
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Check if it's a PDB or other supported file
    if (!file.name.endsWith('.pdb') && !file.name.endsWith('.cif') && !file.name.endsWith('.fasta')) {
      toast({
        title: "Unsupported file format",
        description: "Please upload a PDB, CIF, or FASTA file",
        variant: "destructive"
      });
      return;
    }
    
    onUpload(file);
    toast({
      title: "File uploaded",
      description: `${file.name} has been uploaded successfully.`
    });
  };
  
  const validateSequence = () => {
    if (!sequence.trim()) {
      setInputError("Please enter a sequence");
      return false;
    }
    
    // Simple validation for DNA/RNA sequences
    if (sequenceType === "dna") {
      const invalidChars = sequence.replace(/[ATCGatcg]/g, "");
      if (invalidChars.length > 0) {
        setInputError(`Invalid DNA sequence. Contains invalid characters: ${invalidChars}`);
        return false;
      }
    } else if (sequenceType === "rna") {
      const invalidChars = sequence.replace(/[AUCGaucg]/g, "");
      if (invalidChars.length > 0) {
        setInputError(`Invalid RNA sequence. Contains invalid characters: ${invalidChars}`);
        return false;
      }
    }
    
    return true;
  };
  
  const handleAnalyze = () => {
    if (validateSequence()) {
      onAnalyze(sequence, sequenceType);
    }
  };
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sequence Input</CardTitle>
        <CardDescription>
          Enter a DNA/RNA sequence or upload a PDB file
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Select 
            value={sequenceType} 
            onValueChange={setSequenceType}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select sequence type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dna">DNA</SelectItem>
              <SelectItem value="rna">RNA</SelectItem>
              <SelectItem value="protein">Protein</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Textarea 
            placeholder={`Enter ${sequenceType.toUpperCase()} sequence here...`}
            value={sequence}
            onChange={handleInputChange}
            className="min-h-[120px] font-mono"
          />
          
          {inputError && (
            <div className="text-destructive text-sm flex items-start gap-2">
              <AlertCircle className="h-4 w-4 mt-0.5" />
              <span>{inputError}</span>
            </div>
          )}
        </div>
        
        <div className="pt-2">
          <p className="text-sm text-muted-foreground mb-2">Or upload a file:</p>
          <div className="grid grid-cols-1 gap-2">
            <label className="flex items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-md p-4 cursor-pointer hover:bg-muted transition-colors">
              <input 
                type="file" 
                className="hidden" 
                accept=".pdb,.cif,.fasta" 
                onChange={handleFileUpload}
              />
              <div className="flex flex-col items-center gap-1">
                <FileUp className="h-6 w-6 text-muted-foreground" />
                <span className="text-sm">Click to upload PDB or FASTA</span>
              </div>
            </label>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={() => {
            setSequence("");
            setInputError(null);
          }}
        >
          Clear
        </Button>
        <Button 
          onClick={handleAnalyze} 
          disabled={isLoading}
          className="bg-genomics-secondary hover:bg-genomics-secondary/90"
        >
          {isLoading ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>Analyze</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SequenceInput;
